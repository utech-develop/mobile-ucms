import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { CO, DEST, type Tour } from '@/data/tours';
import { dm, dmy, dur, vnd } from '@/lib/format';
import { setApp, useApp, type Selection } from '@/store/app';
import { defaultSelection, priceOf } from '@/store/selectors';
import { BottomBar, Btn, C, CompanyLogo, Disclosure, Err, GUTTER, HScroll, Icon, List, SaveBtn, Scene, Screen, Sheet, Stepper, T, Verified } from '@/ui';

const GALLERY_H = 248;

/** Chi tiết tour: ảnh, lịch khởi hành, lịch trình và điều khoản, thanh giữ chỗ */
export function TourDetail({ tour }: { tour: Tour }) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const sel = useApp((s) => s.sel);
  const [guests, setGuests] = useState(false);
  const cur: Selection = sel?.id === tour.id ? sel : defaultSelection(tour);
  const price = priceOf(tour, cur);
  const update = (patch: Partial<Selection>) => setApp({ sel: { ...cur, ...patch } });

  useEffect(() => {
    if (sel?.id !== tour.id) setApp({ sel: defaultSelection(tour) });
  }, [sel?.id, tour]);

  return (
    <Screen
      title={DEST[tour.d].name}
      headerRight={<SaveBtn id={tour.id} plain />}
      noScroll
      footer={(
        <BottomBar>
          <View style={styles.barInfo}>
            <T size={12.5} color={C.soft}>{`${dm(price.date)} · ${cur.ad + cur.kid} khách`}</T>
            <T w={700} size={20} num>{vnd(price.total)}</T>
          </View>
          <Btn big title="Giữ chỗ" onPress={() => setGuests(true)} style={styles.hold} />
        </BottomBar>
      )}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} style={{ height: GALLERY_H }}>
          {[0, 1, 2].map((v) => (
            <View key={v} style={{ width, height: GALLERY_H }}>
              <Scene d={tour.d} v={v} />
            </View>
          ))}
        </ScrollView>
        <View style={styles.panel}>
          <T w={600} size={13} color={C.pri}>{`${DEST[tour.d].name} · ${tour.type}`}</T>
          <T w={700} size={28} lh={32}>{tour.t}</T>
          <Pressable accessibilityRole="link" accessibilityLabel={CO[tour.co].name} onPress={() => router.push(`/dn/${tour.co}`)} style={styles.company}>
            <CompanyLogo co={tour.co} size={36} />
            <View style={styles.grow}>
              <T w={600} size={15}>{CO[tour.co].name}</T>
              <Verified />
            </View>
            <Icon name="chev" size={16} color={C.soft} stroke={2.4} />
          </Pressable>
          <View style={styles.facts}>
            <Fact label="Thời gian" value={dur(tour)} />
            <Fact divided label="Khởi hành từ" value={tour.from} />
            <Fact divided label="Phương tiện" value={tour.car} />
          </View>

          <T w={700} size={17} style={styles.heading}>Chọn ngày khởi hành</T>
          <HScroll gap={10}>
            {tour.dep.map(([date, seats, adult], i) => {
              const on = i === cur.dep;
              const few = seats > 0 && seats <= 5;
              return (
                <Pressable
                  key={date}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: on, disabled: seats === 0 }}
                  accessibilityLabel={`${dm(date)}, ${seats ? `còn ${seats} chỗ` : 'hết chỗ'}`}
                  disabled={seats === 0}
                  onPress={() => update({ dep: i })}
                  style={({ pressed }) => [styles.dep, on && styles.depOn, seats === 0 && { opacity: 0.45 }, pressed && { backgroundColor: C.hover }]}>
                  <T w={700} size={15}>{dm(date)}</T>
                  <T size={12.5} w={few ? 600 : 400} color={few ? C.low : C.soft}>{seats ? `còn ${seats} chỗ` : 'hết chỗ'}</T>
                  <T w={700} size={14} num color={C.pri}>{vnd(adult)}</T>
                </Pressable>
              );
            })}
          </HScroll>

          <T w={700} size={17} style={styles.heading}>Lịch trình</T>
          <List>
            {tour.plan.map(([title, items], i) => (
              <View key={title} style={i > 0 && styles.divider}>
                <Disclosure
                  open={i === 0}
                  header={(open) => (
                    <View style={styles.dayHead}>
                      <View style={[styles.dayDot, open && styles.dayDotOn]}><T w={700} size={14} color={open ? '#fff' : C.pri} num>{i + 1}</T></View>
                      <View style={styles.grow}>
                        <T size={12.5} color={C.soft}>{`Ngày ${i + 1}`}</T>
                        <T w={700} size={15}>{title}</T>
                      </View>
                    </View>
                  )}>
                  <View style={[styles.items, styles.dayItems]}>
                    {items.map(([time, text]) => (
                      <View key={time + text} style={styles.item}>
                        <T w={700} size={14} num style={styles.time}>{time}</T>
                        <T size={14.5} style={styles.grow}>{text}</T>
                      </View>
                    ))}
                  </View>
                </Disclosure>
              </View>
            ))}
          </List>

          <List>
            <Disclosure title="Giá bao gồm">
              <Lines items={tour.inc} />
            </Disclosure>
            <View style={styles.divider}>
              <Disclosure title="Không bao gồm">
                <Lines items={tour.exc} />
              </Disclosure>
            </View>
            <View style={styles.divider}>
              <Disclosure title="Huỷ và đổi ngày">
                <View style={styles.items}>
                  <T size={14.5}>Huỷ trước 7 ngày: hoàn 100% tiền giữ chỗ. Từ 3 đến 7 ngày: hoàn 50%. Dưới 3 ngày: không hoàn. Đổi ngày miễn phí một lần nếu còn chỗ.</T>
                </View>
              </Disclosure>
            </View>
          </List>
          <T size={12.5} color={C.soft}>Tour và giá là dữ liệu mẫu cho mockup.</T>
        </View>
      </ScrollView>

      <Sheet
        visible={guests}
        title="Số khách"
        onClose={() => setGuests(false)}
        footer={(
          <Btn
            big
            title="Gửi yêu cầu giữ chỗ"
            disabled={price.over}
            onPress={() => { setGuests(false); router.push('/dat-cho'); }}
            style={styles.grow}
          />
        )}>
        <T size={14} color={C.soft}>{`${dmy(price.date)} · còn ${price.seats} chỗ`}</T>
        <Stepper label="Người lớn" sub={`Từ 12 tuổi · ${vnd(price.adult)}`} value={cur.ad} min={1} onChange={(ad) => update({ ad })} />
        <Stepper label="Trẻ em" sub={`5–11 tuổi · ${vnd(price.kid)}`} value={cur.kid} onChange={(kid) => update({ kid })} />
        {price.over && <Err>{`Ngày này chỉ còn ${price.seats} chỗ. Giảm số khách hoặc chọn ngày khác.`}</Err>}
        <View style={styles.totalRow}>
          <T>Tạm tính</T>
          <T w={700} size={24} num>{vnd(price.total)}</T>
        </View>
        <T size={12.5} color={C.soft}>{`Chưa phải trả tiền. ${CO[tour.co].name} gọi xác nhận trong 2 giờ làm việc.`}</T>
      </Sheet>
    </Screen>
  );
}

