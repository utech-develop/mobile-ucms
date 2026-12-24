import { useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Defs, G, Line, Mask, Path, Pattern, RadialGradient, Rect, Stop, Text as SvgText } from 'react-native-svg';

import { VN_PATH } from '@/art/vnPath';
import { CH_DEF, rcOf, type Character } from '@/data/character';
import { PLACES, project, type Place } from '@/data/places';
import { costumeOpen } from '@/store/selectors';
import { Avatar, FONT, GUTTER, TapMap } from '@/ui';

const VB_W = 482, VB_H = 600;
const POINTS = PLACES.map((p) => { const [x, y] = project(p.lon, p.lat); return { id: p.id, x, y }; });

type Props = {
  open: Record<string, string>;
  selected: string;
  last: string;
  char: Character | null;
  onPick: (id: string) => void;
};

/** Bản đồ địa danh: sương mù phủ lên chỗ chưa đến, ghim khoá/mở, nhân vật đứng ở lần check-in gần nhất */
export function LandmarkMap({ open, selected, last, char, onPick }: Props) {
  const { width } = useWindowDimensions();
  const w = Math.min(width - GUTTER * 2 - 24, 560), h = (w * VB_H) / VB_W, k = w / VB_W;
  const lastPlace = PLACES.find((p) => p.id === last);
  const c = char ?? CH_DEF;
  const wornId = char && costumeOpen(open, rcOf(char.rc)) ? char.rc : undefined;

  return (
    <View style={{ width: w, height: h, alignSelf: 'center' }}>
      <TapMap width={w} height={h} box={[VB_W, VB_H]} points={POINTS} onPick={onPick} reach={22} label="Bản đồ địa danh. Chạm vào ghim để chọn.">
        <Svg width="100%" height="100%" viewBox={`0 0 ${VB_W} ${VB_H}`}>
          <Defs>
            <Pattern id="explore-hatch" x={0} y={0} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <Rect width={6} height={6} fill="#E4E9E6" />
              <Line x1={0} y1={0} x2={0} y2={6} stroke="#D2DAD5" strokeWidth={1.2} />
            </Pattern>
            <RadialGradient id="explore-fade" cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor="#000" stopOpacity={1} />
              <Stop offset="0.65" stopColor="#000" stopOpacity={1} />
              <Stop offset="1" stopColor="#000" stopOpacity={0} />
            </RadialGradient>
            <Mask id="explore-mask">
              <Rect width={VB_W} height={VB_H} fill="#fff" />
              {PLACES.filter((p) => open[p.id]).map((p) => {
                const [x, y] = project(p.lon, p.lat);
                return <Circle key={p.id} cx={x} cy={y} r={46} fill="url(#explore-fade)" />;
              })}
            </Mask>
          </Defs>
          <Rect width={VB_W} height={VB_H} fill="#EAF3F6" />
          <Path d={VN_PATH} fill="#9CCBAE" stroke="#3E8A62" strokeWidth={0.8} />
          <G mask="url(#explore-mask)">
            <Path d={VN_PATH} fill="url(#explore-hatch)" stroke="#D2DAD5" strokeWidth={0.8} />
          </G>
          {PLACES.map((p) => <Pin key={p.id} place={p} isOpen={!!open[p.id]} sel={selected === p.id} />)}
        </Svg>
      </TapMap>
      {lastPlace && (
        <View pointerEvents="none" style={{ position: 'absolute', left: project(lastPlace.lon, lastPlace.lat)[0] * k - 21, top: project(lastPlace.lon, lastPlace.lat)[1] * k - 60 }}>
          <Avatar c={c} size={42} costume={wornId} />
        </View>
      )}
    </View>
  );
}

function Pin({ place, isOpen, sel }: { place: Place; isOpen: boolean; sel: boolean }) {
  const [x, y] = project(place.lon, place.lat);
  const label = isOpen || sel;
  return (
    <G x={x} y={y}>
      {isOpen ? (
        <Circle r={sel ? 7 : 5.5} fill="#12623F" stroke="#fff" strokeWidth={2} />
      ) : (
        <>
          <Circle r={sel ? 8 : 6.5} fill="#fff" stroke={sel ? '#B7791F' : '#8C9C93'} strokeWidth={sel ? 2.5 : 1.5} />
          <Path d="M-2.2 -0.2 V-1.6 a2.2 2.2 0 0 1 4.4 0 V-0.2" fill="none" stroke={sel ? '#B7791F' : '#8C9C93'} strokeWidth={1.2} transform="translate(0 -1)" />
        </>
      )}
      {label && (
        <>
          {/* Vẽ viền trắng trước rồi mới tới chữ, vì SVG native không có paint-order */}
          <SvgText x={9} y={4} fontSize={11} fontWeight="700" fill="#fff" stroke="#fff" strokeWidth={3} strokeLinejoin="round" fontFamily={FONT[700]}>{place.name}</SvgText>
          <SvgText x={9} y={4} fontSize={11} fontWeight="700" fill="#13241B" fontFamily={FONT[700]}>{place.name}</SvgText>
        </>
      )}
    </G>
  );
}
