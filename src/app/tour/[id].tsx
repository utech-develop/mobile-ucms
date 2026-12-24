import { useLocalSearchParams, useRouter } from 'expo-router';

import { TourDetail } from '@/features/tours/TourDetail';
import { tourOf } from '@/store/selectors';
import { Empty, Screen } from '@/ui';

export default function TourDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const tour = tourOf(id);
  if (!tour) {
    return (
      <Screen title="Chi tiết tour">
        <Empty title="Không tìm thấy tour" action="Xem tour khác" onAction={() => router.navigate('/tour')} />
      </Screen>
    );
  }
  return <TourDetail tour={tour} />;
}
