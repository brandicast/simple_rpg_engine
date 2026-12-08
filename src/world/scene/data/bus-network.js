/**
 * 同行政區公車站牌共用接駁系統：
 * 集中註冊各生活圈／行政區公車站，並保證同行政區內任意站牌皆可雙向傳送至該區其他全部公車站。
 */
export const BUILTIN_BUS_STOPS = [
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

export function getBuiltinBusStops() {
  return BUILTIN_BUS_STOPS;
}

const registeredBusStops = [];

export function registerBusStops(stops) {
  if (!Array.isArray(stops)) return registeredBusStops;
  for (const raw of stops) {
    if (!raw || !raw.id) continue;
    const entry = {
      id: String(raw.id).trim(),
      name: String(raw.name || raw.id).trim(),
      district: String(raw.district || 'daan').trim().toLowerCase(),
      districtLabel: String(raw.districtLabel || raw.district || '同區').trim(),
      pos: Array.isArray(raw.pos) ? [...raw.pos] : [0, 0],
      standPos: Array.isArray(raw.standPos)
        ? [...raw.standPos]
        : Array.isArray(raw.pos)
          ? [raw.pos[0], raw.pos[1] + 3.5]
          : [0, 3.5],
      yaw: Number(raw.yaw) || 0,
      sub: String(raw.sub || '').trim(),
    };
    const idx = registeredBusStops.findIndex((s) => s.id === entry.id);
    if (idx >= 0) {
      registeredBusStops[idx] = entry;
    } else {
      registeredBusStops.push(entry);
    }
  }
  return registeredBusStops;
}

export function getAllBusStops() {
  return [...registeredBusStops];
}

export function getBusStopById(stopId) {
  return registeredBusStops.find((s) => s.id === stopId) || null;
}

export function getBusStopsByDistrict(district) {
  const key = String(district || '').trim().toLowerCase();
  if (!key) return [];
  return registeredBusStops.filter((s) => s.district === key);
}

export function getSameDistrictBusTargets(currentStopId) {
  const current = getBusStopById(currentStopId);
  if (!current) return [];
  return registeredBusStops.filter(
    (s) => s.district === current.district && s.id !== current.id
  );
}

export function openBusTransferDialog(
  currentStopId,
  { openDialog, closeDialog, teleport, bypassTransitLocks = false } = {}
) {
  const current = getBusStopById(currentStopId);
  if (!current || typeof openDialog !== 'function') return false;

  const targets = getSameDistrictBusTargets(current.id);
  const choices = targets.map((dest) => ({
    label: dest.name,
    sub: dest.sub || `${dest.districtLabel}公車站牌`,
    badge: '公車',
    badgeColor: '#2f6f4f',
    transitTarget: {
      x: dest.standPos[0],
      z: dest.standPos[1],
      stationId: `bus:${dest.id}`,
    },
    onSelect: () => {
      closeDialog?.();
      teleport?.(dest.standPos[0], dest.standPos[1], {
        transitionLabel: `搭乘${current.districtLabel}公車｜${current.name} ➔ ${dest.name}`,
      });
    },
  }));

  openDialog({
    title: `${current.districtLabel}公車｜${current.name}`,
    text:
      targets.length > 0
        ? `${current.sub}\n可由此站搭乘公車前往同行政區（${current.districtLabel}）已開放的站牌：`
        : `${current.sub}\n目前${current.districtLabel}尚無其他公車站牌。`,
    emptyTransitText: `${current.sub}\n目前${current.districtLabel}尚無已開放可前往的其他公車站牌（完成相關前置任務後將自動開放）。`,
    bypassTransitLocks: Boolean(bypassTransitLocks),
    choices,
    autoOpenUrl: false,
  });
  return true;
}
