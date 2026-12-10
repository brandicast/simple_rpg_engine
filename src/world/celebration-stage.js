/**
 * 3D 室內／戶外慶生派對舞台擺設：
 * 嚴格使用 src/render/kit.js 的賽璐珞 toon() / basic() 與 #2a2c4a 描邊，
 * 於目標位置建置慶生蛋糕圓桌、多層草莓奶油大蛋糕＋閃爍蠟燭、禮物盒、漂浮氣球群與三角彩旗。
 */
import * as THREE from 'three';
import { basic, mk, toon } from '../render/kit.js';

let activeStageGroup = null;
let partyTimer = 0;
const flameItems = [];
const balloonItems = [];
const disposableGeometries = [];
const disposableMaterials = [];

function trackGeo(geo) {
  disposableGeometries.push(geo);
  return geo;
}

function trackBasicMat(color) {
  const mat = basic({ color });
  disposableMaterials.push(mat);
  return mat;
}

function addGiftBox(parent, x, y, z, w, h, d, boxHex, ribbonHex, rotY = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  parent.add(g);

  const boxGeo = trackGeo(new THREE.BoxGeometry(w, h, d));
  mk(boxGeo, toon(boxHex), 0, h / 2, 0, { out: 0.012, parent: g });

  const lidGeo = trackGeo(new THREE.BoxGeometry(w + 0.04, h * 0.22, d + 0.04));
  mk(lidGeo, toon(boxHex), 0, h + h * 0.09, 0, { out: 0.01, parent: g });

  const ribMat = toon(ribbonHex);
  const ribAGeo = trackGeo(new THREE.BoxGeometry(w + 0.05, h * 1.18, 0.055));
  mk(ribAGeo, ribMat, 0, h * 0.6, 0, { out: 0.005, parent: g });

  const ribBGeo = trackGeo(new THREE.BoxGeometry(0.055, h * 1.18, d + 0.05));
  mk(ribBGeo, ribMat, 0, h * 0.6, 0, { out: 0.005, parent: g });

  const bowGeo = trackGeo(new THREE.TorusGeometry(0.055, 0.018, 6, 12));
  for (const dir of [-1, 1]) {
    const bow = mk(bowGeo, ribMat, dir * 0.05, h + h * 0.24, 0, { out: 0.004, parent: g });
    bow.rotation.y = dir * 0.35;
    bow.rotation.z = dir * 0.25;
  }
}

