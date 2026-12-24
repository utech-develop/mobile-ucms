import { View } from 'react-native';

import { DEST, TOURS, type Post } from '@/data/tours';
import { POST_BODY } from './posts';
import { C, Scene, T, TourRow } from '@/ui';

/** Thân bài cẩm nang, cuối bài là các tour đến cùng điểm đến */
export function Article({ p }: { p: Post }) {
  const tours = TOURS.filter((t) => t.d === p.d);
  return (
    <>
      <View style={{ gap: 6 }}>
        <T w={600} size={13} color={C.pri}>{p.cat}</T>
        <T w={700} size={24} lh={30}>{p.t}</T>
        <T size={13} color={C.soft}>{`${p.date} · ${p.min} phút đọc · ${DEST[p.d].name}`}</T>
      </View>
      <View style={{ aspectRatio: 16 / 9, borderRadius: 16, overflow: 'hidden' }}><Scene d={p.d} v={2} /></View>
      <T w={600} size={17} lh={26}>{p.lead}</T>
      {POST_BODY[p.id].map((text) => <T key={text.slice(0, 24)} size={16} lh={26}>{text}</T>)}
      <View style={{ gap: 12, marginTop: 8 }}>
        <T w={700} size={20}>{`Tour ${DEST[p.d].name} đang mở`}</T>
        {tours.length ? tours.map((t, i) => <TourRow key={t.id} t={t} v={i} />) : <T color={C.soft}>Chưa có tour nào cho điểm này.</T>}
      </View>
    </>
  );
}
