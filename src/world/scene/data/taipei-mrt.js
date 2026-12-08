/**
 * 台北捷運（Taipei Metro）路線色碼、真實 GPS 站點座標與動態五區範圍過濾傳送系統
 */
import { TAIPEI_ORIGIN, isPointInAnyZone } from './zones-manifest.js';

const METERS_PER_LAT = 111320;
const METERS_PER_LON = 111320 * Math.cos((TAIPEI_ORIGIN.lat * Math.PI) / 180);
const round1 = (n) => Math.round(n * 10) / 10;

export function projectTaipeiLatLon(lat, lon) {
  return [
    round1((lon - TAIPEI_ORIGIN.lon) * METERS_PER_LON),
    round1(-(lat - TAIPEI_ORIGIN.lat) * METERS_PER_LAT),
  ];
}

export function isPointInTaipeiBounds(x, z, bbox = null) {
  if (Array.isArray(bbox) && bbox.length >= 4) {
    const [minX, maxX, minZ, maxZ] = bbox;
    return x >= minX && x <= maxX && z >= minZ && z <= maxZ;
  }
  return isPointInAnyZone(x, z, 20);
}

export const MRT_LINES = {
  BL: { id: 'BL', name: '板南線', color: '#0070bd' },
  O: { id: 'O', name: '中和新蘆線', color: '#f8b61c' },
  R: { id: 'R', name: '淡水信義線', color: '#e3002c' },
  BR: { id: 'BR', name: '文湖線', color: '#c48c31' },
  G: { id: 'G', name: '松山新店線', color: '#008659' },
  Y: { id: 'Y', name: '環狀線', color: '#ffdb00' },
  A: { id: 'A', name: '桃園機場捷運', color: '#8246af' },
  THSR: { id: 'THSR', name: '台灣高鐵', color: '#e86c00' },
};

function makeStation({ id, name, codes, lines, lat, lon, facing = '+z', posOverride = null, spawnOffset = [0, 6], desc }) {
  const realPos = projectTaipeiLatLon(lat, lon);
  const pos = posOverride || realPos;
  return {
    id,
    name,
    codes,
    lines,
    lat,
    lon,
    realPos,
    pos,
    spawn: [round1(pos[0] + spawnOffset[0]), round1(pos[1] + spawnOffset[1])],
    facing,
    desc,
  };
}

