import { useMemo } from 'react';
import { G, Line, parse, Rect, SvgAst } from 'react-native-svg';

import { avatarXml, costumeXml } from '@/art/avatar';
import { PLACES, PROV, REG, REG_KEYS, type RegionKey } from '@/data/places';
import { type Character, rcOf } from '@/data/character';
import { costumeOpen, provState } from '@/store/selectors';
import { C, PROV_DOTS, ST, ShareFrame, VnMapShape } from '@/ui';

const pctOf = (n: number) => Math.round((n / PROV.length) * 100);

type Props = { open: Record<string, string>; self: Record<string, string>; char: Character; name: string };

/** Ảnh 1080 x 1920 khoe bản đồ, vẽ đúng bố cục mockup (shareSvg) */
export function SharePicture({ open, self, char, name }: Props) {
  const n = PROV.filter((p) => provState({ open, self }, p.id)).length;
  const v = PLACES.filter((p) => open[p.id]).length;
  const states = Object.fromEntries(PROV.map((p) => [p.id, provState({ open, self }, p.id)]));
  const worn = costumeOpen(open, rcOf(char.rc)) ? char.rc : undefined;
  const ast = useMemo(() => parse(worn ? costumeXml(char, worn, false) : avatarXml(char, false)), [char, worn]);
  return (
    <ShareFrame sub={`Bản đồ Việt Nam ${name ? `của ${name}` : 'của mình'}`}>
      <ST x={80} y={420} size={300} w={800} color={C.pri}>{String(n)}</ST>
      <ST x={n >= 10 ? 440 : 270} y={420} size={64} w={700} color="#3D5A4A">/34</ST>
      <ST x={86} y={490} size={58} w={800}>tỉnh, thành đã đến</ST>
      <ST x={86} y={548} size={34} color="#3D5A4A">{`${v} nơi đã check-in tại chỗ · đi được ${pctOf(n)}% Việt Nam`}</ST>
      <G transform="translate(250 560) scale(1.55)">
        <VnMapShape states={states} dots={PROV_DOTS} r={7} land="#FFFFFF" landStroke="#B9DCC8" islandLabels={false} />
      </G>
      <G transform="translate(70 1120)">
        {ast && <SvgAst ast={ast} override={{ width: 220, height: 293 }} />}
      </G>
      {REG_KEYS.map((r, i) => <Region key={r} reg={r} i={i} states={states} />)}
      <Line x1={90} y1={1740} x2={990} y2={1740} stroke="#B9DCC8" strokeWidth={2} strokeDasharray="10 10" />
      <ST x={90} y={1810} size={34} w={800} color={C.pri}>#BanDo34Tinh</ST>
      <ST x={990} y={1810} size={30} color="#3D5A4A" anchor="end">Tô bản đồ của bạn trên Unou</ST>
    </ShareFrame>
  );
}

function Region({ reg, i, states }: { reg: RegionKey; i: number; states: Record<string, string> }) {
  const list = PROV.filter((p) => p.reg === reg);
  const k = list.filter((p) => states[p.id]).length, t = list.length;
  return (
    <G transform={`translate(${90 + i * 310} 1560)`}>
      <ST x={0} y={0} size={32} w={600} color="#3D5A4A">{REG[reg]}</ST>
      <ST x={0} y={70} size={64} w={800}>{`${k}/${t}`}</ST>
      <Rect x={0} y={96} width={260} height={10} rx={5} fill="#D6EFE1" />
      <Rect x={0} y={96} width={(260 * k) / t} height={10} rx={5} fill={C.pri} />
    </G>
  );
}
