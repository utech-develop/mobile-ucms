import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, View, useWindowDimensions } from "react-native";

import { RC } from '@/data/character';
import { QT } from '@/data/fun';
import { PROV, placeOf } from '@/data/places';
import { frOf } from '@/data/social';
import { CompareMap, CMP_DOTS } from '@/features/social/CompareMap';
import { compareStates, theirOnly, type CmpKey } from '@/features/social/compare';
import { toggleLike } from '@/features/social/friends';
import { Wardrobe } from '@/features/social/Wardrobe';
import { newPollId } from '@/features/social/poll';
import { today } from '@/lib/format';
import { savePoll, useApp } from '@/store/app';
import { friendLast, friendProvCount, friendVerified, friendWorn, isFriend, myName } from '@/store/selectors';
import { Avatar, Btn, C, Card, Eyebrow, GUTTER, LinkBtn, Screen, T, mix } from '@/ui';
import type { DestKey } from '@/data/tours';

const POLL_FALLBACK: DestKey[] = ['dalat', 'phuquoc', 'sapa', 'hoian'];

export default function FriendPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const fs = useApp((s) => s.friends);
  const open = useApp((s) => s.open);
  const self = useApp((s) => s.self);
  const user = useApp((s) => s.user);
  const char = useApp((s) => s.char);

  const f = frOf(id);
  const visible = !!f && isFriend(fs, f);
  const states = useMemo(() => (f && visible ? compareStates({ open, self }, f) : {}), [f, visible, open, self]);
  const them = useMemo(() => (f ? theirOnly(states) : []), [f, states]);

  if (!f || !visible) {
    return (
      <Screen title="Bạn bè">
        <Card style={{ alignItems: 'center', gap: 10, padding: 24 }}>
          <T w={700} size={18} center>Không xem được nhân vật này</T>
          <T color={C.soft} center>Bạn chỉ xem được nhân vật của người đã kết bạn với bạn trên Unou.</T>
          <Btn title="Về danh sách bạn bè" onPress={() => router.navigate('/ban-be')} />
        </Card>
      </Screen>
    );
  }

  const worn = friendWorn(f);
  const last = friendLast(f);
  const lastPlace = last ? placeOf(last[0])?.name : undefined;
  const own = RC.filter((r) => f.places[r.place]).length;
  const verified = PROV.filter((p) => friendVerified(f, p.id)).length;
  const q = QT[f.quiz];
  const liked = !!fs.likes[f.id];
  const first = f.name.split(' ').slice(-1)[0];
  const both = Object.values(states).filter((v) => v === 'both').length;
  const mine = Object.values(states).filter((v) => v === 'me').length;
  const share = width - GUTTER * 2;
  const mapWidth = Math.min(share, 360);

  const invite = () => {
    const dests = [...new Set([...them.flatMap((t) => (t.dest ? [t.dest] : [])), ...POLL_FALLBACK])].slice(0, 3);
    const pid = newPollId();
    savePoll(pid, { title: `Đi chơi cùng ${f.name}`, by: myName({ char, user }) || 'Bạn', dests, dates: ['w', 'dl', 'tr'], votes: [], at: today() });
    router.push(`/bc/${pid}`);
  };

  return (
    <Screen title={f.name}>
      <Card style={{ gap: 14, backgroundColor: '#F7FCF9' }}>
        <View style={{ alignItems: 'center' }}>
          <Avatar c={f.c} size={200} costume={worn?.id} />
        </View>
        <View style={{ gap: 6 }}>
          <Eyebrow>{`Bạn bè từ ${f.since}`}</Eyebrow>
          <T disp w={800} size={30} lh={36}>{f.name}</T>
          <T size={14} color={C.soft}>
            {worn ? `Đang mặc ${worn.name}, mở khi check-in ở ${placeOf(worn.place)?.name}.` : 'Đang mặc trang phục thường.'}
          </T>
          <View style={{ alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999, backgroundColor: mix(q.color, 0.14) }}>
            <T w={700} size={14} color={mix(q.color, 0.7, '#000')}>{q.name}</T>
          </View>
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Stat label="Tỉnh, thành" value={f.priv ? '–' : `${friendProvCount(f)}`} of="/34" />
          <Stat label="Đã xác thực" value={f.priv ? '–' : `${verified}`} />
          <Stat label="Trang phục" value={`${own}`} of={`/${RC.length}`} />
        </View>
        {!!last && <T size={13} color={C.soft}>{`Check-in gần nhất: ${lastPlace ?? ''}, ${last[1]}`}</T>}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Btn title={`Rủ ${first} đi chung`} onPress={invite} />
          <Btn
            title={`${liked ? '♥ Đã thích' : '♡ Thích nhân vật'} ${f.likes + (liked ? 1 : 0)}`}
            ghost
            onPress={() => toggleLike(f.id)}
            accessibilityLabel={liked ? 'Bỏ thích nhân vật' : 'Thích nhân vật'}
          />
        </View>
      </Card>

      <View style={{ gap: 10 }}>
        <T disp w={800} size={28} lh={34}>{`Tủ đồ của ${f.name}`}</T>
        <T size={14} color={C.soft}>{own ? `Đã mở ${own}/${RC.length} bộ trang phục vùng miền.` : 'Chưa mở bộ trang phục vùng miền nào.'}</T>
        <LinkBtn title="Tủ đồ của bạn ›" color={C.pri} underline={false} onPress={() => router.push('/nhan-vat')} />
        <Wardrobe f={f} />
      </View>

      <View style={{ gap: 10 }}>
        <T disp w={800} size={28} lh={34}>So bản đồ</T>
        {f.priv ? (
          <Card style={{ gap: 6 }}>
            <T w={700}>{`${f.name} để bản đồ ở chế độ riêng tư`}</T>
            <T color={C.soft}>{`Bạn vẫn xem được nhân vật và tủ đồ. Bản đồ 34 tỉnh chỉ hiện khi ${f.name} cho bạn bè xem.`}</T>
          </Card>
        ) : (
          <View style={{ gap: 14 }}>
            <View style={{ alignItems: 'center', gap: 8 }}>
              <CompareMap states={states} name={f.name} width={mapWidth} />
              <Legend />
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Stat label="Cả hai" value={`${both}`} />
              <Stat label={`Chỉ ${first}`} value={`${them.length}`} />
              <Stat label="Chỉ bạn" value={`${mine}`} />
            </View>
            <T w={700} size={16}>{`${f.name} đã đến, bạn thì chưa`}</T>
            {them.length ? (
              <View style={{ gap: 8 }}>
                {them.map(({ p, dest }) => (
                  <View key={p.id} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderRadius: 14, borderWidth: 1, borderColor: C.line, backgroundColor: C.white }}>
                    <T w={600}>{p.name}</T>
                    {dest && (
                      <Pressable accessibilityRole="link" accessibilityLabel={`Xem tour ${p.name}`} onPress={() => router.push(`/dd/${dest}`)} style={{ minHeight: 44, justifyContent: 'center' }}>
                        <T w={700} color={C.pri}>Xem tour</T>
                      </Pressable>
                    )}
                  </View>
                ))}
              </View>
            ) : (
              <T size={14} color={C.soft}>{`Không có. Bạn đã đến mọi nơi ${f.name} từng đến.`}</T>
            )}
          </View>
        )}
      </View>
    </Screen>
  );
}

function Stat({ label, value, of }: { label: string; value: string; of?: string }) {
  return (
    <View style={{ flex: 1, padding: 10, borderRadius: 14, backgroundColor: C.white, borderWidth: 1, borderColor: C.line, gap: 2 }}>
      <T size={12} color={C.soft}>{label}</T>
      <T w={800} size={20} num>{value}{of ? <T size={13} color={C.soft}>{of}</T> : null}</T>
    </View>
  );
}

function Legend() {
  const items: [CmpKey, string][] = [['both', 'Cả hai đã đến'], ['them', 'Chỉ bạn bè'], ['me', 'Chỉ bạn']];
  const dot = CMP_DOTS;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
      {items.map(([k, l]) => (
        <View key={k} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: dot[k].fill }} />
          <T size={13} color={C.soft}>{l}</T>
        </View>
      ))}
    </View>
  );
}
