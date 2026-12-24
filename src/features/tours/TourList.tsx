import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { DEST, DEST_KEYS, type DestKey } from '@/data/tours';
import { filterTours } from '@/store/selectors';
import { resetFilter, setFilter, useApp } from '@/store/app';
import { Chip, Empty, GUTTER, HScroll, Icon, Scene, T, TourRow, C, FONT } from '@/ui';
import { FilterSheet, SORT_OPTIONS, SortSheet } from './TourSheets';

type Props = {
  /** Điểm đến cố định (màn /dd/<id>). Bỏ trống thì dùng điểm đến trong bộ lọc */
  dest?: DestKey;
  /** Giá trị tham số focus: khác rỗng thì đưa con trỏ vào ô tìm kiếm */
  focus?: string;
};

/** Danh sách tour dùng chung cho tab Tour và màn /dd/<id>: tìm kiếm, chọn điểm đến, lọc, sắp xếp */
export function TourList({ dest, focus }: Props) {
  const router = useRouter();
  const filter = useApp((s) => s.filter);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [sheet, setSheet] = useState<'filter' | 'sort' | null>(null);
  const d = dest ?? filter.d;
  const tours = useMemo(() => filterTours({ ...filter, d }), [filter, d]);
  const activeFilters = [filter.days, filter.price, filter.month, filter.type].filter(Boolean).length;
  const sortLabel = SORT_OPTIONS.find(([v]) => v === filter.sort)?.[1];

  useEffect(() => {
    if (focus) inputRef.current?.focus();
  }, [focus]);

  const pickDest = (k: DestKey | '') => {
    if (!dest) {
      setFilter({ d: k });
    } else if (k) {
      router.setParams({ id: k });
    } else {
      setFilter({ d: '' });
      router.navigate('/tour');
    }
  };

  const header = (
    <View style={styles.header}>
      {!!d && (
        <View style={styles.destCard}>
          <View style={styles.destPic}><Scene d={d} /></View>
          <View style={styles.destText}>
            <T w={700} size={20}>{DEST[d].name}</T>
            <T size={13} color={C.soft} lh={18}>{DEST[d].intro}</T>
          </View>
        </View>
      )}
      <View style={styles.bar}>
        <T w={700} size={16}>{`${tours.length} tour`}</T>
        <View style={styles.barButtons}>
          <Pressable accessibilityRole="button" accessibilityLabel={`Sắp xếp: ${sortLabel}`} onPress={() => setSheet('sort')} style={styles.barButton}>
            <T w={600} size={13.5}>{sortLabel}</T>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Lọc tour" onPress={() => setSheet('filter')} style={styles.barButton}>
            <Icon name="filter" size={18} />
            <T w={600} size={13.5}>Lọc</T>
            {activeFilters > 0 && (
              <View style={styles.count}><T size={12} w={700} lh={20} color="#fff" num>{activeFilters}</T></View>
            )}
          </Pressable>
        </View>
      </View>
      {!!filter.q && (
        <T size={14}>
          Kết quả cho “<T w={700} size={14}>{filter.q}</T>”{' '}
          <T w={600} size={14} color={C.pri} onPress={() => setFilter({ q: '' })} accessibilityRole="button">Bỏ</T>
        </T>
      )}
    </View>
  );

  return (
    <View style={styles.screen}>
      <View style={styles.top}>
        <View style={styles.search}>
          <Icon name="search" size={20} />
          <TextInput
            ref={inputRef}
            value={filter.q}
            onChangeText={(q) => setFilter({ q })}
            placeholder="Tìm tour, điểm đến, công ty"
            placeholderTextColor="#7C8B83"
            accessibilityLabel="Tìm tour"
            returnKeyType="search"
            style={styles.input}
          />
        </View>
        <HScroll gap={8}>
          <Chip label="Tất cả" radio soft on={!d} onPress={() => pickDest('')} />
          {DEST_KEYS.map((k) => (
            <Chip key={k} label={DEST[k].name} radio soft on={d === k} onPress={() => pickDest(k)} />
          ))}
        </HScroll>
      </View>
      <FlatList
        data={tours}
        keyExtractor={(t) => t.id}
        renderItem={({ item, index }) => <TourRow t={item} v={index % 3} />}
        ListHeaderComponent={header}
        ListEmptyComponent={(
          <Empty
            title="Chưa có tour khớp"
            text="Bỏ bớt điều kiện lọc, hoặc gửi yêu cầu tour riêng cho nhóm."
            action="Xoá lọc"
            ghost
            onAction={() => resetFilter({ d: filter.d, q: filter.q, sort: filter.sort })}
          />
        )}
        ListFooterComponent={<T size={12.5} color={C.soft} style={styles.foot}>Tour, giá và công ty là dữ liệu mẫu cho mockup.</T>}
        ItemSeparatorComponent={() => <View style={styles.gap} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
      <FilterSheet visible={sheet === 'filter'} count={tours.length} onClose={() => setSheet(null)} />
      <SortSheet visible={sheet === 'sort'} onClose={() => setSheet(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  top: { paddingHorizontal: GUTTER, paddingTop: 10, paddingBottom: 6, gap: 8, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: C.line },
  search: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: C.line, backgroundColor: C.input },
  input: { flex: 1, minHeight: 46, fontFamily: FONT[400], fontSize: 16, color: C.ink, padding: 0 },
  list: { paddingHorizontal: GUTTER, paddingTop: 12, paddingBottom: 28 },
  gap: { height: 12 },
  foot: { marginTop: 12 },
  header: { gap: 12, paddingBottom: 12 },
  destCard: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  destPic: { width: 88, height: 88, borderRadius: 14, overflow: 'hidden' },
  destText: { flex: 1, gap: 2 },
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  barButtons: { flexDirection: 'row', gap: 8 },
  barButton: { minHeight: 38, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: C.line, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', gap: 6 },
  count: { minWidth: 20, height: 20, borderRadius: 10, paddingHorizontal: 5, backgroundColor: C.pri, alignItems: 'center', justifyContent: 'center' },
});
