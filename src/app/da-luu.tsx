import { useRouter } from 'expo-router';

import { TOURS } from '@/data/tours';
import { useApp } from '@/store/app';
import { Empty, Screen, TourRow } from '@/ui';

export default function SavedScreen() {
  const router = useRouter();
  const saved = useApp((s) => s.saved);
  const tours = TOURS.filter((t) => saved.includes(t.id));
  return (
    <Screen title="Tour đã lưu" gap={12}>
      {tours.length ? (
        tours.map((t, i) => <TourRow key={t.id} t={t} v={i % 3} />)
      ) : (
        <Empty
          title="Chưa lưu tour nào"
          text="Bấm hình trái tim trên thẻ tour để lưu lại và so sánh sau."
          action="Xem tour tốt nhất"
          ghost
          onAction={() => router.navigate('/tour')}
        />
      )}
    </Screen>
  );
}
