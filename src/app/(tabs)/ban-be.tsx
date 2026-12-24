import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import { inviteLink } from '@/lib/links';
import { FR } from '@/data/social';
import { addFriendByCode, answerRequest, setPrivacy } from '@/features/social/friends';
import { FriendCard } from '@/features/social/FriendCard';
import { loginHref, HeadCircle, Btn, C, Card, Field, Eyebrow, Screen, T } from '@/ui';
import { useApp } from '@/store/app';
import { friendList, myFriendCode, myName } from '@/store/selectors';

type Priv = 'friends' | 'me';
const PRIV_OPTIONS: [Priv, string, string][] = [
  ['friends', 'Bạn bè trên Unou', 'Bạn bè thấy nhân vật, tủ đồ và bản đồ 34 tỉnh của bạn.'],
  ['me', 'Chỉ mình tôi', 'Bạn bè chỉ thấy tên và nhân vật mặc định.'],
];

export default function FriendsScreen() {
  const router = useRouter();
  const fs = useApp((s) => s.friends);
  const user = useApp((s) => s.user);
  const char = useApp((s) => s.char);
  const name = myName({ char, user });
  const list = useMemo(() => friendList(fs), [fs]);
  const request = FR.find((f) => f.request);

  const [code, setCode] = useState('');
  const [codeErr, setCodeErr] = useState('');
  const [notice, setNotice] = useState('');
  const [copied, setCopied] = useState<'' | 'ok' | 'err'>('');

  const submitCode = () => {
    const r = addFriendByCode(code, name);
    if ('error' in r) {
      setCodeErr(r.error);
      setNotice('');
      return;
    }
    setCodeErr('');
    setCode('');
    setNotice(`Đã kết bạn với ${r.friend.name}. Trong ứng dụng thật, ${r.friend.name} cần đồng ý lời mời trước.`);
  };

  const copyLink = async () => {
    try {
      await Clipboard.setStringAsync(inviteLink('/ban-be'));
      setCopied('ok');
    } catch {
      setCopied('err');
    }
  };

  const pick = (p: Priv) => {
    setPrivacy(p);
    setNotice(p === 'me' ? 'Đã chuyển sang chỉ mình tôi. Bạn bè chỉ thấy tên và nhân vật mặc định.' : 'Bạn bè trên Unou xem được nhân vật và bản đồ của bạn.');
  };

  return (
    <Screen title="Bạn bè" root="/ban-be">
      <View style={{ gap: 6 }}>
        <Eyebrow>Bạn bè</Eyebrow>
        <T disp w={800} size={30} lh={36}>Xem bạn bè đang mặc gì, đi tới đâu</T>
        <T color={C.soft}>Mở nhân vật của bạn bè để xem tủ đồ vùng miền, so bản đồ 34 tỉnh và rủ nhau đi chung.</T>
      </View>

      {!!request && fs.req === 'pending' && (
        <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderColor: C.tint, backgroundColor: C.tint }}>
          <HeadCircle c={request.c} size={44} costume={request.c.rc} />
          <View style={{ flex: 1, gap: 8 }}>
            <T size={14} lh={20}><T w={700} size={14}>{request.name}</T> muốn kết bạn với bạn trên Unou.</T>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Btn title="Đồng ý" onPress={() => { answerRequest(true); setNotice(`Đã kết bạn với ${request.name}.`); }} />
              <Btn title="Từ chối" ghost onPress={() => answerRequest(false)} />
            </View>
          </View>
        </Card>
      )}
      {!!notice && <T color={C.pri} w={600} size={14} lh={20}>{notice}</T>}

      <View style={{ gap: 12 }}>
        {list.map((f) => <FriendCard key={f.id} f={f} />)}
      </View>

      <Card style={{ gap: 12 }}>
        <T w={800} size={18} disp>Thêm bạn</T>
        {user ? (
          <>
            <Field
              label="Mã bạn bè của người ấy"
              placeholder="VD: UNOU-LAN26"
              autoCapitalize="characters"
              autoCorrect={false}
              value={code}
              onChangeText={(v) => { setCode(v); setCodeErr(''); }}
              error={codeErr}
              onSubmitEditing={submitCode}
              returnKeyType="send"
            />
            <Btn title="Gửi lời mời" onPress={submitCode} />
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <View>
                <T size={13} color={C.soft}>Mã của bạn</T>
                <T w={800} size={16} num>{myFriendCode(name)}</T>
              </View>
              <Btn title="Sao chép link kết bạn" ghost onPress={copyLink} />
            </View>
            {copied === 'ok' && <T color={C.pri} w={600} size={13}>Đã sao chép link kết bạn</T>}
            {copied === 'err' && <T color={C.err} w={600} size={13}>Không sao chép được, hãy gửi mã ở trên</T>}
          </>
        ) : (
          <>
            <T size={14} color={C.soft}>Đăng nhập để có mã bạn bè và thêm bạn.</T>
            <Btn title="Đăng nhập" onPress={() => router.push(loginHref('/ban-be'))} />
          </>
        )}
      </Card>

      <Card style={{ gap: 10 }}>
        <T w={800} size={18} disp>Ai xem được nhân vật và bản đồ của bạn?</T>
        {PRIV_OPTIONS.map(([k, l, d]) => {
          const on = fs.priv === k;
          return (
            <Pressable key={k} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={l} onPress={() => pick(k)} style={{ flexDirection: 'row', gap: 12, padding: 12, borderRadius: 14, borderWidth: 1.5, borderColor: on ? C.pri : C.line, backgroundColor: on ? C.tint : C.white }}>
              <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: on ? C.pri : C.mute, alignItems: 'center', justifyContent: 'center', marginTop: 2 }}>
                {on && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: C.pri }} />}
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <T w={700} size={15}>{l}</T>
                <T size={13} color={C.soft} lh={19}>{d}</T>
              </View>
            </Pressable>
          );
        })}
      </Card>

      <T size={12.5} color={C.mute}>Bạn bè trong trang này là dữ liệu mẫu để thử giao diện.</T>
    </Screen>
  );
}
