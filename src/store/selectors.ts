/** Các phép tính trên state, tách khỏi React để dùng ở đâu cũng được. */
import { RC, rcOf, type Character, type Costume } from '@/data/character';
import { PLACE_PROV, PLACES, PROV, REG_KEYS, type RegionKey } from '@/data/places';
import { FR, PLAYERS, type Friend, type Player } from '@/data/social';
import { CO, DEST, INT, TOURS, type Tour } from '@/data/tours';
import { fold, nextDep, parseVN, pd } from '@/lib/format';
import type { AppState, Selection, TourFilter } from './app';

/* ---------- Tour ---------- */
const time = (t: Tour) => { const n = nextDep(t); return n ? pd(n[0]).getTime() : Infinity; };
export const bySoonest = (a: Tour, b: Tour) => time(a) - time(b) || 0;
export function filterTours(f: TourFilter): Tour[] {
  const q = fold(f.q.trim());
  const r = TOURS.filter((t) =>
    (!f.d || t.d === f.d)
    && (!f.type || t.type === f.type)
    && (!f.days || (f.days === '1' ? t.days === 1 : f.days === '2-3' ? t.days >= 2 && t.days <= 3 : t.days >= 4))
    && (!f.price || (f.price === 'lo' ? t.price < 3e6 : f.price === 'mid' ? t.price >= 3e6 && t.price <= 4e6 : t.price > 4e6))
    && (!f.month || t.dep.some((x) => x[0].startsWith(f.month) && x[1] > 0))
    && (!q || fold([t.t, DEST[t.d].name, DEST[t.d].area, CO[t.co].name, t.from, t.type].join(' ')).includes(q)));
  return r.sort(f.sort === 'lo' ? (a, b) => a.price - b.price : f.sort === 'hi' ? (a, b) => b.price - a.price : bySoonest);
}
/** Điểm quan tâm: lượt xem + 4 x lưu + 25 x giữ chỗ. per: 0 = 7 ngày, 1 = 30 ngày */
export const interestScore = (t: Tour, per: 0 | 1) => { const x = INT[t.id][per]; return x[0] + x[1] * 4 + x[2] * 25; };
export const topTours = (per: 0 | 1, n = 5) => [...TOURS].sort((a, b) => interestScore(b, per) - interestScore(a, per)).slice(0, n);
export const tourOf = (id?: string) => TOURS.find((t) => t.id === id);
/** Lựa chọn mặc định khi mở một tour: chuyến gần nhất còn chỗ, 2 người lớn */
export const defaultSelection = (t: Tour): Selection => {
  const n = nextDep(t);
  return { id: t.id, dep: n ? t.dep.indexOf(n) : 0, ad: 2, kid: 0 };
};
/** Giá trẻ em đi theo giá của ngày khởi hành */
export function priceOf(t: Tour, s: Selection) {
  const [date, seats, adult] = t.dep[s.dep];
  const kid = Math.round((t.kid * adult) / t.price);
  return { date, seats, adult, kid, total: s.ad * adult + s.kid * kid, over: s.ad + s.kid > seats };
}

/* ---------- Bản đồ 34 tỉnh ---------- */
export type ProvState = 'v' | 's' | '';
type MapSlice = Pick<AppState, 'open' | 'self'>;
const verifiedIn = (open: Record<string, string>, id: string) => Object.keys(open).some((pl) => PLACE_PROV[pl] === id);
/** 'v' đã xác thực, 's' tự khai, '' chưa đến */
export const provState = (s: MapSlice, id: string): ProvState => (verifiedIn(s.open, id) ? 'v' : s.self[id] ? 's' : '');
export const provCount = (s: MapSlice) => PROV.filter((p) => provState(s, p.id)).length;
export const verifiedCount = (s: MapSlice) => PROV.filter((p) => verifiedIn(s.open, p.id)).length;
export const regionCount = (s: MapSlice, r: RegionKey): [done: number, total: number] => {
  const ps = PROV.filter((p) => p.reg === r);
  return [ps.filter((p) => provState(s, p.id)).length, ps.length];
};

/* ---------- Nhân vật, trang phục ---------- */
export const costumeOpen = (open: Record<string, string>, r?: Costume) => !!(r && open[r.place]);
export const costumeCount = (open: Record<string, string>) => RC.filter((r) => costumeOpen(open, r)).length;
/** Bộ vùng miền đang mặc thật sự (đã chọn và đã mở khoá) */
export const wornCostume = (c: Character, open: Record<string, string>) => { const r = rcOf(c.rc); return costumeOpen(open, r) ? r : undefined; };
export const myName = (s: Pick<AppState, 'char' | 'user'>) => s.char?.name || s.user?.name || '';

/* ---------- Bạn bè ---------- */
type FriendSlice = AppState['friends'];
export const isFriend = (fs: FriendSlice, f: Friend) => (f.request ? fs.req === 'ok' : f.code ? fs.added.includes(f.id) : true);
export const friendList = (fs: FriendSlice) => FR.filter((f) => isFriend(fs, f));
export const friendWorn = (f: Friend) => wornCostume(f.c, f.places);
export const friendVerified = (f: Friend, id: string) => verifiedIn(f.places, id);
export const friendProvState = (f: Friend, id: string): ProvState => (f.priv ? '' : verifiedIn(f.places, id) ? 'v' : f.self.includes(id) ? 's' : '');
export const friendProvCount = (f: Friend) => PROV.filter((p) => friendProvState(f, p.id)).length;
/** Địa danh check-in gần nhất: [id, ngày] */
export const friendLast = (f: Friend) => Object.entries(f.places).sort((a, b) => parseVN(b[1]).getTime() - parseVN(a[1]).getTime())[0];
export const myFriendCode = (name: string) => 'UNOU-' + (fold(name || 'BAN').replace(/[^a-z]/g, '').slice(-4).toUpperCase() || 'BAN') + '24';

/* ---------- Bảng xếp hạng ---------- */
export type RankPeriod = 'all' | 'month' | 'week';
export type RankRow = Player & { you?: boolean; rank: number };
export function ranking(s: Pick<AppState, 'open' | 'char' | 'user'>, per: RankPeriod, fallback: Character): { list: RankRow[]; me?: RankRow } {
  const days = Object.values(s.open).map(parseVN);
  const now = new Date(), wk = new Date(now);
  wk.setDate(now.getDate() - 7);
  const mine: Player & { you: true } = {
    name: myName(s) || 'Bạn', you: true, all: days.length,
    month: days.filter((d) => d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()).length,
    week: days.filter((d) => d >= wk).length,
    c: s.char ?? fallback,
    last: Object.values(s.open).sort((a, b) => parseVN(b).getTime() - parseVN(a).getTime())[0] ?? '',
    regs: REG_KEYS.filter((r) => PLACES.filter((p) => p.reg === r).every((p) => s.open[p.id])),
  };
  const all: (Player & { you?: boolean })[] = [...PLAYERS, ...(mine.all && s.user ? [mine] : [])];
  all.sort((a, b) => b[per] - a[per] || (a.you ? -1 : b.you ? 1 : 0));
  let rank = 0, prev = NaN;
  const list = all.map((x, i) => {
    if (x[per] !== prev) { rank = i + 1; prev = x[per]; }
    return { ...x, rank };
  });
  return { list, me: list.find((x) => x.you) };
}
