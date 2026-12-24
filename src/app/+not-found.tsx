import { useRouter } from 'expo-router';

import { Empty, Screen } from '@/ui';

export default function NotFoundScreen() {
  const router = useRouter();
  return (
    <Screen title="Unou">
      <Empty
        title="Không tìm thấy trang này"
        text="Tour hoặc bài viết có thể đã được gỡ."
        action="Xem tất cả tour"
        onAction={() => router.navigate('/tour')}
      />
    </Screen>
  );
}
