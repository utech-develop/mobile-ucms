import { useState } from 'react';
import { Linking, Platform, Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';

import { CH_DEF, rcOf } from '@/data/character';
import { PLACES, REG, REG_KEYS, placeOf, type Place, type RegionKey } from '@/data/places';
import { ranking, wornCostume } from '@/store/selectors';
import { resetFilter, setApp, unlockPlace, useApp } from '@/store/app';
import { Avatar, Btn, C, Card, Chip, ChipRow, Disclosure, Icon, LinkBtn, Progress, T, loginHref } from '@/ui';
import { LandmarkMap } from './LandmarkMap';
import { distText, inReach, nearestPlace, readFix } from './gps';

const TOO_FAR = (name: string, dist: number) => `Bạn đang cách ${name} khoảng ${distText(dist)} km. Đến trong bán kính 5 km để mở khoá.`;

/** Tab check-in địa danh: bản đồ sương mù, GPS, mô phỏng, tiến trình */
export function CheckinTab() {
  const router = useRouter();
  const open = useApp((s) => s.open);
  const last = useApp((s) => s.last);
  const mapSel = useApp((s) => s.mapSel);
  const mapMsg = useApp((s) => s.mapMsg);
  const user = useApp((s) => s.user);
  const char = useApp((s) => s.char);
  const [busy, setBusy] = useState(false);
  const [simKey, setSimKey] = useState(0);
  const [confirm, setConfirm] = useState(false);
  const [denied, setDenied] = useState(false);
  const n = Object.keys(open).length;
  const selPlace = placeOf(mapSel);
  const rank = ranking({ open, char, user }, 'all', CH_DEF).me?.rank;
  const msg = (text: string, tone: 'ok' | 'err' | '' = '') => setApp({ mapMsg: { text, tone } });

  const checkIn = async () => {
    setBusy(true);
    setDenied(false);
    msg('Đang lấy vị trí…');
    const fix = await readFix();
    setBusy(false);
    if (fix.kind === 'denied') { setDenied(true); msg('Bạn chưa cho phép truy cập vị trí. Bật quyền vị trí cho Unou trong cài đặt máy rồi thử lại.', 'err'); return; }
    if (fix.kind === 'off') { msg('GPS đang tắt. Bật định vị trong cài đặt máy rồi thử lại, hoặc dùng mô phỏng bên dưới.', 'err'); setSimKey((k) => k + 1); return; }
    if (fix.kind === 'error') { msg('Không lấy được vị trí lúc này. Ra chỗ thoáng hoặc bật GPS rồi thử lại.', 'err'); setSimKey((k) => k + 1); return; }
    const near = nearestPlace(fix.lat, fix.lon);
    if (inReach(near.dist)) { unlockPlace(near.place); return; }
    setApp({ mapSel: near.place.id, mapMsg: { text: TOO_FAR(near.place.name, near.dist), tone: 'err' } });
  };
  const simulate = (p: Place) => unlockPlace(p, ' (mô phỏng)');
  const reset = () => {
    if (!confirm) { setConfirm(true); return; }
    setConfirm(false);
    setApp({ open: {}, last: '', mapSel: '', mapMsg: { text: 'Đã xoá tiến trình trên máy này.', tone: 'ok' } });
  };
  const wearLink = mapMsg.rc && (
    <LinkBtn title={`Mở thêm trang phục ${rcOf(mapMsg.rc)?.name ?? ''} cho nhân vật.`} color={C.pri} onPress={() => { setApp({ wearNext: mapMsg.rc ?? '' }); router.push('/nhan-vat'); }} />
  );
  const worn = char ? wornCostume(char, open) : undefined;

  return (
    <View style={{ gap: 16 }}>
      <Card style={{ padding: 10, backgroundColor: '#EAF6F0' }}>
        <LandmarkMap open={open} selected={mapSel} last={last} char={char} onPick={(id) => setApp({ mapSel: id })} />
      </Card>
      <Card style={{ padding: 14, gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <T w={700} size={15}>Đã mở khoá {n}/{PLACES.length}</T>
          <T w={700} size={15} color={C.pri}>{Math.round((n / PLACES.length) * 100)}%</T>
        </View>
        <Progress value={n / PLACES.length} h={8} />
        <Pressable accessibilityRole="button" onPress={() => router.push('/nhan-vat')} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Avatar c={char ?? CH_DEF} size={44} head costume={worn?.id} />
          <View style={{ flex: 1 }}>
            <T w={700}>{char?.name || 'Nhân vật của bạn'}</T>
            <T size={13} color={C.soft}>{last ? `Vừa check-in ở ${placeOf(last)?.name}` : 'Chưa check-in'}</T>
          </View>
          <T size={14} w={700} color={C.pri}>{char ? 'Sửa nhân vật' : 'Tạo nhân vật'}</T>
        </Pressable>
        <Pressable accessibilityRole="link" onPress={() => router.push('/xep-hang')} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <T size={14} color={C.soft}>{rank ? `Hạng của bạn: #${rank}` : 'Chưa có hạng'}</T>
          <T size={14} w={700} color={C.pri}>Bảng xếp hạng ›</T>
        </Pressable>
        {!user && (
          <View style={{ gap: 6, padding: 12, borderRadius: 12, backgroundColor: C.tint }}>
            <T w={700} size={14}>Đăng nhập để giữ tiến trình</T>
            <T size={13} color={C.soft}>Chưa đăng nhập, các địa điểm đã mở chỉ lưu trên máy này và không lên bảng xếp hạng.</T>
            <LinkBtn title="Đăng nhập" color={C.pri} onPress={() => router.push(loginHref('/ban-do'))} />
          </View>
        )}
      </Card>
      <Card style={{ padding: 14, gap: 10 }}>
        <T w={700} size={15}>Check-in bằng GPS</T>
        <T size={13} color={C.soft}>Đứng trong bán kính 5 km quanh địa danh để mở khoá.</T>
        <Btn icon="pin" busy={busy} title={busy ? 'Đang lấy vị trí…' : 'Check-in bằng GPS'} onPress={checkIn} />
        {!!mapMsg.text && <T size={14} color={mapMsg.tone === 'err' ? C.err : mapMsg.tone === 'ok' ? C.pri : C.soft}>{mapMsg.text}</T>}
        {denied && Platform.OS !== 'web' && <LinkBtn title="Mở cài đặt" color={C.pri} onPress={() => Linking.openSettings()} />}
        {wearLink}
        <Disclosure key={simKey} title="Thử không cần GPS" open={simKey > 0} bordered>
          <View style={{ gap: 12, paddingHorizontal: 14, paddingBottom: 14 }}>
            <T size={13} color={C.soft}>Chọn một địa danh để mô phỏng check-in tại chỗ.</T>
            <ChipRow>
              {PLACES.map((p) => <Chip key={p.id} label={p.name} on={!!open[p.id]} tick onPress={() => simulate(p)} />)}
            </ChipRow>
          </View>
        </Disclosure>
      </Card>
      {selPlace && <Selected place={selPlace} opened={open[selPlace.id]} onTour={() => { resetFilter(); router.push(`/dd/${selPlace.dest}`); }} />}
      {REG_KEYS.map((r) => <RegionBox key={r} reg={r} open={open} selId={mapSel} />)}
      {n > 0 && (
        <View style={{ gap: 6 }}>
          <Btn ghost title={confirm ? 'Bấm lần nữa để xoá' : 'Xoá tiến trình trên máy này'} onPress={reset} />
          {confirm && <LinkBtn title="Huỷ" onPress={() => setConfirm(false)} />}
        </View>
      )}
    </View>
  );
}

function Selected({ place, opened, onTour }: { place: Place; opened?: string; onTour: () => void }) {
  return (
    <Card style={{ padding: 14, gap: 10 }}>
      <T w={700} size={16}>{place.name}</T>
      <T size={13} color={C.soft}>{place.area} · {opened ? `Đã mở ngày ${opened}` : 'Chưa mở'}</T>
      {opened && place.dest && <Btn title={`Xem tour đến ${place.name}`} onPress={onTour} />}
    </Card>
  );
}

function RegionBox({ reg, open, selId }: { reg: RegionKey; open: Record<string, string>; selId: string }) {
  const list = PLACES.filter((p) => p.reg === reg);
  const done = list.filter((p) => open[p.id]).length;
  return (
    <Disclosure bordered header={() => (
      <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between' }}>
        <T w={700}>{REG[reg]}</T>
        <T w={700} color={C.pri}>{done}/{list.length}</T>
      </View>
    )}>
      <View style={{ paddingBottom: 6 }}>
        {list.map((p) => (
          <Pressable key={p.id} accessibilityRole="button" onPress={() => setApp({ mapSel: p.id })} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingHorizontal: 14, backgroundColor: selId === p.id ? C.tint : 'transparent' }}>
            <Icon name={open[p.id] ? 'tick' : 'lock'} size={16} color={open[p.id] ? C.pri : C.mute} />
            <View style={{ flex: 1 }}>
              <T size={14} w={600}>{p.name}</T>
              <T size={12} color={C.soft}>{p.area}</T>
            </View>
          </Pressable>
        ))}
      </View>
    </Disclosure>
  );
}
