import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';

import { CH_DEF } from '@/data/character';
import { PLACES, REG, type RegionKey } from '@/data/places';
import { FR } from '@/data/social';
import { ranking, type RankPeriod, type RankRow } from '@/store/selectors';
import { useApp } from '@/store/app';
import { Avatar, Btn, C, Card, ChipGroup, Screen, T, loginHref } from '@/ui';

const PERIODS: [RankPeriod, string][] = [['all', 'Mọi lúc'], ['month', 'Tháng này'], ['week', '7 ngày qua']];
const TOTAL = PLACES.length;
const MEDAL = [C.gold, '#D9DEE3', '#E2B07A'];

/** Bảng xếp hạng theo số địa danh đã mở khoá */
export default function RankingScreen() {
  const router = useRouter();
  const [per, setPer] = useState<RankPeriod>('all');
  const open = useApp((s) => s.open);
  const char = useApp((s) => s.char);
  const user = useApp((s) => s.user);
  const { list, me } = ranking({ open, char, user }, per, CH_DEF);
  const top = list.slice(0, 3);
  const podium = [top[1], top[0], top[2]];
  const rest = list.slice(3, 10);
  const tail = me && me.rank > 10 ? me : undefined;

  return (
    <Screen title="Bảng xếp hạng">
      <View style={{ gap: 6 }}>
        <T disp size={28} w={800}>Bảng xếp hạng mở khoá</T>
        <T size={14} color={C.soft}>Xếp theo số địa điểm đã check-in bằng GPS. Bằng điểm thì ai mở trước đứng trên.</T>
      </View>
      <ChipGroup value={per} options={PERIODS} onChange={setPer} />
      {!!list.length && (
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 8 }}>
          {podium.map((row, i) => row && <Podium key={row.name} row={row} place={i === 1 ? 1 : i === 0 ? 2 : 3} per={per} />)}
        </View>
      )}
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {[...top, ...rest].map((row) => <Row key={row.name} row={row} per={per} />)}
        {tail && <><T color={C.mute} center style={{ paddingVertical: 6 }}>…</T><Row row={tail} per={per} /></>}
      </Card>
      {!user && (
        <Card style={{ gap: 8, backgroundColor: C.tint }}>
          <T size={14}>Đăng nhập để kết quả mở khoá của bạn được tính vào bảng xếp hạng.</T>
          <Btn title="Đăng nhập" onPress={() => router.navigate(loginHref('/xep-hang'))} />
        </Card>
      )}
      {!!user && !me?.all && (
        <Card style={{ gap: 8, backgroundColor: C.tint }}>
          <T size={14}>Bạn chưa có trong bảng. Mở khoá địa điểm đầu tiên để lên bảng xếp hạng.</T>
          <Btn title="Mở bản đồ" onPress={() => router.navigate('/ban-do')} />
        </Card>
      )}
      <T size={12} color={C.mute}>Những người chơi khác trong bảng là dữ liệu mẫu. Huy hiệu “Trọn miền” nhận khi mở hết địa điểm của miền đó.</T>
    </Screen>
  );
}


function Podium({ row, place, per }: { row: RankRow; place: number; per: RankPeriod }) {
  const first = place === 1;
  return (
    <Card style={{ flex: 1, alignItems: 'center', gap: 6, paddingVertical: first ? 16 : 12, borderColor: first ? C.gold : C.line, borderWidth: first ? 2 : 1 }}>
      <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: MEDAL[place - 1], alignItems: 'center', justifyContent: 'center' }}>
        <T w={800} size={14}>{String(place)}</T>
      </View>
      <Avatar c={row.c} size={first ? 72 : 60} head />
      <T w={700} size={13} center lines={1}>{row.name}{row.you ? ' (bạn)' : ''}</T>
      <T w={800} size={15} color={C.pri}>{per === 'all' ? `${row[per]}/${TOTAL}` : String(row[per])}</T>
    </Card>
  );
}

function Row({ row, per }: { row: RankRow; per: RankPeriod }) {
  const router = useRouter();
  const friend = FR.find((f) => f.name === row.name);
  const name = (
    <T w={700} size={15} lines={1}>{row.name}{row.you ? ' (bạn)' : friend ? ' (bạn bè)' : ''}</T>
  );
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 10, backgroundColor: row.you ? C.tint : 'transparent', borderTopWidth: 1, borderColor: C.line }}>
      <View style={{ width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: MEDAL[row.rank - 1] ?? C.chip }}>
        <T w={800} size={14}>{String(row.rank)}</T>
      </View>
      <Avatar c={row.c} size={36} head />
      <View style={{ flex: 1, gap: 2 }}>
        {friend ? <Pressable accessibilityRole="link" onPress={() => router.navigate(`/bb/${friend.id}`)}>{name}</Pressable> : name}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
          {row.regs.map((r: RegionKey) => <T key={r} size={11} w={700} color={C.pri}>{`Trọn ${REG[r]}`}</T>)}
          {!!row.last && <T size={12} color={C.soft}>{`Gần nhất ${row.last}`}</T>}
        </View>
      </View>
      <T w={800} size={16}>{per === 'all' ? `${row.all}/${TOTAL}` : String(row[per])}</T>
    </View>
  );
}
