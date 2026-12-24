import { useRouter } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { CO, type Tour } from '@/data/tours';
import { dmy, cleanPhone, isEmail, isPhone, vnd } from '@/lib/format';
import { createBooking, useApp, type Selection } from '@/store/app';
import { priceOf, tourOf } from '@/store/selectors';
import { Btn, C, Empty, Err, Field, Icon, Scene, Screen, T } from '@/ui';

type Form = { name: string; phone: string; email: string; note: string; agree: boolean };
type Key = keyof Form;
type Errors = Partial<Record<Key, string>>;
type Input = ComponentRef<typeof TextInput>;

const ORDER = ['name', 'phone', 'email', 'agree'] as const;

function validate(f: Form): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = 'Nhập họ và tên người đặt.';
  if (!isPhone(f.phone)) e.phone = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0.';
  if (f.email.trim() && !isEmail(f.email.trim())) e.email = 'Email chưa đúng, ví dụ ten@gmail.com.';
  if (!f.agree) e.agree = 'Cần đồng ý để công ty nhận được yêu cầu của bạn.';
  return e;
}

export default function BookingScreen() {
  const router = useRouter();
  const sel = useApp((s) => s.sel);
  const tour = tourOf(sel?.id);
  if (!sel || !tour) {
    return (
      <Screen title="Gửi yêu cầu giữ chỗ">
        <Empty title="Chưa chọn tour" action="Xem tour" onAction={() => router.navigate('/tour')} />
      </Screen>
    );
  }
  return <BookingForm tour={tour} sel={sel} />;
}

function BookingForm({ tour, sel }: { tour: Tour; sel: Selection }) {
  const router = useRouter();
  const user = useApp((s) => s.user);
  const [form, setForm] = useState<Form>(() => ({ name: user?.name ?? '', phone: user?.phone ?? '', email: user?.email ?? '', note: '', agree: false }));
  const [errors, setErrors] = useState<Errors>({});
  const nameRef = useRef<Input>(null);
  const phoneRef = useRef<Input>(null);
  const emailRef = useRef<Input>(null);
  const set = <K extends Key>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));
  const price = priceOf(tour, sel);

  const submit = () => {
    const found = validate(form);
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      const inputs = { name: nameRef, phone: phoneRef, email: emailRef };
      if (first !== 'agree') inputs[first].current?.focus();
      return;
    }
    if (createBooking(form.name.trim(), cleanPhone(form.phone))) router.replace('/da-gui');
  };

  return (
    <Screen title="Gửi yêu cầu giữ chỗ">
      <T color={C.soft}>{`Để lại thông tin liên hệ. ${CO[tour.co].name} sẽ gọi để xác nhận chỗ và gửi thông tin chuyển khoản.`}</T>
      <Field
        ref={nameRef}
        label="Họ và tên"
        value={form.name}
        onChangeText={(v) => set('name', v)}
        autoComplete="name"
        autoCapitalize="words"
        error={errors.name}
      />
      <Field
        ref={phoneRef}
        label="Số điện thoại"
        value={form.phone}
        onChangeText={(v) => set('phone', v)}
        keyboardType="phone-pad"
        autoComplete="tel"
        error={errors.phone}
      />
      <Field
        ref={emailRef}
        label="Email"
        hint="(không bắt buộc, để nhận xác nhận)"
        value={form.email}
        onChangeText={(v) => set('email', v)}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        error={errors.email}
      />
      <Field
        label="Ghi chú cho công ty"
        hint="(không bắt buộc)"
        placeholder="Ví dụ: có người ăn chay, cần phòng tầng thấp"
        value={form.note}
        onChangeText={(v) => set('note', v)}
        multiline
      />
      <View style={{ gap: 6 }}>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: form.agree }}
          onPress={() => set('agree', !form.agree)}
          style={styles.check}>
          <View style={[styles.box, form.agree && styles.boxOn]}>
            {form.agree && <Icon name="tick" size={16} stroke={3} color="#fff" />}
          </View>
          <T size={14.5} style={styles.grow}>
            {`Tôi đồng ý để Unou chuyển thông tin này cho ${CO[tour.co].name} và đã đọc chính sách huỷ của tour.`}
          </T>
        </Pressable>
        {errors.agree && <Err>{errors.agree}</Err>}
      </View>
      <Btn title="Gửi yêu cầu giữ chỗ" onPress={submit} />

      <View style={styles.summary}>
        <View style={styles.pic}><Scene d={tour.d} v={1} /></View>
        <T w={700} size={16}>{tour.t}</T>
        <Row label="Khởi hành" value={dmy(price.date)} />
        <Row label="Người lớn" value={`${sel.ad} × ${vnd(price.adult)}`} />
        {sel.kid > 0 && <Row label="Trẻ em" value={`${sel.kid} × ${vnd(price.kid)}`} />}
        <Row label="Đơn vị" value={CO[tour.co].name} />
        <View style={styles.total}>
          <T>Tạm tính</T>
          <T w={700} size={17} num color={C.pri}>{vnd(price.total)}</T>
        </View>
      </View>
    </Screen>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <T size={14} color={C.soft}>{label}</T>
      <T size={14} w={600} num style={styles.value}>{value}</T>
    </View>
  );
}

const styles = StyleSheet.create({
  grow: { flex: 1 },
  check: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, minHeight: 44 },
  box: { width: 24, height: 24, marginTop: 1, borderRadius: 6, borderWidth: 1.5, borderColor: C.field, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  boxOn: { backgroundColor: C.pri, borderColor: C.pri },
  summary: { padding: 16, gap: 10, borderWidth: 1, borderColor: C.line, borderRadius: 16, backgroundColor: '#fff' },
  pic: { height: 120, borderRadius: 12, overflow: 'hidden' },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  value: { flexShrink: 1, textAlign: 'right' },
  total: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTopWidth: 1, borderTopColor: C.line },
});
