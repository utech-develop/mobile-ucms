import { useLocalSearchParams, useRouter } from 'expo-router';

import { POSTS } from '@/data/tours';
import { Article } from '@/features/content/Article';
import { Empty, Screen } from '@/ui';

export default function PostScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const post = POSTS.find((p) => p.id === id);
  return (
    <Screen title="Cẩm nang">
      {post ? (
        <Article p={post} />
      ) : (
        <Empty
          title="Không tìm thấy trang này"
          text="Tour hoặc bài viết có thể đã được gỡ."
          action="Xem cẩm nang"
          onAction={() => router.push('/cam-nang')}
        />
      )}
    </Screen>
  );
}