export function mountBirthdayPartyProps(
  targetScene,
  {
    baseY = 0,
    cakePos = [0.4, -4.15],
    centerPos = [0.4, -5.5],
    balloons = true,
  } = {}
) {
  unmountBirthdayPartyProps();
  if (!targetScene) return null;

  partyTimer = 0;
  const group = new THREE.Group();
  group.name = 'celebration-birthday-stage';
  group.position.set(0, Number(baseY) || 0, 0);
  targetScene.add(group);
  activeStageGroup = group;

  const kx = Number(cakePos?.[0]) || 0;
  const kz = Number(cakePos?.[1]) || 0;
  const cx = Number(centerPos?.[0]) || 0;
  const cz = Number(centerPos?.[1]) || 0;

  // 1. 慶生圓桌＋桌巾＋雙層草莓奶油大蛋糕＋5 支閃爍蠟燭
  const tableGroup = new THREE.Group();
  tableGroup.position.set(kx, 0, kz);
  group.add(tableGroup);

  const tableHeight = 0.62;
  const tableTopGeo = trackGeo(new THREE.CylinderGeometry(0.68, 0.68, 0.06, 22));
  mk(tableTopGeo, toon('#f3cfa4'), 0, tableHeight, 0, { out: 0.015, parent: tableGroup });

  const clothGeo = trackGeo(new THREE.CylinderGeometry(0.71, 0.74, 0.14, 22));
  mk(clothGeo, toon('#ffeff4'), 0, tableHeight - 0.04, 0, { out: 0.012, parent: tableGroup });

  const legGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.075, tableHeight - 0.05, 12));
  mk(legGeo, toon('#8a6544'), 0, (tableHeight - 0.05) / 2, 0, { out: 0.01, parent: tableGroup });

  const footGeo = trackGeo(new THREE.CylinderGeometry(0.32, 0.35, 0.05, 16));
  mk(footGeo, toon('#8a6544'), 0, 0.025, 0, { out: 0.01, parent: tableGroup });

  const cakeBaseY = tableHeight + 0.03;
  const plateGeo = trackGeo(new THREE.CylinderGeometry(0.49, 0.41, 0.045, 20));
  mk(plateGeo, toon('#fff4d2'), 0, cakeBaseY + 0.022, 0, { out: 0.012, parent: tableGroup });

  const tier1Geo = trackGeo(new THREE.CylinderGeometry(0.39, 0.39, 0.25, 20));
  mk(tier1Geo, toon('#ffe2a8'), 0, cakeBaseY + 0.17, 0, { out: 0.014, parent: tableGroup });

  const icing1Geo = trackGeo(new THREE.CylinderGeometry(0.405, 0.405, 0.075, 20));
  mk(icing1Geo, toon('#ff98b5'), 0, cakeBaseY + 0.3, 0, { out: 0.01, parent: tableGroup });

  const tier2Geo = trackGeo(new THREE.CylinderGeometry(0.26, 0.26, 0.21, 20));
  mk(tier2Geo, toon('#fff7ec'), 0, cakeBaseY + 0.43, 0, { out: 0.012, parent: tableGroup });

  const icing2Geo = trackGeo(new THREE.CylinderGeometry(0.275, 0.275, 0.06, 20));
  mk(icing2Geo, toon('#ff98b5'), 0, cakeBaseY + 0.54, 0, { out: 0.01, parent: tableGroup });

  const berryGeo = trackGeo(new THREE.SphereGeometry(0.038, 10, 8));
  const berryMat = toon('#e85370');
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    mk(berryGeo, berryMat, Math.cos(ang) * 0.33, cakeBaseY + 0.35, Math.sin(ang) * 0.33, {
      out: 0.008,
      parent: tableGroup,
    });
  }

  const candleGeo = trackGeo(new THREE.CylinderGeometry(0.021, 0.021, 0.17, 10));
  const flameGeo = trackGeo(new THREE.SphereGeometry(0.033, 8, 6));
  const flameCoreGeo = trackGeo(new THREE.SphereGeometry(0.018, 8, 6));
  const flameOuterMat = trackBasicMat('#ffcf33');
  const flameInnerMat = trackBasicMat('#fff9db');
  const candleColors = ['#5ca4ea', '#73c68c', '#ffb627', '#ff7aa2', '#9b7be8'];
  const candleOffsets = [
    [-0.12, 0.06],
    [-0.06, -0.09],
    [0.0, 0.0],
    [0.07, -0.09],
    [0.12, 0.06],
  ];
  candleOffsets.forEach(([ox, oz], idx) => {
    const cy = cakeBaseY + 0.65;
    mk(candleGeo, toon(candleColors[idx % candleColors.length]), ox, cy, oz, {
      out: 0.008,
      parent: tableGroup,
    });
    const flame = mk(flameGeo, flameOuterMat, ox, cy + 0.12, oz, {
      cast: false,
      receive: false,
      parent: tableGroup,
    });
    flame.scale.set(0.85, 1.35, 0.85);
    mk(flameCoreGeo, flameInnerMat, 0, -0.004, 0, {
      cast: false,
      receive: false,
      parent: flame,
    });
    flameItems.push({ flame, phase: idx * 1.45 });
  });

  // 2. 蛋糕桌旁禮物盒
  addGiftBox(group, kx - 0.96, 0, kz + 0.18, 0.36, 0.28, 0.34, '#ff85a2', '#ffe066', 0.28);
  addGiftBox(group, kx + 0.94, 0, kz + 0.22, 0.32, 0.24, 0.32, '#5ca4ea', '#ff6b6b', -0.35);

  // 3. 後方慶生三角彩旗串（懸掛於壽星後上方，不擋臉與不穿牆）
  const bannerZ = cz - 0.85;
  const bannerY = 2.68;
  const bannerWidth = 5.4;
  const ropeGeo = trackGeo(new THREE.CylinderGeometry(0.012, 0.012, bannerWidth, 8));
  const rope = mk(ropeGeo, toon('#4a3a2c'), cx, bannerY, bannerZ, { parent: group });
  rope.rotation.z = Math.PI / 2;

  const flagColors = ['#ff6b6b', '#ffb627', '#4ecdc4', '#5ca4ea', '#ff85a2', '#73c68c'];
  const flagGeo = trackGeo(new THREE.ConeGeometry(0.14, 0.26, 3));
  const flagCount = 9;
  for (let i = 0; i < flagCount; i++) {
    const t = i / (flagCount - 1) - 0.5;
    const fx = cx + t * (bannerWidth - 0.55);
    const fy = bannerY - 0.13 - Math.cos(t * Math.PI) * 0.06;
    const flag = mk(flagGeo, toon(flagColors[i % flagColors.length]), fx, fy, bannerZ, {
      out: 0.008,
      parent: group,
    });
    flag.rotation.x = Math.PI;
    flag.rotation.y = Math.PI / 6;
  }

  // 4. 3D 彩色漂浮氣球群
  if (balloons) {
    const balloonGeo = trackGeo(new THREE.SphereGeometry(0.2, 14, 12));
    const knotGeo = trackGeo(new THREE.ConeGeometry(0.04, 0.07, 8));
    const stringGeo = trackGeo(new THREE.CylinderGeometry(0.006, 0.006, 1.35, 6));
    const stringMat = toon('#7f889e');

    const clusters = [
      { x: cx - 2.35, y: 2.15, z: cz + 0.55, colors: ['#ff6b6b', '#ffb627'] },
      { x: cx - 1.25, y: 2.42, z: cz - 0.45, colors: ['#4ecdc4', '#ff85a2'] },
      { x: cx + 0.15, y: 2.52, z: cz - 0.55, colors: ['#ffb627', '#5ca4ea', '#ff6b6b'] },
      { x: cx + 1.95, y: 2.38, z: cz - 0.35, colors: ['#ff85a2', '#73c68c'] },
      { x: cx + 2.65, y: 2.08, z: cz + 0.65, colors: ['#5ca4ea', '#ffb627'] },
    ];

    clusters.forEach((cluster, cIdx) => {
      const clusterGroup = new THREE.Group();
      clusterGroup.position.set(cluster.x, cluster.y, cluster.z);
      group.add(clusterGroup);

      cluster.colors.forEach((hex, bIdx) => {
        const ang = (bIdx / Math.max(1, cluster.colors.length)) * Math.PI * 2 + cIdx * 0.6;
        const spread = cluster.colors.length > 1 ? 0.18 : 0;
        const bx = Math.cos(ang) * spread;
        const by = (bIdx % 2) * 0.14;
        const bz = Math.sin(ang) * spread;

        const orb = mk(balloonGeo, toon(hex), bx, by, bz, { out: 0.011, parent: clusterGroup });
        orb.scale.set(0.95, 1.15, 0.95);
        mk(knotGeo, toon(hex), bx, by - 0.24, bz, { out: 0.005, parent: clusterGroup });
        mk(stringGeo, stringMat, bx * 0.5, by - 0.92, bz * 0.5, {
          cast: false,
          receive: false,
          parent: clusterGroup,
        });
      });

      balloonItems.push({
        group: clusterGroup,
        baseY: cluster.y,
        phase: cIdx * 1.15,
      });
    });
  }

  return group;
}

export function updateBirthdayPartyProps(dt) {
  if (!activeStageGroup) return;
  partyTimer += Math.min(Math.max(dt || 0, 0), 0.05);

  for (const item of flameItems) {
    const f = 0.88 + Math.sin(partyTimer * 15 + item.phase) * 0.2;
    item.flame.scale.set(0.85 * f, 1.35 * f, 0.85 * f);
    item.flame.rotation.z = Math.sin(partyTimer * 11 + item.phase) * 0.14;
  }

  for (const item of balloonItems) {
    item.group.position.y = item.baseY + Math.sin(partyTimer * 2.1 + item.phase) * 0.085;
    item.group.rotation.z = Math.sin(partyTimer * 1.4 + item.phase) * 0.055;
  }
}

export function unmountBirthdayPartyProps() {
  if (activeStageGroup?.parent) {
    activeStageGroup.parent.remove(activeStageGroup);
  }
  activeStageGroup = null;
  flameItems.length = 0;
  balloonItems.length = 0;

  for (const g of disposableGeometries) g?.dispose?.();
  for (const m of disposableMaterials) m?.dispose?.();
  disposableGeometries.length = 0;
  disposableMaterials.length = 0;
}
