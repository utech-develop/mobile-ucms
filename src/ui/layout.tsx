import { useRouter, type Href } from 'expo-router';
import { useState, type ComponentRef, type ReactNode, type Ref } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, View, type ScrollViewProps, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '@/store/app';
import { MyAvatar } from './Art';
import { Btn } from './controls';
import { BrandMark, Icon } from './Icon';
import { T } from './Text';
import { C, GUTTER } from './theme';

/** Đi tới màn đăng nhập rồi quay lại `ret` sau khi xong */
export const loginHref = (ret: string): Href => ({ pathname: '/dang-nhap', params: { ret } });

/** Thanh trên cao 56. `root` là màn gốc của tab: có logo, tour đã lưu, tài khoản. */
export function AppHeader({ title, root, right }: { title: string; root?: string; right?: ReactNode }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const saved = useApp((x) => x.saved.length);
  const user = useApp((x) => x.user);
  return (
    <View style={{ paddingTop: insets.top, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: C.line }}>
      <View style={s.bar}>
        {root !== undefined ? (
          <View style={s.brand}>
            <BrandMark />
            <T w={700} size={19} lines={1} style={{ flexShrink: 1 }} accessibilityRole="header">{title}</T>
          </View>
        ) : (
          <>
            <Pressable accessibilityRole="button" accessibilityLabel="Quay lại" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={s.icon}>
              <Icon name="back" size={24} stroke={2.2} />
            </Pressable>
            <T w={700} size={17} lines={1} style={{ flex: 1 }} accessibilityRole="header">{title}</T>
          </>
        )}
        {right}
        {root !== undefined && (
          <>
            <Pressable accessibilityRole="button" accessibilityLabel={`Tour đã lưu${saved ? `, ${saved} tour` : ''}`} onPress={() => router.push('/da-luu')} style={s.icon}>
              <Icon name="heart" />
              {saved > 0 && <View style={s.badge}><T size={11} w={700} lh={18} color="#fff" num>{saved}</T></View>}
            </Pressable>
            {user ? (
              <Pressable accessibilityRole="button" accessibilityLabel="Tài khoản" onPress={() => router.navigate('/toi')} style={s.icon}>
                <View style={s.me}><MyAvatar size={34} head /></View>
              </Pressable>
            ) : (
              <Pressable accessibilityRole="button" onPress={() => router.push(loginHref(root))} style={({ pressed }) => [s.login, pressed && { backgroundColor: C.priDark }]}>
                <T w={700} size={14} color="#fff">Đăng nhập</T>
              </Pressable>
            )}
          </>
        )}
      </View>
    </View>
  );
}

type ScreenProps = {
  title: string;
  /** Đường dẫn màn gốc của tab, ví dụ "/ban-be". Bỏ trống với màn con (có nút quay lại). */
  root?: string;
  headerRight?: ReactNode;
  children: ReactNode;
  /** Khoảng cách giữa các khối */
  gap?: number;
  /** Thanh cố định ở đáy */
  footer?: ReactNode;
  /** Tự lo phần cuộn (FlatList, màn có thanh dính) */
  noScroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  scrollProps?: Omit<ScrollViewProps, 'ref'> & { ref?: Ref<ComponentRef<typeof ScrollView>> };
};
/** Khung chung của mọi màn: thanh trên, vùng cuộn lề 16, chừa bàn phím và tai thỏ. */
export function Screen({ title, root, headerRight, children, gap = 16, footer, noScroll, contentStyle, scrollProps }: ScreenProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <AppHeader title={title} root={root} right={headerRight} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {noScroll ? children : (
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            {...scrollProps}
            contentContainerStyle={[{ padding: GUTTER, paddingBottom: 28 + (root !== undefined || footer ? 0 : insets.bottom), gap }, contentStyle]}>
            {children}
          </ScrollView>
        )}
        {footer}
      </KeyboardAvoidingView>
    </View>
  );
}

