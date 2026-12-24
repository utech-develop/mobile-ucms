import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { DEST, DEST_KEYS, TOURS } from '@/data/tours';
import { Card, C, Scene, T } from '@/ui';

/** Thẻ điểm đến, bấm để xem tour của điểm đó */
export function Destinations() {
  const router = useRouter();
  return DEST_KEYS.map((k, i) => {
    const d = DEST[k];
    const count = TOURS.filter((t) => t.d === k).length;
    return (
      <Card key={k} label={d.name} onPress={() => router.push(`/dd/${k}`)} style={{ padding: 0, overflow: 'hidden' }}>
        <View style={{ aspectRatio: 16 / 10 }}><Scene d={k} v={i} /></View>
        <View style={{ padding: 16, gap: 6 }}>
          <T w={700} size={18}>{d.name}</T>
          <T size={13} color={C.soft}>{`${d.area} · ${count} tour`}</T>
          <T size={14} color={C.soft}>{d.intro}</T>
        </View>
      </Card>
    );
  });
}
