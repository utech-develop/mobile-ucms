import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { QT } from '@/data/fun';
import { CO, CO_KEYS, DEST, DEST_KEYS, INT, TOURS, TOUR_TYPES, type Tour } from '@/data/tours';
import { PROV } from '@/data/places';
import { kfmt, lastWord, nextDep, vnd } from '@/lib/format';
import { resetFilter, useApp } from '@/store/app';
import { bySoonest, myName, provCount, provState, topTours } from '@/store/selectors';
import { Chip, CompanyLogo, C, HScroll, Icon, MyAvatar, PROV_DOTS_ON_GREEN, Progress, Scene, Screen, Section, Segmented, T, TourCard, VnMap, mix } from '@/ui';

const PERIODS = [['0', '7 ngày'], ['1', '30 ngày']] as const;
const TOTAL_PROV = PROV.length;

export default function HomeScreen() {
  const router = useRouter();
  const name = useApp((s) => myName(s));
  const openTours = (f: Parameters<typeof resetFilter>[0]) => { resetFilter(f); router.navigate('/tour'); };
  return (
    <Screen title="Unou" root="/" gap={26}>
      <View style={styles.intro}>
        <T size={15} color={C.soft}>{`Chào ${lastWord(name) || 'bạn'},`}</T>
        <T disp size={30} lh={34}>Đi đâu tuần này?</T>
        <SearchButton />
        <HScroll gap={8}>
          {TOUR_TYPES.map((type) => (
            <Chip
              key={type}
              label={type}
              count={TOURS.filter((t) => t.type === type).length}
              soft
              onPress={() => openTours({ type })}
            />
          ))}
          <Chip label="Trong ngày" soft onPress={() => openTours({ days: '1' })} />
        </HScroll>
      </View>
      <MapCard />
      <SoonSection />
      <TopSection />
      <FunSection />
      <DestinationSection />
      <CompanySection />
      <T size={12.5} color={C.soft}>Tour, giá và công ty là dữ liệu mẫu cho mockup.</T>
    </Screen>
  );
}

function SearchButton() {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="search"
      accessibilityLabel="Tìm tour"
      onPress={() => router.navigate({ pathname: '/tour', params: { focus: String(Date.now()) } })}
      style={({ pressed }) => [styles.search, pressed && { backgroundColor: C.chip }]}>
      <Icon name="search" size={20} />
      <T size={15} color={C.soft} lines={1} style={styles.grow}>Sa Pa, du thuyền, công ty lữ hành…</T>
    </Pressable>
  );
}

function MapCard() {
  const router = useRouter();
  const open = useApp((s) => s.open);
  const self = useApp((s) => s.self);
  const slice = { open, self };
  const n = provCount(slice);
  const states = Object.fromEntries(PROV.map((p) => [p.id, provState(slice, p.id)]));
  return (
    <Pressable accessibilityRole="link" accessibilityLabel={`Bản đồ của bạn, ${n} trên ${TOTAL_PROV} tỉnh, thành`} onPress={() => router.navigate('/ban-do')}>
      <LinearGradient colors={['#177C4D', '#2A9A64']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.mapCard}>
        <View style={styles.mapPic}>
          <VnMap states={states} dots={PROV_DOTS_ON_GREEN} width={64} height={84} r={11} land="rgba(255,255,255,0.22)" landStroke="rgba(255,255,255,0.5)" islands={false} />
        </View>
        <View style={styles.mapText}>
          <T size={12.5} color="rgba(255,255,255,0.85)">Bản đồ của bạn</T>
          <T size={20} w={700} color="#fff">
            <T size={20} w={700} color="#fff" num>{String(n)}</T>
            {`/${TOTAL_PROV} tỉnh, thành`}
          </T>
          <Progress value={n / TOTAL_PROV} h={6} track="rgba(255,255,255,0.25)" color="#FFE08A" />
          <T size={13} w={600} color="#fff">{n ? 'Tô tiếp và khoe bạn bè' : 'Tô những nơi bạn từng đến'}</T>
        </View>
        <View style={styles.mapAvatar}><MyAvatar size={56} /></View>
      </LinearGradient>
    </Pressable>
  );
}

function SoonSection() {
  const router = useRouter();
  const soon = TOURS.filter(nextDep).sort(bySoonest).slice(0, 6);
  return (
    <Section title="Sắp khởi hành" more="Xem tất cả" onMore={() => { resetFilter(); router.navigate('/tour'); }}>
      <HScroll gap={12}>
        {soon.map((t, i) => <TourCard key={t.id} t={t} v={i} />)}
      </HScroll>
    </Section>
  );
}

function TopSection() {
  const [period, setPeriod] = useState<(typeof PERIODS)[number][0]>('0');
  const per = period === '1' ? 1 : 0;
  const top = topTours(per);
  return (
    <Section title="Được quan tâm nhất" right={<Segmented small value={period} options={PERIODS} onChange={setPeriod} />}>
      <View>
        {top.map((t, i) => <TopRow key={t.id} t={t} rank={i + 1} per={per} last={i === top.length - 1} />)}
      </View>
    </Section>
  );
}

