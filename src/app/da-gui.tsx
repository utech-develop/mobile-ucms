import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Ticket } from '@/features/tours/Ticket';
import { CO } from '@/data/tours';
import { useApp } from '@/store/app';
import { tourOf } from '@/store/selectors';
import { Btn, C, Empty, Screen, T } from '@/ui';

export default function BookingDoneScreen() {
  const router = useRouter();
  const booking = useApp((s) => s.lastBooking);
  if (!booking) {
    return (
      <Screen title="Đã gửi yêu cầu">
        <Empty title="Chưa có yêu cầu giữ chỗ" action="Xem tour" onAction={() => router.navigate('/tour')} />
      </Screen>
    );
  }
  const tour = tourOf(booking.tour);
  return (
    <Screen title="Đã gửi yêu cầu">
      <Ticket booking={booking} title="Đã gửi yêu cầu giữ chỗ. Mã đặt chỗ của bạn">
        {tour && (
          <T size={14.5} lh={22}>
            {`${CO[tour.co].name} sẽ gọi số `}
            <T w={700} size={14.5} num>{booking.phone}</T>
            {' để xác nhận. Nếu cần gấp, gọi '}
            <T w={700} size={14.5} num>{CO[tour.co].hot}</T>
            {'.'}
          </T>
        )}
        <T size={12.5} color={C.soft}>Chỗ được giữ đến 24 giờ sau khi công ty xác nhận. Lưu mã đặt chỗ để tra cứu.</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          <Btn title="Tra cứu đặt chỗ" onPress={() => router.push({ pathname: '/tra-cuu', params: { code: booking.code, phone: booking.phone } })} />
          <Btn ghost title="Xem tour khác" onPress={() => router.navigate('/tour')} />
        </View>
      </Ticket>
    </Screen>
  );
}
