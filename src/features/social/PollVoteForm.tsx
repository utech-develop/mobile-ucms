import { useState } from 'react';
import { View } from 'react-native';

import { PBUD } from '@/data/fun';
import { DEST, type DestKey } from '@/data/tours';
import type { Poll, Vote } from '@/store/app';
import { Btn, C, Chip, ChipRow, Field, T } from '@/ui';
import { dateOptions } from './poll';

type Errs = Partial<Record<'name' | 'd' | 't' | 'b', string>>;

/** Form chọn của một người bình chọn: điểm đến, thời gian, ngân sách */
export function PollVoteForm({ poll, initial, onSubmit }: { poll: Poll; initial: Vote | null; onSubmit: (v: Vote) => void }) {
  const [name, setName] = useState(initial?.name ?? '');
  const [d, setD] = useState<DestKey[]>(initial?.d ?? []);
  const [t, setT] = useState<string[]>(initial?.t ?? []);
  const [b, setB] = useState(initial?.b ?? '');
  const [errs, setErrs] = useState<Errs>({});

  const toggle = <V extends string>(list: V[], v: V) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const submit = () => {
    const e: Errs = {};
    if (!name.trim()) e.name = 'Nhập tên để cả nhóm biết ai đã chọn.';
    if (!d.length) e.d = 'Chọn ít nhất 1 điểm đến.';
    if (!t.length) e.t = 'Chọn ít nhất 1 khoảng thời gian.';
    if (!b) e.b = 'Chọn mức ngân sách.';
    setErrs(e);
    if (Object.keys(e).length) return;
    onSubmit({ name: name.trim(), d, t, b, me: true });
  };

  return (
    <View style={{ gap: 14 }}>
      <Field label="Tên bạn" placeholder="Để cả nhóm biết ai đã chọn" maxLength={30} value={name} onChangeText={(v) => { setName(v); setErrs((x) => ({ ...x, name: undefined })); }} error={errs.name} />
      <View style={{ gap: 8 }}>
        <T w={600} size={14}>Muốn đi đâu? <T size={14} color={C.soft}>(chọn được nhiều)</T></T>
        <ChipRow>
          {poll.dests.map((k) => (
            <Chip key={k} label={DEST[k].name} tick on={d.includes(k)} onPress={() => { setD(toggle(d, k)); setErrs((x) => ({ ...x, d: undefined })); }} />
          ))}
        </ChipRow>
        {!!errs.d && <T size={13} color={C.err} w={500}>{errs.d}</T>}
      </View>
      <View style={{ gap: 8 }}>
        <T w={600} size={14}>Đi được lúc nào?</T>
        <ChipRow>
          {dateOptions(poll).map(([k, l]) => (
            <Chip key={k} label={l} tick on={t.includes(k)} onPress={() => { setT(toggle(t, k)); setErrs((x) => ({ ...x, t: undefined })); }} />
          ))}
        </ChipRow>
        {!!errs.t && <T size={13} color={C.err} w={500}>{errs.t}</T>}
      </View>
      <View style={{ gap: 8 }}>
        <T w={600} size={14}>Ngân sách của bạn</T>
        <ChipRow>
          {PBUD.map(([k, l]) => (
            <Chip key={k} label={l} radio on={b === k} onPress={() => { setB(k); setErrs((x) => ({ ...x, b: undefined })); }} />
          ))}
        </ChipRow>
        {!!errs.b && <T size={13} color={C.err} w={500}>{errs.b}</T>}
      </View>
      <Btn title="Gửi lựa chọn" onPress={submit} />
    </View>
  );
}
