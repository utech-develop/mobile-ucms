import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { RC } from '@/data/character';
import { QT } from '@/data/fun';
import { PROV } from '@/data/places';
import { useApp, showToast, signOut } from '@/store/app';
import { costumeCount, friendList, provCount } from '@/store/selectors';
import { Btn, C, List, ListRow, loginHref, MyAvatar, T } from '@/ui';
import { SOON_MSG } from './shared';

/** Màn Tôi: hồ sơ, ba số liệu và các nhóm mục */
export function Me() {
  const router = useRouter();
  const user = useApp((s) => s.user);
  const open = useApp((s) => s.open);
  const self = useApp((s) => s.self);
  const friends = useApp((s) => s.friends);
  const saved = useApp((s) => s.saved.length);
  const quiz = useApp((s) => s.quiz);

  const provs = provCount({ open, self });
  const outfits = costumeCount(open);
  const friendCount = friendList(friends).length;

  return (
    <View style={{ gap: 12 }}>
      <LinearGradient colors={['#F2FBF6', '#DDF1E5']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.hd}>
        <MyAvatar size={92} />
        <View style={{ flex: 1, gap: 4, alignItems: 'flex-start' }}>
          {user ? (
            <>
              <T w={700} size={22} lines={1} style={{ maxWidth: '100%' }}>{user.name}</T>
              <T size={13} color={C.soft}>{`Đăng nhập qua ${user.via}${user.phone ? ` · ${user.phone}` : ''}`}</T>
              <Pressable accessibilityRole="link" onPress={() => router.push('/nhan-vat')} hitSlop={8} style={{ minHeight: 36, justifyContent: 'center' }}>
                <T w={600} size={14} color={C.pri}>Sửa nhân vật</T>
              </Pressable>
            </>
          ) : (
            <>
              <T w={700} size={22}>Chào bạn</T>
              <T size={13} color={C.soft}>Đăng nhập để giữ chuyến đi, bản đồ và bạn bè trên mọi máy.</T>
              <Btn title="Đăng nhập" style={{ minHeight: 44, paddingHorizontal: 18 }} onPress={() => router.push(loginHref('/toi'))} />
            </>
          )}
        </View>
      </LinearGradient>

      <View style={s.stats}>
        <Stat label="Tỉnh, thành" value={provs} total={PROV.length} onPress={() => router.navigate('/ban-do')} />
        <Stat label="Trang phục" value={outfits} total={RC.length} onPress={() => router.push('/nhan-vat')} />
        <Stat label="Bạn bè" value={friendCount} onPress={() => router.navigate('/ban-be')} />
      </View>

      <Group title="Chuyến đi">
        <ListRow title="Chuyến đi của tôi" sub="Yêu cầu giữ chỗ đã gửi" onPress={() => router.push('/cua-toi')} />
        <ListRow title="Tour đã lưu" sub={saved ? `${saved} tour` : 'Chưa lưu tour nào'} onPress={() => router.push('/da-luu')} />
        <ListRow title="Tra cứu đặt chỗ" sub="Bằng mã và số điện thoại" onPress={() => router.push('/tra-cuu')} last />
      </Group>

      <Group title="Khám phá">
        <ListRow title="Nhân vật và tủ đồ" sub={`${outfits} bộ trang phục vùng miền đã mở`} onPress={() => router.push('/nhan-vat')} />
        <ListRow title="Bảng xếp hạng mở khoá" onPress={() => router.push('/xep-hang')} />
        <ListRow title="Tổng kết du lịch 2026" sub={provs ? `Bạn đã đi ${provs}/${PROV.length} tỉnh, thành` : 'Tô bản đồ để xem'} onPress={() => router.push('/tong-ket-2026')} />
        <ListRow title="Bạn là kiểu lữ khách nào?" sub={quiz ? QT[quiz].name : 'Trắc nghiệm 1 phút'} onPress={() => router.push('/trac-nghiem')} />
        <ListRow title="Nhóm mình đi đâu?" sub="Bình chọn cùng bạn bè" onPress={() => router.push('/binh-chon')} last />
      </Group>

      <Group title="Khác">
        <ListRow title="Cẩm nang du lịch" onPress={() => router.push('/cam-nang')} />
        <ListRow title="Công ty lữ hành" onPress={() => router.push('/doanh-nghiep')} />
        <ListRow title="Dành cho doanh nghiệp" sub="Đăng tour, nhận khách" onPress={() => showToast(SOON_MSG)} last={!user} />
        {user && <ListRow title="Đăng xuất" danger last onPress={() => { signOut(); router.navigate('/'); }} />}
      </Group>

      <T size={13} color={C.soft} center>{'Unou Du lịch · Hotline 1900 6868\nDữ liệu trong ứng dụng là mẫu.'}</T>
    </View>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: 8, marginTop: 6 }}>
      <T size={14} w={600} color={C.soft} style={{ marginLeft: 4 }}>{title}</T>
      <List>{children}</List>
    </View>
  );
}

function Stat({ label, value, total, onPress }: { label: string; value: number; total?: number; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${label} ${value}${total ? `/${total}` : ''}`} onPress={onPress} style={({ pressed }) => [s.stat, pressed && { backgroundColor: C.hover }]}>
      <T size={12.5} color={C.soft}>{label}</T>
      <T w={800} size={26} num>
        {value}
        {total !== undefined && <T size={14} color={C.soft}>{`/${total}`}</T>}
      </T>
    </Pressable>
  );
}

const s = StyleSheet.create({
  hd: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16, borderRadius: 20 },
  stats: { flexDirection: 'row', gap: 8 },
  stat: { flex: 1, padding: 12, gap: 4, borderWidth: 1, borderColor: C.line, borderRadius: 14, backgroundColor: '#fff' },
});
