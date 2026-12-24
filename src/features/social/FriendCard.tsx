import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { RC } from '@/data/character';
import { placeOf } from '@/data/places';
import type { Friend } from '@/data/social';
import { friendLast, friendProvCount, friendWorn } from '@/store/selectors';
import { Avatar, C, T } from '@/ui';

/** Thẻ một người bạn trong danh sách: nhân vật, số tỉnh, trang phục, lần check-in gần nhất */
export function FriendCard({ f }: { f: Friend }) {
  const router = useRouter();
  const worn = friendWorn(f);
  const last = friendLast(f);
  const lastPlace = last ? placeOf(last[0])?.name : undefined;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Xem nhân vật của ${f.name}`} onPress={() => router.push(`/bb/${f.id}`)} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: 18, borderWidth: 1, borderColor: C.line, backgroundColor: pressed ? C.hover : C.white })}>
      <LinearGradient colors={['#EAF7EF', '#D3EEDD']} style={{ width: 76, height: 100, borderRadius: 14, alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden' }}>
        <Avatar c={f.c} size={70} costume={worn?.id} />
      </LinearGradient>
      <View style={{ flex: 1, gap: 3 }}>
        <T w={600} size={16}>{f.name}</T>
        <T size={13}>
          {f.priv ? 'Bản đồ riêng tư' : <><T w={700} size={13}>{String(friendProvCount(f))}</T>/34 tỉnh, thành</>} · <T w={700} size={13}>{String(RC.filter((r) => f.places[r.place]).length)}</T>/{RC.length} trang phục
        </T>
        <T size={13} color={C.soft}>{worn ? `Đang mặc: ${worn.name.split(',')[0]}` : 'Trang phục thường'}</T>
        {!!last && <T size={13} color={C.soft}>{`Check-in gần nhất: ${lastPlace ?? ''}, ${last[1]}`}</T>}
      </View>
    </Pressable>
  );
}
