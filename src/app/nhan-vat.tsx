import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';

import { CH, CH_DEF, RC, type CharOptionKey, type Character, type Costume } from '@/data/character';
import { REG, placeOf } from '@/data/places';
import { costumeCount, costumeOpen, wornCostume } from '@/store/selectors';
import { setApp, useApp } from '@/store/app';
import { Avatar, Btn, C, Card, Chip, ChipRow, Field, GUTTER, Icon, Progress, Screen, T } from '@/ui';

const SWATCH_KEYS: CharOptionKey[] = ['skin', 'hairC', 'outC'];
const RANDOM_KEYS: CharOptionKey[] = ['skin', 'hair', 'hairC', 'outfit', 'outC', 'hat', 'acc'];
const GROUPS: [CharOptionKey, string][] = [['skin', 'Màu da'], ['hair', 'Kiểu tóc'], ['hairC', 'Màu tóc'], ['outfit', 'Trang phục'], ['outC', 'Màu áo'], ['hat', 'Mũ, nón'], ['acc', 'Mang theo']];

const pick = <X,>(list: readonly X[]) => list[Math.floor(Math.random() * list.length)];

/** Tạo hoặc sửa nhân vật. Bản nháp ở máy, chỉ lưu khi bấm "Lưu nhân vật". */
export default function CharacterScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const open = useApp((s) => s.open);
  const saved = useApp((s) => s.char);
  const wearNext = useApp((s) => s.wearNext);
  const [draft, setDraft] = useState<Character>(() => ({ ...(saved ?? CH_DEF), rc: wearNext || saved?.rc }));
  const worn = wornCostume(draft, open);
  const set = (patch: Partial<Character>) => setDraft((d) => ({ ...d, ...patch }));

  useEffect(() => {
    if (wearNext) setApp({ wearNext: '' });
  }, [wearNext]);

  const save = () => {
    const name = draft.name.trim();
    setApp({ char: { ...draft, name }, mapMsg: { text: `Đã lưu nhân vật ${name || 'của bạn'}.`, tone: 'ok' } });
    router.navigate('/ban-do');
  };
  const random = () => setDraft((d) => ({ ...d, ...Object.fromEntries(RANDOM_KEYS.map((k) => [k, pick(CH[k])[0]])) }));
  const cardW = Math.floor((width - GUTTER * 2 - 14 * 2 - 2 - 16) / 3);
  const owned = costumeCount(open);
  const group = ([key, label]: [CharOptionKey, string]) => (
    <OptionGroup key={key} label={label} options={CH[key]} value={draft[key]} swatch={SWATCH_KEYS.includes(key)} onChange={(v) => set({ [key]: v })} />
  );

  return (
    <Screen title="Nhân vật" gap={20} scrollProps={{ stickyHeaderIndices: [2] }}>
      <T size={28} lh={34} w={700}>Tạo nhân vật của bạn</T>
      <T color={C.soft} style={{ marginTop: -12 }}>Nhân vật đi cùng bạn trên bản đồ, đứng ở nơi bạn vừa check-in.</T>
      {/* Khung xem trước dính dưới tiêu đề khi cuộn (stickyHeaderIndices ở trên trỏ vào khung này) */}
      <View style={st.stage}>
        <Avatar c={draft} size={84} costume={worn?.id} />
        <View style={{ flex: 1, gap: 6, alignItems: 'flex-start' }}>
          <T w={700} size={20}>{draft.name.trim() || 'Chưa đặt tên'}</T>
          {worn && <View style={st.wear}><T w={600} size={13} color={C.pri}>{worn.name}</T></View>}
        </View>
      </View>
      <Field label="Tên nhân vật" placeholder="Ví dụ: Lữ khách Nam" value={draft.name} maxLength={20} onChangeText={(name) => set({ name })} />
      {GROUPS.slice(0, 3).map(group)}
      <Card style={{ padding: 14, gap: 12, backgroundColor: '#F7FCF9' }}>
        <View style={{ gap: 4 }}>
          <T size={17} w={700}>Trang phục vùng miền</T>
          <T size={14} color={C.soft}>Check-in đến địa điểm trên bản đồ để mở từng bộ.</T>
        </View>
        <T size={14} color={C.soft}><T w={700} size={18} color={C.pri}>{String(owned)}</T>{`/${RC.length} đã mở`}</T>
        <Progress value={owned / RC.length} h={6} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <CostumeCard w={cardW} title="Trang phục thường" note="Chọn áo, mũ ở bên dưới" selected={!worn} onPress={() => set({ rc: undefined })} figure={<Avatar c={draft} size={64} />} />
          {RC.map((r) => (
            <CostumeOption key={r.id} w={cardW} costume={r} open={costumeOpen(open, r)} selected={worn?.id === r.id} draft={draft}
              onPress={() => set({ rc: r.id })} onMap={() => { setApp({ mapSel: r.place, mapTab: 'dd' }); router.navigate('/ban-do'); }} />
          ))}
        </View>
      </Card>
      {worn
        ? <T size={13} color={C.soft}>Đang mặc bộ vùng miền nên áo, màu áo, mũ và đồ mang theo tạm ẩn. Chọn “Trang phục thường” để đổi lại.</T>
        : GROUPS.slice(3).map(group)}
      <View style={{ gap: 8 }}>
        <Btn big title="Lưu nhân vật" onPress={save} />
        <Btn big ghost title="Ngẫu nhiên" onPress={random} />
      </View>
    </Screen>
  );
}

