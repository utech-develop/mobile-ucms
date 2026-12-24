import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { PDATES } from '@/data/fun';
import { DEST, DEST_KEYS, type DestKey } from '@/data/tours';
import { newPollId } from '@/features/social/poll';
import { today } from '@/lib/format';
import { savePoll, useApp } from '@/store/app';
import { myName } from '@/store/selectors';
import { Btn, C, Card, Chip, ChipRow, Field, Eyebrow, Screen, T } from '@/ui';

type Errs = Partial<Record<'title' | 'by' | 'dests' | 'dates', string>>;

export default function PollNewScreen() {
  const router = useRouter();
  const polls = useApp((s) => s.polls);
  const user = useApp((s) => s.user);
  const char = useApp((s) => s.char);
  const [title, setTitle] = useState('');
  const [by, setBy] = useState(() => myName({ char, user }));
  const [dests, setDests] = useState<DestKey[]>([]);
  const [dates, setDates] = useState<string[]>([]);
  const [errs, setErrs] = useState<Errs>({});

  const toggle = <V extends string>(list: V[], v: V) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const submit = () => {
    const e: Errs = {};
    if (!title.trim()) e.title = 'Nhập tên cuộc bình chọn.';
    if (!by.trim()) e.by = 'Nhập tên của bạn.';
    if (dests.length < 2) e.dests = 'Chọn ít nhất 2 điểm đến.';
    if (!dates.length) e.dates = 'Chọn ít nhất 1 khoảng thời gian.';
    setErrs(e);
    if (Object.keys(e).length) return;
    const id = newPollId();
    savePoll(id, { title: title.trim(), by: by.trim(), dests, dates, votes: [], at: today() });
    router.push(`/bc/${id}`);
  };

  const list = Object.entries(polls).reverse();

  return (
    <Screen title="Bình chọn nhóm">
      <View style={{ gap: 6 }}>
        <Eyebrow>Nhóm mình đi đâu?</Eyebrow>
        <T disp w={800} size={30} lh={36}>Hết cãi nhau chuyện đi đâu</T>
        <T color={C.soft} lh={22}>
          Tạo một cuộc bình chọn, gửi link vào nhóm Zalo. Mỗi người tự chọn điểm đến, thời gian và ngân sách, không cần tài khoản. Có kết quả là gửi yêu cầu tour riêng cho cả nhóm.
        </T>
      </View>

      <Card style={{ gap: 14 }}>
        <Field label="Tên cuộc bình chọn" placeholder="VD: Hội lớp 12A đi chơi Tết" maxLength={60} value={title} onChangeText={(v) => { setTitle(v); setErrs((x) => ({ ...x, title: undefined })); }} error={errs.title} />
        <Field label="Tên của bạn" placeholder="VD: Minh" maxLength={30} value={by} onChangeText={(v) => { setBy(v); setErrs((x) => ({ ...x, by: undefined })); }} error={errs.by} />

        <View style={{ gap: 8 }}>
          <T w={600} size={14}>Điểm đến để nhóm chọn <T size={14} color={C.soft}>(2–5 nơi)</T></T>
          <ChipRow>
            {DEST_KEYS.map((k) => (
              <Chip key={k} label={DEST[k].name} tick on={dests.includes(k)} onPress={() => { if (dests.includes(k) || dests.length < 5) setDests(toggle(dests, k)); setErrs((x) => ({ ...x, dests: undefined })); }} />
            ))}
          </ChipRow>
          {!!errs.dests && <T size={13} color={C.err} w={500}>{errs.dests}</T>}
        </View>

        <View style={{ gap: 8 }}>
          <T w={600} size={14}>Thời gian có thể đi <T size={14} color={C.soft}>(chọn ít nhất 1)</T></T>
          <ChipRow>
            {PDATES.map(([k, l]) => (
              <Chip key={k} label={l} tick on={dates.includes(k)} onPress={() => { setDates(toggle(dates, k)); setErrs((x) => ({ ...x, dates: undefined })); }} />
            ))}
          </ChipRow>
          {!!errs.dates && <T size={13} color={C.err} w={500}>{errs.dates}</T>}
        </View>

        <T size={13} color={C.soft}>Ngân sách: mỗi người tự chọn mức của mình khi bình chọn.</T>
        <Btn title="Tạo bình chọn" onPress={submit} />
      </Card>

      {list.length > 0 && (
        <View style={{ gap: 8 }}>
          <T w={700} size={16}>Bình chọn của bạn</T>
          {list.map(([id, p]) => (
            <Pressable key={id} accessibilityRole="link" accessibilityLabel={p.title} onPress={() => router.push(`/bc/${id}`)} style={{ minHeight: 44, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: C.line, backgroundColor: C.white, gap: 2 }}>
              <T w={700}>{p.title}</T>
              <T size={13} color={C.soft}>{`${p.votes.length} người đã chọn`}</T>
            </Pressable>
          ))}
        </View>
      )}
    </Screen>
  );
}
