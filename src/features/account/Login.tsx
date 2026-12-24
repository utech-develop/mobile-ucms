import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { SSO_ICON } from '@/art/brandIcons';
import { cleanPhone, isPhone } from '@/lib/format';
import { setApp, showToast, signIn, useApp, type User } from '@/store/app';
import { Btn, C, Card, Field, LinkBtn, T } from '@/ui';
import { OTP_DEMO, SOON_MSG, SSO, type SsoKey } from './shared';

type Step = 'pick' | 'otp' | 'consent' | 'profile';
type Pending = Omit<User, 'phone'>;

const BAD_PHONE = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0.';
const BAD_OTP = 'Mã chưa đúng. Kiểm tra lại tin nhắn hoặc gửi lại mã.';
const SSO_LOOK: Record<SsoKey, { bg: string; fg: string }> = {
  google: { bg: '#FFFFFF', fg: C.ink },
  facebook: { bg: '#1877F2', fg: '#FFFFFF' },
  zalo: { bg: '#0068FF', fg: '#FFFFFF' },
};

/**
 * Đăng nhập: số điện thoại (OTP mô phỏng), mạng xã hội (mô phỏng), hoặc thêm số cho tài khoản đã có (`addPhone`).
 * Xong thì quay lại `ret`.
 */