/** Thanh cố định ở đáy màn con (giá + nút giữ chỗ) */
export function BottomBar({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return <View style={[s.bottom, { paddingBottom: 10 + insets.bottom }]}>{children}</View>;
}

/** Bảng trượt từ dưới lên */
export function Sheet({ visible, title, onClose, children, footer }: { visible: boolean; title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent navigationBarTranslucent>
      <KeyboardAvoidingView style={{ flex: 1, justifyContent: 'flex-end' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Pressable accessibilityLabel="Đóng" onPress={onClose} style={[StyleSheet.absoluteFill, { backgroundColor: C.backdrop }]} />
        <View style={[s.sheet, { paddingBottom: footer ? 0 : insets.bottom }]} accessibilityViewIsModal>
          <View style={s.grip} />
          <View style={s.sheetHd}>
            <T w={700} size={19} style={{ flex: 1 }} accessibilityRole="header">{title}</T>
            <Pressable accessibilityRole="button" accessibilityLabel="Đóng" onPress={onClose} style={s.icon}><Icon name="close" size={22} /></Pressable>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" style={{ flexGrow: 0, flexShrink: 1 }} contentContainerStyle={{ paddingHorizontal: GUTTER, paddingTop: 4, paddingBottom: 16, gap: 16 }}>
            {children}
          </ScrollView>
          {!!footer && <View style={[s.sheetFt, { paddingBottom: 12 + insets.bottom }]}>{footer}</View>}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/** Khối có tiêu đề và liên kết "Xem tất cả" */
export function Section({ title, more, onMore, right, children, disp }: { title: string; more?: string; onMore?: () => void; right?: ReactNode; children: ReactNode; disp?: boolean }) {
  return (
    <View style={{ gap: 12 }}>
      <View style={s.secHd}>
        <T w={700} disp={disp} size={disp ? 34 : 19} style={{ flex: 1 }} accessibilityRole="header">{title}</T>
        {right}
        {!!more && <Pressable accessibilityRole="link" onPress={onMore} hitSlop={10}><T w={600} size={14} color={C.pri}>{more}</T></Pressable>}
      </View>
      {children}
    </View>
  );
}

export function Card({ children, style, onPress, label }: { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void; label?: string }) {
  if (!onPress) return <View style={[s.card, style]}>{children}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [s.card, style, pressed && { backgroundColor: C.hover }]}>
      {children}
    </Pressable>
  );
}

/** Nhóm hàng trong khung bo góc; mỗi con là một <ListRow> */
export function List({ children }: { children: ReactNode }) {
  return <View style={s.list}>{children}</View>;
}
export function ListRow({ title, sub, onPress, danger, last }: { title: string; sub?: string; onPress?: () => void; danger?: boolean; last?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.listRow, last && { borderBottomWidth: 0 }, pressed && { backgroundColor: C.hover }]}>
      <View style={{ flex: 1 }}>
        <T w={600} size={16} color={danger ? C.err : C.ink}>{title}</T>
        {!!sub && <T size={13} color={C.soft}>{sub}</T>}
      </View>
      {!danger && <Icon name="chev" size={16} color={C.soft} stroke={2.4} />}
    </Pressable>
  );
}

/** Khối bấm để mở/đóng */
export function Disclosure({ title, header, open: init = false, children, bordered }: { title?: string; /** thay cho title khi cần đầu mục riêng */ header?: (open: boolean) => ReactNode; open?: boolean; children: ReactNode; bordered?: boolean }) {
  const [open, setOpen] = useState(init);
  return (
    <View style={bordered && s.list}>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)} style={({ pressed }) => [s.disc, pressed && { backgroundColor: C.hover }]}>
        <View style={{ flex: 1 }}>{header ? header(open) : <T w={600} size={16}>{title}</T>}</View>
        <View style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}><Icon name="down" size={18} color={C.soft} /></View>
      </Pressable>
      {open && children}
    </View>
  );
}

export function Empty({ title, text, action, onAction, ghost }: { title: string; text?: string; action?: string; onAction?: () => void; ghost?: boolean }) {
  return (
    <View style={s.empty}>
      <T w={700} size={18} center>{title}</T>
      {!!text && <T color={C.soft} center>{text}</T>}
      {!!action && <Btn title={action} onPress={onAction} ghost={ghost} style={{ marginTop: 8 }} />}
    </View>
  );
}
/** Ghi chú nhỏ cuối màn */
export function Note({ children }: { children: ReactNode }) {
  return <T size={12.5} color={C.soft}>{children}</T>;
}
/** Dòng xanh nhỏ phía trên tiêu đề */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <T w={600} size={16} color={C.pri}>{children}</T>;
}

const s = StyleSheet.create({
  bar: { height: 56, flexDirection: 'row', alignItems: 'center', gap: 4, paddingLeft: 12, paddingRight: 8 },
  brand: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  icon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: 5, right: 3, minWidth: 18, height: 18, paddingHorizontal: 5, borderRadius: 9, backgroundColor: C.pri, alignItems: 'center' },
  me: { width: 36, height: 36, borderRadius: 18, overflow: 'hidden', backgroundColor: C.sky, alignItems: 'center', justifyContent: 'center' },
  login: { minHeight: 38, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 999, backgroundColor: C.pri },
  bottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingHorizontal: GUTTER, paddingTop: 10, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: C.line, boxShadow: '0 -6px 20px rgba(0,0,0,0.06)' },
  sheet: { maxHeight: '88%', backgroundColor: '#fff', borderTopLeftRadius: 22, borderTopRightRadius: 22, overflow: 'hidden' },
  grip: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: '#D3DDD7', marginTop: 8 },
  sheetHd: { flexDirection: 'row', alignItems: 'center', paddingLeft: GUTTER, paddingRight: 8, paddingVertical: 4 },
  sheetFt: { flexDirection: 'row', gap: 10, paddingHorizontal: GUTTER, paddingTop: 12, borderTopWidth: 1, borderTopColor: C.line },
  secHd: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  card: { borderWidth: 1, borderColor: C.line, borderRadius: 16, backgroundColor: '#fff', padding: 16 },
  list: { borderWidth: 1, borderColor: C.line, borderRadius: 16, overflow: 'hidden', backgroundColor: '#fff' },
  listRow: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.line },
  disc: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12 },
  empty: { alignItems: 'center', gap: 6, paddingVertical: 40, paddingHorizontal: 24, borderWidth: 1, borderStyle: 'dashed', borderColor: C.field, borderRadius: 16 },
});
