/**
 * 室內擺設物件庫：提供賽璐珞風格家具、店面櫃檯與擺設建構器，並嚴格限制垂直碰撞範圍 (minY/maxY)
 */
import * as THREE from 'three';
import { getActiveCollisionWorld } from '../core/collision.js';
import { block, flat, mk, toon } from '../render/kit.js';
import { nameSign } from './building-kit.js';

const POT_GEO = new THREE.CylinderGeometry(0.24, 0.18, 0.36, 10);
const LEAF_GEO = new THREE.IcosahedronGeometry(0.36, 1);
const LAMP_SHADE_GEO = new THREE.ConeGeometry(0.26, 0.32, 10);
const LAMP_POLE_GEO = new THREE.CylinderGeometry(0.035, 0.05, 1.35, 8);

export const INTERIOR_PROP_CATALOG = [
  { type: 'sofa', label: '布藝雙人沙發', width: 1.9, depth: 0.85, height: 0.85 },
  { type: 'table', label: '原木餐桌', width: 1.5, depth: 1.0, height: 0.78 },
  { type: 'chair', label: '木頭餐椅', width: 0.55, depth: 0.55, height: 0.88 },
  { type: 'desk', label: '書桌工作台', width: 1.6, depth: 0.8, height: 0.82 },
  { type: 'bed', label: '單人暖床', width: 1.3, depth: 2.1, height: 0.65 },
  { type: 'bookshelf', label: '木質書櫃', width: 1.4, depth: 0.45, height: 1.9 },
  { type: 'tv-stand', label: '電視與矮櫃', width: 1.6, depth: 0.5, height: 1.15 },
  { type: 'counter', label: '店面收銀吧台', width: 2.2, depth: 0.9, height: 1.08 },
  { type: 'display-case', label: '玻璃甜點展示櫃', width: 1.8, depth: 0.75, height: 1.25 },
  { type: 'shelf', label: '商品陳列貨架', width: 1.8, depth: 0.52, height: 1.85 },
  { type: 'sign-board', label: '立式黑板招牌', width: 0.8, depth: 0.48, height: 1.25 },
  { type: 'plant', label: '室內綠植盆栽', width: 0.6, depth: 0.6, height: 1.05 },
  { type: 'lamp', label: '暖黃立燈', width: 0.5, depth: 0.5, height: 1.65 },
  { type: 'rug', label: '編織地毯（無碰撞）', width: 2.4, depth: 1.6, height: 0.03, noCollision: true },
];

const PROP_ALIASES = {
  沙發: 'sofa',
  餐桌: 'table',
  桌子: 'table',
  木椅: 'chair',
  椅子: 'chair',
  書桌: 'desk',
  床: 'bed',
  床鋪: 'bed',
  書櫃: 'bookshelf',
  電視櫃: 'tv-stand',
  櫃檯: 'counter',
  吧台: 'counter',
  展示櫃: 'display-case',
  貨架: 'shelf',
  黑板: 'sign-board',
  招牌: 'sign-board',
  盆栽: 'plant',
  立燈: 'lamp',
  地毯: 'rug',
};

export function normalizeInteriorPropType(rawType) {
  const key = String(rawType || '').trim().toLowerCase();
  if (INTERIOR_PROP_CATALOG.some((p) => p.type === key)) return key;
  return PROP_ALIASES[String(rawType || '').trim()] || 'chair';
}

export function getInteriorPropMeta(type) {
  const normalized = normalizeInteriorPropType(type);
  return INTERIOR_PROP_CATALOG.find((p) => p.type === normalized) || INTERIOR_PROP_CATALOG[0];
}

function addLocalBoxCollision(x, y, z, w, d, h, rotY = 0) {
  const world = getActiveCollisionWorld();
  if (!world) return null;
  const c = Math.abs(Math.cos(rotY));
  const s = Math.abs(Math.sin(rotY));
  const halfW = (w * c + d * s) / 2;
  const halfD = (w * s + d * c) / 2;
  const entry = {
    x0: x - halfW,
    x1: x + halfW,
    z0: z - halfD,
    z1: z + halfD,
    minY: y - 0.1,
    maxY: y + h,
  };
  world.boxes.push(entry);
  return entry;
}

