import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { RecapSlides } from '@/features/fun/RecapSlides';
import { RecapArt } from '@/features/fun/RecapShare';
import { inviteLink } from '@/lib/links';
import { useApp } from '@/store/app';
import { provCount, myName } from '@/store/selectors';
import { Btn, C, Eyebrow, Screen, ShareSheet, T } from '@/ui';

export default function RecapScreen() {
  const router = useRouter();
  const open = useApp((s) => s.open);
  const self = useApp((s) => s.self);
  const quiz = useApp((s) => s.quiz);
  const char = useApp((s) => s.char);
  const user = useApp((s) => s.user);
  const [sharing, setSharing] = useState(false);

  const name = myName({ char, user });
  const s = { open, self };
  const n = provCount(s);

  if (n === 0) {
    return (
      <Screen title="Tổng kết 2026">
        <View style={{ gap: 12 }}>
          <Eyebrow>Tổng kết du lịch 2026</Eyebrow>
          <T disp w={800} size={30} lh={36}>Năm nay bạn đã đi những đâu?</T>
          <T color={C.soft} lh={22}>
            Tô các tỉnh, thành bạn đã đến trên bản đồ 34 tỉnh, Unou sẽ kể lại năm du lịch của bạn thành mấy tấm thẻ để chia sẻ.
          </T>
        </View>
        <Btn title="Tô bản đồ của tôi" style={{ alignSelf: 'flex-start' }} onPress={() => router.navigate('/ban-do')} />
      </Screen>
    );
  }

  return (
    <Screen title="Tổng kết 2026">
      <View style={{ gap: 12 }}>
        <Eyebrow>Tổng kết du lịch 2026</Eyebrow>
        <T disp w={800} size={30} lh={36}>{`Một năm đi của ${name || 'bạn'}`}</T>
        <Btn title="Tạo ảnh tổng kết" style={{ alignSelf: 'flex-start' }} onPress={() => setSharing(true)} />
      </View>
      <RecapSlides name={name} s={s} quiz={quiz} char={char} />
      <T size={12.5} color={C.mute}>Dựa trên bản đồ 34 tỉnh trên máy này, gồm cả nơi tự khai.</T>
      <ShareSheet
        visible={sharing}
        onClose={() => setSharing(false)}
        title="Ảnh tổng kết 2026"
        tag="#TongKetDuLich2026"
        linkLabel="Link mời bạn bè tô bản đồ"
        link={inviteLink('/ban-do?invite=1')}
        fileName="tong-ket-2026"
      >
        <RecapArt name={name} s={s} quiz={quiz} char={char} />
      </ShareSheet>
    </Screen>
  );
}
