/**
 * 同行政區公車站牌共用接駁系統：
 * 集中註冊各生活圈／行政區公車站，並保證同行政區內任意站牌皆可雙向傳送至該區其他全部公車站。
 */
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

export function openBusTransferDialog(currentStopId, { openDialog, closeDialog, teleport } = {}) {
  const current = getBusStopById(currentStopId);
  if (!current || typeof openDialog !== 'function') return false;

  const targets = getSameDistrictBusTargets(current.id);
  const choices = targets.map((dest) => ({
    label: dest.name,
    sub: dest.sub || `${dest.districtLabel}公車站牌`,
    badge: '公車',
    badgeColor: '#2f6f4f',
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
        ? `${current.sub}\n可由此站搭乘公車前往同行政區（${current.districtLabel}）其餘 ${targets.length} 座站牌：`
        : `${current.sub}\n目前${current.districtLabel}尚無其他公車站牌。`,
    choices,
    autoOpenUrl: false,
  });
  return true;
}
