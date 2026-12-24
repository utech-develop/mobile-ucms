import { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { PLACES, PROV, REG, REG_KEYS } from '@/data/places';
import { inviteLink } from '@/lib/links';
import { setApp, useApp } from '@/store/app';
import { friendList, friendWorn, myName, provState } from '@/store/selectors';
import { Btn, C, Card, HeadCircle, Icon, Progress, Screen, Segmented, ShareSheet, T } from '@/ui';
import { CheckinTab } from '@/features/explore/CheckinTab';
import { ProvinceTab } from '@/features/explore/ProvinceTab';
import { SharePicture } from '@/features/explore/SharePicture';
import { CH_DEF } from '@/data/character';

const TABS = [['tinh', '34 tỉnh, thành'], ['dd', 'Check-in địa danh']] as const;

export default function MapScreen() {
  const router = useRouter();
  const { invite } = useLocalSearchParams<{ invite?: string }>();
  const [banner, setBanner] = useState(true);
  const [sharing, setSharing] = useState(false);
  const open = useApp((s) => s.open);
  const self = useApp((s) => s.self);
  const mapTab = useApp((s) => s.mapTab);
  const friends = useApp((s) => s.friends);
  const char = useApp((s) => s.char);
  const name = useApp((s) => myName(s));
  const states = PROV.map((p) => provState({ open, self }, p.id));
  const n = states.filter(Boolean).length;
  const v = PLACES.filter((p) => open[p.id]).length;
  const list = friendList(friends);

  return (
    <Screen title="Bản đồ khám phá" root="/ban-do">
      {invite === '1' && banner && (
        <Card style={{ gap: 6, backgroundColor: C.tint }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
            <T w={700} size={15} style={{ flex: 1 }}>Bạn bè vừa khoe bản đồ Việt Nam của họ.</T>
            <Btn ghost title="Đóng" onPress={() => setBanner(false)} style={{ minHeight: 44 }} accessibilityLabel="Đóng lời mời" />
          </View>
          <T size={14} color={C.soft}>Còn bạn đã đi bao nhiêu trong 34 tỉnh, thành? Bấm vào bản đồ để tô, không cần đăng nhập.</T>
        </Card>
      )}
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <T size={13} color={C.soft} w={600}>Bản đồ Việt Nam của bạn</T>
          <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
            <T disp size={72} w={800} color={C.pri}>{String(n)}</T>
            <T disp size={36} w={700} color={C.soft}>{`/${PROV.length}`}</T>
          </View>
          <T size={13} color={C.soft}>{`${v} nơi đã xác thực bằng check-in`}</T>
        </View>
        <Btn pill icon="share" title="Khoe" disabled={n === 0} onPress={() => setSharing(true)} />
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {REG_KEYS.map((r) => {
          const provs = PROV.filter((p) => p.reg === r);
          const done = provs.filter((p) => provState({ open, self }, p.id)).length;
          return (
            <View key={r} style={{ flex: 1, paddingHorizontal: 12, paddingVertical: 10, gap: 4, borderRadius: 14, backgroundColor: C.input }}>
              <T size={12} color={C.soft} w={600}>{REG[r]}</T>
              <T w={800} size={18}>{`${done}`}<T size={13} color={C.soft}>{`/${provs.length}`}</T></T>
              <Progress value={done / provs.length} h={5} />
            </View>
          );
        })}
      </View>
      <Segmented value={mapTab} options={TABS} onChange={(t) => setApp({ mapTab: t })} />
      {mapTab === 'tinh' ? <ProvinceTab /> : <CheckinTab />}
      <Card onPress={() => router.navigate('/ban-be')} label={`Bạn bè của bạn. So bản đồ với ${list.length} người bạn`} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ flexDirection: 'row' }}>
          {list.slice(0, 3).map((f, i) => (
            <View key={f.id} style={{ marginLeft: i ? -10 : 0, borderRadius: 24, borderWidth: 2, borderColor: '#fff' }}>
              <HeadCircle c={f.c} size={40} costume={friendWorn(f)?.id} />
            </View>
          ))}
        </View>
        <View style={{ flex: 1 }}>
          <T w={600}>Bạn bè của bạn</T>
          <T size={13} color={C.soft}>{`So bản đồ với ${list.length} người bạn`}</T>
        </View>
        <Icon name="chev" size={16} stroke={2.4} />
      </Card>
      <ShareSheet visible={sharing} onClose={() => setSharing(false)} title="Khoe bản đồ" tag="#BanDo34Tinh" linkLabel="Link mời bạn bè tô bản đồ" link={inviteLink('/ban-do?invite=1')} fileName="unou-ban-do.png">
        <SharePicture open={open} self={self} char={char ?? CH_DEF} name={name} />
      </ShareSheet>
    </Screen>
  );
}
