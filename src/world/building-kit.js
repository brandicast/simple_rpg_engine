/**
 * 建築與景觀共用工具箱：多面材質方塊、四坡屋頂、窗牆貼圖、招牌文字、卡通樹
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { scene } from '../core/engine.js';
import { circC, polyC } from '../core/collision.js';
import {
  BOX,
  GRAD,
  SPH,
  basic,
  block,
  canvasTex,
  hText,
  mk,
  outline,
  plane,
  toon,
  toonMapped,
} from '../render/kit.js';

export const ROOFTOP = toon('#c4c7c0');
export const winMat = basic({ color: '#5c7686' });

export function faceBox(x0, x1, y0, y1, z0, z1, base, faces = {}, out = 0, parent = null) {
  const baseMat = typeof base === 'string' ? toon(base) : base;
  const mats = ['px', 'nx', 'py', 'ny', 'pz', 'nz'].map((k) => {
    const f = faces[k];
    if (!f) return baseMat;
    return typeof f === 'string' ? toon(f) : f;
  });
  const sx = x1 - x0;
  const sy = y1 - y0;
  const sz = z1 - z0;
  const m = new THREE.Mesh(BOX, mats);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  m.receiveShadow = true;
  (parent || scene).add(m);
  if (out) {
    const o = outline(m, 0);
    o.scale.set(1 + (2 * out) / sx, 1 + (2 * out) / sy, 1 + (2 * out) / sz);
  }
  return m;
}

export function hipRoof(L, W, H, ridge) {
  const r = ridge !== undefined ? ridge : Math.max(0.01, (L - W) / 2);
  const a = [-L / 2, 0, -W / 2];
  const b = [L / 2, 0, -W / 2];
  const c = [L / 2, 0, W / 2];
  const d = [-L / 2, 0, W / 2];
  const e = [-r, H, 0];
  const f = [r, H, 0];
  const v = [].concat(d, c, f, d, f, e, b, a, e, b, e, f, c, b, f, a, d, e);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}

const _wallTex = {};
const _wallMat = {};

export function windowWall(
  { style = 'grid', wall = '#ecebe6', glass = '#9fb3bd', frame = '#f4f4ee', sill = '#d6d2c8' } = {},
  rx = 1,
  ry = 1
) {
  const key = [style, wall, glass, frame, sill].join('|');
  const matKey = `${key}|${rx}x${ry}`;
  if (_wallMat[matKey]) return _wallMat[matKey];

  if (!_wallTex[key]) {
    _wallTex[key] = canvasTex(
      128,
      128,
      (g, w, h) => {
        g.fillStyle = wall;
        g.fillRect(0, 0, w, h);
        g.fillStyle = sill;
        g.fillRect(0, h - 10, w, 6);
        const win = (x, y, ww, hh, mull) => {
          g.fillStyle = frame;
          g.fillRect(x - 4, y - 4, ww + 8, hh + 8);
          g.fillStyle = glass;
          g.fillRect(x, y, ww, hh);
          g.fillStyle = 'rgba(255,255,255,0.25)';
          g.fillRect(x, y, ww, Math.max(6, hh * 0.22));
          g.fillStyle = frame;
          for (let k = 1; k < mull; k++) {
            g.fillRect(x + (ww * k) / mull - 2, y, 4, hh);
          }
        };
        if (style === 'band') win(0, 34, w, 54, 4);
        else if (style === 'strip') {
          win(22, 20, 24, 86, 1);
          win(82, 20, 24, 86, 1);
        } else {
          win(20, 30, 88, 64, 2);
        }
      },
      [1, 1]
    );
  }
  const t = _wallTex[key].clone();
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return (_wallMat[matKey] = toonMapped(t));
}

export function windowBlock(x0, x1, y0, y1, z0, z1, wallOpt, bay = 3.6, floors = 1, out = 0.05, parent = null) {
  const rxX = Math.max(1, Math.round((x1 - x0) / bay));
  const rxZ = Math.max(1, Math.round((z1 - z0) / bay));
  const fx = windowWall(wallOpt, rxX, floors);
  const fz = windowWall(wallOpt, rxZ, floors);
  return faceBox(x0, x1, y0, y1, z0, z1, ROOFTOP, { px: fz, nx: fz, pz: fx, nz: fx }, out, parent);
}

export function nameSign(
  text,
  x,
  y,
  z,
  facing = '+z',
  {
    w = Math.max(1.8, text.length * 0.72),
    h = 0.78,
    color = '#3b3328',
    font = '"Noto Serif TC", "Songti TC", serif',
    plate = '#f4f0e4',
    parent = null,
  } = {}
) {
  const cw = Math.max(128, 112 * text.length);
  const tex = canvasTex(cw + 64, 150, (g, W, H) => {
    if (plate) {
      g.fillStyle = plate;
      g.fillRect(0, 0, W, H);
      g.strokeStyle = '#2a2c4a';
      g.lineWidth = 8;
      g.strokeRect(4, 4, W - 8, H - 8);
    }
    g.font = `900 84px ${font}`;
    g.textBaseline = 'middle';
    g.fillStyle = color;
    g.shadowColor = 'rgba(0,0,0,0.22)';
    g.shadowOffsetY = 2;
    const chars = [...text];
    const step = cw / chars.length;
    chars.forEach((c, i) => {
      const m = g.measureText(c).width;
      g.fillText(c, 32 + step * (i + 0.5) - m / 2, H / 2 + 3);
    });
  });
  const ry =
    {
      s: 0,
      n: Math.PI,
      e: Math.PI / 2,
      w: -Math.PI / 2,
      '+z': 0,
      '-z': Math.PI,
      '+x': Math.PI / 2,
      '-x': -Math.PI / 2,
    }[String(facing || 's').toLowerCase()] ?? 0;
  const m = plane(w, h, basic({ map: tex, transparent: !plate }), x, y, z, 0, ry, parent);
  m.renderOrder = 1;
  return m;
}

const TRUNK_GEO = new THREE.CylinderGeometry(0.20, 0.34, 2.5, 10);

function makeFluffyCanopyGeo(puffs, centerY = 2.9) {
  const geos = puffs.map(([px, py, pz, sx, sy, sz]) => {
    const g = new THREE.SphereGeometry(1, 10, 8);
    g.scale(sx, sy, sz);
    g.translate(px, py, pz);
    return g;
  });
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();

  // 徑向法線：讓多團樹冠在卡通光照下融合成整片蓬鬆手繪樹叢
  const pos = merged.attributes.position;
  const norm = merged.attributes.normal;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.set(pos.getX(i), pos.getY(i) - centerY, pos.getZ(i)).normalize();
    norm.setXYZ(i, v.x, v.y, v.z);
  }
  norm.needsUpdate = true;
  return merged;
}

const CANOPY_LOWER_GEO = makeFluffyCanopyGeo([
  [0, 3.05, 0, 1.52, 1.24, 1.52],
  [0.95, 2.78, 0.48, 1.05, 0.90, 1.02],
  [-0.86, 2.86, -0.45, 1.02, 0.88, 1.02],
]);
const CANOPY_UPPER_GEO = makeFluffyCanopyGeo([
  [0.12, 3.68, 0.14, 1.18, 0.96, 1.14],
  [-0.48, 3.45, 0.56, 0.92, 0.80, 0.90],
]);

let sharedLeafMats = null;
function getSharedLeafMaterials() {
  if (!sharedLeafMats) {
    const leafTex = canvasTex(
      128,
      128,
      (g, w, h) => {
        g.fillStyle = '#ffffff';
        g.fillRect(0, 0, w, h);
        let seed = 7319;
        const rand = () => {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          return seed / 4294967296;
        };
        for (let i = 0; i < 64; i++) {
          const cx = rand() * w;
          const cy = rand() * h;
          const r = 7 + rand() * 11;
          g.fillStyle = i % 3 === 0 ? 'rgba(255, 255, 210, 0.18)' : 'rgba(28, 74, 42, 0.16)';
          g.beginPath();
          g.arc(cx, cy, r, 0, Math.PI * 2);
          g.fill();
        }
      },
      [2, 2]
    );
    sharedLeafMats = {
      lower: toonMapped(leafTex, { color: '#47964a' }),
      upper: toonMapped(leafTex, { color: '#68c256' }),
    };
  }
  return sharedLeafMats;
}

export function toonTree(x, z, scale = 1, parent = null) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);

  const trunk = mk(TRUNK_GEO, '#7a5a43', 0, 1.25, 0, { out: 0.04, parent: g });
  trunk.name = 'tree-trunk';

  const mats = getSharedLeafMaterials();
  mk(CANOPY_LOWER_GEO, mats.lower, 0, 0, 0, { out: 0.06, parent: g });
  mk(CANOPY_UPPER_GEO, mats.upper, 0, 0, 0, { out: 0.05, parent: g });

  (parent || scene).add(g);
  circC(x, z, 0.36 * scale);
  return g;
}

/**
 * 依多邊形／折線邊界建造低矮圍牆＋欄杆＋導向牆體碰撞（自動於校門座標留空通行）
 */
