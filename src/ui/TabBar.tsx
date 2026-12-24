import { usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from './Icon';
import { T } from './Text';
import { C } from './theme';

const TABS = [
  ['/', 'Trang chủ', 'home'], ['/tour', 'Tìm tour', 'search'], ['/ban-do', 'Check-in', 'pin'], ['/ban-be', 'Bạn bè', 'friends'], ['/toi', 'Tôi', 'me'],
] as const satisfies readonly (readonly [string, string, IconName])[];

/** Thanh tab dưới đáy, nút Check-in nổi ở giữa */
export function TabBar() {
  const router = useRouter();
  const path = usePathname();
  const insets = useSafeAreaInsets();
  return (
    <View style={[s.bar, { paddingBottom: 6 + insets.bottom }]} accessibilityRole="tablist">
      {TABS.map(([href, label, icon]) => {
        const on = path === href, mid = icon === 'pin';
        const color = on ? C.pri : mid ? C.ink : C.soft;
        return (
          <Pressable key={href} accessibilityRole="tab" accessibilityLabel={label} accessibilityState={{ selected: on }} onPress={() => router.navigate(href)} style={s.item}>
            {mid ? <View style={s.mid}><Icon name="pin" size={30} color="#fff" /></View> : <Icon name={icon} size={24} color={color} />}
            <T size={11.5} w={600} color={color} lh={16}>{label}</T>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'flex-end', paddingTop: 6, paddingHorizontal: 4, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: C.line },
  item: { flex: 1, minHeight: 52, alignItems: 'center', justifyContent: 'flex-end', gap: 4, paddingBottom: 2 },
  mid: { width: 72, height: 72, marginTop: -40, borderRadius: 36, borderWidth: 5, borderColor: '#fff', backgroundColor: C.pri, alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(23,124,77,0.35)' },
});
