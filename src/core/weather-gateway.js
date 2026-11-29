/**
 * 台北即時氣象 Gateway（單一外部 API 出口，離線或連線失敗時自動退回安全預設值，絕不影響主程式）
 */

const TAIPEI_WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=25.0396&longitude=121.535&current=temperature_2m,weather_code,cloud_cover,is_day,precipitation,wind_speed_10m&daily=sunrise,sunset&timezone=Asia%2FTaipei&forecast_days=1';

let taipeiTimeFmt = null;
try {
  taipeiTimeFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Taipei',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
} catch {
  taipeiTimeFmt = null;
}

export function getTaipeiClock(now = new Date()) {
  try {
    if (taipeiTimeFmt) {
      const parts = taipeiTimeFmt.formatToParts(now);
      const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
      const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
      if (Number.isFinite(hour) && Number.isFinite(minute)) {
        const h = hour % 24;
        const m = minute % 60;
        return {
          hour: h,
          minute: m,
          hourFloat: h + m / 60,
          timeText: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
        };
      }
    }
  } catch {
    // 時區資料受限時退回本機系統時間
  }
  const h = now.getHours();
  const m = now.getMinutes();
  return {
    hour: h,
    minute: m,
    hourFloat: h + m / 60,
    timeText: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
  };
}

export function mapWmoWeather(code = 0, precipitation = 0, cloudCover = 20) {
  const c = Number(code) || 0;
  if (c >= 95) return { condition: 'storm', label: '雷陣雨' };
  if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82) || Number(precipitation) > 0.15) {
    return { condition: 'rain', label: '下雨' };
  }
  if (c === 45 || c === 48) return { condition: 'fog', label: '薄霧' };
  if (c === 3 || Number(cloudCover) >= 75) return { condition: 'cloudy', label: '陰天' };
  if (c === 1 || c === 2 || Number(cloudCover) >= 30) {
    return { condition: 'partly-cloudy', label: '多雲時晴' };
  }
  return { condition: 'clear', label: '晴朗' };
}

function parseIsoHour(isoStr, fallback) {
  if (!isoStr || typeof isoStr !== 'string') return fallback;
  const m = isoStr.match(/T(\d{2}):(\d{2})/);
  if (!m) return fallback;
  const h = Number(m[1]) + Number(m[2]) / 60;
  return Number.isFinite(h) ? h : fallback;
}

function finiteOr(val, fallback) {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

export function getFallbackTaipeiWeather() {
  const clock = getTaipeiClock();
  return {
    source: 'default',
    temperatureC: 23,
    weatherCode: 2,
    cloudCover: 38,
    precipitation: 0,
    windKmh: 11,
    sunriseHour: 6.25,
    sunsetHour: 17.15,
    isDay: clock.hourFloat >= 6.0 && clock.hourFloat < 17.5,
    ...mapWmoWeather(2, 0, 38),
    fetchedAt: Date.now(),
  };
}

export async function fetchTaipeiLiveWeather() {
  if (typeof fetch !== 'function') {
    return getFallbackTaipeiWeather();
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return getFallbackTaipeiWeather();
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), 4500) : null;

  try {
    const res = await fetch(
      TAIPEI_WEATHER_URL,
      controller ? { signal: controller.signal } : undefined
    );
    if (!res || !res.ok) {
      return getFallbackTaipeiWeather();
    }
    const data = await res.json();
    const cur = data?.current;
    if (!cur || typeof cur !== 'object') {
      return getFallbackTaipeiWeather();
    }
    const daily = data?.daily || {};

    const weatherCode = finiteOr(cur.weather_code, 2);
    const cloudCover = Math.max(0, Math.min(100, finiteOr(cur.cloud_cover, 38)));
    const precipitation = Math.max(0, finiteOr(cur.precipitation, 0));
    const temperatureC = Math.round(finiteOr(cur.temperature_2m, 23));
    const windKmh = Math.max(0, finiteOr(cur.wind_speed_10m, 10));
    const mapped = mapWmoWeather(weatherCode, precipitation, cloudCover);

    return {
      source: 'open-meteo',
      temperatureC,
      weatherCode,
      cloudCover,
      precipitation,
      windKmh,
      sunriseHour: parseIsoHour(daily.sunrise?.[0], 6.25),
      sunsetHour: parseIsoHour(daily.sunset?.[0], 17.15),
      isDay: cur.is_day !== undefined ? Boolean(cur.is_day) : true,
      ...mapped,
      fetchedAt: Date.now(),
    };
  } catch {
    return getFallbackTaipeiWeather();
  } finally {
    if (timer) clearTimeout(timer);
  }
}
