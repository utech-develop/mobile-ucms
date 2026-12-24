import { View } from 'react-native';
import { RC } from '@/data/character';
import { placeOf } from '@/data/places';
import type { Friend } from '@/data/social';
import { costumeOpen, friendWorn } from '@/store/selectors';
import { useApp } from '@/store/app';
import { Avatar, C, T } from '@/ui';

/** Tủ đồ vùng miền của bạn: bộ đã mở hiện đầy đủ, bộ chưa mở là hình xám */
export function Wardrobe({ f }: { f: Friend }) {
  const open = useApp((s) => s.open);
  const worn = friendWorn(f);
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
      {RC.map((r) => {
        const has = !!f.places[r.place];
        const mine = costumeOpen(open, r);
        const place = placeOf(r.place)?.name ?? '';
        const state = !has ? 'Chưa mở' : worn?.id === r.id ? 'Đang mặc' : `Mở ở ${place}`;
        return (
          <View key={r.id} accessible accessibilityLabel={`${r.name}. ${state}`} style={{ flexGrow: 1, flexBasis: '40%', alignItems: 'center', gap: 4, padding: 12, borderRadius: 16, backgroundColor: has ? C.white : '#F4F7F5', borderWidth: 1, borderColor: C.line }}>
            <Avatar c={f.c} size={64} costume={r.id} gray={!has} />
            <T w={700} size={14} center>{r.name.split(',')[0]}</T>
            <T size={12.5} color={C.soft} center>{state}</T>
            {has && !mine && <T size={12} w={600} color={C.pri} center>{`Bạn chưa có · đến ${place} để mở`}</T>}
          </View>
        );
      })}
    </View>
  );
}
