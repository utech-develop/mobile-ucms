import * as Clipboard from 'expo-clipboard';
import * as Sharing from 'expo-sharing';
import { useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { PixelRatio, Platform, View } from 'react-native';
import Svg, { Defs, G, LinearGradient, Path, Rect, Stop, Text as SvgText } from 'react-native-svg';
import { captureRef } from 'react-native-view-shot';

import { Btn, Err } from './controls';
import { Sheet } from './layout';
import { T } from './Text';
import { C, FONT } from './theme';

const W = 270, H = 480; // xem trước 9:16; ảnh xuất ra 1080 x 1920

/** Bản web (chỉ để xem thử): vẽ <svg> ra canvas rồi tải về */
async function downloadSvg(host: HTMLElement, fileName: string) {
  const svg = host.querySelector('svg')!.cloneNode(true) as SVGElement;
  svg.setAttribute('width', '1080');
  svg.setAttribute('height', '1920');
  const img = new window.Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  await img.decode();
  const cv = document.createElement('canvas');
  cv.width = 1080;
  cv.height = 1920;
  cv.getContext('2d')!.drawImage(img, 0, 0);
  const a = document.createElement('a');
  a.href = cv.toDataURL('image/png');
  a.download = fileName + '.png';
  a.click();
}

type Props = {
  visible: boolean;
  onClose: () => void;
  title: string;
  /** Hashtag, ví dụ "#BanDo34Tinh" */
  tag: string;
  linkLabel: string;
  link: string;
  fileName: string;
  /** Nội dung ảnh, vẽ trong hệ toạ độ 1080 x 1920. Bọc bằng <ShareFrame>. */
  children: ReactNode;
};
/** Bảng xem trước ảnh 9:16, chia sẻ ảnh và sao chép link mời. */
export function ShareSheet({ visible, onClose, title, tag, linkLabel, link, fileName, children }: Props) {
  const shot = useRef<ComponentRef<typeof View>>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [err, setErr] = useState('');
  const close = () => { setCopied(false); setErr(''); onClose(); };
  const share = async () => {
    setBusy(true);
    setErr('');
    try {
      if (Platform.OS === 'web') {
        await downloadSvg(shot.current as unknown as HTMLElement, fileName);
      } else {
        const px = PixelRatio.get();
        const uri = await captureRef(shot, { format: 'png', result: 'tmpfile', fileName, width: 1080 / px, height: 1920 / px });
        await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: title });
      }
    } catch {
      setErr('Chưa tạo được ảnh. Thử lại, hoặc chụp màn hình phần xem trước.');
    }
    setBusy(false);
  };
  return (
    <Sheet visible={visible} title={title} onClose={close}
      footer={<><Btn big ghost title={copied ? 'Đã sao chép' : 'Sao chép link'} style={{ flex: 1 }} onPress={async () => setCopied(await Clipboard.setStringAsync(link))} /><Btn big title={Platform.OS === 'web' ? 'Lưu ảnh' : 'Chia sẻ ảnh'} icon="share" busy={busy} style={{ flex: 1 }} onPress={share} /></>}>
      <View style={{ alignSelf: 'center', borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: C.line }}>
        <View ref={shot} collapsable={false} style={{ width: W, height: H, backgroundColor: '#F2FBF6' }}>
          <Svg width={W} height={H} viewBox="0 0 1080 1920">{children}</Svg>
        </View>
      </View>
      {!!err && <Err>{err}</Err>}
      <T size={14}>Đăng lên TikTok, Facebook hoặc Zalo kèm <T w={700} size={14} color={C.pri}>{tag}</T>.</T>
      <View style={{ gap: 6 }}>
        <T size={14} w={600}>{linkLabel}</T>
        <View style={{ backgroundColor: C.chip, borderRadius: 8, borderWidth: 1, borderColor: C.field, padding: 12 }}><T size={14} selectable>{link}</T></View>
      </View>
    </Sheet>
  );
}

/** Nền, logo và dòng góc phải chung của mọi ảnh chia sẻ */
export function ShareFrame({ sub, children }: { sub: string; children: ReactNode }) {
  return (
    <G>
      <Defs><LinearGradient id="shareBg" x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor="#F2FBF6" /><Stop offset="1" stopColor="#D3EEDD" /></LinearGradient></Defs>
      <Rect width={1080} height={1920} fill="url(#shareBg)" />
      <Rect x={60} y={60} width={54} height={54} rx={12} fill={C.pri} />
      <Path d="M73 97c6-11 11-2 15-9s9-11 14-7" fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" />
      <ST x={130} y={100} size={38} w={800}>Unou</ST>
      <ST x={1020} y={100} size={32} color="#3D5A4A" anchor="end">{sub}</ST>
      {children}
    </G>
  );
}
/** Chữ trong ảnh chia sẻ */
export function ST({ x, y, size, w = 400, color = C.title, anchor = 'start', children }: { x: number; y: number; size: number; w?: 400 | 600 | 700 | 800; color?: string; anchor?: 'start' | 'middle' | 'end'; children: ReactNode }) {
  return <SvgText x={x} y={y} fontSize={size} fontFamily={FONT[w]} fill={color} textAnchor={anchor}>{children}</SvgText>;
}
/** Ngắt dòng chữ dài thành các dòng tối đa `max` ký tự */
export function wrapText(text: string, max: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max) { out.push(line.trim()); line = word; } else line += ' ' + word;
  }
  if (line.trim()) out.push(line.trim());
  return out;
}
