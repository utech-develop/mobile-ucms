import { useState } from 'react';
import { View } from 'react-native';

import { TOURS, DEST, type DestKey } from '@/data/tours';
import { cleanPhone, isPhone } from '@/lib/format';
import { savePoll } from '@/store/app';
import type { Poll } from '@/store/app';
import { Btn, Field, Sheet, T } from '@/ui';

type Errs = Partial<Record<'pax' | 'name' | 'phone', string>>;

/** Gửi yêu cầu tour riêng cho nhóm tới các công ty có tour điểm đến thắng cuộc bình chọn */
export function PollRequestSheet({ id, poll, dest, onClose }: { id: string; poll: Poll; dest: DestKey; onClose: () => void }) {
  const [pax, setPax] = useState(String(Math.max(2, poll.votes.length)));
  const [name, setName] = useState(poll.by);
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [errs, setErrs] = useState<Errs>({});

  const submit = () => {
    const e: Errs = {};
    const n = Number(pax);
    if (!(n >= 2 && n <= 200)) e.pax = 'Nhập số khách từ 2 đến 200.';
    if (!name.trim()) e.name = 'Nhập tên người liên hệ.';
    if (!isPhone(phone)) e.phone = 'Nhập số điện thoại 10 số, bắt đầu bằng 0.';
    setErrs(e);
    if (Object.keys(e).length) return;
    const cos = new Set(TOURS.filter((t) => t.d === dest).map((t) => t.co)).size;
    savePoll(id, { ...poll, req: { code: 'YC-' + String(Date.now()).slice(-4), d: dest, cos, phone: cleanPhone(phone) } });
    onClose();
  };

  return (
    <Sheet visible title={`Yêu cầu tour riêng: ${DEST[dest].name}`} onClose={onClose} footer={<Btn title="Gửi yêu cầu" big onPress={submit} />}>
      <View style={{ gap: 12 }}>
        <T size={14} lh={21}>{`Unou gửi yêu cầu tới các công ty lữ hành có tour ${DEST[dest].name} nhận đoàn riêng. Mỗi công ty báo giá riêng, bạn chọn bên phù hợp.`}</T>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Field label="Số khách" keyboardType="number-pad" value={pax} onChangeText={(v) => { setPax(v); setErrs((x) => ({ ...x, pax: undefined })); }} error={errs.pax} />
          </View>
          <View style={{ flex: 2 }}>
            <Field label="Người liên hệ" value={name} onChangeText={(v) => { setName(v); setErrs((x) => ({ ...x, name: undefined })); }} error={errs.name} />
          </View>
        </View>
        <Field label="Số điện thoại" keyboardType="phone-pad" placeholder="VD: 0912 345 678" value={phone} onChangeText={(v) => { setPhone(v); setErrs((x) => ({ ...x, phone: undefined })); }} error={errs.phone} />
        <Field label="Yêu cầu thêm" hint="(không bắt buộc)" placeholder="VD: có 2 trẻ em, muốn khách sạn gần biển" multiline value={note} onChangeText={setNote} />
      </View>
    </Sheet>
  );
}
