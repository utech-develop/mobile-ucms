import { useLocalSearchParams, useRouter } from 'expo-router';

import { CO, CO_KEYS } from '@/data/tours';
import { CompanyDetail } from '@/features/content/Companies';
import { Empty, Screen } from '@/ui';

export default function CompanyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const key = CO_KEYS.find((k) => k === id);
  return (
    <Screen title={key ? CO[key].name : 'Công ty lữ hành'}>
      {key ? (
        <CompanyDetail k={key} />
      ) : (
        <Empty
          title="Không tìm thấy công ty này"
          text="Công ty có thể đã ngừng hợp tác với Unou."
          action="Xem công ty lữ hành"
          onAction={() => router.push('/doanh-nghiep')}
        />
      )}
    </Screen>
  );
}
