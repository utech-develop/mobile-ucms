import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { CH_DEF, rcOf } from '@/data/character';
import { QS, QT, type QuizKey } from '@/data/fun';
import { placeOf } from '@/data/places';
import { DEST, TOURS } from '@/data/tours';
import { quizResult } from '@/features/fun/quiz';
import { QuizArt } from '@/features/fun/QuizShare';
import { inviteLink } from '@/lib/links';
import { setApp, useApp } from '@/store/app';
import { costumeOpen } from '@/store/selectors';
import { Avatar, Btn, C, Card, Progress, Eyebrow, Screen, Section, ShareSheet, T, TourCard, mix } from '@/ui';

export default function QuizScreen() {
  const router = useRouter();
  const char = useApp((s) => s.char);
  const openMap = useApp((s) => s.open);
  const [answers, setAnswers] = useState<number[]>([]);
  const [sharing, setSharing] = useState(false);

  const total = QS.length;
  const kind: QuizKey | null = answers.length === total ? quizResult(answers) : null;

  const choose = (j: number) => {
    const next = [...answers, j];
    setAnswers(next);
    if (next.length === total) setApp({ quiz: quizResult(next) });
  };

  if (kind) {
    const t = QT[kind];
    const r = rcOf(t.rc);
    const dest = t.dests[0];
    const tours = TOURS.filter((x) => t.dests.includes(x.d)).slice(0, 3);
    const open = !!r && costumeOpen(openMap, r);
    return (
      <Screen title='Trắc nghiệm'>
        <Card style={{ gap: 14, alignItems: 'center', backgroundColor: mix(t.color, 0.12), borderColor: mix(t.color, 0.3) }}>
          <Avatar c={char ?? CH_DEF} size={190} costume={t.rc} />
          <View style={{ gap: 8, alignSelf: 'stretch' }}>
            <T w={600} size={16} color={t.color}>Bạn là</T>
            <T disp w={800} size={30} lh={36}>{t.name}</T>
            <T size={15} lh={22} color={C.soft}>{t.line}</T>
            <T size={14} lh={20}>
              {`Hợp nhất với ${t.dests.map((d) => DEST[d].name).join(', ')}. Trang phục hợp với bạn: ${r?.name ?? ''} ${open ? '(bạn đã mở)' : `(mở khi đến ${r ? placeOf(r.place)?.name : ''})`}.`}
            </T>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignSelf: 'stretch' }}>
            <Btn title='Tạo ảnh để chia sẻ' onPress={() => setSharing(true)} />
            <Btn title='Làm lại' ghost onPress={() => setAnswers([])} />
          </View>
        </Card>
        <Section title={`Tour hợp với dân ${t.name.replace('Lữ khách ', '')}`} more={`Xem tour ${DEST[dest].name} ›`} onMore={() => router.push(`/dd/${dest}`)}>
          <View style={{ gap: 12 }}>
            {tours.map((x, i) => <TourCard key={x.id} t={x} v={i} width='100%' />)}
          </View>
        </Section>
        <ShareSheet
          visible={sharing}
          onClose={() => setSharing(false)}
          title='Ảnh kết quả trắc nghiệm'
          tag='#LuKhachKieuGi'
          linkLabel='Link mời bạn bè làm trắc nghiệm'
          link={inviteLink('/trac-nghiem')}
          fileName='ket-qua-trac-nghiem'
        >
          <QuizArt kind={kind} char={char} />
        </ShareSheet>
      </Screen>
    );
  }

  const q = QS[answers.length];
  return (
    <Screen title='Trắc nghiệm'>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Eyebrow>Bạn là kiểu lữ khách nào?</Eyebrow>
        <T w={700} size={13} color={C.soft} num>{`Câu ${answers.length + 1}/${total}`}</T>
      </View>
      <Progress value={answers.length / total} />
      <T disp w={800} size={30} lh={36} accessibilityRole='header'>{q[0]}</T>
      <View style={{ gap: 10 }}>
        {q[1].map(([label], j) => (
          <Pressable
            key={j}
            accessibilityRole='button'
            accessibilityLabel={`${'ABCD'[j]}. ${label}`}
            onPress={() => choose(j)}
            style={({ pressed }) => ({ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, borderWidth: 1.5, borderColor: C.line, backgroundColor: pressed ? C.tint : C.white })}
          >
            <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: C.chip, alignItems: 'center', justifyContent: 'center' }}>
              <T w={800} size={14} color={C.pri}>{'ABCD'[j]}</T>
            </View>
            <T w={600} size={15} lh={21} style={{ flex: 1 }}>{label}</T>
          </Pressable>
        ))}
      </View>
      {answers.length > 0 ? (
        <Pressable accessibilityRole='button' onPress={() => setAnswers(answers.slice(0, -1))} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
          <T w={700} color={C.soft}>‹ Câu trước</T>
        </Pressable>
      ) : (
        <T size={13} color={C.mute}>Mất khoảng 1 phút. Không cần đăng nhập.</T>
      )}
    </Screen>
  );
}
