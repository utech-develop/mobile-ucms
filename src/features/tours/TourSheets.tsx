import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { TOUR_TYPES } from '@/data/tours';
import { resetFilter, setFilter, useApp, type TourFilter } from '@/store/app';
import { Btn, ChipGroup, Icon, Sheet, T, C } from '@/ui';

const TYPE_OPTIONS: readonly (readonly [string, string])[] = [['', 'Tất cả'], ...TOUR_TYPES.map((x): [string, string] => [x, x])];
const DAYS_OPTIONS: readonly (readonly [string, string])[] = [['', 'Bất kỳ'], ['1', 'Trong ngày'], ['2-3', '2–3 ngày'], ['4', 'Từ 4 ngày']];
const PRICE_OPTIONS: readonly (readonly [string, string])[] = [['', 'Bất kỳ'], ['lo', 'Dưới 3 triệu'], ['mid', '3–4 triệu'], ['hi', 'Trên 4 triệu']];
const MONTH_OPTIONS: readonly (readonly [string, string])[] = [['', 'Bất kỳ'], ['2026-12', '12/2026'], ['2027-01', '1/2027']];
export const SORT_OPTIONS: readonly (readonly [TourFilter['sort'], string])[] = [
  ['soon', 'Khởi hành sớm nhất'], ['lo', 'Giá thấp đến cao'], ['hi', 'Giá cao đến thấp'],
];

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.group}>
      <T w={700} size={15}>{title}</T>
      {children}
    </View>
  );
}

/** Bộ lọc tour. Chọn là áp dụng ngay; `count` là số tour khớp để ghi lên nút */
export function FilterSheet({ visible, onClose, count }: { visible: boolean; onClose: () => void; count: number }) {
  const f = useApp((s) => s.filter);
  return (
    <Sheet
      visible={visible}
      title="Bộ lọc"
      onClose={onClose}
      footer={(
        <>
          <Btn ghost title="Xoá lọc" style={styles.grow} onPress={() => resetFilter({ d: f.d, q: f.q, sort: f.sort })} />
          <Btn title={`Xem ${count} tour`} style={styles.grow} onPress={onClose} />
        </>
      )}>
      <Group title="Loại tour">
        <ChipGroup value={f.type} options={TYPE_OPTIONS} onChange={(type) => setFilter({ type })} />
      </Group>
      <Group title="Thời gian">
        <ChipGroup value={f.days} options={DAYS_OPTIONS} onChange={(days) => setFilter({ days })} />
      </Group>
      <Group title="Giá mỗi người">
        <ChipGroup value={f.price} options={PRICE_OPTIONS} onChange={(price) => setFilter({ price })} />
      </Group>
      <Group title="Tháng khởi hành">
        <ChipGroup value={f.month} options={MONTH_OPTIONS} onChange={(month) => setFilter({ month })} />
      </Group>
    </Sheet>
  );
}

/** Chọn cách sắp xếp; chọn xong thì đóng */
export function SortSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const sort = useApp((s) => s.filter.sort);
  return (
    <Sheet visible={visible} title="Sắp xếp" onClose={onClose}>
      <View style={styles.options} accessibilityRole="radiogroup">
        {SORT_OPTIONS.map(([v, label]) => {
          const on = v === sort;
          return (
            <Pressable
              key={v}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              onPress={() => { setFilter({ sort: v }); onClose(); }}
              style={({ pressed }) => [styles.option, pressed && { backgroundColor: C.hover }]}>
              <T w={on ? 700 : 400} size={16} style={styles.grow}>{label}</T>
              {on && <Icon name="tick" size={18} stroke={3} color={C.pri} />}
            </Pressable>
          );
        })}
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  grow: { flex: 1 },
  group: { gap: 10 },
  options: { borderWidth: 1, borderColor: C.line, borderRadius: 16, overflow: 'hidden' },
  option: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: C.line },
});
