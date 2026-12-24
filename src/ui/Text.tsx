import { Text, type TextProps } from 'react-native';

import { C, FONT, type Weight } from './theme';

type Props = TextProps & {
  size?: number;
  /** Độ đậm; mặc định 400 */
  w?: Weight;
  color?: string;
  /** Chữ tiêu đề hẹp Big Shoulders */
  disp?: boolean;
  /** Số có bề rộng đều nhau */
  num?: boolean;
  center?: boolean;
  lines?: number;
  /** Chiều cao dòng theo px; mặc định tự tính theo cỡ chữ */
  lh?: number;
};

/** Chữ của toàn app. Không dùng <Text> gốc để khỏi lệch font. */
export function T({ size = 15, w = 400, color, disp, num, center, lines, lh, style, ...rest }: Props) {
  return (
    <Text
      numberOfLines={lines}
      style={[
        {
          fontFamily: disp ? FONT.disp : FONT[w],
          fontSize: size,
          lineHeight: lh ?? Math.round(size * (disp ? 1.1 : size >= 20 ? 1.25 : 1.45)),
          color: color ?? (disp ? C.title : C.ink),
        },
        num && { fontVariant: ['tabular-nums'] },
        center && { textAlign: 'center' },
        style,
      ]}
      {...rest}
    />
  );
}
