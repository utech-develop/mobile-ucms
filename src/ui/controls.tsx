import { useState, type ComponentRef, type ReactNode, type Ref } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from 'react-native';

import { Icon, type IconName } from './Icon';
import { T } from './Text';
import { C, FONT, GUTTER } from './theme';

type BtnProps = {
  title: string;
  onPress?: () => void;
  ghost?: boolean;
  disabled?: boolean;
  busy?: boolean;
  icon?: IconName;
  /** Nút bo tròn 14, cao 50: dùng ở thanh đáy và bảng trượt */
  big?: boolean;
  /** Bo tròn hoàn toàn (nút "Khoe") */
  pill?: boolean;
  left?: ReactNode;
  color?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};
export function Btn({ title, onPress, ghost, disabled, busy, icon, big, pill, left, color, style, accessibilityLabel }: BtnProps) {
  const fg = ghost ? C.pri : '#fff';
  const off = disabled || busy;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: !!off, busy: !!busy }}
      disabled={off}
      onPress={onPress}
      style={({ pressed }) => [
        s.btn,
        big && s.btnBig,
        pill && s.btnPill,
        ghost ? s.btnGhost : { backgroundColor: color ?? (pressed ? C.priDark : C.pri) },
        ghost && pressed && { backgroundColor: C.tint },
        off && { opacity: 0.45 },
        style,
      ]}>
      {busy ? <ActivityIndicator size="small" color={fg} /> : left ?? (icon && <Icon name={icon} size={20} color={fg} />)}
      <T w={600} size={16} color={fg} center lh={22} style={{ flexShrink: 1 }}>{title}</T>
    </Pressable>
  );
}

/** Nút chữ gạch chân nhỏ, cho hành động phụ */
export function LinkBtn({ title, onPress, color = C.soft, size = 13, underline = true }: { title: string; onPress?: () => void; color?: string; size?: number; underline?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={8} style={{ alignSelf: 'flex-start', paddingVertical: 8 }}>
      <T size={size} w={underline ? 400 : 600} color={color} style={underline && { textDecorationLine: 'underline' }}>{title}</T>
    </Pressable>
  );
}

type ChipProps = { label: string; on?: boolean; onPress?: () => void; count?: number; tick?: boolean; radio?: boolean; soft?: boolean };
/** Chip chọn. `soft` là viền nhạt như chip ở trang chủ, danh sách tour. */
export function Chip({ label, on = false, onPress, count, tick, radio, soft }: ChipProps) {
  return (
    <Pressable
      accessibilityRole={radio ? 'radio' : 'button'}
      accessibilityState={radio ? { checked: on } : { selected: on }}
      onPress={onPress}
      style={({ pressed }) => [s.chip, soft && { borderColor: C.line }, pressed && !on && { backgroundColor: C.tint }, on && { backgroundColor: C.pri, borderColor: C.pri }]}>
      <T w={600} size={14} lh={20} color={on ? '#fff' : C.ink}>
        {tick && on ? '✓ ' : ''}{label}
        {count !== undefined && <T size={12.5} w={500} lh={20} color={on ? '#D8F3E4' : C.soft}>{`  ${count}`}</T>}
      </T>
    </Pressable>
  );
}
export function ChipRow({ children }: { children: ReactNode }) {
  return <View style={s.chips}>{children}</View>;
}
/** Nhóm chip chọn một trong nhiều */
export function ChipGroup<V extends string>({ value, options, onChange }: { value: V; options: readonly (readonly [V, string])[]; onChange: (v: V) => void }) {
  return (
    <ChipRow>
      {options.map(([v, l]) => <Chip key={v} label={l} radio on={v === value} onPress={() => onChange(v)} />)}
    </ChipRow>
  );
}

/** Hai (hoặc ba) lựa chọn dạng thanh trượt */
export function Segmented<V extends string>({ value, options, onChange, small }: { value: V; options: readonly (readonly [V, string])[]; onChange: (v: V) => void; small?: boolean }) {
  return (
    <View style={[s.seg, small && s.segSmall]} accessibilityRole="tablist">
      {options.map(([v, l]) => {
        const on = v === value;
        return (
          <Pressable key={v} accessibilityRole="tab" accessibilityState={{ selected: on }} onPress={() => onChange(v)} style={[s.segItem, small && s.segItemSmall, on && s.segOn]}>
            <T w={600} size={small ? 13 : 14} color={on ? C.ink : C.soft} center>{l}</T>
          </Pressable>
        );
      })}
    </View>
  );
}

