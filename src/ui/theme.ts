/** Màu, chữ, bo góc lấy từ CSS bản điện thoại của mockup (docs/mockup/app.css.txt). */
export const C = {
  bg: '#FFFFFF',
  ink: '#13241B',
  title: '#123524',
  soft: '#4A5C52',
  mute: '#6B8577',
  line: '#DCEBE2',
  field: '#C5DDCF',
  pri: '#177C4D',
  priDark: '#126640',
  tint: '#E7F6EE',
  hover: '#F1FAF5',
  chip: '#EEF5F1',
  input: '#F1F6F3',
  seg: '#EEF3F0',
  mint: '#E4F5EB',
  mint2: '#CDEBDA',
  low: '#B45309',
  err: '#B42318',
  heart: '#C0392B',
  amber: '#E8B04B',
  amberBg: '#FFF6E5',
  amberLine: '#F3D9A6',
  gold: '#FFE08A',
  self: '#9ED8B7',
  selfLine: '#4FAF7E',
  none: '#E3EDE7',
  noneLine: '#B5CDBF',
  sky: '#EAF3F6',
  backdrop: 'rgba(10,25,18,0.45)',
  white: '#FFFFFF',
} as const;

export const FONT = {
  400: 'BeVietnamPro_400Regular',
  500: 'BeVietnamPro_500Medium',
  600: 'BeVietnamPro_600SemiBold',
  700: 'BeVietnamPro_700Bold',
  800: 'BeVietnamPro_800ExtraBold',
  /** Chữ tiêu đề lớn, hẹp */
  disp: 'BigShouldersDisplay_800ExtraBold',
} as const;
export type Weight = 400 | 500 | 600 | 700 | 800;

/** Lề ngang chung của mọi màn */
export const GUTTER = 16;

/** Pha màu hex với trắng (hoặc đen), thay cho color-mix của CSS. ratio = phần của màu gốc, 0..1 */
export function mix(hex: string, ratio: number, base: '#fff' | '#000' = '#fff'): string {
  const n = parseInt(hex.slice(1), 16);
  const b = base === '#fff' ? 255 : 0;
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((c) => Math.round(c * ratio + b * (1 - ratio)));
  return '#' + ch.map((c) => c.toString(16).padStart(2, '0')).join('');
}