export function buildPerimeterWall(
  points,
  {
    closed = true,
    wallH = 1.05,
    railH = 1.75,
    wallColor = '#e6dcc8',
    capColor = '#c77563',
    railColor = '#2f6f4f',
    postColor = '#232a4d',
    gates = [],
    thickness = 0.42,
    postSpacing = 6,
    parent = null,
  } = {}
) {
  if (!Array.isArray(points) || points.length < 2) return null;
  const wallGroup = new THREE.Group();
  const count = closed ? points.length : points.length - 1;

  for (let i = 0; i < count; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const edgeLen = Math.hypot(dx, dz);
    if (edgeLen < 0.8) continue;

    const ux = dx / edgeLen;
    const uz = dz / edgeLen;
    let spans = [[0, 1]];

    for (const gate of gates) {
      const gx = gate.x;
      const gz = gate.z;
      const gr = gate.radius ?? 4;
      const vx = gx - a[0];
      const vz = gz - a[1];
      const proj = vx * ux + vz * uz;
      const perpSq = vx * vx + vz * vz - proj * proj;
      if (perpSq >= gr * gr) continue;
      const halfChord = Math.sqrt(Math.max(0, gr * gr - Math.max(0, perpSq)));
      const c0 = Math.max(0, (proj - halfChord) / edgeLen);
      const c1 = Math.min(1, (proj + halfChord) / edgeLen);
      if (c1 <= c0) continue;

      const nextSpans = [];
      for (const [s0, s1] of spans) {
        if (c1 <= s0 || c0 >= s1) {
          nextSpans.push([s0, s1]);
        } else {
          if (c0 > s0) nextSpans.push([s0, c0]);
          if (c1 < s1) nextSpans.push([c1, s1]);
        }
      }
      spans = nextSpans;
    }

    const ry = Math.atan2(dx, dz);
    const nx = -uz * (thickness * 0.5);
    const nz = ux * (thickness * 0.5);

    for (const [s0, s1] of spans) {
      const segLen = (s1 - s0) * edgeLen;
      if (segLen < 0.8) continue;
      const x0 = a[0] + dx * s0;
      const z0 = a[1] + dz * s0;
      const x1 = a[0] + dx * s1;
      const z1 = a[1] + dz * s1;
      const mx = (x0 + x1) * 0.5;
      const mz = (z0 + z1) * 0.5;

      const sg = new THREE.Group();
      sg.position.set(mx, 0, mz);
      sg.rotation.y = ry;
      wallGroup.add(sg);

      block(0, wallH * 0.5, 0, thickness, wallH, segLen, wallColor, 0.015, sg);
      block(0, wallH + 0.05, 0, thickness + 0.08, 0.1, segLen + 0.04, capColor, 0.012, sg);

      if (railH > wallH + 0.12) {
        block(0, railH, 0, 0.1, 0.08, segLen, railColor, 0.01, sg);
        block(0, (wallH + railH) * 0.52, 0, 0.08, 0.06, segLen, railColor, 0, sg);
        const postH = railH - wallH + 0.08;
        const postY = wallH + postH * 0.5;
        const postCount = Math.max(2, Math.round(segLen / postSpacing) + 1);
        for (let p = 0; p < postCount; p++) {
          const t = p / (postCount - 1) - 0.5;
          const lz = t * Math.max(0.2, segLen - 0.24);
          block(0, postY, lz, 0.12, postH, 0.12, postColor, 0.01, sg);
        }
      }

      polyC([
        [x0 - nx, z0 - nz],
        [x0 + nx, z0 + nz],
        [x1 + nx, z1 + nz],
        [x1 - nx, z1 - nz],
      ]);
    }
  }

  (parent || scene).add(wallGroup);
  return wallGroup;
}

export { hText };
