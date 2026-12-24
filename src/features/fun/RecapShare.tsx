import { G } from 'react-native-svg';

import { avatarXml } from '@/art/avatar';
import { CH_DEF, type Character } from '@/data/character';
import { QT, type QuizKey } from '@/data/fun';
import { PROV, REG, REG_KEYS } from '@/data/places';
import { PROV_DOTS, ST, ShareFrame, VnMapShape } from '@/ui';
import { provState, verifiedCount } from '@/store/selectors';
import type { AppState } from '@/store/app';
import { CharacterArt } from './shareArt';

type Props = { name: string; s: Pick<AppState, 'open' | 'self'>; quiz: QuizKey | null; char: Character | null };

/** Ảnh 1080 x 1920 tổng kết 2026 */
export function RecapArt({ name, s, quiz, char }: Props) {
  const states = Object.fromEntries(PROV.map((p) => [p.id, provState(s, p.id)]));
  const n = PROV.filter((p) => states[p.id]).length;
  const v = verifiedCount(s);
  const c = char ?? CH_DEF;
  const regs = REG_KEYS.map((r, i) => {
    const ps = PROV.filter((p) => p.reg === r);
    return { r, done: ps.filter((p) => states[p.id]).length, total: ps.length, i };
  });
  return (
    <ShareFrame sub="Tổng kết du lịch 2026">
      <ST x={80} y={250} size={52} w={700} color="#3D5A4A">{`Năm 2026 ${name || 'mình'} đã đi`}</ST>
      <ST x={70} y={540} size={300} w={800} color="#177C4D">{`${n}`}</ST>
      <ST x={n >= 10 ? 430 : 260} y={540} size={64} w={700} color="#3D5A4A">/34</ST>
      <ST x={86} y={610} size={54} w={800}>tỉnh, thành</ST>
      <ST x={86} y={670} size={34} color="#3D5A4A">{`${v} nơi check-in tận nơi${quiz ? ' · ' + QT[quiz].name : ''}`}</ST>
      <G transform="translate(330 690) scale(1.25)">
        <VnMapShape states={states} dots={PROV_DOTS} r={7} islandLabels={false} />
      </G>
      <CharacterArt xml={avatarXml(c)} x={80} y={1100} width={230} vb={[0, 0, 120, 160]} />
      {regs.map(({ r, done, total, i }) => (
        <G key={r} transform={`translate(${90 + i * 310} 1520)`}>
          <ST x={0} y={0} size={32} w={600} color="#3D5A4A">{REG[r]}</ST>
          <ST x={0} y={70} size={64} w={800}>{`${done}/${total}`}</ST>
        </G>
      ))}
      <ST x={90} y={1800} size={36} w={800} color="#177C4D">#TongKetDuLich2026</ST>
      <ST x={990} y={1800} size={30} color="#3D5A4A" anchor="end">Tô bản đồ của bạn trên Unou</ST>
    </ShareFrame>
  );
}