export const MRT_STATIONS = [
  makeStation({
    id: 'zhongxiao-xinsheng',
    name: '忠孝新生站',
    codes: ['BL14', 'O07'],
    lines: ['BL', 'O'],
    lat: 25.042356,
    lon: 121.532905,
    posOverride: [-204, -278],
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '大安區・新生南路 × 忠孝東路｜鄰近民輝公園、麵包的家',
  }),
  makeStation({
    id: 'taipei-main',
    name: '台北車站',
    codes: ['BL12', 'R10'],
    lines: ['BL', 'R'],
    lat: 25.046255,
    lon: 121.517532,
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '中正區・忠孝西路一段｜高鐵／台鐵／北捷三鐵共構樞紐',
  }),
  makeStation({
    id: 'taipei-main-a1',
    name: '機場捷運台北車站',
    codes: ['A1'],
    lines: ['A'],
    lat: 25.04868,
    lon: 121.51465,
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '中正區・市民大道／重慶北路｜桃園機場捷運直達終點站',
  }),
  makeStation({
    id: 'taipei-zoo',
    name: '動物園站',
    codes: ['BR01', 'Y01'],
    lines: ['BR', 'Y'],
    lat: 24.99856,
    lon: 121.57999,
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '文山區・新光路二段｜臺北市立動物園入口、貓空纜車轉乘站',
  }),
  makeStation({
    id: 'shandao-temple',
    name: '善導寺站',
    codes: ['BL13'],
    lines: ['BL'],
    lat: 25.044823,
    lon: 121.523208,
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '忠孝東路一段｜華山文創、成功高中方向',
  }),
  makeStation({
    id: 'beimen',
    name: '北門站',
    codes: ['G13'],
    lines: ['G'],
    lat: 25.04991,
    lon: 121.5104,
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '大同區・塔城街｜承恩門（北門）、大稻埕南口',
  }),
  makeStation({
    id: 'ntu-hospital',
    name: '台大醫院站',
    codes: ['R09'],
    lines: ['R'],
    lat: 25.041725,
    lon: 121.516126,
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '中正區・公園路｜二二八和平公園、臺大醫院',
  }),
  makeStation({
    id: 'zhongshan',
    name: '中山站',
    codes: ['R11', 'G14'],
    lines: ['R', 'G'],
    lat: 25.052685,
    lon: 121.520392,
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '中山區・南京西路｜心中山線形公園、南西商圈',
  }),
  makeStation({
    id: 'ximen',
    name: '西門站',
    codes: ['BL11', 'G12'],
    lines: ['BL', 'G'],
    lat: 25.04209,
    lon: 121.508303,
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '萬華區・中華路一段｜西門町徒步區、中山堂',
  }),
  makeStation({
    id: 'muzha',
    name: '木柵站',
    codes: ['BR02'],
    lines: ['BR'],
    lat: 24.998248,
    lon: 121.573177,
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '文山區・木柵路四段｜景美溪畔、文山區行政生活圈',
  }),
  makeStation({
    id: 'wanfang-community',
    name: '萬芳社區站',
    codes: ['BR03'],
    lines: ['BR'],
    lat: 24.998585,
    lon: 121.568102,
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '文山區・萬芳路｜萬芳社區山坡住宅區',
  }),
  makeStation({
    id: 'zhongxiao-fuxing',
    name: '忠孝復興站',
    codes: ['BL15', 'BR10'],
    lines: ['BL', 'BR'],
    lat: 25.041629,
    lon: 121.543767,
    spawnOffset: [-6, 0],
    facing: '-x',
    desc: '忠孝東路 × 復興南路｜東區 SOGO 商圈',
  }),
  makeStation({
    id: 'daan-park',
    name: '大安森林公園站',
    codes: ['R06'],
    lines: ['R'],
    lat: 25.03335,
    lon: 121.53495,
    spawnOffset: [0, -6],
    facing: '-z',
    desc: '信義路三段｜大安森林公園北側',
  }),
  makeStation({
    id: 'daan',
    name: '大安站',
    codes: ['R05', 'BR09'],
    lines: ['R', 'BR'],
    lat: 25.032943,
    lon: 121.543551,
    spawnOffset: [0, -6],
    facing: '-z',
    desc: '信義路 × 復興南路｜淡水信義／文湖線轉乘站',
  }),
  makeStation({
    id: 'dongmen',
    name: '東門站',
    codes: ['R07', 'O06'],
    lines: ['R', 'O'],
    lat: 25.033847,
    lon: 121.528739,
    spawnOffset: [6, 0],
    facing: '+x',
    desc: '信義路二段｜永康街、東門市場',
  }),
  makeStation({
    id: 'songjiang-nanjing',
    name: '松江南京站',
    codes: ['G15', 'O08'],
    lines: ['G', 'O'],
    lat: 25.052015,
    lon: 121.533075,
    spawnOffset: [0, 6],
    facing: '+z',
    desc: '松江路 × 南京東路｜伊通公園商圈',
  }),
];

export function getActiveMrtStations(bbox = null) {
  return MRT_STATIONS.filter((st) => isPointInTaipeiBounds(st.pos[0], st.pos[1], bbox));
}

export function getOutOfBoundsMrtStations(bbox = null) {
  return MRT_STATIONS.filter((st) => !isPointInTaipeiBounds(st.pos[0], st.pos[1], bbox));
}

export function getMrtStationById(id) {
  return MRT_STATIONS.find((s) => s.id === id) || null;
}

