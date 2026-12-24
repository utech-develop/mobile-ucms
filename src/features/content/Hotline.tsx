import { Linking, Pressable } from 'react-native';

import { cleanPhone } from '@/lib/format';
import { showToast } from '@/store/app';
import { C, T } from '@/ui';

/** Số hotline bấm được để gọi */
export function Hotline({ num }: { num: string }) {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`Gọi ${num}`}
      onPress={() => Linking.openURL(`tel:${cleanPhone(num)}`).catch(() => showToast('Không mở được ứng dụng gọi điện.'))}
      hitSlop={8}
      style={{ minHeight: 44, justifyContent: 'center' }}>
      <T w={700} size={16} num color={C.pri}>{num}</T>
    </Pressable>
  );
}
