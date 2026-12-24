import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { C } from './theme';

export type IconName =
  | 'home' | 'search' | 'pin' | 'friends' | 'me' | 'back' | 'chev' | 'down' | 'heart' | 'share' | 'filter'
  | 'tick' | 'close' | 'lock' | 'cal' | 'plus' | 'minus' | 'copy' | 'phone';

const PATHS: Record<IconName, string[]> = {
  home: ['M4 11l8-7 8 7v9a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1z'],
  search: ['M20 20l-3.5-3.5'],
  pin: ['M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z'],
  friends: ['M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5', 'M16 14.6c2.8-.3 5 1.3 5.5 4.4'],
  me: ['M4 21c.8-4.2 4-6.5 8-6.5s7.2 2.3 8 6.5'],
  back: ['M15 5l-7 7 7 7'],
  chev: ['M9 6l6 6-6 6'],
  down: ['M6 9l6 6 6-6'],
  heart: ['M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z'],
  share: ['M12 15V3M7 8l5-5 5 5', 'M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7'],
  filter: ['M4 6h16M7 12h10M10 18h4'],
  tick: ['M5 12.5l4.5 4.5L19 7.5'],
  close: ['M6 6l12 12M18 6L6 18'],
  lock: ['M8 11V8a4 4 0 018 0v3'],
  cal: ['M3.5 10h17M8 3v4M16 3v4'],
  plus: ['M12 5v14M5 12h14'],
  minus: ['M5 12h14'],
  copy: ['M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2'],
  phone: ['M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z'],
};

type Props = { name: IconName; size?: number; color?: string; stroke?: number; fill?: string };

export function Icon({ name, size = 20, color = C.ink, stroke = 2, fill = 'none' }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {name === 'search' && <Circle cx={11} cy={11} r={7} />}
      {name === 'pin' && <Circle cx={12} cy={9.5} r={2.5} />}
      {name === 'me' && <Circle cx={12} cy={8} r={4} />}
      {name === 'friends' && <Circle cx={9} cy={8} r={3.5} />}
      {name === 'friends' && <Circle cx={17} cy={9} r={2.6} />}
      {name === 'lock' && <Rect x={5} y={11} width={14} height={10} rx={2} />}
      {name === 'cal' && <Rect x={3.5} y={5} width={17} height={15} rx={2} />}
      {name === 'copy' && <Rect x={8} y={8} width={12} height={12} rx={2} />}
      {PATHS[name].map((d) => <Path key={d} d={d} />)}
    </Svg>
  );
}

/** Dấu hiệu Unou: ô xanh bo góc với đường núi trắng */
export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 30 30">
      <Rect width={30} height={30} rx={7} fill={C.pri} />
      <Path d="M7 20c3-6 6-1 8-5s5-6 8-4" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
    </Svg>
  );
}