export function buildInteriorProp(
  type,
  { x = 0, y = 0, z = 0, rotY = 0, label = '', parent = null, withCollision = true } = {}
) {
  const meta = getInteriorPropMeta(type);
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  if (parent) parent.add(g);

  switch (meta.type) {
    case 'sofa': {
      block(0, 0.22, 0, 1.85, 0.36, 0.82, '#5c7686', 0.015, g);
      block(0, 0.56, -0.3, 1.85, 0.48, 0.22, '#4a6270', 0.015, g);
      block(-0.82, 0.45, 0, 0.2, 0.42, 0.82, '#4a6270', 0.012, g);
      block(0.82, 0.45, 0, 0.2, 0.42, 0.82, '#4a6270', 0.012, g);
      block(-0.42, 0.48, -0.1, 0.38, 0.26, 0.14, '#f0c94a', 0.01, g);
      break;
    }
    case 'table': {
      block(0, 0.72, 0, 1.5, 0.09, 1.0, '#a57a4f', 0.015, g);
      for (const [lx, lz] of [
        [-0.64, -0.4],
        [0.64, -0.4],
        [-0.64, 0.4],
        [0.64, 0.4],
      ]) {
        block(lx, 0.35, lz, 0.09, 0.7, 0.09, '#7a5a43', 0.01, g);
      }
      break;
    }
    case 'chair': {
      block(0, 0.42, 0, 0.48, 0.07, 0.48, '#a57a4f', 0.012, g);
      block(0, 0.68, -0.2, 0.48, 0.46, 0.07, '#8a6a42', 0.012, g);
      for (const [lx, lz] of [
        [-0.19, -0.19],
        [0.19, -0.19],
        [-0.19, 0.19],
        [0.19, 0.19],
      ]) {
        block(lx, 0.2, lz, 0.06, 0.4, 0.06, '#3f3a36', 0.008, g);
      }
      break;
    }
    case 'desk': {
      block(0, 0.74, 0, 1.6, 0.08, 0.78, '#c9a679', 0.015, g);
      block(-0.7, 0.37, 0, 0.12, 0.74, 0.72, '#3f3a36', 0.012, g);
      block(0.54, 0.37, 0, 0.44, 0.74, 0.72, '#8a6a42', 0.012, g);
      block(0, 0.98, -0.2, 0.62, 0.4, 0.05, '#2a2c4a', 0.01, g);
      block(0, 0.98, -0.17, 0.54, 0.32, 0.02, '#7dc4e4', 0, g);
      break;
    }
    case 'bed': {
      block(0, 0.22, 0, 1.28, 0.36, 2.06, '#8a6a42', 0.015, g);
      block(0, 0.45, 0.1, 1.18, 0.16, 1.82, '#f4f0e4', 0.012, g);
      block(0, 0.47, 0.36, 1.18, 0.18, 1.2, '#e2856e', 0.012, g);
      block(0, 0.56, -0.72, 0.76, 0.14, 0.36, '#ffffff', 0.01, g);
      block(0, 0.55, -0.98, 1.28, 0.7, 0.12, '#7a5a43', 0.015, g);
      break;
    }
    case 'bookshelf': {
      block(0, 0.95, 0, 1.4, 1.9, 0.42, '#8a6a42', 0.018, g);
      for (const sy of [0.45, 0.95, 1.45]) {
        block(0, sy, 0.05, 1.26, 0.06, 0.36, '#a57a4f', 0.01, g);
        block(-0.35, sy + 0.16, 0.04, 0.32, 0.26, 0.24, '#2f6f4f', 0.008, g);
        block(0.1, sy + 0.15, 0.04, 0.26, 0.24, 0.24, '#d8433f', 0.008, g);
        block(0.42, sy + 0.17, 0.04, 0.22, 0.28, 0.24, '#f0c94a', 0.008, g);
      }
      break;
    }
    case 'tv-stand': {
      block(0, 0.25, 0, 1.6, 0.5, 0.46, '#8a6a42', 0.015, g);
      block(0, 0.85, -0.05, 1.16, 0.64, 0.08, '#232a4d', 0.015, g);
      block(0, 0.85, 0.0, 1.06, 0.54, 0.02, '#4ea8de', 0, g);
      break;
    }
    case 'counter': {
      block(0, 0.5, 0, 2.2, 1.0, 0.86, '#8a6a42', 0.018, g);
      block(0, 1.04, 0, 2.32, 0.08, 0.96, '#f4f0e4', 0.015, g);
      block(0.55, 1.24, 0, 0.38, 0.32, 0.34, '#3f3a36', 0.01, g);
      block(-0.55, 1.2, 0, 0.34, 0.24, 0.28, '#2f6f4f', 0.01, g);
      break;
    }
    case 'display-case': {
      block(0, 0.36, 0, 1.8, 0.72, 0.72, '#ece6d8', 0.015, g);
      const glass = new THREE.Mesh(
        new THREE.BoxGeometry(1.74, 0.52, 0.68),
        toon('#9fb3bd', { transparent: true, opacity: 0.45 })
      );
      glass.position.set(0, 0.98, 0);
      g.add(glass);
      // 展示櫃內彩色麵包／點心意象
      for (const [bx, col] of [
        [-0.5, '#e89d54'],
        [0, '#f0c94a'],
        [0.5, '#d87a62'],
      ]) {
        block(bx, 0.84, 0, 0.34, 0.16, 0.34, col, 0.01, g);
      }
      break;
    }
    case 'shelf': {
      block(-0.84, 0.92, 0, 0.1, 1.84, 0.48, '#3f3a36', 0.012, g);
      block(0.84, 0.92, 0, 0.1, 1.84, 0.48, '#3f3a36', 0.012, g);
      for (const sy of [0.35, 0.88, 1.42]) {
        block(0, sy, 0, 1.66, 0.06, 0.46, '#c9a679', 0.01, g);
        block(-0.45, sy + 0.16, 0, 0.36, 0.24, 0.28, '#f0c94a', 0.01, g);
        block(0.05, sy + 0.18, 0, 0.3, 0.28, 0.28, '#2fc4ae', 0.01, g);
        block(0.48, sy + 0.15, 0, 0.32, 0.22, 0.28, '#e2856e', 0.01, g);
      }
      break;
    }
    case 'sign-board': {
      block(0, 0.56, 0, 0.72, 1.05, 0.12, '#8a6a42', 0.015, g);
      nameSign(label || '今日推薦', 0, 0.65, 0.08, '+z', {
        w: 0.62,
        h: 0.68,
        color: '#fff8dc',
        plate: '#2f6f4f',
        parent: g,
      });
      break;
    }
    case 'plant': {
      mk(POT_GEO, '#c77563', 0, 0.18, 0, { out: 0.012, parent: g });
      mk(LEAF_GEO, '#5cb150', 0, 0.6, 0, { out: 0.015, parent: g });
      break;
    }
    case 'lamp': {
      block(0, 0.04, 0, 0.36, 0.08, 0.36, '#3f3a36', 0.01, g);
      mk(LAMP_POLE_GEO, '#3f3a36', 0, 0.72, 0, { out: 0.01, parent: g });
      const shadeMat = toon('#fff3c4', { emissive: '#ffd166', emissiveIntensity: 0.55 });
      mk(LAMP_SHADE_GEO, shadeMat, 0, 1.48, 0, { out: 0.012, parent: g });
      break;
    }
    case 'rug': {
      flat(2.4, 1.6, '#e2856e', 0, 0.025, 0, g);
      flat(2.0, 1.2, '#f4d58d', 0, 0.03, 0, g);
      break;
    }
    default:
      block(0, 0.4, 0, 0.8, 0.8, 0.8, '#ece6d8', 0.015, g);
  }

  let collisionBox = null;
  if (withCollision && !meta.noCollision) {
    collisionBox = addLocalBoxCollision(x, y, z, meta.width, meta.depth, meta.height, rotY);
  }

  return { group: g, collisionBox, meta };
}
