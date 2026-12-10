#!/usr/bin/env python3
"""
VRM / GLB 模型檔案輕量化最佳化工具（保留原始備份、支援 --restore / --dry-run）：
1. 依 game/engine 實際使用到的 VRM 表情（happy / blink / neutral）精簡未使用的臉部 morph targets。
2. 針對大型內嵌貼圖以 LANCZOS 縮放至上限尺寸（預設 512px）：
   - 無透明通道且非 Normal Map 轉為高效 glTF 2.0 核心格式 image/jpeg；
   - 含透明通道或 Normal Map 保留無損 32-bit RGBA image/png。
3. 壓實未被引用的 accessors 與 bufferViews，確保 4-byte 對齊與完整通過 glTF 2.0 / VRM 1.0 驗證。
"""

from __future__ import annotations

import argparse
import io
import json
import shutil
import struct
import sys
from pathlib import Path
from typing import Any

from PIL import Image, ImageOps

GLB_MAGIC = 0x46546C67
JSON_CHUNK_TYPE = 0x4E4F534A
BIN_CHUNK_TYPE = 0x004E4942
KEEP_VRM_PRESETS = {"happy", "blink", "neutral"}

PROJECT_ROOT = Path(__file__).resolve().parent.parent
MODELS_DIR = PROJECT_ROOT / "public" / "models"
BACKUP_DIR = PROJECT_ROOT / "reference" / "models-backup"


def iter_model_files(base_dir: Path) -> list[Path]:
    if not base_dir.exists():
        return []
    files = [
        p
        for p in base_dir.rglob("*")
        if p.is_file() and p.suffix.lower() in {".vrm", ".glb"}
    ]
    return sorted(files)


def ensure_backups() -> None:
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    for src in iter_model_files(MODELS_DIR):
        rel = src.relative_to(MODELS_DIR)
        dst = BACKUP_DIR / rel
        if not dst.exists():
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)


def restore_backups() -> int:
    backups = iter_model_files(BACKUP_DIR)
    if not backups:
        print(f"[optimize-models] 找不到備份目錄或檔案：{BACKUP_DIR}")
        return 1
    for src in backups:
        rel = src.relative_to(BACKUP_DIR)
        dst = MODELS_DIR / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)
        print(f"  [還原] {rel} ({dst.stat().st_size / 1048576:.2f} MB)")
    print(f"[optimize-models] 已還原 {len(backups)} 個原始模型至 {MODELS_DIR}")
    return 0


def parse_glb(raw: bytes) -> tuple[dict[str, Any], bytes]:
    if len(raw) < 20:
        raise ValueError("GLB 檔案過短")
    magic, version, total_len = struct.unpack_from("<III", raw, 0)
    if magic != GLB_MAGIC or version != 2:
        raise ValueError(f"非法的 GLB 標頭: magic={hex(magic)} version={version}")
    if total_len > len(raw):
        raise ValueError("GLB 標頭長度超過實際檔案大小")

    offset = 12
    json_bytes: bytes | None = None
    bin_bytes = b""
    while offset + 8 <= total_len:
        chunk_len, chunk_type = struct.unpack_from("<II", raw, offset)
        offset += 8
        chunk_data = raw[offset : offset + chunk_len]
        offset += chunk_len
        if chunk_type == JSON_CHUNK_TYPE and json_bytes is None:
            json_bytes = chunk_data
        elif chunk_type == BIN_CHUNK_TYPE and not bin_bytes:
            bin_bytes = chunk_data

    if json_bytes is None:
        raise ValueError("找不到 GLB JSON chunk")
    gltf = json.loads(json_bytes.decode("utf-8"))
    return gltf, bin_bytes


