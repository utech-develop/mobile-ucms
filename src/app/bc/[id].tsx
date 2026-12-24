import * as Clipboard from 'expo-clipboard';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Share, View } from 'react-native';

import { PAL, PBUD, PDATES } from '@/data/fun';
import { DEST } from '@/data/tours';
import { inviteLink } from '@/lib/links';
import { PollRequestSheet } from '@/features/social/PollRequestSheet';
import { PollResults } from '@/features/social/PollResults';
import { PollVoteForm } from '@/features/social/PollVoteForm';
import { destOptions, simulatedVotes, tally } from '@/features/social/poll';
import { savePoll, useApp, type Poll, type Vote } from '@/store/app';
import { Btn, C, Card, Empty, Eyebrow, Screen, T } from '@/ui';

const initials = (name: string) => name.trim().split(/\s+/).slice(-1)[0].slice(0, 1).toUpperCase();

export default function PollPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const poll: Poll | undefined = useApp((s) => s.polls[id]);
  const [copied, setCopied] = useState<'' | 'ok' | 'err'>('');
  const [requesting, setRequesting] = useState(false);
  const [redo, setRedo] = useState<Vote | null>(null);

  if (!poll) {
    return (
      <Screen title="Bình chọn nhóm">
        <Empty title="Không tìm thấy cuộc bình chọn này" text="Link có thể đã bị xoá. Bình chọn chỉ lưu trên máy đã tạo ra nó." action="Tạo bình chọn mới" onAction={() => router.replace('/binh-chon')} />
      </Screen>
    );
  }

  const link = inviteLink(`/bc/${id}`);
  const me = poll.votes.find((v) => v.me);
  const n = poll.votes.length;
  const win = tally(destOptions(poll), poll.votes, (v) => v.d)[0];

  const copy = async () => {
    try {
      await Clipboard.setStringAsync(link);
      setCopied('ok');
    } catch {
      setCopied('err');
    }
  };
  const submit = (v: Vote) => {
    savePoll(id, { ...poll, votes: [...poll.votes, v] });
    setRedo(null);
  };
  const changeChoice = () => {
    if (!me) return;
    setRedo(me);
    savePoll(id, { ...poll, votes: poll.votes.filter((v) => v !== me) });
  };

  return (
    <Screen title="Bình chọn nhóm">
      <View style={{ gap: 8 }}>
        <Eyebrow>{`${poll.by} mời cả nhóm bình chọn`}</Eyebrow>
        <T disp w={800} size={30} lh={36}>{poll.title}</T>
        <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          {poll.votes.map((v, i) => (
            <View key={i} accessible accessibilityLabel={v.name} style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: PAL[i % PAL.length], alignItems: 'center', justifyContent: 'center' }}>
              <T w={700} size={14} color="#fff">{initials(v.name)}</T>
            </View>
          ))}
          <T size={14} color={C.soft}>{n ? `${n} người đã chọn` : 'Chưa ai chọn'}</T>
        </View>
      </View>

      <Card style={{ gap: 10 }}>
        <T w={700}>Gửi link vào nhóm Zalo, Messenger</T>
        <T size={13} color={C.soft}>Ai có link đều bình chọn được, không cần tài khoản.</T>
        <T size={13} selectable style={{ padding: 10, borderRadius: 10, backgroundColor: C.input }}>{link}</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Btn title={copied === 'ok' ? 'Đã sao chép' : 'Sao chép link'} onPress={copy} />
          <Btn title="Chia sẻ" ghost onPress={() => { Share.share({ message: `${poll.title}: ${link}` }).catch(() => undefined); }} />
        </View>
        {copied === 'err' && <T size={13} color={C.err} w={500}>Trình duyệt chặn sao chép. Hãy chọn link ở trên và sao chép thủ công.</T>}
        <T size={12.5} color={C.mute} lh={18}>Lưu ý: bình chọn hiện chỉ lưu trên máy này. Để cả nhóm cùng thấy kết quả qua link cần có máy chủ, phần này chưa có trong bản này.</T>
      </Card>

      {me ? (
        <Card style={{ gap: 10 }}>
          <T disp w={800} size={18}>Bạn đã chọn</T>
          <T size={14} lh={21}>
            {`${me.name} muốn đi ${me.d.map((k) => DEST[k].name).join(', ')}, ${PDATES.filter(([k]) => me.t.includes(k)).map(([, l]) => l.toLowerCase()).join(', ')}, ngân sách ${PBUD.find(([k]) => k === me.b)?.[1].toLowerCase() ?? ''}.`}
          </T>
          <T size={13} color={C.soft}>Kết quả cập nhật khi các bạn khác chọn. Nhắc cả nhóm bằng cách gửi lại link ở trên.</T>
          <Btn title="Đổi lựa chọn" ghost onPress={changeChoice} />
        </Card>
      ) : (
        <Card style={{ gap: 10 }}>
          <T disp w={800} size={18}>Lựa chọn của bạn</T>
          <PollVoteForm key={redo ? 'redo' : 'new'} poll={poll} initial={redo} onSubmit={submit} />
        </Card>
      )}

      <PollResults poll={poll} onRequest={() => setRequesting(true)} />
      {requesting && win && <PollRequestSheet id={id} poll={poll} dest={win.key} onClose={() => setRequesting(false)} />}

      <Btn
        title="Mô phỏng 4 bạn bè bình chọn (chỉ trong mockup)"
        ghost
        onPress={() => savePoll(id, { ...poll, votes: [...poll.votes, ...simulatedVotes(poll)] })}
      />
    </Screen>
  );
}
