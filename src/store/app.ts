/**
 * Kho trạng thái của app. Phần `saved` ghi xuống máy (AsyncStorage), phần còn lại chỉ sống trong phiên.
 * Đọc: `const user = useApp((s) => s.user)`. Bộ chọn phải trả về giá trị có sẵn trong state
 * (không tạo mảng/đối tượng mới), nếu cần tính toán thì lấy slice rồi tính bằng hàm trong selectors.ts.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { CH_DEF, RC, type Character } from '@/data/character';
import type { QuizKey } from '@/data/fun';
import { PLACE_PROV, type Place } from '@/data/places';
import type { DestKey } from '@/data/tours';
import { today } from '@/lib/format';

export type User = { name: string; email: string; phone: string; via: string };
export type Booking = { code: string; phone: string; tour: string; dep: number; ad: number; kid: number; name: string; st: number };
export type Vote = { name: string; d: DestKey[]; t: string[]; b: string; me?: boolean };
export type PollRequest = { code: string; d: DestKey; cos: number; phone: string };
export type Poll = { title: string; by: string; dests: DestKey[]; dates: string[]; votes: Vote[]; at: string; req?: PollRequest };
export type TourFilter = { d: DestKey | ''; days: string; price: string; month: string; type: string; q: string; sort: 'soon' | 'lo' | 'hi' };
/** Lựa chọn đang giữ chỗ: tour, thứ tự ngày khởi hành, số người lớn, trẻ em */
export type Selection = { id: string; dep: number; ad: number; kid: number };

type Persisted = {
  user: User | null;
  /** Nhân vật đã lưu; null là chưa tạo */
  char: Character | null;
  /** Địa danh đã check-in: id -> ngày dd/mm/yyyy */
  open: Record<string, string>;
  /** Địa danh check-in gần nhất */
  last: string;
  /** Tỉnh, thành tự khai: id -> ngày */
  self: Record<string, string>;
  /** Id tour đã lưu */
  saved: string[];
  bookings: Booking[];
  polls: Record<string, Poll>;
  quiz: QuizKey | null;
  friends: { added: string[]; likes: Record<string, boolean>; req: 'pending' | 'ok' | 'no'; priv: 'friends' | 'me' };
};
type Session = {
  ready: boolean;
  filter: TourFilter;
  sel: Selection | null;
  lastBooking: Booking | null;
  toast: string;
  /** Địa danh đang chọn trên bản đồ check-in */
  mapSel: string;
  mapTab: 'tinh' | 'dd';
  /** Lời nhắn ở khung check-in */
  mapMsg: { text: string; tone: 'ok' | 'err' | ''; rc?: string };
  /** Trang phục vùng miền vừa mở, để màn Nhân vật mặc thử sẵn */
  wearNext: string;
};
export type AppState = Persisted & Session;

export const FILTER_DEF: TourFilter = { d: '', days: '', price: '', month: '', type: '', q: '', sort: 'soon' };
const PERSIST_DEF: Persisted = {
  user: null, char: null, open: {}, last: '', self: {}, saved: [],
  bookings: [{ code: 'UNU-261205-0417', phone: '0912345678', tour: 'halong-2n1d', dep: 0, ad: 2, kid: 1, name: 'Nguyễn Thu Trang', st: 2 }],
  polls: {}, quiz: null,
  friends: { added: [], likes: {}, req: 'pending', priv: 'friends' },
};
const SESSION_DEF: Session = {
  ready: false, filter: FILTER_DEF, sel: null, lastBooking: null, toast: '',
  mapSel: '', mapTab: 'tinh', mapMsg: { text: '', tone: '' }, wearNext: '',
};
const PERSIST_KEYS = Object.keys(PERSIST_DEF) as (keyof Persisted)[];
const STORAGE_KEY = 'unou-app-v1';

let state: AppState = { ...PERSIST_DEF, ...SESSION_DEF };
const listeners = new Set<() => void>();

