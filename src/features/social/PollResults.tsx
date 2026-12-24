import { View } from 'react-native';

import { PBUD } from '@/data/fun';

import { DEST, TOURS } from '@/data/tours';
import type { Poll } from '@/store/app';
import { Btn, C, Card, T } from '@/ui';
import { dateOptions, destOptions, tally, type Tally } from './poll';

/** Kết quả bình chọn: bar theo điểm đến, thời gian, ngân sách và phần gửi yêu cầu tour */
export function PollResults({ poll, onRequest }: { poll: Poll; onRequest: () => void }) {
  const n = poll.votes.length;
  const dT = tally(destOptions(poll), poll.votes, (v) => v.d);
  const tT = tally(dateOptions(poll), poll.votes, (v) => v.t);
  const bT = tally(PBUD, poll.votes, (v) => [v.b]);
  const top = dT[0];
  const cos = top && n ? new Set(TOURS.filter((t) => t.d === top.key).map((t) => t.co)).size : 0;

  return (
    <Card style={{ gap: 14 }}>
      <T disp w={800} size={18}>{n ? 'Kết quả' : 'Kết quả (chưa có)'}</T>
      <Group title="Điểm đến" rows={dT} n={n} />
      <Group title="Thời gian" rows={tT} n={n} />
      <Group title="Ngân sách" rows={bT} n={n} />
      {!!top && n > 0 && (poll.req ? (
        <View style={{ gap: 4, padding: 12, borderRadius: 14, backgroundColor: C.tint }}>
          <T w={700}>{`Đã gửi yêu cầu ${poll.req.code}`}</T>
          <T size={13} color={C.soft} lh={19}>{`Tới ${new Set(TOURS.filter((t) => t.d === poll.req?.d).map((t) => t.co)).size} công ty nhận tour riêng ở ${DEST[poll.req.d].name}. Các công ty sẽ báo giá qua số ${poll.req.phone} trong 24 giờ.`}</T>
        </View>
      ) : (
        <View style={{ gap: 8 }}>
          <T size={14} lh={20}>{`Cả nhóm đang nghiêng về `}<T w={700} size={14}>{top.label}</T>{tT[0]?.count ? `, ${tT[0].label.toLowerCase()}` : ''}.</T>
          <Btn title="Gửi yêu cầu tour riêng cho nhóm" onPress={onRequest} />
          <T size={12.5} color={C.mute}>{`${cos} công ty trên Unou có tour ${top.label} sẽ báo giá riêng cho nhóm.`}</T>
        </View>
      ))}
    </Card>
  );
}

function Group({ title, rows, n }: { title: string; rows: Tally<string>[]; n: number }) {
  return (
    <View style={{ gap: 8 }}>
      <T w={700} size={14} color={C.soft}>{title}</T>
      {rows.map((r, i) => (
        <View key={r.key} accessible accessibilityLabel={`${r.label}: ${r.count} phiếu`} style={{ gap: 4 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <T size={14} w={i === 0 && r.count ? 700 : 500}>{r.label}</T>
            <T size={14} w={700} num>{`${r.count}`}</T>
          </View>
          <View style={{ height: 8, borderRadius: 4, backgroundColor: C.chip, overflow: 'hidden' }}>
            <View style={{ width: `${n ? (r.count / n) * 100 : 0}%`, height: 8, backgroundColor: i === 0 && r.count ? C.pri : C.mint2 }} />
          </View>
        </View>
      ))}
    </View>
  );
}
