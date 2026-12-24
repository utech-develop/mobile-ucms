import { PBUD, PDATES } from '@/data/fun';
import { DEST, type DestKey } from '@/data/tours';
import type { Poll, Vote } from '@/store/app';

export const newPollId = () => Date.now().toString(36);
export const destOptions = (p: Poll): [DestKey, string][] => p.dests.map((k) => [k, DEST[k].name]);
export const dateOptions = (p: Poll): [string, string][] => PDATES.filter(([k]) => p.dates.includes(k));

export type Tally<K extends string> = { key: K; label: string; count: number };
/** Đếm phiếu cho từng lựa chọn, nhiều nhất đứng đầu */
export function tally<K extends string>(options: readonly (readonly [K, string])[], votes: Vote[], pick: (v: Vote) => string[]): Tally<K>[] {
  return options
    .map(([key, label]) => ({ key, label, count: votes.filter((v) => pick(v).includes(key)).length }))
    .sort((a, b) => b.count - a.count);
}

const NAMES = ['Lan Anh', 'Hoàng', 'Thu Trang', 'Đức Minh', 'Quỳnh', 'Tuấn'];
/** Bốn phiếu mẫu để thử giao diện, chỉ dùng trong bản mô phỏng */
export function simulatedVotes(p: Poll): Vote[] {
  return [0, 1, 2, 3].map((i) => ({
    name: NAMES[(p.votes.length + i) % NAMES.length],
    d: p.dests.filter((_, j) => (j + i) % 2 === 0 || j === 0).slice(0, 2),
    t: [p.dates[i % p.dates.length]],
    b: PBUD[(i + 1) % PBUD.length][0],
  }));
}
