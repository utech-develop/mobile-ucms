import { useLocalSearchParams } from 'expo-router';

import { Login } from '@/features/account/Login';
import { Screen } from '@/ui';

export default function LoginScreen() {
  const { ret = '/', addPhone } = useLocalSearchParams<{ ret?: string; addPhone?: string }>();
  return (
    <Screen title="Đăng nhập">
      <Login ret={ret} addPhone={addPhone === '1'} />
    </Screen>
  );
}