export function Login({ ret, addPhone }: { ret: string; addPhone: boolean }) {
  const router = useRouter();
  const user = useApp((s) => s.user);
  const bookings = useApp((s) => s.bookings);
  const keep = addPhone && user !== null;

  const [step, setStep] = useState<Step>(keep ? 'profile' : 'pick');
  const [phone, setPhone] = useState('');
  const [phoneErr, setPhoneErr] = useState('');
  const [otp, setOtp] = useState('');
  const [otpErr, setOtpErr] = useState('');
  const [sso, setSso] = useState<SsoKey>('google');
  const [pending, setPending] = useState<Pending | null>(() => (user && addPhone ? { name: user.name, email: user.email, via: user.via } : null));
  const [prof, setProf] = useState({ name: user && addPhone ? user.name : '', phone: '' });
  const [profErr, setProfErr] = useState('');

  // Về đúng màn đã gọi đăng nhập: lùi lại nếu nó còn trong ngăn xếp, không thì thay màn này bằng nó
  const finish = () => router.dismissTo((/^\/(?!\/)/.test(ret) ? ret : '/') as Href);

  if (user && !addPhone) {
    return (
      <Card style={s.box}>
        <T w={700} size={20}>Bạn đã đăng nhập</T>
        <T color={C.soft}>{`Đang dùng tài khoản ${user.name} qua ${user.via}.`}</T>
        <Btn title="Tiếp tục" onPress={finish} />
      </Card>
    );
  }

  const sendCode = () => {
    if (!isPhone(phone)) {
      setPhoneErr(BAD_PHONE);
      return;
    }
    setPhoneErr('');
    setOtpErr('');
    setStep('otp');
  };

  const verifyOtp = () => {
    if (otp.trim() !== OTP_DEMO) {
      setOtpErr(BAD_OTP);
      return;
    }
    const p = cleanPhone(phone);
    const known = bookings.find((b) => b.phone === p);
    signIn({ name: known ? known.name : `Khách ${p.slice(-4)}`, email: '', phone: p, via: 'số điện thoại' });
    finish();
  };

  const confirmSso = () => {
    const { name, demo } = SSO[sso];
    if (demo.phone) {
      signIn({ name: demo.name, email: demo.email, phone: demo.phone, via: name });
      finish();
      return;
    }
    setPending({ name: demo.name, email: demo.email, via: name });
    setProf({ name: demo.name, phone: '' });
    setProfErr('');
    setStep('profile');
  };

  const saveProfile = (skip: boolean) => {
    if (!pending) return;
    const num = skip ? '' : cleanPhone(prof.phone);
    if (keep && !num && !skip) {
      setProfErr('Nhập số điện thoại để thêm vào tài khoản.');
      return;
    }
    if (num && !isPhone(num)) {
      setProfErr(BAD_PHONE);
      return;
    }
    const name = prof.name.trim();
    if (keep && user) {
      if (num) setApp({ user: { ...user, name: name || user.name, phone: num } });
    } else {
      signIn({ ...pending, name: name || pending.name, phone: num });
    }
    finish();
  };

  if (step === 'consent') {
    const { name, demo } = SSO[sso];
    const shares = `tên${demo.email ? ', email' : ''}${demo.phone ? ', số điện thoại' : ''}`;
    return (
      <>
        <LinkBtn title="‹ Chọn cách khác" color={C.pri} size={14} underline={false} onPress={() => setStep('pick')} />
        <Card style={s.box}>
          <View style={s.row}>
            <SvgXml xml={SSO_ICON[sso]} width={22} height={22} />
            <T w={700} size={17} style={{ flex: 1 }}>{`Đăng nhập Unou bằng ${name}`}</T>
          </View>
          <T size={14}>{`Unou sẽ nhận: ${shares} và ảnh đại diện từ tài khoản ${name} của bạn.`}</T>
          <T size={13} color={C.soft}>{`Trong ứng dụng thật, bước này là cửa sổ của ${name}. Mockup chỉ mô phỏng.`}</T>
          <Btn title="Mô phỏng: cho phép và tiếp tục" onPress={confirmSso} />
        </Card>
      </>
    );
  }

  if (step === 'otp') {
    return (
      <>
        <LinkBtn title="‹ Đổi số điện thoại" color={C.pri} size={14} underline={false} onPress={() => { setOtp(''); setOtpErr(''); setStep('pick'); }} />
        <Card style={s.box}>
          <T w={700} size={20}>Nhập mã xác thực</T>
          <T color={C.soft}>{`Mã 6 số đã gửi qua SMS tới ${cleanPhone(phone)}.`}</T>
          <Field
            label="Mã OTP"
            value={otp}
            onChangeText={setOtp}
            onSubmitEditing={verifyOtp}
            error={otpErr}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            autoComplete="sms-otp"
            maxLength={6}
            returnKeyType="done"
          />
          <Btn title="Xác nhận" onPress={verifyOtp} />
          <T size={13} color={C.soft}>Mockup: mã đúng là 123456.</T>
        </Card>
      </>
    );
  }

  if (step === 'profile') {
    return (
      <Card style={s.box}>
        <T w={700} size={20}>{keep ? 'Thêm số điện thoại' : 'Hoàn tất tài khoản'}</T>
        <T color={C.soft}>
          {keep
            ? 'Số điện thoại dùng để tìm các yêu cầu giữ chỗ bạn đã gửi.'
            : 'Thêm số điện thoại để công ty lữ hành gọi xác nhận khi bạn đặt tour. Có thể bỏ qua và thêm sau.'}
        </T>
        <Field label="Tên hiển thị" value={prof.name} onChangeText={(name) => setProf({ ...prof, name })} autoComplete="name" />
        <Field
          label="Số điện thoại"
          hint={keep ? undefined : '(không bắt buộc)'}
          value={prof.phone}
          onChangeText={(p) => setProf({ ...prof, phone: p })}
          onSubmitEditing={() => saveProfile(false)}
          error={profErr}
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
          autoComplete="tel"
          placeholder="0912 345 678"
        />
        <Btn title={keep ? 'Lưu số điện thoại' : 'Xong'} onPress={() => saveProfile(false)} />
        <Btn title={keep ? 'Để sau' : 'Bỏ qua'} ghost onPress={() => saveProfile(true)} />
      </Card>
    );
  }

  return (
    <>
      <Card style={s.box}>
        <T w={700} size={24} lh={30}>Đăng nhập Unou</T>
        <T color={C.soft}>Lưu tour đã đặt, giữ tiến trình bản đồ khám phá và lên bảng xếp hạng.</T>
        <Field
          label="Số điện thoại"
          value={phone}
          onChangeText={setPhone}
          onSubmitEditing={sendCode}
          error={phoneErr}
          placeholder="0912 345 678"
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
          autoComplete="tel"
          returnKeyType="next"
        />
        <Btn title="Nhận mã qua SMS" onPress={sendCode} />
        <View style={s.or}>
          <View style={s.line} />
          <T size={14} color={C.soft}>hoặc tiếp tục với</T>
          <View style={s.line} />
        </View>
        {(Object.keys(SSO) as SsoKey[]).map((k) => (
          <Pressable
            key={k}
            accessibilityRole="button"
            accessibilityLabel={`Tiếp tục với ${SSO[k].name}`}
            onPress={() => { setSso(k); setStep('consent'); }}
            style={({ pressed }) => [s.sso, { backgroundColor: SSO_LOOK[k].bg, borderColor: k === 'google' ? C.field : SSO_LOOK[k].bg }, pressed && { opacity: 0.85 }]}>
            <SvgXml xml={SSO_ICON[k]} width={20} height={20} />
            <T w={600} size={16} color={SSO_LOOK[k].fg}>{`Tiếp tục với ${SSO[k].name}`}</T>
          </Pressable>
        ))}
        <T size={12.5} color={C.soft}>Tiếp tục nghĩa là bạn đồng ý với Điều khoản và Chính sách bảo mật của Unou.</T>
      </Card>
      <Card style={s.box}>
        <T w={700} size={16}>Bạn là doanh nghiệp lữ hành hoặc sale bán tour?</T>
        <T size={13} color={C.soft}>Đăng tour lên Unou, nhận yêu cầu giữ chỗ và quản lý đoàn khách.</T>
        <Btn title="Đăng ký cho doanh nghiệp / sale" ghost onPress={() => showToast(SOON_MSG)} />
      </Card>
    </>
  );
}

const s = StyleSheet.create({
  box: { gap: 14, padding: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  or: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { flex: 1, height: 1, backgroundColor: C.line },
  sso: { minHeight: 48, borderRadius: 8, borderWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
});
