import { useRouter } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { CH_DEF, RC, type Character } from '@/data/character';
import { QT, type QuizKey } from '@/data/fun';
import { PROV, REG, REG_KEYS } from '@/data/places';
import { Avatar, C, GUTTER, Icon, Progress, T } from '@/ui';
import { costumeOpen, verifiedCount } from '@/store/selectors';
import { grp, vnd } from '@/lib/format';
import type { AppState } from '@/store/app';
import { farthestPair, nextTrips, regionRanking, visitedProvs } from './recap';

type Props = { name: string; s: Pick<AppState, 'open' | 'self'>; quiz: QuizKey | null; char: Character | null };

/** Các thẻ tổng kết vuốt ngang, có nút trước sau và chấm chỉ trang */
export function RecapSlides({ name, s, quiz, char }: Props) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const pageW = width - GUTTER * 2;
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  const [i, setI] = useState(0);

  const visited = visitedProvs(s);
  const n = visited.length;
  const verified = verifiedCount(s);
  const ranking = regionRanking(s);
  const pair = farthestPair(visited);
  const opened = RC.filter((r) => costumeOpen(s.open, r));
  const next = nextTrips(s, 2);
  const c = char ?? CH_DEF;
  const pct = Math.round((n / PROV.length) * 100);

  const slides = [
    {
      title: `Năm 2026 của ${name || 'bạn'}`,
      body: (
        <View style={{ gap: 6 }}>
          <T disp w={800} size={64} lh={72} color={C.pri}>{`${n}`}</T>
          <T size={16} w={600}>{`/${PROV.length} tỉnh, thành đã đặt chân tới`}</T>
          <T size={14} color={C.soft}>{`${verified ? `${verified} nơi đã check-in tận nơi` : 'Chưa có nơi nào check-in tận nơi'} · ${pct}% Việt Nam`}</T>
        </View>
      ),
    },
    {
      title: 'Miền bạn đi nhiều nhất',
      body: (
        <View style={{ gap: 10 }}>
          <T disp w={800} size={28}>{REG[ranking[0][0]]}</T>
          <T size={14} color={C.soft}>{`${ranking[0][1]}/${ranking[0][2]} tỉnh, thành`}</T>
          {REG_KEYS.map((r) => {
            const [, done, total] = ranking.find(([k]) => k === r) ?? [r, 0, 0];
            return (
              <View key={r} style={{ gap: 4 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <T size={14}>{REG[r]}</T>
                  <T size={14} w={700} num>{`${done}/${total}`}</T>
                </View>
                <Progress value={total ? done / total : 0} />
              </View>
            );
          })}
        </View>
      ),
    },
    {
      title: 'Hai điểm xa nhau nhất',
      body: pair ? (
        <View style={{ gap: 6 }}>
          <T disp w={800} size={24} lh={30}>{`${pair.a.name} – ${pair.b.name}`}</T>
          <T size={15}>{`cách nhau khoảng ${grp(pair.km)} km đường chim bay`}</T>
        </View>
      ) : (
        <View style={{ gap: 6 }}>
          <T disp w={800} size={24}>{visited[0]?.name ?? ''}</T>
          <T size={15} color={C.soft}>Năm sau đi thêm một nơi để có hành trình đầu tiên nhé.</T>
        </View>
      ),
    },
    {
      title: 'Nhân vật của bạn',
      body: (
        <View style={{ gap: 12, alignItems: 'center' }}>
          <Avatar c={c} size={150} />
          <T size={15} center>
            {opened.length
              ? `Đã mở ${opened.length}/${RC.length} bộ trang phục vùng miền: ${opened.map((r) => r.name.split(',')[0]).join(', ')}`
              : 'Chưa mở bộ trang phục vùng miền nào. Check-in tận nơi để mở.'}
          </T>
        </View>
      ),
    },
    {
      title: 'Năm 2027 đi đâu?',
      body: (
        <View style={{ gap: 10 }}>
          {quiz ? (
            <T size={15}>{`Bạn là ${QT[quiz].name}`}</T>
          ) : (
            <Pressable accessibilityRole="link" onPress={() => router.push('/trac-nghiem')} style={{ minHeight: 44, justifyContent: 'center' }}>
              <T w={700} color={C.pri}>Làm trắc nghiệm kiểu lữ khách ›</T>
            </Pressable>
          )}
          {next.length ? next.map(({ p, tour }) => (
            <Pressable key={p.id} accessibilityRole="link" accessibilityLabel={`Xem tour ${p.name}`} onPress={() => router.push(`/dd/${tour.d}`)} style={{ padding: 12, borderRadius: 14, backgroundColor: C.white, borderWidth: 1, borderColor: C.line, minHeight: 44 }}>
              <T w={700}>{p.name}</T>
              <T size={13} color={C.soft}>{`tour từ ${vnd(tour.price)}`}</T>
            </Pressable>
          )) : <T size={14} color={C.soft}>Bạn đã đi hết các nơi có tour trên Unou.</T>}
        </View>
      ),
    },
  ];

  const go = (dir: -1 | 1) => {
    const to = Math.max(0, Math.min(slides.length - 1, i + dir));
    setI(to);
    ref.current?.scrollTo({ x: to * pageW, animated: true });
  };

  return (
    <View style={{ gap: 12 }}>
      <ScrollView
        ref={ref}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        onMomentumScrollEnd={(e) => setI(Math.round(e.nativeEvent.contentOffset.x / pageW))}
        style={{ width: pageW }}
        contentContainerStyle={{ gap: 0 }}
      >
        {slides.map((sl, k) => (
          <View key={k} style={{ width: pageW, minHeight: 360, padding: 20, gap: 16, borderRadius: 22, backgroundColor: C.tint }}>
            <T w={700} size={13} color={C.pri}>{`${k + 1}/${slides.length}`}</T>
            <T disp w={800} size={20} lh={26}>{sl.title}</T>
            {sl.body}
          </View>
        ))}
      </ScrollView>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Arrow label="Thẻ trước" dir="left" disabled={i === 0} onPress={() => go(-1)} />
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {slides.map((_, k) => (
            <View key={k} style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: k === i ? C.pri : C.line }} />
          ))}
        </View>
        <Arrow label="Thẻ sau" dir="right" disabled={i === slides.length - 1} onPress={() => go(1)} />
      </View>
    </View>
  );
}

function Arrow({ label, dir, disabled, onPress }: { label: string; dir: 'left' | 'right'; disabled: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 1.5, borderColor: C.pri, alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.35 : 1 }}>
      <Icon name={dir === 'left' ? 'back' : 'chev'} color={C.pri} />
    </Pressable>
  );
}
