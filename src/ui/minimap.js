/**
 * 左下角小地圖元件：支援視角旋轉、滑鼠拖曳平移俯視（台北五大生活圈 + 「尚未建模」指示）、多段縮放與台灣全島切換
 */
import { state } from '../core/state.js';
import { isAutoLandscapeActive, mapClientDeltaToStage } from '../core/fullscreen.js';
import { getMainScene } from '../world/registry.js';
import { MRT_LINES, getActiveMrtStations } from '../world/scene/data/taipei-mrt.js';
import { ZONES_MANIFEST, findZoneAtPoint } from '../world/scene/data/zones-manifest.js';
import { TAIWAN_LANDMARKS, TAIWAN_WORLD_OUTLINE } from '../world/scene/data/taiwan-outline.js';

const ZOOM_LEVELS = [
  { label: '近', span: 180 },
  { label: '中', span: 560 },
  { label: '廣', span: 2000 },
  { label: '跨縣', span: 6500 },
];

const BRAND_DOT_COLORS = {
  '7-eleven': '#f47920',
  familymart: '#009944',
  hilife: '#d71920',
  okmart: '#e50012',
  other: '#1f3c8f',
};

export function createMiniMap(parentEl) {
  const card = document.createElement('div');
  card.className = 'hud-card hud-minimap-card';

  const header = document.createElement('div');
  header.className = 'minimap-header';

  const titleEl = document.createElement('span');
  titleEl.textContent = '台北街道圖';

  const controls = document.createElement('div');
  controls.className = 'minimap-controls';

  const centerBtn = document.createElement('button');
  centerBtn.className = 'hud-btn';
  centerBtn.id = 'btn-minimap-center';
  centerBtn.textContent = '回主角';
  centerBtn.style.display = 'none';

  const zoomBtn = document.createElement('button');
  zoomBtn.className = 'hud-btn';
  zoomBtn.id = 'btn-minimap-zoom';
  zoomBtn.textContent = '近';

  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'hud-btn';
  toggleBtn.id = 'btn-minimap-mode';
  toggleBtn.textContent = '台灣';

  controls.append(centerBtn, zoomBtn, toggleBtn);
  header.append(titleEl, controls);

  const canvas = document.createElement('canvas');
  canvas.width = 200;
  canvas.height = 200;
  canvas.className = 'minimap-canvas';
  canvas.id = 'minimap-canvas';
  canvas.title = '拖曳可俯視其他區域；滾輪可調整比例';

  card.append(header, canvas);
  parentEl.appendChild(card);

  const ctx = canvas.getContext('2d');
  let panOffsetX = 0;
  let panOffsetZ = 0;
  let zoomIdx = 0;
  let isDragging = false;
  let lastClientX = 0;
  let lastClientY = 0;

  centerBtn.addEventListener('click', () => {
    panOffsetX = 0;
    panOffsetZ = 0;
  });

  zoomBtn.addEventListener('click', () => {
    zoomIdx = (zoomIdx + 1) % ZOOM_LEVELS.length;
    zoomBtn.textContent = ZOOM_LEVELS[zoomIdx].label;
  });

  toggleBtn.addEventListener('click', () => {
    state.miniMapMode = state.miniMapMode === 'taipei' ? 'taiwan' : 'taipei';
  });

  function applyDragDelta(dxCss, dyCss) {
    const rect = canvas.getBoundingClientRect();
    const rotated = isAutoLandscapeActive();
    const cssW = Math.max(1, rotated ? rect.height : rect.width);
    const dx = dxCss * (canvas.width / cssW);
    const dy = dyCss * (canvas.width / cssW);
    const span = ZOOM_LEVELS[zoomIdx].span;
    const scale = canvas.width / (span * 2);
    const camYaw = state.camera.yaw;
    const cosY = Math.cos(camYaw);
    const sinY = Math.sin(camYaw);

    panOffsetX += -(dx * cosY + dy * sinY) / scale;
    panOffsetZ += (dx * sinY - dy * cosY) / scale;

    const minX = -6200;
    const maxX = 8200;
    const minZ = -4200;
    const maxZ = 35000;
    const vx = Math.max(minX, Math.min(maxX, state.player.x + panOffsetX));
    const vz = Math.max(minZ, Math.min(maxZ, state.player.z + panOffsetZ));
    panOffsetX = vx - state.player.x;
    panOffsetZ = vz - state.player.z;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (state.miniMapMode !== 'taipei') return;
    e.stopPropagation();
    isDragging = true;
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    canvas.classList.add('dragging');
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDragging || state.miniMapMode !== 'taipei') return;
    e.stopPropagation();
    const rawDx = e.clientX - lastClientX;
    const rawDy = e.clientY - lastClientY;
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    const { dx, dy } = mapClientDeltaToStage(rawDx, rawDy);
    applyDragDelta(dx, dy);
  });

  const endDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    canvas.classList.remove('dragging');
    if (e.pointerId != null) {
      try {
        canvas.releasePointerCapture?.(e.pointerId);
      } catch {
        // 忽略已自動釋放的指標
      }
    }
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  canvas.addEventListener(
    'wheel',
    (e) => {
      if (state.miniMapMode !== 'taipei') return;
      e.preventDefault();
      e.stopPropagation();
      if (e.deltaY > 0) zoomIdx = Math.min(ZOOM_LEVELS.length - 1, zoomIdx + 1);
      else if (e.deltaY < 0) zoomIdx = Math.max(0, zoomIdx - 1);
      zoomBtn.textContent = ZOOM_LEVELS[zoomIdx].label;
    },
    { passive: false }
  );

  function drawTaipei() {
    const mainScene = getMainScene();
    const px = state.player.x;
    const pz = state.player.z;
    const vx = px + panOffsetX;
    const vz = pz + panOffsetZ;
    const isPanned = Math.hypot(panOffsetX, panOffsetZ) > 2;

    const W = canvas.width;
    const H = canvas.height;
    const camYaw = state.camera.yaw;
    const span = ZOOM_LEVELS[zoomIdx].span;
    const cullSpan = span * 1.48;
    const scale = W / (span * 2);

    const cosY = Math.cos(camYaw);
    const sinY = Math.sin(camYaw);
    const relScreen = (wx, wz) => {
      const dx = (wx - vx) * scale;
      const dz = (wz - vz) * scale;
      return [W / 2 + dx * cosY - dz * sinY, H / 2 + dx * sinY + dz * cosY];
    };

    // 底圖代表台北盆地未建置地區（淺灰米色＋斜紋）
    ctx.fillStyle = '#d4d0c6';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(92, 99, 114, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let d = -W; d < W + H; d += 12) {
      ctx.moveTo(d, 0);
      ctx.lineTo(d - H, H);
    }
    ctx.stroke();

    const loadedList = mainScene?.getLoadedZones?.() || [];
    const loadedById = new Map(loadedList.map((z) => [z.id, z]));

    // 旋轉圖層：已建模區邊界框、未載入區塊預覽、已載入道路/公園/建物/超商
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(camYaw);

    const lx = (wx) => (wx - vx) * scale;
    const ly = (wz) => (wz - vz) * scale;

    for (const meta of ZONES_MANIFEST) {
      const [bx0, bx1, bz0, bz1] = meta.bbox;
      if (bx1 < vx - cullSpan || bx0 > vx + cullSpan || bz1 < vz - cullSpan || bz0 > vz + cullSpan) {
        continue;
      }
      const rx = lx(bx0);
      const ry = ly(bz0);
      const rw = (bx1 - bx0) * scale;
      const rh = (bz1 - bz0) * scale;
      const entry = loadedById.get(meta.id);

      if (entry?.data) {
        ctx.fillStyle = '#e7e2d6';
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeStyle = '#2f6f4f';
        ctx.lineWidth = 1.3;
        ctx.strokeRect(rx, ry, rw, rh);

        const zd = entry.data;
        for (const wood of zd.woods || []) {
          const [x0, x1, z0, z1] = wood.bbox;
          if (x1 < vx - cullSpan || x0 > vx + cullSpan || z1 < vz - cullSpan || z0 > vz + cullSpan) continue;
          ctx.fillStyle = '#7bb35a';
          ctx.beginPath();
          wood.polygon.forEach(([x, z], i) => {
            if (i === 0) ctx.moveTo(lx(x), ly(z));
            else ctx.lineTo(lx(x), ly(z));
          });
          ctx.closePath();
          ctx.fill();
        }

        for (const park of zd.parks || []) {
          const [x0, x1, z0, z1] = park.bbox;
          if (x1 < vx - cullSpan || x0 > vx + cullSpan || z1 < vz - cullSpan || z0 > vz + cullSpan) continue;
          ctx.fillStyle = park.isSpawnPark ? '#7cc458' : '#9ed478';
          ctx.beginPath();
          park.polygon.forEach(([x, z], i) => {
            if (i === 0) ctx.moveTo(lx(x), ly(z));
            else ctx.lineTo(lx(x), ly(z));
          });
          ctx.closePath();
          ctx.fill();
        }

        for (const ww of zd.waterways || []) {
          ctx.strokeStyle = '#58b4e3';
          ctx.lineWidth = Math.max(1.4, (ww.width || 4) * scale);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ww.points.forEach(([x, z], i) => {
            if (i === 0) ctx.moveTo(lx(x), ly(z));
            else ctx.lineTo(lx(x), ly(z));
          });
          ctx.stroke();
        }

        for (const road of zd.roads || []) {
          ctx.strokeStyle = road.width >= 9 ? '#5b6270' : '#858d99';
          ctx.lineWidth = Math.max(0.8, road.width * scale);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          road.points.forEach(([x, z], i) => {
            if (i === 0) ctx.moveTo(lx(x), ly(z));
            else ctx.lineTo(lx(x), ly(z));
          });
          ctx.stroke();
        }

        if (span <= 700) {
          ctx.fillStyle = '#d3c9b8';
          ctx.strokeStyle = '#928b7f';
          ctx.lineWidth = 0.6;
          for (const b of zd.buildings || []) {
            const [x0, x1, z0, z1] = b.bbox;
            if (x1 < vx - cullSpan || x0 > vx + cullSpan || z1 < vz - cullSpan || z0 > vz + cullSpan) continue;
            ctx.beginPath();
            b.polygon.forEach(([x, z], i) => {
              if (i === 0) ctx.moveTo(lx(x), ly(z));
              else ctx.lineTo(lx(x), ly(z));
            });
            ctx.closePath();
            ctx.fill();
            if (span <= 240) ctx.stroke();
          }
        }

        for (const cs of zd.convenienceStores || []) {
          if (Math.hypot(cs.x - vx, cs.z - vz) > cullSpan) continue;
          ctx.fillStyle = BRAND_DOT_COLORS[cs.brand] || '#1f3c8f';
          ctx.beginPath();
          ctx.arc(lx(cs.x), ly(cs.z), span <= 240 ? 2.4 : 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // 已規劃但尚未靠近載入的分區：虛線標註為可前往之已建模區
        ctx.fillStyle = '#ece5d6';
        ctx.fillRect(rx, ry, rw, rh);
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = '#5c7686';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(rx, ry, rw, rh);
        ctx.restore();
      }
    }

    if (Math.abs(vx) <= cullSpan && Math.abs(vz) <= cullSpan) {
      ctx.fillStyle = '#2f6f4f';
      ctx.beginPath();
      ctx.arc(lx(0), ly(0), 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 螢幕正向標籤層
    if (span <= 420) {
      ctx.font = '700 9px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#232a4d';
      for (const entry of loadedList) {
        for (const lbl of entry.data?.streetLabels || []) {
          if (Math.hypot(lbl.x - vx, lbl.z - vz) > cullSpan) continue;
          const [sx, sy] = relScreen(lbl.x, lbl.z);
          if (sx < 8 || sx > W - 8 || sy < 10 || sy > H - 8) continue;
          ctx.fillText(lbl.name, sx, sy);
        }
      }
    }

    // 顯示區域名稱標籤（廣域縮放或未載入區一目了然）
    ctx.font = '900 10px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    for (const meta of ZONES_MANIFEST) {
      const loaded = loadedById.has(meta.id);
      if (loaded && span < 450) continue;
      const [sx, sy] = relScreen(meta.center[0], meta.center[1]);
      if (sx < 14 || sx > W - 14 || sy < 14 || sy > H - 14) continue;
      const tag = loaded ? meta.shortName : `${meta.shortName}(未載入)`;
      const tw = ctx.measureText(tag).width + 10;
      ctx.fillStyle = loaded ? 'rgba(47, 111, 79, 0.9)' : 'rgba(92, 118, 134, 0.88)';
      ctx.fillRect(sx - tw / 2, sy - 8, tw, 16);
      ctx.fillStyle = '#ffffff';
      ctx.textBaseline = 'middle';
      ctx.fillText(tag, sx, sy);
    }
    ctx.textBaseline = 'alphabetic';

    // 捷運站圖標
    for (const st of getActiveMrtStations()) {
      const [sx0, sz0] = st.pos;
      if (Math.hypot(sx0 - vx, sz0 - vz) > cullSpan) continue;
      const [mx, my] = relScreen(sx0, sz0);
      if (mx < 6 || mx > W - 6 || my < 6 || my > H - 6) continue;
      const lineColor = MRT_LINES[st.lines[0]]?.color || '#0070bd';
      ctx.fillStyle = lineColor;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(mx, my, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = st.lines[0] === 'O' || st.lines[0] === 'Y' ? '#232a4d' : '#ffffff';
      ctx.font = '900 7px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('M', mx, my + 0.5);
    }
    ctx.textBaseline = 'alphabetic';

    // 主角與視角扇形（拖曳離開主角時亦保留在正確相對座標）
    const [psx, psy] = relScreen(px, pz);
    if (psx >= -14 && psx <= W + 14 && psy >= -14 && psy <= H + 14) {
      ctx.fillStyle = 'rgba(47, 196, 174, 0.18)';
      ctx.beginPath();
      ctx.moveTo(psx, psy);
      ctx.arc(psx, psy, Math.max(14, 26 * (180 / span)), -Math.PI / 2 - 0.42, -Math.PI / 2 + 0.42);
      ctx.closePath();
      ctx.fill();

      ctx.save();
      ctx.translate(psx, psy);
      ctx.rotate(camYaw - state.player.yaw + Math.PI);
      ctx.fillStyle = '#d8433f';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -6.5);
      ctx.lineTo(4.8, 5);
      ctx.lineTo(0, 2.5);
      ctx.lineTo(-4.8, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 拖曳俯視準心
    if (isPanned) {
      ctx.strokeStyle = '#232a4d';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 6, H / 2);
      ctx.lineTo(W / 2 + 6, H / 2);
      ctx.moveTo(W / 2, H / 2 - 6);
      ctx.lineTo(W / 2, H / 2 + 6);
      ctx.stroke();
    }

    // 判斷目前視窗中心是否位於已建模區域，若否則明確顯示「尚未建模」
    const centerZone = findZoneAtPoint(vx, vz, 0);
    if (!centerZone) {
      const boxW = 128;
      const boxH = 38;
      const bx = W / 2 - boxW / 2;
      const by = H - boxH - 10;
      ctx.fillStyle = 'rgba(42, 44, 74, 0.86)';
      ctx.fillRect(bx, by, boxW, boxH);
      ctx.strokeStyle = '#fffaef';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(bx, by, boxW, boxH);
      ctx.fillStyle = '#ffd166';
      ctx.font = '900 13px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('尚未建模', W / 2, by + 13);
      ctx.fillStyle = '#eef2f7';
      ctx.font = '700 9px "Noto Sans TC", sans-serif';
      ctx.fillText('拖曳或縮放至標記生活圈', W / 2, by + 28);
      ctx.textBaseline = 'alphabetic';
      titleEl.textContent = '尚未建模區域';
    } else {
      titleEl.textContent = isPanned
        ? `${centerZone.shortName}俯視`
        : `${centerZone.shortName}街道`;
    }

    centerBtn.style.display = isPanned ? 'inline-block' : 'none';
    zoomBtn.style.display = 'inline-block';

    // 右上角即時指北針（N）
    const nRad = 14;
    const nx = W - 18 + Math.sin(camYaw) * 6;
    const ny = 18 - Math.cos(camYaw) * 6;
    ctx.fillStyle = 'rgba(255, 250, 239, 0.88)';
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(W - 18, 18, nRad - 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d8433f';
    ctx.font = '900 9px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', nx, ny);
    ctx.textBaseline = 'alphabetic';
  }

  function drawTaiwan() {
    centerBtn.style.display = 'none';
    zoomBtn.style.display = 'none';
    const W = canvas.width;
    const H = canvas.height;
    ctx.fillStyle = '#5ea8d6';
    ctx.fillRect(0, 0, W, H);

    const minX = -680;
    const maxX = 560;
    const minZ = -560;
    const maxZ = 1880;
    const scale = Math.min((W - 18) / (maxX - minX), (H - 18) / (maxZ - minZ));
    const cx = (minX + maxX) / 2;
    const cz = (minZ + maxZ) / 2;
    const toX = (wx) => W / 2 + (wx - cx) * scale;
    const toY = (wz) => H / 2 + (wz - cz) * scale;

    ctx.fillStyle = '#8ec865';
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    TAIWAN_WORLD_OUTLINE.forEach(([x, z], i) => {
      if (i === 0) ctx.moveTo(toX(x), toY(z));
      else ctx.lineTo(toX(x), toY(z));
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 182, 39, 0.45)';
    ctx.strokeStyle = '#232a4d';
    ctx.lineWidth = 1;
    const rx = toX(-440);
    const ry = toY(-360);
    ctx.fillRect(rx, ry, 880 * scale, 720 * scale);
    ctx.strokeRect(rx, ry, 880 * scale, 720 * scale);

    // 標示已開放之台中、高雄高鐵＆屏東科技大學區域位置
    for (const [bx, bz] of [
      [-415, 140],
      [-475, 1220],
      [-350, 1265],
    ]) {
      const rx2 = toX(bx);
      const ry2 = toY(bz);
      ctx.fillRect(rx2, ry2, 100 * scale, 100 * scale);
      ctx.strokeRect(rx2, ry2, 100 * scale, 100 * scale);
    }

    ctx.font = '700 9px "Noto Sans TC", sans-serif';
    ctx.fillStyle = '#232a4d';
    for (const lm of TAIWAN_LANDMARKS) {
      const lx = toX(lm.x);
      const ly = toY(lm.z);
      ctx.fillStyle = lm.kind === 'spawn' ? '#d8433f' : '#232a4d';
      ctx.beginPath();
      ctx.arc(lx, ly, lm.kind === 'spawn' ? 3 : 2, 0, Math.PI * 2);
      ctx.fill();
      if (['taipei-minhui', 'taichung', 'kaohsiung', 'hualien', 'kenting'].includes(lm.id)) {
        ctx.fillStyle = '#16213e';
        ctx.fillText(lm.id === 'taipei-minhui' ? '台北' : lm.name, lx + 4, ly + 3);
      }
    }

    const px = toX(state.player.x);
    const py = toY(state.player.z);
    ctx.fillStyle = '#d8433f';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(px, py, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  return {
    update() {
      if (state.miniMapMode === 'taiwan') {
        titleEl.textContent = '台灣全島圖';
        toggleBtn.textContent = '台北';
        drawTaiwan();
      } else {
        toggleBtn.textContent = '台灣';
        drawTaipei();
      }
    },
  };
}
