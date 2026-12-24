import { useLocalSearchParams } from 'expo-router';

import { Lookup } from '@/features/account/Lookup';
import { Screen } from '@/ui';

export default function LookupScreen() {
  const { code = '', phone = '' } = useLocalSearchParams<{ code?: string; phone?: string }>();
  return (
    <Screen title="Tra cứu đặt chỗ">
      <Lookup code={code} phone={phone} />
    </Screen>
  );
}
