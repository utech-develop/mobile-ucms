import { memo, useMemo, useState, type ReactNode } from 'react';
import { Pressable, View, type GestureResponderEvent } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';

import { VN_PATH } from '@/art/vnPath';
import { PROV, project } from '@/data/places';
import { C, FONT } from './theme';

export type DotStyle = { fill: string; stroke: string; sw: number };
/** Màu chấm theo trạng thái; thêm khoá riêng nếu cần (ví dụ so bản đồ) */
export const PROV_DOTS: Record<string, DotStyle> = {
  v: { fill: C.pri, stroke: '#fff', sw: 1.5 },
  s: { fill: C.self, stroke: C.selfLine, sw: 1 },
  '': { fill: C.none, stroke: C.noneLine, sw: 1 },
};
/** Màu dùng trên nền xanh đậm (thẻ bản đồ ở trang chủ) */
export const PROV_DOTS_ON_GREEN: Record<string, DotStyle> = {
  v: { fill: C.gold, stroke: 'none', sw: 0 },
  s: { fill: C.gold, stroke: 'none', sw: 0 },
  '': { fill: 'rgba(255,255,255,0.35)', stroke: 'none', sw: 0 },
};

type ShapeProps = {
  /** Trạng thái từng tỉnh: id -> khoá trong `dots`. Tỉnh không có trong bảng dùng khoá ''. */
  states: Record<string, string>;
  dots?: Record<string, DotStyle>;
  r?: number;
  land?: string;
  landStroke?: string;
  /** Hiện Hoàng Sa, Trường Sa */
  islands?: boolean;
  islandLabels?: boolean;
  selected?: string;
};
const TIP_W = 6.2;

/** Phần ruột bản đồ, dùng lồng trong một <Svg>/<G> khác (ảnh chia sẻ). Hệ toạ độ 482 x 600. */
export function VnMapShape({ states, dots = PROV_DOTS, r = 9, land = '#fff', landStroke = '#B9DCC8', islands = true, islandLabels = true, selected }: ShapeProps) {
  // Tỉnh đang chọn vẽ sau cùng để nhãn không bị che
  const order = useMemo(() => (selected ? [...PROV].sort((a, b) => Number(a.id === selected) - Number(b.id === selected)) : PROV), [selected]);
  const hs = project(112.0, 16.5), ts = project(113.6, 10.0);
  return (
    <G>
      <Path d={VN_PATH} fill={land} stroke={landStroke} strokeWidth={1.2} />
      {islands && [hs, ts].map(([x, y], i) => (
        <G key={i}>
          {[[0, 0], [6, 4], [-5, 6], [3, -5]].map(([dx, dy]) => <Circle key={dx} cx={x + dx} cy={y + dy} r={1.6} fill="#9FC9B1" />)}
          {islandLabels && (
            <SvgText x={i ? x - 10 : x} y={y - 8} fontSize={9} fill={C.mute} fontFamily={FONT[400]}>{i ? 'Trường Sa' : 'Hoàng Sa'}</SvgText>
          )}
        </G>
      ))}
      {order.map((p) => {
        const [x, y] = project(p.lon, p.lat);
        const st = states[p.id] ?? '';
        const dot = dots[st] ?? dots[''];
        const sel = selected === p.id;
        const half = p.name.length * (TIP_W / 2) + 8;
        return (
          <G key={p.id} x={x} y={y}>
            <Circle r={r} fill={dot.fill} stroke={sel ? C.low : dot.stroke} strokeWidth={sel ? 2.5 : dot.sw} />
            {st === 'v' && r < 11 && <Path d="M-3.6 0.2 L-1.1 2.8 L3.8 -2.6" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />}
            {sel && (
              <G>
                <Rect x={-half} y={-r - 24} width={half * 2} height={18} rx={9} fill={C.title} />
                <SvgText y={-r - 11.5} fontSize={10} fill="#fff" textAnchor="middle" fontFamily={FONT[600]}>{p.name}</SvgText>
              </G>
            )}
          </G>
        );
      })}
    </G>
  );
}

type Point = { id: string; x: number; y: number };
/**
 * Bọc một <Svg> và báo điểm gần chỗ chạm nhất. Vùng chạm rộng hơn hẳn chấm tròn trên bản đồ.
 * `box` là bề rộng, cao của viewBox (gốc 0,0).
 */
export function TapMap({ width = '100%', height, box, points, onPick, reach = 26, label, children }: {
  width?: number | `${number}%`; height: number; box: [number, number]; points: Point[]; onPick: (id: string) => void;
  /** Khoảng cách chạm tối đa, theo đơn vị viewBox */
  reach?: number; label: string; children: ReactNode;
}) {
  const [w, setW] = useState(0);
  const pick = (e: GestureResponderEvent) => {
    const n = e.nativeEvent as typeof e.nativeEvent & { offsetX?: number; offsetY?: number };
    const px = n.locationX ?? n.offsetX, py = n.locationY ?? n.offsetY;
    if (!w || px === undefined || py === undefined) return;
    const k = Math.min(w / box[0], height / box[1]); // svg giữ tỉ lệ và nằm giữa khung
    const x = (px - (w - box[0] * k) / 2) / k, y = (py - (height - box[1] * k) / 2) / k;
    let best = '', min = reach;
    for (const p of points) {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < min) { min = d; best = p.id; }
    }
    if (best) onPick(best);
  };
  return (
    <Pressable accessibilityLabel={label} accessibilityHint="Có thể chọn từ danh sách bên dưới" onPress={pick} onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ width, height }}>
      <View style={{ flex: 1, pointerEvents: 'none' }}>{children}</View>
    </Pressable>
  );
}

const PROV_POINTS: Point[] = PROV.map((p) => { const [x, y] = project(p.lon, p.lat); return { id: p.id, x, y }; });
/** Bản đồ 34 tỉnh, thành. Truyền `onPress` thì chạm được từng tỉnh. */
export const VnMap = memo(function VnMap({ width, height, onPress, ...shape }: ShapeProps & { width: number | `${number}%`; height: number; onPress?: (id: string) => void }) {
  const svg = (
    <Svg width="100%" height="100%" viewBox="0 0 460 600">
      <VnMapShape {...shape} />
    </Svg>
  );
  if (!onPress) return <View style={{ width, height }}>{svg}</View>;
  return <TapMap width={width} height={height} box={[460, 600]} points={PROV_POINTS} onPick={onPress} label="Bản đồ 34 tỉnh, thành. Chạm vào tỉnh đã đến để tô.">{svg}</TapMap>;
});
