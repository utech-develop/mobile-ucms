import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { tourOf } from '@/store/selectors';
import { STEPS } from '@/features/tours/Ticket';
import { dmy } from '@/lib/format';
import { useApp, type Booking } from '@/store/app';
import { Btn, Card, C, Empty, loginHref, Scene, T } from '@/ui';

/** Các yêu cầu giữ chỗ gửi bằng số điện thoại của tài khoản */
export function MyTrips() {
  const router = useRouter();
  const user = useApp((s) => s.user);
  const bookings = useApp((s) => s.bookings);

  if (!user) {
    return (
      <Empty
        title="Đăng nhập để xem chuyến đi"
        text="Các yêu cầu giữ chỗ gửi bằng số điện thoại của bạn sẽ hiện ở đây."
        action="Đăng nhập"
        onAction={() => router.push(loginHref('/cua-toi'))}
      />
    );
  }
  if (!user.phone) {
    return (
      <Card style={{ gap: 12 }}>
        <T color={C.soft}>Thêm số điện thoại vào tài khoản để thấy các yêu cầu giữ chỗ bạn đã gửi.</T>
        <Btn title="Thêm số điện thoại" ghost onPress={() => router.push({ pathname: '/dang-nhap', params: { ret: '/cua-toi', addPhone: '1' } })} />
      </Card>
    );
  }
  const mine = bookings.filter((b) => b.phone === user.phone);
  if (!mine.length) {
    return (
      <Empty
        title="Chưa có chuyến đi nào"
        text={`Các yêu cầu giữ chỗ gửi bằng số ${user.phone} sẽ hiện ở đây.`}
        action="Tìm tour"
        onAction={() => router.navigate('/tour')}
      />
    );
  }
  return (
    <View style={{ gap: 12 }}>
      {mine.map((b) => <TripCard key={b.code} b={b} />)}
    </View>
  );
}

function TripCard({ b }: { b: Booking }) {
  const router = useRouter();
  const tour = tourOf(b.tour);
  if (!tour) return null;
  const dep = tour.dep[b.dep];
  return (
    <Card style={{ padding: 0, overflow: 'hidden' }}>
      <View style={{ height: 120 }}><Scene d={tour.d} /></View>
      <View style={{ padding: 16, gap: 6 }}>
        <T w={700} size={16} lines={2}>{tour.t}</T>
        <T size={13} color={C.soft} num>{`${b.code} · ${dmy(dep[0])}`}</T>
        <T size={13} color={C.soft}>{`${b.ad} người lớn${b.kid ? `, ${b.kid} trẻ em` : ''}`}</T>
        <T w={600} size={14} color={C.pri}>{STEPS[b.st]}</T>
        <Btn title="Chi tiết" ghost style={{ marginTop: 8 }} onPress={() => router.push({ pathname: '/tra-cuu', params: { code: b.code, phone: b.phone } })} />
      </View>
    </Card>
  );
}
