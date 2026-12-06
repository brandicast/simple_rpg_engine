/**
 * 台灣街景微細節批次生成器（效能友善合併幾何）：
 * 依 OSM 道路與建築輪廓程式化生成：
 * - 1F 遮雨棚、2F–5F 鐵窗／陽台欄杆、冷氣室外機、直式突出小招牌
 * - 屋頂不鏽鋼圓筒水塔與低矮鐵皮加蓋
 * - 台灣電線桿、橫擔、絕緣子、變壓器與懸垂電線（catenary LineSegments）
 * - 巷弄綠植盆栽與樣本街廓停放機車剪影
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { toon } from '../../render/kit.js';

const WIRE_MAT = new THREE.LineBasicMaterial({
  color: '#1e273d',
  transparent: true,
  opacity: 0.78,
});

function hashSeed(id) {
  let s = Math.abs(Math.trunc(Number(id) || 1337)) ^ 0x9e3779b9;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function prep(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (g !== geo) geo.dispose();
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}

function addBox(buckets, bucketName, w, h, d, x, y, z, ry = 0, rx = 0) {
  const g = prep(new THREE.BoxGeometry(w, h, d));
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  buckets[bucketName].push(g);
}

function addCyl(buckets, bucketName, rTop, rBot, h, segs, x, y, z) {
  const g = prep(new THREE.CylinderGeometry(rTop, rBot, h, segs));
  g.translate(x, y, z);
  buckets[bucketName].push(g);
}

function addSph(buckets, bucketName, r, sx, sy, sz, x, y, z) {
  const g = prep(new THREE.SphereGeometry(r, 7, 6));
  g.scale(sx, sy, sz);
  g.translate(x, y, z);
  buckets[bucketName].push(g);
}

function polygonSignedAreaXZ(pts) {
  let area = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x0, z0] = pts[i];
    const [x1, z1] = pts[(i + 1) % pts.length];
    area += x0 * z1 - x1 * z0;
  }
  return area * 0.5;
}

function isJinanShowcaseArea(zoneId, x, z) {
  return zoneId === 'daan' && x >= -275 && x <= 60 && z >= -185 && z <= 12;
}

function pointNearAnyBuilding(x, z, buildings, pad = 1.35) {
  for (const b of buildings) {
    const [x0, x1, z0, z1] = b.bbox;
    if (x >= x0 - pad && x <= x1 + pad && z >= z0 - pad && z <= z1 + pad) {
      return true;
    }
  }
  return false;
}

function pointInIntersections(x, z, intersections, pad = 11.5) {
  for (const ix of intersections) {
    if (Math.hypot(x - ix.x, z - ix.z) < pad) return true;
  }
  return false;
}

function appendCatenarySpan(verts, a, b, sag = 0.42, segs = 5) {
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs;
    const t1 = (i + 1) / segs;
    const x0 = a.x + (b.x - a.x) * t0;
    const z0 = a.z + (b.z - a.z) * t0;
    const y0 = a.y + (b.y - a.y) * t0 - 4 * sag * t0 * (1 - t0);
    const x1 = a.x + (b.x - a.x) * t1;
    const z1 = a.z + (b.z - a.z) * t1;
    const y1 = a.y + (b.y - a.y) * t1 - 4 * sag * t1 * (1 - t1);
    verts.push(x0, y0, z0, x1, y1, z1);
  }
}

function flushBuckets(buckets, palette, parent, disposables, { castShadow = true } = {}) {
  for (const [key, geos] of Object.entries(buckets)) {
    if (!geos || geos.length === 0) continue;
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, toon(palette[key]));
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    disposables.geometries.push(merged);
  }
}

export function buildTaiwanZoneDetails({
  zoneId,
  roads = [],
  buildings = [],
  replacedOsmIds = new Set(),
  intersections = [],
  parent,
  disposables,
}) {
  const detailGroup = new THREE.Group();
  detailGroup.name = `taiwan-details-${zoneId}`;
  parent.add(detailGroup);

  const buckets = {
    awningGreen: [],
    awningCream: [],
    grilleWhite: [],
    acUnit: [],
    darkTrim: [],
    steelTank: [],
    penthouse: [],
    signWarm: [],
    signBlue: [],
    poleConcrete: [],
    poleYellow: [],
    insulator: [],
    potClay: [],
    foliage: [],
    scooterBody: [],
  };

  const palette = {
    awningGreen: '#2d6150',
    awningCream: '#e4ddd0',
    grilleWhite: '#edf1f6',
    acUnit: '#eff2f6',
    darkTrim: '#344057',
    steelTank: '#c2cddb',
    penthouse: '#627d79',
    signWarm: '#e6674c',
    signBlue: '#3b82d6',
    poleConcrete: '#9aa3b2',
    poleYellow: '#f0c43c',
    insulator: '#eef4fc',
    potClay: '#b86c52',
    foliage: '#55ab4f',
    scooterBody: '#486082',
  };

  /* ---------- 1. 建築立面與屋頂細節（遮雨棚、鐵窗、冷氣、直式招牌、水塔、鐵皮加蓋、牆邊盆栽） ---------- */
  for (const b of buildings) {
    if (replacedOsmIds.has(b.id)) continue;
    const [bx0, bx1, bz0, bz1] = b.bbox || [0, 0, 0, 0];
    const spanX = bx1 - bx0;
    const spanZ = bz1 - bz0;
    if (spanX < 3.6 || spanZ < 3.6 || b.height < 3.6) continue;

    const cx = (bx0 + bx1) * 0.5;
    const cz = (bz0 + bz1) * 0.5;
    const showcase = isJinanShowcaseArea(zoneId, cx, cz);
    const rand = hashSeed(b.id);
    const pts = b.polygon || [];
    if (pts.length < 3) continue;

    const ccw = polygonSignedAreaXZ(pts) >= 0;
    const edges = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, az] = pts[i];
      const [bx, bz] = pts[(i + 1) % pts.length];
      const dx = bx - ax;
      const dz = bz - az;
      const len = Math.hypot(dx, dz);
      if (len < 4.5) continue;
      // 依多邊形繞向保證法線朝向建物外部
      const nx = ccw ? dz / len : -dz / len;
      const nz = ccw ? -dx / len : dx / len;
      const yaw = Math.atan2(nx, nz);
      edges.push({ ax, az, bx, bz, dx, dz, len, nx, nz, yaw });
    }
    edges.sort((e1, e2) => e2.len - e1.len);

    const maxEdges = showcase ? 3 : 2;
    const chosenEdges = edges.slice(0, maxEdges);
    const levels = Math.max(1, Math.round(b.levels || b.height / 3.1));
    const maxDetailFloor = Math.min(levels, showcase ? 5 : 4);

    for (let ei = 0; ei < chosenEdges.length; ei++) {
      const e = chosenEdges[ei];
      const bayCount = Math.min(showcase ? 3 : 2, Math.max(1, Math.floor((e.len - 1.4) / 3.8)));

      // 1F 遮雨棚（商住混合、樣本區密度提高）
      if (ei === 0 && (showcase || rand() < 0.62)) {
        const awnLen = Math.min(e.len * 0.68, 7.6);
        const mx = (e.ax + e.bx) * 0.5 + e.nx * 0.58;
        const mz = (e.az + e.bz) * 0.5 + e.nz * 0.58;
        const awnKey = rand() < 0.55 ? 'awningGreen' : 'awningCream';
        addBox(buckets, awnKey, awnLen, 0.10, 1.18, mx, 2.75, mz, e.yaw, 0.22);
      }

      // 1F 突出直式招牌（雙層立面視覺韻律）
      if (ei === 0 && b.height >= 6 && (showcase ? rand() < 0.75 : rand() < 0.34)) {
        const t = 0.22 + rand() * 0.55;
        const sx = e.ax + e.dx * t + e.nx * 0.72;
        const sz = e.az + e.dz * t + e.nz * 0.72;
        const sy = Math.min(b.height - 1.4, 3.8 + rand() * 2.4);
        const sH = 1.6 + rand() * 1.4;
        addBox(buckets, 'darkTrim', 0.08, 0.08, 0.72, sx - e.nx * 0.36, sy, sz - e.nz * 0.36, e.yaw);
        addBox(buckets, rand() < 0.5 ? 'signWarm' : 'signBlue', 0.16, sH, 0.56, sx, sy, sz, e.yaw);
      }

      // 2F+ 鐵窗與冷氣室外機
      for (let bi = 0; bi < bayCount; bi++) {
        const t = (bi + 0.5) / bayCount;
        const wx = e.ax + e.dx * t;
        const wz = e.az + e.dz * t;

        for (let f = 1; f < maxDetailFloor; f++) {
          const fy = f * 3.1 + 1.05;
          if (fy + 1.1 >= b.height) break;

          // 台灣住宅鐵窗／陽台凸框
          if (b.category !== 'commercial' && (showcase || rand() < 0.52)) {
            const gx = wx + e.nx * 0.24;
            const gz = wz + e.nz * 0.24;
            addBox(buckets, 'grilleWhite', 1.85, 0.07, 0.44, gx, fy - 0.55, gz, e.yaw);
            addBox(buckets, 'grilleWhite', 1.85, 0.06, 0.44, gx, fy + 0.58, gz, e.yaw);
            addBox(buckets, 'grilleWhite', 0.06, 1.12, 0.42, gx - (e.dx / e.len) * 0.88, fy, gz - (e.dz / e.len) * 0.88, e.yaw);
            addBox(buckets, 'grilleWhite', 0.06, 1.12, 0.42, gx + (e.dx / e.len) * 0.88, fy, gz + (e.dz / e.len) * 0.88, e.yaw);
          }

          // 冷氣室外機（主機箱＋正面深色風扇圓盤）
          if (showcase ? rand() < 0.65 : rand() < 0.32) {
            const acOff = 0.88;
            const ax = wx + (e.dx / e.len) * acOff + e.nx * 0.28;
            const az = wz + (e.dz / e.len) * acOff + e.nz * 0.28;
            addBox(buckets, 'acUnit', 0.72, 0.50, 0.32, ax, fy - 0.32, az, e.yaw);
            addBox(buckets, 'darkTrim', 0.32, 0.32, 0.04, ax + e.nx * 0.16, fy - 0.32, az + e.nz * 0.16, e.yaw);
          }
        }

        // 樣本區巷弄牆腳盆栽
        if (showcase && ei === 0 && rand() < 0.6) {
          const px = wx + e.nx * 0.42;
          const pz = wz + e.nz * 0.42;
          addCyl(buckets, 'potClay', 0.22, 0.16, 0.36, 7, px, 0.18, pz);
          addSph(buckets, 'foliage', 0.34, 1.0, 0.85, 1.0, px, 0.52, pz);
        }
      }
    }

    // 屋頂不鏽鋼圓筒水塔與低矮鐵皮加蓋
    if (levels >= 2 && (showcase || rand() < 0.68)) {
      const tx = cx + (rand() - 0.5) * Math.min(4.2, spanX * 0.38);
      const tz = cz + (rand() - 0.5) * Math.min(4.2, spanZ * 0.38);
      const tankY = b.height + 0.03;
      addBox(buckets, 'darkTrim', 0.95, 0.55, 0.95, tx, tankY + 0.275, tz);
      addCyl(buckets, 'steelTank', 0.55, 0.55, 1.35, 10, tx, tankY + 1.22, tz);
      addCyl(buckets, 'steelTank', 0.25, 0.56, 0.22, 10, tx, tankY + 2.0, tz);
    }

    if (levels >= 3 && b.category === 'residential' && (showcase || rand() < 0.42)) {
      const pw = Math.min(spanX * 0.52, 5.2);
      const pd = Math.min(spanZ * 0.48, 4.6);
      const px = cx + (rand() - 0.5) * (spanX * 0.18);
      const pz = cz + (rand() - 0.5) * (spanZ * 0.18);
      addBox(buckets, 'penthouse', pw, 2.2, pd, px, b.height + 1.12, pz);
      addBox(buckets, 'awningCream', pw + 0.45, 0.14, pd + 0.45, px, b.height + 2.26, pz);
    }
  }

  /* ---------- 2. 台灣電線桿、橫擔、變壓器與高架懸垂電線 ---------- */
  const wireVerts = [];
  const placedPoles = [];
  const scooterCheckPts = [];

  for (const road of roads) {
    const isJinanRoad = /濟南/.test(road.name || '') || /新生南路一段103巷|仁愛路三段5巷/.test(road.name || '');
    if (road.isBridge || road.width > 9.5 || road.width < 3.6) continue;
    const pts = road.points || [];
    if (pts.length < 2) continue;

    let roadPoles = [];
    let accum = 0;

    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i];
      const [bx, bz] = pts[i + 1];
      const dx = bx - ax;
      const dz = bz - az;
      const segLen = Math.hypot(dx, dz);
      if (segLen < 2) continue;

      const ux = dx / segLen;
      const uz = dz / segLen;
      // 右側法線
      const nx = -uz;
      const nz = ux;
      const midX = (ax + bx) * 0.5;
      const midZ = (az + bz) * 0.5;
      const inShowcase = isJinanRoad || isJinanShowcaseArea(zoneId, midX, midZ);
      const stepDist = inShowcase ? 26 : 46;
      const sideOffset = road.width * 0.5 + 0.58;

      let d = 6;
      while (d < segLen - 4) {
        const px = ax + ux * d + nx * sideOffset;
        const pz = az + uz * d + nz * sideOffset;
        d += stepDist;
        accum++;

        if (pointInIntersections(px, pz, intersections, 12.5)) continue;
        if (pointNearAnyBuilding(px, pz, buildings, 1.35)) continue;
        if (placedPoles.some((p) => Math.hypot(p.x - px, p.z - pz) < 16)) continue;

        const yaw = Math.atan2(nx, nz);
        const poleH = 7.4;
        addCyl(buckets, 'poleConcrete', 0.12, 0.17, poleH, 7, px, poleH * 0.5, pz);
        addCyl(buckets, 'poleYellow', 0.168, 0.176, 0.75, 7, px, 1.15, pz);

        // 橫擔與瓷質絕緣子
        addBox(buckets, 'darkTrim', 1.65, 0.11, 0.11, px, poleH - 0.55, pz, yaw);
        addBox(buckets, 'darkTrim', 1.25, 0.09, 0.09, px, poleH - 1.15, pz, yaw);

        const armDirX = Math.cos(yaw);
        const armDirZ = -Math.sin(yaw);
        for (const offset of [-0.66, 0, 0.66]) {
          addCyl(buckets, 'insulator', 0.045, 0.055, 0.16, 6, px + armDirX * offset, poleH - 0.42, pz + armDirZ * offset);
        }

        // 每隔 3 根配置台電柱上變壓器
        if (accum % 3 === 0) {
          addCyl(buckets, 'darkTrim', 0.24, 0.24, 0.72, 8, px + nx * 0.26, poleH - 1.9, pz + nz * 0.26);
        }

        const poleInfo = { x: px, z: pz, armDirX, armDirZ, yTop: poleH - 0.36, yLow: poleH - 1.1 };
        placedPoles.push(poleInfo);
        roadPoles.push(poleInfo);

        // 樣本區巷弄停放機車點（遠離麵包的家大門 [-172..-166, -110..-102]）
        if (inShowcase && road.width <= 5.5 && accum % 2 === 1) {
          const mx = ax + ux * Math.max(3, d - stepDist * 0.55) - nx * (road.width * 0.5 - 0.45);
          const mz = az + uz * Math.max(3, d - stepDist * 0.55) - nz * (road.width * 0.5 - 0.45);
          if (
            !pointInIntersections(mx, mz, intersections, 10) &&
            !pointNearAnyBuilding(mx, mz, buildings, 0.6) &&
            Math.hypot(mx + 169.5, mz + 106.1) > 6.5 &&
            !scooterCheckPts.some((s) => Math.hypot(s.x - mx, s.z - mz) < 4.5)
          ) {
            scooterCheckPts.push({ x: mx, z: mz, yaw: Math.atan2(ux, uz) });
            for (const sOff of [-0.95, 0.1, 1.15]) {
              const sx = mx + ux * sOff;
              const sz = mz + uz * sOff;
              addBox(buckets, 'scooterBody', 0.44, 0.46, 1.38, sx, 0.56, sz, Math.atan2(ux, uz) + 0.35);
              addBox(buckets, 'darkTrim', 0.18, 0.36, 0.36, sx, 0.18, sz, Math.atan2(ux, uz) + 0.35);
              addBox(buckets, 'darkTrim', 0.68, 0.08, 0.12, sx, 0.96, sz, Math.atan2(ux, uz) + 0.35);
            }
          }
        }
      }
    }

    // 同一條道路相鄰電線桿之間拉設 3 股懸垂電線
    for (let i = 0; i < roadPoles.length - 1; i++) {
      const p0 = roadPoles[i];
      const p1 = roadPoles[i + 1];
      const dist = Math.hypot(p1.x - p0.x, p1.z - p0.z);
      if (dist > 52 || dist < 6) continue;
      for (const offset of [-0.62, 0, 0.62]) {
        appendCatenarySpan(
          wireVerts,
          { x: p0.x + p0.armDirX * offset, y: p0.yTop, z: p0.z + p0.armDirZ * offset },
          { x: p1.x + p1.armDirX * offset, y: p1.yTop, z: p1.z + p1.armDirZ * offset },
          Math.min(0.65, dist * 0.016),
          5
        );
      }
      // 一條較低位置的通訊纜線
      appendCatenarySpan(
        wireVerts,
        { x: p0.x, y: p0.yLow, z: p0.z },
        { x: p1.x, y: p1.yLow, z: p1.z },
        Math.min(0.48, dist * 0.012),
        4
      );
    }
  }

  flushBuckets(buckets, palette, detailGroup, disposables);

  if (wireVerts.length > 0) {
    const wireGeo = new THREE.BufferGeometry();
    wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(wireVerts, 3));
    const wireLines = new THREE.LineSegments(wireGeo, WIRE_MAT);
    detailGroup.add(wireLines);
    disposables.geometries.push(wireGeo);
  }

  return detailGroup;
}
