import { MyTrips } from '@/features/account/Trips';
import { Screen } from '@/ui';

export default function TripsScreen() {
  return (
    <Screen title="Chuyến đi của tôi">
      <MyTrips />
    </Screen>
  );
}