function TopRow({ t, rank, per, last }: { t: Tour; rank: number; per: 0 | 1; last: boolean }) {
  const router = useRouter();
  const [views, , bookings, prev] = INT[t.id][per];
  const move = prev - rank;
  const moveText = move > 0 ? `▲${move}` : move < 0 ? `▼${-move}` : '–';
  const moveColor = move > 0 ? C.pri : move < 0 ? C.err : C.soft;
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`${rank}. ${t.t}, từ ${vnd(t.price)}`}
      onPress={() => router.push(`/tour/${t.id}`)}
      style={({ pressed }) => [styles.topRow, last && { borderBottomWidth: 0 }, pressed && { backgroundColor: C.hover }]}>
      <T w={rank === 1 ? 800 : 700} size={rank === 1 ? 30 : 24} disp color={C.pri} center style={styles.rank}>{String(rank)}</T>
      <View style={styles.topPic}><Scene d={t.d} v={2} /></View>
      <View style={styles.grow}>
        <T w={600} size={14.5} lh={19} lines={2}>{t.t}</T>
        <T size={12.5} color={C.soft}>{`${CO[t.co].name} · từ ${vnd(t.price)}`}</T>
        <T size={12.5} color={C.soft}>{`${kfmt(views)} lượt xem · ${bookings} giữ chỗ`}</T>
      </View>
      <T w={700} size={12} color={moveColor} style={styles.move} accessibilityLabel={move ? `${move > 0 ? 'Tăng' : 'Giảm'} ${Math.abs(move)} hạng` : 'Giữ hạng'}>{moveText}</T>
    </Pressable>
  );
}

function FunSection() {
  const router = useRouter();
  const quiz = useApp((s) => s.quiz);
  const n = useApp((s) => provCount(s));
  const cards = [
    { route: '/trac-nghiem', title: 'Bạn là kiểu lữ khách nào?', sub: quiz ? QT[quiz].name : 'Trắc nghiệm 1 phút', color: QT.may.color },
    { route: '/binh-chon', title: 'Nhóm mình đi đâu?', sub: 'Bình chọn qua Zalo', color: QT.bien.color },
    { route: '/tong-ket-2026', title: 'Tổng kết du lịch 2026', sub: n ? `${n}/${TOTAL_PROV} tỉnh, thành` : 'Xem lại năm của bạn', color: QT.pho.color },
  ];
  return (
    <Section title="Chơi cùng Unou">
      <HScroll gap={12}>
        {cards.map((c) => (
          <Pressable
            key={c.route}
            accessibilityRole="link"
            accessibilityLabel={c.title}
            onPress={() => router.push(c.route)}
            style={({ pressed }) => [styles.fun, { backgroundColor: mix(c.color, 0.12), borderColor: mix(c.color, 0.25) }, pressed && { opacity: 0.85 }]}>
            <T w={700} size={17} lh={22}>{c.title}</T>
            <T size={13} color={C.soft}>{c.sub}</T>
            <View style={styles.funGo}>
              <T w={700} size={13.5} color={mix(c.color, 0.7, '#000')}>Bắt đầu</T>
              <Icon name="chev" size={15} color={mix(c.color, 0.7, '#000')} stroke={2.4} />
            </View>
          </Pressable>
        ))}
      </HScroll>
    </Section>
  );
}

function DestinationSection() {
  const router = useRouter();
  return (
    <Section title="Điểm đến" more="Tất cả" onMore={() => router.navigate('/diem-den')}>
      <HScroll gap={12}>
        {DEST_KEYS.map((k) => {
          const tours = TOURS.filter((t) => t.d === k);
          return (
            <Pressable key={k} accessibilityRole="link" accessibilityLabel={DEST[k].name} onPress={() => router.push(`/dd/${k}`)} style={styles.dest}>
              <View style={styles.destPic}><Scene d={k} v={1} /></View>
              <T w={700} size={15}>{DEST[k].name}</T>
              <T size={12.5} color={C.soft}>{`${tours.length} tour · từ ${vnd(Math.min(...tours.map((t) => t.price)))}`}</T>
            </Pressable>
          );
        })}
      </HScroll>
    </Section>
  );
}

function CompanySection() {
  const router = useRouter();
  return (
    <Section title="Công ty lữ hành" more="Tất cả" onMore={() => router.navigate('/doanh-nghiep')}>
      <HScroll gap={12}>
        {CO_KEYS.map((k) => (
          <Pressable key={k} accessibilityRole="link" accessibilityLabel={CO[k].name} onPress={() => router.push(`/dn/${k}`)} style={styles.company}>
            <CompanyLogo co={k} size={40} />
            <T w={700} size={14.5} lh={19}>{CO[k].name}</T>
            <View style={styles.companyMeta}>
              <Icon name="tick" size={14} stroke={3} color={C.pri} />
              <T size={12.5} color={C.soft} accessibilityLabel={`Đã xác minh, ${TOURS.filter((t) => t.co === k).length} tour`}>{`${TOURS.filter((t) => t.co === k).length} tour`}</T>
            </View>
          </Pressable>
        ))}
      </HScroll>
    </Section>
  );
}

const styles = StyleSheet.create({
  grow: { flex: 1 },
  intro: { gap: 12 },
  search: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: C.line, backgroundColor: C.input },
  mapCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 18 },
  mapText: { flex: 1, gap: 4 },
  mapPic: { width: 64, height: 84 },
  mapAvatar: { width: 56, height: 70, justifyContent: 'flex-end' },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.line },
  rank: { width: 28 },
  topPic: { width: 64, height: 64, borderRadius: 12, overflow: 'hidden' },
  move: { width: 36, textAlign: 'right' },
  fun: { width: 200, minHeight: 132, padding: 16, gap: 4, borderRadius: 18, borderWidth: 1 },
  funGo: { marginTop: 'auto', flexDirection: 'row', alignItems: 'center', gap: 2 },
  dest: { width: 132, gap: 2 },
  destPic: { height: 164, borderRadius: 16, overflow: 'hidden', marginBottom: 6 },
  companyMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  company: { width: 168, gap: 6, padding: 14, borderWidth: 1, borderColor: C.line, borderRadius: 16 },
});
