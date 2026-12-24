import { Circle, Rect } from 'react-native-svg';

import { costumeXml } from '@/art/avatar';
import { CH_DEF, type Character } from '@/data/character';
import { QT, type QuizKey } from '@/data/fun';
import { DEST } from '@/data/tours';
import { ST, ShareFrame, wrapText } from '@/ui';
import { CharacterArt } from './shareArt';

/** Ảnh 1080 x 1920 cho kết quả trắc nghiệm */
export function QuizArt({ kind, char }: { kind: QuizKey; char: Character | null }) {
  const t = QT[kind];
  const c = { ...(char ?? CH_DEF), rc: t.rc };
  const lines = wrapText(t.line, 30);
  const box = 1080 + lines.length * 58;
  return (
    <ShareFrame sub="Bạn là kiểu lữ khách nào?">
      <Circle cx={540} cy={700} r={330} fill={t.color} opacity={0.16} />
      <CharacterArt xml={costumeXml(c, t.rc)} x={375} y={420} width={330} vb={[0, 0, 120, 160]} />
      <ST x={540} y={260} size={42} color="#3D5A4A" anchor="middle">Mình là</ST>
      <ST x={540} y={350} size={84} w={800} color={t.color} anchor="middle">{t.name}</ST>
      {lines.map((l, i) => (
        <ST key={i} x={540} y={1010 + i * 58} size={42} anchor="middle">{l}</ST>
      ))}
      <Rect x={140} y={box} width={800} height={200} rx={30} fill="#fff" />
      <ST x={540} y={box + 70} size={34} color="#3D5A4A" anchor="middle">Hợp nhất với</ST>
      <ST x={540} y={box + 140} size={54} w={800} anchor="middle">{t.dests.map((d) => DEST[d].name).join(' · ')}</ST>
      <ST x={540} y={1700} size={40} w={700} anchor="middle">Còn bạn là kiểu nào?</ST>
      <ST x={540} y={1800} size={36} w={800} color="#177C4D" anchor="middle">#LuKhachKieuGi</ST>
    </ShareFrame>
  );
}
