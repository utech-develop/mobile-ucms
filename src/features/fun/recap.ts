import { PROV, PROV_DEST, REG_KEYS, type Province, type RegionKey } from '@/data/places';
import { TOURS, type Tour } from '@/data/tours';
import { km } from '@/lib/format';
import { provState } from '@/store/selectors';
import type { AppState } from '@/store/app';

type MapSlice = Pick<AppState, 'open' | 'self'>;
export const visitedProvs = (s: MapSlice) => PROV.filter((p) => provState(s, p.id));

/** Miền có tỉ lệ tỉnh đã đi cao nhất đứng đầu: [miền, đã đi, tổng] */
export function regionRanking(s: MapSlice): [RegionKey, number, number][] {
  return REG_KEYS.map((r): [RegionKey, number, number] => {
    const ps = PROV.filter((p) => p.reg === r);
    return [r, ps.filter((p) => provState(s, p.id)).length, ps.length];
  }).sort((a, b) => b[1] / b[2] - a[1] / a[2]);
}

/** Cặp tỉnh đã đi xa nhau nhất, khoảng cách tính bằng km. Chưa đi tới hai nơi thì trả về undefined. */
export function farthestPair(visited: Province[]): { a: Province; b: Province; km: number } | undefined {
  let best: { a: Province; b: Province; km: number } | undefined;
  visited.forEach((a, i) => {
    visited.slice(i + 1).forEach((b) => {
      const d = km(a.lat, a.lon, b.lat, b.lon);
      if (!best || d > best.km) best = { a, b, km: d };
    });
  });
  return best && best.km > 0 ? best : undefined;
}

/** Gợi ý năm sau: tỉnh chưa đi nhưng có tour, tối đa hai nơi */
export function nextTrips(s: MapSlice, n = 2): { p: Province; tour: Tour }[] {
  return PROV.flatMap((p) => {
    const dest = PROV_DEST[p.id];
    const tour = dest && !provState(s, p.id) ? TOURS.find((t) => t.d === dest) : undefined;
    return tour ? [{ p, tour }] : [];
  }).slice(0, n);
}
