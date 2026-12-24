import { useLocalSearchParams, useRouter } from 'expo-router';

import { TourList } from '@/features/tours/TourList';
import { DEST, DEST_KEYS } from '@/data/tours';
import { Empty, Screen } from '@/ui';

export default function DestinationScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const dest = DEST_KEYS.find((k) => k === id);
  if (!dest) {
    return (
      <Screen title="Tour">
        <Empty title="Không tìm thấy điểm đến" action="Xem tất cả tour" onAction={() => router.navigate('/tour')} />
      </Screen>
    );
  }
  return (
    <Screen title={`Tour ${DEST[dest].name}`} noScroll>
      <TourList dest={dest} />
    </Screen>
  );
}