export function openMrtTransferDialog(
  currentStationId,
  { openDialog, closeDialog, teleport, bypassTransitLocks = false } = {}
) {
  const current = getMrtStationById(currentStationId);
  const activeStations = getActiveMrtStations();
  const inactiveStations = getOutOfBoundsMrtStations();

  const title = current
    ? `台北捷運｜${current.name}（${current.codes.join(' / ')}）`
    : '台北捷運路網｜圖資範圍內站點';

  const targets = activeStations.filter((s) => s.id !== currentStationId);
  const choices = targets.map((st) => {
    const primaryLine = MRT_LINES[st.lines[0]] || MRT_LINES.BL;
    const lineNames = st.lines.map((l) => MRT_LINES[l]?.name || l).join('・');
    return {
      label: `${st.name}（${st.codes.join(' / ')}）`,
      sub: `${lineNames}｜${st.desc}`,
      badge: st.codes[0],
      badgeColor: primaryLine.color,
      transitTarget: {
        x: st.spawn[0],
        z: st.spawn[1],
        stationId: `mrt:${st.id}`,
      },
      onSelect: () => {
        closeDialog?.();
        const label = current
          ? `搭乘台北捷運｜${current.name} ➔ ${st.name}`
          : `搭乘台北捷運｜前往 ${st.name}`;
        teleport?.(st.spawn[0], st.spawn[1], { transitionLabel: label });
      },
    };
  });

  if (currentStationId === 'taipei-main' || !currentStationId) {
    choices.unshift(
      {
        label: '高鐵台中站（台灣高鐵直達）',
        sub: '台灣高鐵 THSR｜台北車站直達臺中烏日，可轉乘排班計程車前往東海大學',
        badge: '高鐵',
        badgeColor: MRT_LINES.THSR.color,
        transitTarget: {
          x: -3007,
          z: 15915,
          zoneId: 'taichung-hsr',
        },
        onSelect: () => {
          closeDialog?.();
          teleport?.(-3007, 15915, { transitionLabel: '搭乘台灣高鐵｜台北車站 ➔ 高鐵台中站' });
        },
      },
      {
        label: '高雄高鐵站／左營站（台灣高鐵南下直達）',
        sub: '台灣高鐵 THSR｜台北車站直達高雄左營，可轉乘站前計程車前往屏東科技大學',
        badge: '高鐵',
        badgeColor: MRT_LINES.THSR.color,
        transitTarget: {
          x: -3000,
          z: 25115,
          zoneId: 'kaohsiung-hsr',
        },
        onSelect: () => {
          closeDialog?.();
          teleport?.(-3000, 25115, { transitionLabel: '搭乘台灣高鐵｜台北車站 ➔ 高雄高鐵站（左營）' });
        },
      }
    );
  }

  const inactiveNote =
    inactiveStations.length > 0
      ? `\n\n尚在圖資範圍外（待擴展地圖後自動開放）：${inactiveStations
          .map((s) => `${s.name}(${s.realPos[0]}, ${s.realPos[1]})`)
          .join('、')}`
      : '';

  const intro =
    targets.length > 0
      ? current
        ? `${current.desc}\n請選擇圖資範圍內可前往的台北捷運站：`
        : `目前已開放的台北街區圖資內共有 ${activeStations.length} 座捷運站點可搭乘前往：`
      : `${current ? `${current.desc}\n` : ''}目前圖資範圍內僅包含「${activeStations[0]?.name || '忠孝新生站'}」。`;

  openDialog({
    title,
    text: `${intro}${inactiveNote}`,
    emptyTransitText: `${current ? `${current.desc}\n` : ''}目前尚無已開放可搭乘前往的其他站點（完成相關前置任務後將自動開放）。${inactiveNote}`,
    bypassTransitLocks: Boolean(bypassTransitLocks),
    choices,
    autoOpenUrl: false,
  });
}