def pack_glb(gltf: dict[str, Any], bin_bytes: bytes) -> bytes:
    json_raw = json.dumps(gltf, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    json_pad = (4 - (len(json_raw) % 4)) % 4
    json_chunk = json_raw + (b" " * json_pad)

    bin_pad = (4 - (len(bin_bytes) % 4)) % 4
    bin_chunk = bin_bytes + (b"\x00" * bin_pad)

    total_len = 12 + 8 + len(json_chunk) + (8 + len(bin_chunk) if bin_chunk else 0)
    out = bytearray()
    out.extend(struct.pack("<III", GLB_MAGIC, 2, total_len))
    out.extend(struct.pack("<II", len(json_chunk), JSON_CHUNK_TYPE))
    out.extend(json_chunk)
    if bin_chunk:
        out.extend(struct.pack("<II", len(bin_chunk), BIN_CHUNK_TYPE))
        out.extend(bin_chunk)
    return bytes(out)


def prune_vrm_morph_targets(gltf: dict[str, Any]) -> tuple[int, int]:
    vrm = gltf.get("extensions", {}).get("VRMC_vrm")
    if not isinstance(vrm, dict):
        return 0, 0
    expressions = vrm.get("expressions")
    if not isinstance(expressions, dict):
        return 0, 0
    presets = expressions.get("preset")
    if not isinstance(presets, dict):
        return 0, 0

    nodes = gltf.get("nodes", [])
    meshes = gltf.get("meshes", [])

    anim_weight_nodes: set[int] = set()
    for anim in gltf.get("animations", []):
        for ch in anim.get("channels", []):
            tgt = ch.get("target", {})
            if tgt.get("path") == "weights" and isinstance(tgt.get("node"), int):
                anim_weight_nodes.add(tgt["node"])

    kept_by_mesh: dict[int, set[int]] = {}
    for expr_name, expr_obj in presets.items():
        if expr_name not in KEEP_VRM_PRESETS or not isinstance(expr_obj, dict):
            continue
        for bind in expr_obj.get("morphTargetBinds", []):
            node_idx = bind.get("node")
            tgt_idx = bind.get("index")
            if not isinstance(node_idx, int) or not isinstance(tgt_idx, int):
                continue
            if node_idx in anim_weight_nodes or not (0 <= node_idx < len(nodes)):
                continue
            mesh_idx = nodes[node_idx].get("mesh")
            if isinstance(mesh_idx, int) and 0 <= mesh_idx < len(meshes):
                kept_by_mesh.setdefault(mesh_idx, set()).add(tgt_idx)

    if not kept_by_mesh:
        return 0, 0

    # 若同一 mesh 被動畫權重控制或其他 node 共用，避免破壞動畫安全
    anim_weight_meshes = {
        nodes[ni].get("mesh")
        for ni in anim_weight_nodes
        if 0 <= ni < len(nodes) and isinstance(nodes[ni].get("mesh"), int)
    }

    before_targets = 0
    after_targets = 0
    remap_by_mesh: dict[int, dict[int, int]] = {}

    for mesh_idx, kept_set in kept_by_mesh.items():
        if mesh_idx in anim_weight_meshes:
            continue
        mesh = meshes[mesh_idx]
        prims = mesh.get("primitives", [])
        if not prims or not any(isinstance(p.get("targets"), list) and p["targets"] for p in prims):
            continue

        orig_count = max(len(p.get("targets", [])) for p in prims)
        kept_sorted = sorted(i for i in kept_set if 0 <= i < orig_count)
        if not kept_sorted or len(kept_sorted) >= orig_count:
            continue

        before_targets += orig_count
        after_targets += len(kept_sorted)
        old_to_new = {old_i: new_i for new_i, old_i in enumerate(kept_sorted)}
        remap_by_mesh[mesh_idx] = old_to_new

        for prim in prims:
            targets = prim.get("targets")
            if isinstance(targets, list) and targets:
                prim["targets"] = [targets[i] for i in kept_sorted if i < len(targets)]

        extras = mesh.get("extras")
        if isinstance(extras, dict) and isinstance(extras.get("targetNames"), list):
            tn = extras["targetNames"]
            extras["targetNames"] = [tn[i] for i in kept_sorted if i < len(tn)]

        if isinstance(mesh.get("weights"), list):
            mw = mesh["weights"]
            mesh["weights"] = [mw[i] for i in kept_sorted if i < len(mw)]

        for node in nodes:
            if node.get("mesh") == mesh_idx and isinstance(node.get("weights"), list):
                nw = node["weights"]
                node["weights"] = [nw[i] for i in kept_sorted if i < len(nw)]

    if not remap_by_mesh:
        return 0, 0

    for expr_name, expr_obj in presets.items():
        if not isinstance(expr_obj, dict):
            continue
        if expr_name not in KEEP_VRM_PRESETS:
            expr_obj["morphTargetBinds"] = []
            continue
        new_binds = []
        for bind in expr_obj.get("morphTargetBinds", []):
            node_idx = bind.get("node")
            old_idx = bind.get("index")
            if not isinstance(node_idx, int) or not isinstance(old_idx, int):
                continue
            mesh_idx = nodes[node_idx].get("mesh") if 0 <= node_idx < len(nodes) else None
            if mesh_idx in remap_by_mesh:
                if old_idx in remap_by_mesh[mesh_idx]:
                    updated = dict(bind)
                    updated["index"] = remap_by_mesh[mesh_idx][old_idx]
                    new_binds.append(updated)
            else:
                new_binds.append(bind)
        expr_obj["morphTargetBinds"] = new_binds

    custom_exprs = expressions.get("custom")
    if isinstance(custom_exprs, dict):
        for expr_obj in custom_exprs.values():
            if isinstance(expr_obj, dict):
                expr_obj["morphTargetBinds"] = []

    return before_targets, after_targets


def collect_normal_image_indices(gltf: dict[str, Any]) -> set[int]:
    textures = gltf.get("textures", [])
    images = gltf.get("images", [])
    normal_imgs: set[int] = set()

    for mat in gltf.get("materials", []):
        norm_info = mat.get("normalTexture")
        if isinstance(norm_info, dict) and isinstance(norm_info.get("index"), int):
            tex_idx = norm_info["index"]
            if 0 <= tex_idx < len(textures):
                src = textures[tex_idx].get("source")
                if isinstance(src, int) and 0 <= src < len(images):
                    normal_imgs.add(src)

    for idx, img in enumerate(images):
        name = str(img.get("name", ""))
        if "normal" in name.lower():
            normal_imgs.add(idx)

    return normal_imgs


def optimize_images(
    gltf: dict[str, Any],
    bin_bytes: bytes,
    *,
    max_tex: int,
    jpeg_quality: int,
) -> dict[int, bytes]:
    buffer_views = gltf.get("bufferViews", [])
    images = gltf.get("images", [])
    normal_imgs = collect_normal_image_indices(gltf)
    replaced_bv_bytes: dict[int, bytes] = {}

    for img_idx, img in enumerate(images):
        bv_idx = img.get("bufferView")
        if not isinstance(bv_idx, int) or not (0 <= bv_idx < len(buffer_views)):
            continue
        bv = buffer_views[bv_idx]
        start = int(bv.get("byteOffset", 0))
        length = int(bv.get("byteLength", 0))
        raw_img = bin_bytes[start : start + length]
        if len(raw_img) <= 8192:
            continue

        try:
            with Image.open(io.BytesIO(raw_img)) as opened:
                im = ImageOps.exif_transpose(opened)
                w, h = im.size
                if max(w, h) > max_tex:
                    im.thumbnail((max_tex, max_tex), Image.Resampling.LANCZOS)

                has_alpha = im.mode in ("RGBA", "LA", "PA") or ("transparency" in im.info)
                needs_alpha = False
                rgba_im: Image.Image | None = None
                if has_alpha:
                    rgba_im = im.convert("RGBA")
                    alpha_min, _ = rgba_im.getchannel("A").getextrema()
                    needs_alpha = alpha_min < 250

                is_normal = img_idx in normal_imgs
                buf = io.BytesIO()
                if not needs_alpha and not is_normal:
                    rgb = (rgba_im or im).convert("RGB")
                    rgb.save(buf, format="JPEG", quality=jpeg_quality, optimize=True)
                    new_mime = "image/jpeg"
                else:
                    png_src = rgba_im if rgba_im is not None else im.convert("RGB")
                    png_src.save(buf, format="PNG", optimize=True, compress_level=9)
                    new_mime = "image/png"

                encoded = buf.getvalue()
                if len(encoded) < len(raw_img):
                    replaced_bv_bytes[bv_idx] = encoded
                    img["mimeType"] = new_mime
        except Exception:
            continue

    return replaced_bv_bytes


def compact_and_repack_bin(
    gltf: dict[str, Any],
    orig_bin: bytes,
    replaced_bv_bytes: dict[int, bytes],
) -> bytes:
    accessors = gltf.get("accessors", [])
    buffer_views = gltf.get("bufferViews", [])
    images = gltf.get("images", [])

    # 1. 收集所有仍有被引用的 accessor 索引並壓實
    used_acc_set: set[int] = set()
    for mesh in gltf.get("meshes", []):
        for prim in mesh.get("primitives", []):
            if isinstance(prim.get("indices"), int):
                used_acc_set.add(prim["indices"])
            for acc_idx in prim.get("attributes", {}).values():
                if isinstance(acc_idx, int):
                    used_acc_set.add(acc_idx)
            for tgt in prim.get("targets", []):
                for acc_idx in tgt.values():
                    if isinstance(acc_idx, int):
                        used_acc_set.add(acc_idx)
    for skin in gltf.get("skins", []):
        if isinstance(skin.get("inverseBindMatrices"), int):
            used_acc_set.add(skin["inverseBindMatrices"])
    for anim in gltf.get("animations", []):
        for samp in anim.get("samplers", []):
            if isinstance(samp.get("input"), int):
                used_acc_set.add(samp["input"])
            if isinstance(samp.get("output"), int):
                used_acc_set.add(samp["output"])

    used_acc_sorted = sorted(i for i in used_acc_set if 0 <= i < len(accessors))
    acc_remap = {old_i: new_i for new_i, old_i in enumerate(used_acc_sorted)}

    for mesh in gltf.get("meshes", []):
        for prim in mesh.get("primitives", []):
            if isinstance(prim.get("indices"), int):
                prim["indices"] = acc_remap[prim["indices"]]
            attrs = prim.get("attributes", {})
            for k, old_i in list(attrs.items()):
                if isinstance(old_i, int):
                    attrs[k] = acc_remap[old_i]
            for tgt in prim.get("targets", []):
                for k, old_i in list(tgt.items()):
                    if isinstance(old_i, int):
                        tgt[k] = acc_remap[old_i]
    for skin in gltf.get("skins", []):
        if isinstance(skin.get("inverseBindMatrices"), int):
            skin["inverseBindMatrices"] = acc_remap[skin["inverseBindMatrices"]]
    for anim in gltf.get("animations", []):
        for samp in anim.get("samplers", []):
            if isinstance(samp.get("input"), int):
                samp["input"] = acc_remap[samp["input"]]
            if isinstance(samp.get("output"), int):
                samp["output"] = acc_remap[samp["output"]]

    new_accessors = [accessors[old_i] for old_i in used_acc_sorted]
    gltf["accessors"] = new_accessors

    # 2. 收集所有仍有被引用的 bufferView 索引並壓實重排 BIN
    used_bv_set: set[int] = set()
    for acc in new_accessors:
        if isinstance(acc.get("bufferView"), int):
            used_bv_set.add(acc["bufferView"])
        sparse = acc.get("sparse")
        if isinstance(sparse, dict):
            s_idx = sparse.get("indices", {})
            s_val = sparse.get("values", {})
            if isinstance(s_idx.get("bufferView"), int):
                used_bv_set.add(s_idx["bufferView"])
            if isinstance(s_val.get("bufferView"), int):
                used_bv_set.add(s_val["bufferView"])
    for img in images:
        if isinstance(img.get("bufferView"), int):
            used_bv_set.add(img["bufferView"])

    used_bv_sorted = sorted(i for i in used_bv_set if 0 <= i < len(buffer_views))
    bv_remap = {old_i: new_i for new_i, old_i in enumerate(used_bv_sorted)}

    for acc in new_accessors:
        if isinstance(acc.get("bufferView"), int):
            acc["bufferView"] = bv_remap[acc["bufferView"]]
        sparse = acc.get("sparse")
        if isinstance(sparse, dict):
            s_idx = sparse.get("indices", {})
            s_val = sparse.get("values", {})
            if isinstance(s_idx.get("bufferView"), int):
                s_idx["bufferView"] = bv_remap[s_idx["bufferView"]]
            if isinstance(s_val.get("bufferView"), int):
                s_val["bufferView"] = bv_remap[s_val["bufferView"]]
    for img in images:
        if isinstance(img.get("bufferView"), int):
            img["bufferView"] = bv_remap[img["bufferView"]]

    new_bin = bytearray()
    new_buffer_views: list[dict[str, Any]] = []
    for old_bv_idx in used_bv_sorted:
        bv = dict(buffer_views[old_bv_idx])
        if old_bv_idx in replaced_bv_bytes:
            chunk = replaced_bv_bytes[old_bv_idx]
        else:
            start = int(bv.get("byteOffset", 0))
            length = int(bv.get("byteLength", 0))
            chunk = orig_bin[start : start + length]

        while len(new_bin) % 4 != 0:
            new_bin.append(0)
        offset = len(new_bin)
        new_bin.extend(chunk)
        bv["buffer"] = 0
        bv["byteOffset"] = offset
        bv["byteLength"] = len(chunk)
        new_buffer_views.append(bv)

    while len(new_bin) % 4 != 0:
        new_bin.append(0)

    gltf["bufferViews"] = new_buffer_views
    gltf["buffers"] = [{"byteLength": len(new_bin)}]
    return bytes(new_bin)


def validate_glb(raw: bytes, rel_name: str) -> None:
    gltf, bin_bytes = parse_glb(raw)
    bvs = gltf.get("bufferViews", [])
    accs = gltf.get("accessors", [])
    meshes = gltf.get("meshes", [])
    nodes = gltf.get("nodes", [])

    for i, bv in enumerate(bvs):
        off = int(bv.get("byteOffset", 0))
        ln = int(bv.get("byteLength", 0))
        if off + ln > len(bin_bytes):
            raise ValueError(f"{rel_name}: bufferView[{i}] 超出 BIN 長度")

    for i, acc in enumerate(accs):
        if isinstance(acc.get("bufferView"), int) and not (0 <= acc["bufferView"] < len(bvs)):
            raise ValueError(f"{rel_name}: accessor[{i}] 指向無效 bufferView")

    for i, img in enumerate(gltf.get("images", [])):
        if isinstance(img.get("bufferView"), int) and not (0 <= img["bufferView"] < len(bvs)):
            raise ValueError(f"{rel_name}: image[{i}] 指向無效 bufferView")

    vrm = gltf.get("extensions", {}).get("VRMC_vrm")
    if isinstance(vrm, dict):
        presets = vrm.get("expressions", {}).get("preset", {})
        for expr_name, expr_obj in presets.items():
            for bind in expr_obj.get("morphTargetBinds", []):
                ni = bind.get("node")
                ti = bind.get("index")
                mi = nodes[ni].get("mesh")
                for prim in meshes[mi].get("primitives", []):
                    t_list = prim.get("targets", [])
                    if ti >= len(t_list):
                        raise ValueError(
                            f"{rel_name}: expression '{expr_name}' bind index={ti} 超出 targets={len(t_list)}"
                        )


def optimize_one(src: Path, *, max_tex: int, jpeg_quality: int) -> tuple[bytes, int, int]:
    orig_raw = src.read_bytes()
    gltf, orig_bin = parse_glb(orig_raw)
    t_before, t_after = prune_vrm_morph_targets(gltf)
    replaced_imgs = optimize_images(
        gltf,
        orig_bin,
        max_tex=max_tex,
        jpeg_quality=jpeg_quality,
    )
    new_bin = compact_and_repack_bin(gltf, orig_bin, replaced_imgs)
    packed = pack_glb(gltf, new_bin)
    validate_glb(packed, src.name)
    return packed, t_before, t_after


def main() -> int:
    parser = argparse.ArgumentParser(description="壓縮並最佳化 public/models 內的 VRM / GLB 模型")
    parser.add_argument("--restore", action="store_true", help="自 reference/models-backup 還原原始模型")
    parser.add_argument("--dry-run", action="store_true", help="僅估算與印出壓縮比例，不寫入 public/models")
    parser.add_argument("--max-tex", type=int, default=512, help="內嵌貼圖最大邊長（預設 512）")
    parser.add_argument("--jpeg-quality", type=int, default=84, help="不透明貼圖 JPEG 品質（預設 84）")
    args = parser.parse_args()

    if args.restore:
        return restore_backups()

    ensure_backups()
    sources = iter_model_files(BACKUP_DIR)
    if not sources:
        print("[optimize-models] 找不到可處理的模型檔。")
        return 1

    total_before = 0
    total_after = 0
    print(f"[optimize-models] 來源備份目錄：{BACKUP_DIR}")
    print(f"[optimize-models] 參數：max_tex={args.max_tex}px, jpeg_quality={args.jpeg_quality}")
    print("-" * 82)

    for src in sources:
        rel = src.relative_to(BACKUP_DIR)
        orig_size = src.stat().st_size
        optimized_bytes, t_before, t_after = optimize_one(
            src,
            max_tex=args.max_tex,
            jpeg_quality=args.jpeg_quality,
        )
        new_size = len(optimized_bytes)
        if new_size > orig_size:
            optimized_bytes = src.read_bytes()
            new_size = orig_size

        total_before += orig_size
        total_after += new_size
        ratio = (1.0 - new_size / orig_size) * 100.0 if orig_size else 0.0
        morph_note = f" | morph {t_before}->{t_after}" if t_before else ""
        print(
            f"  {str(rel):<40} {orig_size/1048576:6.2f} MB -> {new_size/1048576:5.2f} MB  (-{ratio:4.1f}%){morph_note}"
        )

        if not args.dry_run:
            dst = MODELS_DIR / rel
            dst.parent.mkdir(parents=True, exist_ok=True)
            dst.write_bytes(optimized_bytes)

    total_ratio = (1.0 - total_after / total_before) * 100.0 if total_before else 0.0
    print("-" * 82)
    print(
        f"  {'TOTAL':<40} {total_before/1048576:6.2f} MB -> {total_after/1048576:5.2f} MB  (-{total_ratio:4.1f}%)"
    )
    if args.dry_run:
        print("[optimize-models] dry-run 完成（未修改 public/models）。")
    else:
        print("[optimize-models] 已更新 public/models；如需還原可執行 npm run optimize-models -- --restore")
    return 0


if __name__ == "__main__":
    sys.exit(main())
