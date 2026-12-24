import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { CO } from '@/data/tours';
import { Hotline } from '@/features/content/Hotline';
import { Ticket } from '@/features/tours/Ticket';
import { cleanPhone } from '@/lib/format';
import { tourOf } from '@/store/selectors';
import { useApp } from '@/store/app';
import { Btn, C, Field, Note, T } from '@/ui';

type Query = { code: string; phone: string };
const normalize = ({ code, phone }: Query): Query => ({ code: code.trim().toUpperCase(), phone: cleanPhone(phone) });

/** Tra cứu đặt chỗ bằng mã và số điện thoại; có `code` và `phone` sẵn thì tra ngay */
export function Lookup({ code, phone }: { code: string; phone: string }) {
  const bookings = useApp((s) => s.bookings);
  const [form, setForm] = useState<Query>({ code, phone });
  const [query, setQuery] = useState<Query | null>(code && phone ? normalize({ code, phone }) : null);

  const found = query ? bookings.find((b) => b.code === query.code && b.phone === query.phone) : undefined;
  const err = query && !found
    ? query.code && query.phone
      ? 'Không tìm thấy đặt chỗ khớp mã và số điện thoại này. Kiểm tra lại tin nhắn xác nhận.'
      : 'Nhập cả mã đặt chỗ và số điện thoại.'
    : '';
  const tour = found ? tourOf(found.tour) : undefined;

  return (
    <>
      <T color={C.soft}>Nhập mã đặt chỗ và số điện thoại đã dùng khi gửi yêu cầu.</T>
      <View style={{ gap: 14 }}>
        <Field label="Mã đặt chỗ" value={form.code} onChangeText={(c) => setForm({ ...form, code: c })} placeholder="UNU-261205-0417" autoCapitalize="characters" autoCorrect={false} />
        <Field label="Số điện thoại" value={form.phone} onChangeText={(p) => setForm({ ...form, phone: p })} onSubmitEditing={() => setQuery(normalize(form))} placeholder="0912345678" keyboardType="phone-pad" textContentType="telephoneNumber" error={err} />
        <Btn title="Tra cứu" onPress={() => setQuery(normalize(form))} />
      </View>
      <Note>Thử mã mẫu UNU-261205-0417 với số 0912345678.</Note>
      {found && (
        <Ticket booking={found}>
          {found.st === 1 && (
            <View style={s.notice}>
              <T w={700}>Chuyển khoản giữ chỗ</T>
              <T size={14}>{`Theo hướng dẫn công ty gửi qua tin nhắn, nội dung ghi mã ${found.code}.`}</T>
            </View>
          )}
          {tour && (
            <View style={{ gap: 4 }}>
              <T size={13} color={C.soft}>{`Cần đổi ngày hoặc huỷ? Gọi ${CO[tour.co].name}:`}</T>
              <Hotline num={CO[tour.co].hot} />
            </View>
          )}
        </Ticket>
      )}
    </>
  );
}

const s = StyleSheet.create({
  notice: { backgroundColor: '#FFF6E5', borderRadius: 8, padding: 14, gap: 4 },
});
