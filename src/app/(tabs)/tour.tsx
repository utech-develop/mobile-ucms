import { useLocalSearchParams } from 'expo-router';

import { TourList } from '@/features/tours/TourList';
import { Screen } from '@/ui';

export default function ToursScreen() {
  const { focus } = useLocalSearchParams<{ focus?: string }>();
  return (
    <Screen title="Tìm tour" root="/tour" noScroll>
      <TourList focus={focus} />
    </Screen>
  );
}
