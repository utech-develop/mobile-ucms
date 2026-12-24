import { useMemo } from 'react';
import { G, parse } from 'react-native-svg';

/**
 * Vẽ một SVG nhân vật (xml từ src/art) lồng trong ảnh chia sẻ. Chỉ lấy phần con của thẻ <svg> gốc,
 * nên không phải lồng <Svg> trong <Svg> (cách này chạy được trên cả iOS và Android).
 * `vb` là khung nhìn gốc [x, y, rộng, cao] của xml; ảnh được co về bề ngang `width` tại (x, y).
 */
export function CharacterArt({ xml, x, y, width, vb }: { xml: string; x: number; y: number; width: number; vb: [number, number, number, number] }) {
  const children = useMemo(() => parse(xml)?.children ?? [], [xml]);
  const k = width / vb[2];
  return <G transform={`translate(${x - vb[0] * k} ${y - vb[1] * k}) scale(${k})`}>{children}</G>;
}
