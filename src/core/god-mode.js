/**
 * /iamgod 管理模式路由判斷：任何結尾為 /iamgod（含前綴路徑或 hash 路由）皆可進入
 */
export function isGodModeUri(loc = typeof window !== 'undefined' ? window.location : null) {
  if (!loc) return false;
  const pathname = String(loc.pathname || '').split('?')[0].replace(/\/+$/, '');
  const hashPath = String(loc.hash || '').replace(/^#/, '').split('?')[0].replace(/\/+$/, '');
  return pathname.endsWith('/iamgod') || hashPath.endsWith('/iamgod');
}
