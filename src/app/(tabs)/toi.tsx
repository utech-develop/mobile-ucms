import { Me } from '@/features/account/Me';
import { Screen } from '@/ui';

export default function ProfileScreen() {
  return (
    <Screen title="Tôi" root="/toi">
      <Me />
    </Screen>
  );
}
