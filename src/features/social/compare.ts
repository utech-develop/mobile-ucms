import { PROV, PROV_DEST, type Province } from '@/data/places';
import type { Friend } from '@/data/social';
import type { DestKey } from '@/data/tours';
import { friendProvState, provState } from '@/store/selectors';
import type { AppState } from '@/store/app';

export type CmpKey = 'both' | 'them' | 'me' | '';
type MapSlice = Pick<AppState, 'open' | 'self'>;

/** Trạng thái so sánh từng tỉnh giữa bản đồ của mình và của bạn */
export function compareStates(me: MapSlice, f: Friend): Record<string, CmpKey> {
  return Object.fromEntries(
    PROV.map((p) => {
      const a = !!provState(me, p.id);
      const b = !!friendProvState(f, p.id);
      return [p.id, a && b ? 'both' : b ? 'them' : a ? 'me' : ''];
    }),
  );
}

/** Các tỉnh bạn bè đã đến mà mình chưa đến, kèm điểm đến để xem tour nếu có */
export function theirOnly(states: Record<string, CmpKey>): { p: Province; dest?: DestKey }[] {
  return PROV.filter((p) => states[p.id] === 'them').map((p) => ({ p, dest: PROV_DEST[p.id] }));
}
