import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '@/store/app';
import { T } from './Text';

/** Lời nhắn ngắn nổi trên thanh tab, bật bằng showToast() */
export function Toast() {
  const msg = useApp((s) => s.toast);
  const insets = useSafeAreaInsets();
  if (!msg) return null;
  return (
    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 100 + insets.bottom, alignItems: 'center', pointerEvents: 'none' }}>
      <View accessibilityLiveRegion="polite" style={{ backgroundColor: '#13241B', borderRadius: 999, paddingHorizontal: 18, paddingVertical: 10 }}>
        <T size={14} w={600} color="#fff">{msg}</T>
      </View>
    </View>
  );
}