function OptionGroup({ label, options, value, swatch, onChange }: { label: string; options: readonly (readonly [string, string])[]; value: string; swatch: boolean; onChange: (v: string) => void }) {
  return (
    <View style={{ gap: 8 }}>
      <T w={700} size={14}>{label}</T>
      {swatch ? (
        <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
          {options.map(([v, text]) => (
            <Pressable key={v} accessibilityRole="button" accessibilityLabel={text} accessibilityState={{ selected: value === v }} onPress={() => onChange(v)}
              style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: v, alignItems: 'center', justifyContent: 'center', borderWidth: value === v ? 3 : 1, borderColor: value === v ? C.pri : C.field }}>
              {value === v && <Icon name="tick" size={18} color={v === '#F2EEE6' || v === '#E8B04B' || v === '#F6D3B3' ? C.title : '#fff'} />}
            </Pressable>
          ))}
        </View>
      ) : (
        <ChipRow>
          {options.map(([v, text]) => <Chip key={v} label={text} on={value === v} radio onPress={() => onChange(v)} />)}
        </ChipRow>
      )}
    </View>
  );
}

function CostumeOption({ w, costume, open, selected, draft, onPress, onMap }: { w: number; costume: Costume; open: boolean; selected: boolean; draft: Character; onPress: () => void; onMap: () => void }) {
  const place = placeOf(costume.place);
  if (open) {
    return <CostumeCard w={w} title={costume.name} note={costume.note} tag={`${REG[place?.reg ?? 'bac']} · ${place?.name ?? ''}`} selected={selected} onPress={onPress} figure={<Avatar c={draft} size={64} costume={costume.id} />} />;
  }
  return (
    <CostumeCard w={w} title={costume.name} note={`Đến ${place?.name} (${place?.area}) để mở`} locked figure={<LockedFigure c={draft} id={costume.id} />}
      action={(
        <Pressable accessibilityRole="link" accessibilityLabel={`Xem ${place?.name} trên bản đồ`} onPress={onMap} style={{ minHeight: 44, justifyContent: 'center' }}>
          <T w={600} size={13} color={C.pri} center>Xem trên bản đồ</T>
        </Pressable>
      )} />
  );
}

function LockedFigure({ c, id }: { c: Character; id: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Avatar c={c} size={64} costume={id} silhouette />
      <View style={{ position: 'absolute', right: 0, bottom: 0, width: 26, height: 26, borderRadius: 13, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="lock" size={14} color={C.soft} />
      </View>
    </View>
  );
}

type CardProps = { w: number; title: string; note: string; tag?: string; selected?: boolean; locked?: boolean; onPress?: () => void; figure?: ReactNode; action?: ReactNode };

function CostumeCard({ w, title, note, tag, selected, locked, onPress, figure, action }: CardProps) {
  return (
    <Card onPress={onPress} label={title} style={{ width: w, paddingHorizontal: 6, paddingVertical: 10, gap: 6, alignItems: 'center', borderRadius: 14, borderColor: selected ? C.pri : C.line, borderWidth: selected ? 2 : 1, backgroundColor: selected ? C.tint : locked ? '#FAFCFB' : '#fff' }}>
      <View style={{ height: 88, alignItems: 'center', justifyContent: 'center' }}>{figure}</View>
      <T w={700} size={13} lh={17} center>{title}</T>
      <T size={12} lh={16} color={C.soft} center>{note}</T>
      {tag && <T size={12} w={600} color={C.pri} center>{tag}</T>}
      {action}
    </Card>
  );
}

const st = StyleSheet.create({
  stage: { flexDirection: 'row', alignItems: 'center', gap: 14, marginHorizontal: -GUTTER, paddingHorizontal: 28, paddingVertical: 8, backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, borderBottomLeftRadius: 18, borderBottomRightRadius: 18, boxShadow: '0 6px 16px rgba(0,0,0,0.06)' },
  wear: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: C.tint },
});
