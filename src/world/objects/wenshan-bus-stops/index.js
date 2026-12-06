/**
 * 文山區公車站牌接駁系統：
 * 動物園前公車站 ⇄ 政大門口、政大實小、政大附中、萬興國小、大誠高中（含臺北綠白公車候車亭、路線牌與互動轉乘）
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, plane } from '../../../render/kit.js';
import { defineObject } from '../../registry.js';
import { openBusTransferDialog, registerBusStops } from '../../scene/data/bus-network.js';

const BUS_STOPS = [
  {
    id: 'bus-zoo',
    name: '動物園前公車站',
    district: 'wenshan',
    districtLabel: '文山區',
    pos: [4616, 4526],
    standPos: [4616, 4529.5],
    yaw: 0,
    sub: '臺北市立動物園大門前｜棕線／綠線公車起站',
  },
  {
    id: 'bus-nccu-gate',
    name: '政大門口公車站',
    district: 'wenshan',
    districtLabel: '文山區',
    pos: [4124, 5790],
    standPos: [4124, 5793.5],
    yaw: 0,
    sub: '指南路二段・國立政治大學校門前',
  },
  {
    id: 'bus-nccu-es',
    name: '政大實小公車站',
    district: 'wenshan',
    districtLabel: '文山區',
    pos: [4534.5, 6088],
    standPos: [4536.8, 6088],
    yaw: Math.PI / 2,
    sub: '指南路三段・政大實小／北政國中／清溪綠地',
  },
  {
    id: 'bus-nccu-ahs',
    name: '政大附中公車站',
    district: 'wenshan',
    districtLabel: '文山區',
    pos: [5035, 5833],
    standPos: [5036.8, 5835.6],
    yaw: 0.6,
    sub: '政大三街・政大附中校門前',
  },
  {
    id: 'bus-wanxing-es',
    name: '萬興國小公車站',
    district: 'wenshan',
    districtLabel: '文山區',
    pos: [4209.8, 5558.5],
    standPos: [4212.0, 5558.5],
    yaw: Math.PI / 2,
    sub: '秀明路二段114號・萬興國小正門旁',
  },
  {
    id: 'bus-dacheng-hs',
    name: '大誠高中公車站',
    district: 'wenshan',
    districtLabel: '文山區',
    pos: [4223.2, 5476.7],
    standPos: [4221.0, 5476.7],
    yaw: -Math.PI / 2,
    sub: '秀明路二段175號前・大誠高中入口',
  },
];

registerBusStops(BUS_STOPS);

function createBusSignTex(stopName) {
  return canvasTex(360, 128, (ctx, w, h) => {
    ctx.fillStyle = '#24583c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f0c94a';
    ctx.fillRect(0, 0, w, 28);
    ctx.strokeStyle = '#fffaef';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 18px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAIPEI BUS ・ 公車站', w / 2, 16);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 32px "Noto Sans TC", sans-serif';
    ctx.fillText(stopName, w / 2, 74);

    ctx.fillStyle = '#a8e6a3';
    ctx.font = '700 14px "Noto Sans TC", sans-serif';
    ctx.fillText('動物園 ⇄ 政大 ⇄ 實小 ⇄ 附中 ⇄ 萬興 ⇄ 大誠', w / 2, 108);
  });
}

function buildBusShelter(stop) {
  const g = new THREE.Group();
  g.position.set(stop.pos[0], 0, stop.pos[1]);
  g.rotation.y = stop.yaw;
  scene.add(g);

  // 公車停靠黃線標記地坪
  flat(5.8, 3.0, '#d8d2c4', 0, 0.02, 0, g);
  flat(5.2, 0.24, '#f0c94a', 0, 0.026, 1.45, g);

  // 綠白候車雨遮柱與頂棚
  for (const lx of [-1.8, 1.8]) {
    block(lx, 1.35, -0.8, 0.16, 2.7, 0.16, '#2f6f4f', 0.015, g);
  }
  block(0, 2.78, -0.3, 4.4, 0.2, 1.6, '#f4f0e4', 0.02, g);
  block(0, 2.94, -0.3, 4.5, 0.14, 1.7, '#2f6f4f', 0.015, g);
  block(0, 0.44, -0.55, 2.4, 0.14, 0.5, '#a57a4f', 0.012, g);

  // 站牌立柱與路線牌
  block(2.45, 1.55, -0.4, 0.14, 3.1, 0.14, '#232a4d', 0.012, g);
  const signMat = basic({ map: createBusSignTex(stop.name) });
  plane(1.9, 0.68, signMat, 2.45, 2.6, -0.31, 0, 0, g);
  plane(1.9, 0.68, signMat, 2.45, 2.6, -0.49, 0, Math.PI, g);

  const sin = Math.sin(stop.yaw);
  const cos = Math.cos(stop.yaw);
  const toWorld = (lx, lz) => [
    stop.pos[0] + lx * cos + lz * sin,
    stop.pos[1] - lx * sin + lz * cos,
  ];
  polyC([
    toWorld(-2.3, -1.1),
    toWorld(2.6, -1.1),
    toWorld(2.6, -0.15),
    toWorld(-2.3, -0.15),
  ]);
}

function build() {
  for (const stop of BUS_STOPS) {
    buildBusShelter(stop);
  }
}

function openBusMenu(currentStop, helpers) {
  openBusTransferDialog(currentStop.id, helpers);
}

export default defineObject({
  id: 'wenshan-bus-stops',
  name: '文山區公車站牌接駁網',
  category: 'landmark',
  district: 'wenshan',
  interactive: true,
  ignoreMapBounds: true,
  position: BUS_STOPS[0].pos,
  cameraView: {
    pos: [4616, 6.2, 4506],
    target: [4616, 1.5, 4526],
  },
  build,
  interactions: BUS_STOPS.map((stop) => ({
    id: stop.id,
    label: `搭乘公車（${stop.name}）`,
    position: [stop.pos[0] + Math.sin(stop.yaw) * 2.0, stop.pos[1] + Math.cos(stop.yaw) * 2.0],
    radius: 5.2,
    onInteract: (helpers) => openBusMenu(stop, helpers),
  })),
  zones: BUS_STOPS.map((stop) => ({
    priority: 74,
    test: ({ x, z }) => (Math.hypot(x - stop.pos[0], z - stop.pos[1]) <= 9 ? stop.name : null),
  })),
});