type FieldProps = TextInputProps & { label?: string; hint?: string; error?: string; ref?: Ref<ComponentRef<typeof TextInput>> };
/** Ô nhập có nhãn, chú thích và lỗi */
export function Field({ label, hint, error, style, multiline, onFocus, onBlur, ref, ...rest }: FieldProps) {
  const [focus, setFocus] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      {!!label && (
        <T w={600} size={14}>
          {label}
          {!!hint && <T size={14} color={C.soft}>{` ${hint}`}</T>}
        </T>
      )}
      <TextInput
        ref={ref}
        accessibilityLabel={label}
        placeholderTextColor="#7C8B83"
        multiline={multiline}
        onFocus={(e) => { setFocus(true); onFocus?.(e); }}
        onBlur={(e) => { setFocus(false); onBlur?.(e); }}
        style={[s.input, multiline && { minHeight: 84, textAlignVertical: 'top' }, focus && { borderColor: C.pri }, !!error && { borderColor: C.err }, style]}
        {...rest}
      />
      {!!error && <Err>{error}</Err>}
    </View>
  );
}
export function Err({ children }: { children: ReactNode }) {
  return <T size={13} w={500} color={C.err} accessibilityRole="alert">{children}</T>;
}

/** Tăng giảm số khách */
export function Stepper({ label, sub, value, min = 0, max = 20, onChange }: { label: string; sub: string; value: number; min?: number; max?: number; onChange: (v: number) => void }) {
  const btn = (name: 'plus' | 'minus', next: number, off: boolean) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name === 'plus' ? 'Thêm' : 'Bớt'} ${label.toLowerCase()}`}
      accessibilityState={{ disabled: off }}
      disabled={off}
      onPress={() => onChange(next)}
      style={({ pressed }) => [s.step, pressed && { backgroundColor: C.tint }, off && { opacity: 0.4 }]}>
      <Icon name={name} size={18} />
    </Pressable>
  );
  return (
    <View style={s.row}>
      <View style={{ flex: 1 }}>
        <T w={700}>{label}</T>
        <T size={14} color={C.soft}>{sub}</T>
      </View>
      {btn('minus', value - 1, value <= min)}
      <T w={700} size={18} num center style={{ minWidth: 28 }} accessibilityLiveRegion="polite">{value}</T>
      {btn('plus', value + 1, value >= max)}
    </View>
  );
}

/** Hàng cuộn ngang tràn ra mép màn hình */
export function HScroll({ children, gap = 12, snap }: { children: ReactNode; gap?: number; /** bề rộng một thẻ + khoảng cách, để dừng đúng thẻ */ snap?: number }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={snap}
      decelerationRate={snap ? 'fast' : 'normal'}
      keyboardShouldPersistTaps="handled"
      style={{ marginHorizontal: -GUTTER, flexGrow: 0 }}
      contentContainerStyle={{ paddingHorizontal: GUTTER, gap }}>
      {children}
    </ScrollView>
  );
}

export function Progress({ value, h = 5, track = '#D6E6DC', color = C.pri }: { /** 0..1 */ value: number; h?: number; track?: string; color?: string }) {
  return (
    <View style={{ height: h, borderRadius: h / 2, backgroundColor: track, overflow: 'hidden' }}>
      <View style={{ height: '100%', width: `${Math.min(1, Math.max(0, value)) * 100}%`, backgroundColor: color, borderRadius: h / 2 }} />
    </View>
  );
}

const s = StyleSheet.create({
  btn: { minHeight: 46, borderRadius: 8, paddingHorizontal: 20, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  btnBig: { minHeight: 50, borderRadius: 14 },
  btnPill: { minHeight: 44, borderRadius: 999, paddingHorizontal: 16 },
  btnGhost: { backgroundColor: '#fff', borderWidth: 1, borderColor: C.field },
  chip: { minHeight: 38, paddingHorizontal: 13, borderRadius: 999, borderWidth: 1, borderColor: C.field, backgroundColor: '#fff', justifyContent: 'center' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  seg: { flexDirection: 'row', padding: 4, borderRadius: 14, backgroundColor: C.seg },
  segSmall: { padding: 3, borderRadius: 999 },
  segItem: { flex: 1, minHeight: 42, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  segItemSmall: { flex: 0, flexBasis: 'auto', minHeight: 34, paddingHorizontal: 12, borderRadius: 999 },
  segOn: { backgroundColor: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },
  input: { minHeight: 46, borderWidth: 1, borderColor: C.field, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontFamily: FONT[400], fontSize: 16, color: C.ink, backgroundColor: '#fff' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  step: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: C.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
});