function Fact({ label, value, divided }: { label: string; value: string; divided?: boolean }) {
  return (
    <View style={[styles.fact, divided && styles.factDivided]}>
      <T size={12.5} color={C.soft}>{label}</T>
      <T w={600} size={14}>{value}</T>
    </View>
  );
}

function Lines({ items }: { items: string[] }) {
  return (
    <View style={styles.items}>
      {items.map((s) => <T key={s} size={14.5}>{`• ${s}`}</T>)}
    </View>
  );
}

const styles = StyleSheet.create({
  grow: { flex: 1 },
  scroll: { paddingBottom: 28 },
  panel: { marginTop: -20, padding: GUTTER, paddingTop: 20, gap: 12, backgroundColor: '#fff', borderTopLeftRadius: 22, borderTopRightRadius: 22 },
  barInfo: { flex: 1, gap: 2 },
  company: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderWidth: 1, borderColor: C.line, borderRadius: 14 },
  hold: { minWidth: 150 },
  facts: { flexDirection: 'row', borderWidth: 1, borderColor: C.line, borderRadius: 14 },
  fact: { flex: 1, paddingHorizontal: 12, paddingVertical: 10 },
  factDivided: { borderLeftWidth: 1, borderLeftColor: C.line },
  heading: { marginTop: 10 },
  dep: { minWidth: 108, paddingHorizontal: 12, paddingVertical: 10, gap: 2, borderWidth: 1, borderColor: C.line, borderRadius: 14, backgroundColor: '#fff' },
  depOn: { borderColor: C.pri, backgroundColor: C.tint, boxShadow: `inset 0 0 0 1px ${C.pri}` },
  divider: { borderTopWidth: 1, borderTopColor: C.line },
  dayHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dayDot: { width: 32, height: 32, borderRadius: 16, backgroundColor: C.tint, alignItems: 'center', justifyContent: 'center' },
  dayDotOn: { backgroundColor: C.pri },
  dayItems: { paddingLeft: 58 },
  items: { gap: 10, paddingHorizontal: 14, paddingBottom: 14 },
  item: { flexDirection: 'row', gap: 10 },
  time: { width: 52 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 12, borderTopWidth: 1, borderTopColor: C.line },
});
