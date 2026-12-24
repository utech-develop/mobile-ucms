import * as Location from 'expo-location';

import { PLACES, RADIUS_KM, type Place } from '@/data/places';
import { km } from '@/lib/format';

export type Fix = { kind: 'ok'; lat: number; lon: number } | { kind: 'denied' } | { kind: 'off' } | { kind: 'error' };

const TIMEOUT_MS = 10_000;

/** Lấy vị trí hiện tại. Chỉ tính 10 giây cho lúc dò GPS, không tính lúc người dùng đọc hộp thoại xin quyền */
export async function readFix(): Promise<Fix> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const perm = await Location.requestForegroundPermissionsAsync();
    if (perm.status !== 'granted') return { kind: 'denied' };
    if (!(await Location.hasServicesEnabledAsync())) return { kind: 'off' };
    const timeout = new Promise<Fix>((resolve) => { timer = setTimeout(() => resolve({ kind: 'error' }), TIMEOUT_MS); });
    const locate = Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced })
      .then((pos): Fix => ({ kind: 'ok', lat: pos.coords.latitude, lon: pos.coords.longitude }), (): Fix => ({ kind: 'error' }));
    return await Promise.race([locate, timeout]);
  } catch {
    return { kind: 'error' };
  } finally {
    clearTimeout(timer);
  }
}

/** Địa danh gần nhất với toạ độ, kèm khoảng cách km */
export function nearestPlace(lat: number, lon: number): { place: Place; dist: number } {
  let best = { place: PLACES[0], dist: Infinity };
  for (const place of PLACES) {
    const dist = km(lat, lon, place.lat, place.lon);
    if (dist < best.dist) best = { place, dist };
  }
  return best;
}

export const inReach = (dist: number) => dist <= RADIUS_KM;
export const distText = (d: number) => (d < 100 ? d.toFixed(1) : String(Math.round(d)));
