import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { CO, DEST, TOURS, type CompanyKey, type Tour } from '@/data/tours';
import { dm, dur, nextDep, vnd } from '@/lib/format';
import { toggleSaved, useApp } from '@/store/app';
import { Scene } from './Art';
import { Icon } from './Icon';
import { T } from './Text';
import { C } from './theme';

export function CompanyLogo({ co, size = 44 }: { co: CompanyKey; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size > 30 ? 8 : 6, backgroundColor: CO[co].color, alignItems: 'center', justifyContent: 'center' }}>
      <T w={800} size={size * (size > 30 ? 0.36 : 0.45)} lh={size} color="#fff">{CO[co].short}</T>
    </View>
  );
}
export function Verified({ short }: { short?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Icon name="tick" size={14} stroke={3} color={C.pri} />
      <T w={600} size={13} color={C.pri} style={{ flexShrink: 1 }}>{short ? 'Đã xác minh' : 'Đã xác minh giấy phép lữ hành'}</T>
    </View>
  );
}

/** Nút trái tim lưu tour */
export function SaveBtn({ id, plain, style }: { id: string; plain?: boolean; style?: StyleProp<ViewStyle> }) {
  const on = useApp((s) => s.saved.includes(id));
  const name = TOURS.find((t) => t.id === id)?.t ?? 'tour';
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={`${on ? 'Bỏ lưu' : 'Lưu'} ${name}`} onPress={() => toggleSaved(id)} hitSlop={4} style={[st.save, plain && { backgroundColor: 'transparent' }, style]}>
      <Icon name="heart" color={on ? C.heart : C.ink} fill={on ? C.heart : 'none'} />
    </Pressable>
  );
}

/** Thẻ dọc rộng 236, dùng trong hàng cuộn ngang */
export function TourCard({ t, v = 0, width = 236 }: { t: Tour; v?: number; width?: number | '100%' }) {
  const router = useRouter();
  const n = nextDep(t);
  return (
    <View style={{ width }}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${t.t}, từ ${vnd(t.price)}`} onPress={() => router.push(`/tour/${t.id}`)} style={({ pressed }) => [{ gap: 6 }, pressed && { opacity: 0.85 }]}>
        <View style={st.cardPic}>
          <Scene d={t.d} v={v} />
          <View style={st.dur}><T size={12} w={600} lh={18} color="#fff">{dur(t)}</T></View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <CompanyLogo co={t.co} size={20} />
          <T size={12.5} color={C.soft} lines={1} style={{ flexShrink: 1 }}>{CO[t.co].name}</T>
        </View>
        <T w={700} size={15} lh={20} lines={2} style={{ minHeight: 40 }}>{t.t}</T>
        <View style={st.between}>
          <T size={12.5} color={C.soft}>từ <T w={700} size={16} num color={C.pri}>{vnd(t.price)}</T></T>
          {n && <T size={12.5} w={n[1] <= 5 ? 600 : 400} color={n[1] <= 5 ? C.low : C.soft}>{dm(n[0])}</T>}
        </View>
      </Pressable>
      <SaveBtn id={t.id} style={{ position: 'absolute', top: 8, right: 8 }} />
    </View>
  );
}

/** Thẻ ngang trong danh sách tour */
export function TourRow({ t, v = 0 }: { t: Tour; v?: number }) {
  const router = useRouter();
  const n = nextDep(t);
  const low = !!n && n[1] <= 5;
  return (
    <View>
      <Pressable accessibilityRole="button" accessibilityLabel={`${t.t}, ${vnd(t.price)}`} onPress={() => router.push(`/tour/${t.id}`)} style={({ pressed }) => [st.row, pressed && { backgroundColor: C.hover }]}>
        <View style={st.rowPic}><Scene d={t.d} v={v} /></View>
        <View style={{ flex: 1, gap: 3 }}>
          <T size={12} color={C.soft} style={{ paddingRight: 30 }}>{DEST[t.d].name} · {t.type}</T>
          <T w={700} size={15} lh={20} lines={2} style={{ paddingRight: 30 }}>{t.t}</T>
          <T size={12.5} color={C.soft}>{dur(t)} · từ {t.from}</T>
          <View style={{ marginTop: 'auto' }}>
            <T w={700} size={17} num color={C.pri}>{vnd(t.price)}</T>
            <T size={12} w={low ? 600 : 400} color={low ? C.low : C.soft}>{n ? `${dm(n[0])} · còn ${n[1]} chỗ` : 'Chưa có lịch'}</T>
          </View>
        </View>
      </Pressable>
      <SaveBtn id={t.id} plain style={{ position: 'absolute', top: 6, right: 6 }} />
    </View>
  );
}

const st = StyleSheet.create({
  save: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center' },
  cardPic: { height: 148, borderRadius: 16, overflow: 'hidden' },
  dur: { position: 'absolute', left: 8, bottom: 8, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 999, backgroundColor: 'rgba(18,53,36,0.78)' },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  row: { flexDirection: 'row', gap: 12, padding: 10, borderWidth: 1, borderColor: C.line, borderRadius: 18, backgroundColor: '#fff' },
  rowPic: { width: 112, minHeight: 128, borderRadius: 12, overflow: 'hidden' },
});