export const getApp = () => state;
export function setApp(patch: Partial<AppState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
  if (PERSIST_KEYS.some((k) => k in patch)) {
    const keep = Object.fromEntries(PERSIST_KEYS.map((k) => [k, state[k]]));
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(keep)).catch(() => {
      /* máy hết chỗ hoặc bị chặn: app vẫn chạy, chỉ không nhớ */
    });
  }
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
export function useApp<T>(select: (s: AppState) => T): T {
  const get = () => select(state);
  return useSyncExternalStore(subscribe, get, get);
}
/** Gọi một lần lúc mở app */
export async function loadApp() {
  let saved: Partial<Persisted> = {};
  try {
    saved = JSON.parse((await AsyncStorage.getItem(STORAGE_KEY)) ?? '{}');
  } catch {
    /* dữ liệu hỏng: bắt đầu lại từ mặc định */
  }
  state = { ...state, ...saved, ready: true };
  listeners.forEach((l) => l());
}

/* ---------- Hành động ---------- */
let toastTimer: ReturnType<typeof setTimeout> | undefined;
export function showToast(msg: string) {
  setApp({ toast: msg });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => setApp({ toast: '' }), 1800);
}
export function toggleSaved(id: string) {
  const on = !state.saved.includes(id);
  setApp({ saved: on ? [...state.saved, id] : state.saved.filter((x) => x !== id) });
  showToast(on ? 'Đã lưu tour' : 'Đã bỏ lưu tour');
}
export const setFilter = (patch: Partial<TourFilter>) => setApp({ filter: { ...state.filter, ...patch } });
/** Đặt lại toàn bộ bộ lọc, chỉ giữ các mục truyền vào */
export const resetFilter = (patch: Partial<TourFilter> = {}) => setApp({ filter: { ...FILTER_DEF, ...patch } });

/** Đăng nhập; lần đầu tạo luôn nhân vật mang tên người dùng */
export function signIn(user: User) {
  setApp({
    user,
    char: state.char ?? { ...CH_DEF, name: user.name },
    mapMsg: { text: `Xin chào ${user.name}. Tiến trình bản đồ đã gắn với tài khoản của bạn.`, tone: 'ok' },
  });
}
export const signOut = () => setApp({ user: null, mapMsg: { text: '', tone: '' } });

/** Tô hoặc bỏ tô một tỉnh. Tỉnh đã xác thực bằng check-in thì không bỏ được. */
export function toggleProv(id: string) {
  if (Object.keys(state.open).some((pl) => PLACE_PROV[pl] === id)) return;
  const self = { ...state.self };
  if (self[id]) delete self[id];
  else self[id] = today();
  setApp({ self });
}
/** Mở khoá địa danh. `how` là phần chú thích thêm, ví dụ " (mô phỏng)" */
export function unlockPlace(p: Place, how = '') {
  const fresh = !state.open[p.id];
  const rc = fresh ? RC.find((x) => x.place === p.id) : undefined;
  setApp({
    open: fresh ? { ...state.open, [p.id]: today() } : state.open,
    last: p.id,
    mapSel: p.id,
    mapMsg: {
      tone: 'ok',
      text: fresh ? `Đã mở khoá ${p.name}${how}.` : `Bạn đã mở ${p.name} từ trước. Nhân vật đã chuyển tới đây.`,
      rc: rc?.id,
    },
  });
}
/** Tạo yêu cầu giữ chỗ từ lựa chọn hiện tại, trả về đơn vừa tạo */
export function createBooking(name: string, phone: string): Booking | null {
  const s = state.sel;
  if (!s) return null;
  const b: Booking = {
    code: 'UNU-261208-' + String(400 + state.bookings.length * 37).padStart(4, '0'),
    phone, name, tour: s.id, dep: s.dep, ad: s.ad, kid: s.kid, st: 0,
  };
  setApp({ bookings: [...state.bookings, b], lastBooking: b });
  return b;
}
export function savePoll(id: string, poll: Poll) {
  setApp({ polls: { ...state.polls, [id]: poll } });
}
