import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { PROV, PROV_DEST, REG, REG_KEYS, provOf, type Province } from '@/data/places';
import { provState, type ProvState } from '@/store/selectors';
import { resetFilter, setApp, toggleProv, useApp } from '@/store/app';
import { Btn, C, Card, Chip, ChipRow, Disclosure, Icon, LinkBtn, PROV_DOTS, T, VnMap } from '@/ui';

const STATE_LABEL: Record<ProvState, string> = { v: 'Đã xác thực bằng check-in', s: 'Tự khai, chưa check-in', '': 'Chưa đến' };
const LEGEND: [ProvState, string][] = [['v', 'Đã xác thực'], ['s', 'Tự khai'], ['', 'Chưa đến']];

/** Tab 34 tỉnh, thành: chạm để tô, danh sách chọn theo miền, xoá tự khai */
export function ProvinceTab() {
  const router = useRouter();
  const open = useApp((s) => s.open);
  const self = useApp((s) => s.self);
  const [sel, setSel] = useState('');
  const [confirm, setConfirm] = useState(false);
  const states = useMemo(() => Object.fromEntries(PROV.map((p) => [p.id, provState({ open, self }, p.id)])), [open, self]);
  const province = sel ? provOf(sel) : undefined;
  const dest = sel ? PROV_DEST[sel] : undefined;
  const hasSelf = Object.keys(self).length > 0;

  const pick = (id: string) => {
    setSel(id);
    toggleProv(id);
  };
  const tour = () => {
    if (!dest) return;
    resetFilter({ d: dest });
    router.push(`/dd/${dest}`);
  };
  const clear = () => {
    if (!confirm) { setConfirm(true); return; }
    setApp({ self: {} });
    setConfirm(false);
  };

  return (
    <View style={{ gap: 16 }}>
      <LinearGradient colors={['#F2FBF6', '#E3F3EA']} style={{ borderRadius: 18, paddingTop: 8, paddingBottom: 14, gap: 8 }}>
        <VnMap width="100%" height={460} states={states} dots={PROV_DOTS} selected={sel || undefined} onPress={pick} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
          {LEGEND.map(([k, label]) => (
            <View key={label} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: PROV_DOTS[k].fill, borderWidth: 1, borderColor: PROV_DOTS[k].stroke }} />
              <T size={13} color={C.soft}>{label}</T>
            </View>
          ))}
        </View>
      </LinearGradient>
      {province ? <Selected province={province} state={states[province.id]} onTour={dest ? tour : undefined} /> : (
        <T size={14} color={C.soft}>Chạm vào tỉnh bạn từng đến để tô. Check-in tại địa danh để chuyển sang “đã xác thực”.</T>
      )}
      <Disclosure title="Chọn từ danh sách" bordered>
        <View style={{ gap: 14, paddingHorizontal: 14, paddingBottom: 14 }}>
          {REG_KEYS.map((r) => (
            <View key={r} style={{ gap: 8 }}>
              <T w={700} size={14} color={C.soft}>{REG[r]}</T>
              <ChipRow>
                {PROV.filter((p) => p.reg === r).map((p) => (
                  <Chip key={p.id} label={p.name} tick on={!!states[p.id]} soft={states[p.id] === 'v'} onPress={() => toggleProv(p.id)} />
                ))}
              </ChipRow>
            </View>
          ))}
        </View>
      </Disclosure>
      {hasSelf && (
        <View style={{ gap: 6 }}>
          <Btn ghost title={confirm ? 'Bấm lần nữa để xoá' : 'Xoá các tỉnh tự khai'} onPress={clear} />
          {confirm && <LinkBtn title="Huỷ" onPress={() => setConfirm(false)} />}
        </View>
      )}
    </View>
  );
}

function Selected({ province, state, onTour }: { province: Province; state: ProvState; onTour?: () => void }) {
  return (
    <Card style={{ padding: 14, gap: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Icon name="pin" size={18} color={C.pri} />
        <View style={{ flex: 1 }}>
          <T w={700} size={16}>{province.name}</T>
          <T size={13} color={C.soft}>{`${REG[province.reg]} · ${STATE_LABEL[state]}`}</T>
        </View>
      </View>
      {onTour && <Btn title={`Xem tour đến ${province.name}`} onPress={onTour} />}
    </Card>
  );
}
