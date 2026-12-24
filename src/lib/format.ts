import type { Departure, Tour } from '@/data/tours';

/**
 * Mốc "hôm nay" của dữ liệu mẫu. Lịch khởi hành mẫu nằm quanh tháng 12/2026 nên mockup cố định ngày này.
 * Khi nối API thật, đổi thành `new Date()`.
 */
export const NOW = new Date(2026, 11, 8);

const WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const p2 = (n: number) => String(n).padStart(2, '0');
/** Tự chèn dấu chấm vì Hermes có thể thiếu Intl cho vi-VN. */
export const grp = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** 3290000 -> "3.290.000đ" */
export const vnd = (n: number) => grp(n) + 'đ';
/** 4820 -> "4,8k" */
export const kfmt = (n: number) => (n >= 1000 ? String(Math.round(n / 100) / 10).replace('.', ',') + 'k' : String(n));
/** "2026-12-09" -> Date */
export const pd = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};
/** "2026-12-09" -> "T4, 09/12" */
export const dm = (iso: string) => {
  const d = pd(iso);
  return `${WD[d.getDay()]}, ${p2(d.getDate())}/${p2(d.getMonth() + 1)}`;
};
/** "2026-12-09" -> "T4, 09/12/2026" */
export const dmy = (iso: string) => `${dm(iso)}/${iso.slice(0, 4)}`;
/** "09/12/2026" -> Date */
export const parseVN = (t: string) => {
  const [d, m, y] = t.split('/').map(Number);
  return new Date(y, m - 1, d);
};
/** Ngày thật hôm nay, "24/12/2026" */
export const today = () => {
  const d = new Date();
  return `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${d.getFullYear()}`;
};
export const dur = (t: Tour) => (t.days === 1 ? '1 ngày' : `${t.days} ngày ${t.days - 1} đêm`);
/** Chuyến gần nhất còn chỗ */
export const nextDep = (t: Tour): Departure | undefined => t.dep.find((x) => x[1] > 0 && pd(x[0]) >= NOW);
/** Bỏ dấu, chữ thường, để tìm kiếm */
export const fold = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
/** Bỏ khoảng trắng, chấm, gạch trong số điện thoại */
export const cleanPhone = (s: string) => s.replace(/[\s.-]/g, '');
export const isPhone = (s: string) => /^0\d{9}$/.test(cleanPhone(s));
export const isEmail = (s: string) => /^\S+@\S+\.\S+$/.test(s);
export const lastWord = (s: string) => s.trim().split(/\s+/).slice(-1)[0] ?? '';
/** Khoảng cách đường chim bay (km) */
export const km = (a: number, b: number, c: number, d: number) => {
  const R = 6371, t = Math.PI / 180;
  const x = Math.sin(((c - a) * t) / 2) ** 2 + Math.cos(a * t) * Math.cos(c * t) * Math.sin(((d - b) * t) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
};
