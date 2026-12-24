import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { CO, TOURS } from '@/data/tours';
import { dmy } from '@/lib/format';
import { C, T } from '@/ui';
import type { Booking } from '@/store/app';

export const STEPS = ['Đã gửi yêu cầu', 'Công ty đã xác nhận chỗ', 'Đã chuyển khoản giữ chỗ', 'Đã nhận vé QR'];

/** Các bước trạng thái đặt chỗ; bước `st` là bước đang chờ, các bước trước đã xong */
export function StatusList({ st }: { st: number }) {
  return (
    <View>
      {STEPS.map((label, i) => {
        const done = i < st;
        const now = i === st;
        return (
          <View key={label} style={styles.step}>
            <View style={styles.rail}>
              <View style={[styles.dot, done && styles.dotDone, now && styles.dotNow]} />
              {i < STEPS.length - 1 && <View style={styles.line} />}
            </View>
            <View style={styles.stepText}>
              <T w={now ? 700 : 400} color={now || done ? C.ink : C.soft}>{label}</T>
              {now && st === 0 && <T size={12.5} color={C.soft}>Chờ công ty gọi trong 2 giờ làm việc</T>}
              {now && st === 2 && <T size={12.5} color={C.soft}>Vé QR gửi qua tin nhắn 2 ngày trước ngày đi</T>}
            </View>
          </View>
        );
      })}
    </View>
  );
}

/** Vé đặt chỗ: phần đầu có mã và thông tin chuyến, phần sau là trạng thái và `children` */
export function Ticket({ booking, title, children }: { booking: Booking; title?: string; children?: ReactNode }) {
  const tour = TOURS.find((t) => t.id === booking.tour);
  const dep = tour?.dep[booking.dep];
  const guests = `${booking.ad} người lớn${booking.kid ? `, ${booking.kid} trẻ em` : ''}`;
  return (
    <View style={styles.ticket}>
      <View style={styles.head}>
        {title && <T size={14} color={C.title}>{title}</T>}
        <T w={800} size={24} num color={C.pri}>{booking.code}</T>
        <T size={14} color={C.title}>
          {tour ? `${tour.t} · ` : ''}
          {dep ? `${dmy(dep[0])} · ` : ''}
          {guests}
        </T>
        {tour && <T size={12.5} color={C.soft}>{CO[tour.co].name}</T>}
      </View>
      <View style={styles.body}>
        <StatusList st={booking.st} />
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ticket: { borderRadius: 10, borderWidth: 1, borderColor: C.line, backgroundColor: C.white, overflow: 'hidden' },
  head: { padding: 24, gap: 8, backgroundColor: C.tint },
  body: { padding: 20, gap: 16, borderTopWidth: 2, borderStyle: 'dashed', borderColor: C.field },
  step: { flexDirection: 'row', gap: 12, paddingBottom: 16 },
  rail: { width: 22, alignItems: 'center' },
  dot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: C.field, backgroundColor: C.white },
  dotDone: { backgroundColor: C.pri, borderColor: C.pri },
  dotNow: { borderWidth: 6, borderColor: C.pri },
  line: { position: 'absolute', top: 22, bottom: 0, width: 2, backgroundColor: C.line },
  stepText: { flex: 1, gap: 2, paddingTop: 2 },
});
