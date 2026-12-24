import { memo, useId, useMemo } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { avatarXml, costumeXml, grayXml, silhouetteXml } from '@/art/avatar';
import { sceneXml } from '@/art/scenes';
import { CH_DEF, rcOf, type Character } from '@/data/character';
import { DEST, type DestKey } from '@/data/tours';
import { useApp } from '@/store/app';
import { wornCostume } from '@/store/selectors';
import { C } from './theme';

/** Ảnh minh hoạ điểm đến, phủ kín khung cha. `v` = 0..2 là biến thể. */
export const Scene = memo(function Scene({ d, v = 0, style }: { d: DestKey; v?: number; style?: StyleProp<ViewStyle> }) {
  // Mã gradient phải khác nhau giữa các lần vẽ: trên web, hai SVG trùng mã thì ảnh sau mất nền trời
  const uid = useId().replace(/\W/g, '');
  const xml = useMemo(() => sceneXml(d, v % 3).replace(/id="(g\w+)"/g, `id="$1_${uid}"`).replace(/url\(#(g\w+)\)/g, `url(#$1_${uid})`), [d, v, uid]);
  return (
    <View style={[styles.fill, style]} accessible accessibilityRole="image" accessibilityLabel={`Ảnh minh hoạ ${DEST[d].name}`}>
      <SvgXml xml={xml} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />
    </View>
  );
});

type AvatarProps = {
  c: Character;
  /** Bề ngang px. Toàn thân cao 4/3 bề ngang; chỉ đầu thì vuông. */
  size?: number;
  head?: boolean;
  /** Id bộ vùng miền để vẽ, bất kể đã mở khoá chưa. Bỏ trống là đồ thường. */
  costume?: string;
  /** Tô xám toàn bộ (trang phục chưa mở) */
  silhouette?: boolean;
  /** Đen trắng (bộ của bạn bè chưa mở) */
  gray?: boolean;
};
/** Vẽ một nhân vật. Tự quyết định `costume`; với nhân vật của chính người dùng thì dùng <MyAvatar>. */
export const Avatar = memo(function Avatar({ c, size = 96, head = false, costume, silhouette, gray }: AvatarProps) {
  const xml = useMemo(() => {
    const x = rcOf(costume) ? costumeXml(c, costume as string, head) : avatarXml(c, head);
    return silhouette ? silhouetteXml(x) : gray ? grayXml(x) : x;
  }, [c, head, costume, silhouette, gray]);
  return <SvgXml xml={xml} width={size} height={head ? size : (size * 4) / 3} />;
});

/** Nhân vật đã lưu của người dùng, mặc đúng bộ đang chọn nếu đã mở khoá */
export function MyAvatar({ size, head }: { size?: number; head?: boolean }) {
  const char = useApp((s) => s.char) ?? CH_DEF;
  const open = useApp((s) => s.open);
  return <Avatar c={char} size={size} head={head} costume={wornCostume(char, open)?.id} />;
}

/** Đầu nhân vật trong khung tròn */
export function HeadCircle({ c, size = 44, costume, bg = C.sky }: { c: Character; size?: number; costume?: string; bg?: string }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: bg }}>
      <Avatar c={c} size={size} head costume={costume} />
    </View>
  );
}

const styles = StyleSheet.create({ fill: { width: '100%', height: '100%', overflow: 'hidden' } });
