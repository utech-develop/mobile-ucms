/** Người chơi trên bảng xếp hạng và bạn bè mẫu (trích từ mockup). */
import { CH_DEF, type Character } from './character';
import type { RegionKey } from './places';
import type { QuizKey } from './fun';
export type Player = { name: string; all: number; month: number; week: number; c: Character; last: string; regs: RegionKey[] };
export type Friend = {
  id: string; name: string; c: Character; places: Record<string, string>; self: string[]; quiz: QuizKey; since: string; likes: number;
  priv?: boolean; request?: boolean; code?: string;
};
export const PLAYERS: Player[] = ([
  ['Minh Thư', 17, 9, 4, { skin: '#F6D3B3', hair: 'long', hairC: '#1F1A17', outfit: 'aodai', outC: '#F2EEE6', hat: 'nonla', acc: 'camera' }, '10/12/2026'],
  ['Phượt thủ Tùng', 16, 11, 6, { skin: '#C98E62', hair: 'short', hairC: '#1F1A17', outfit: 'jacket', outC: '#2F6FA8', hat: 'cap', acc: 'bag' }, '12/12/2026'],
  ['Hà Linh', 14, 6, 2, { skin: '#E8B98F', hair: 'bun', hairC: '#5A3A24', outfit: 'floral', outC: '#C0392B', hat: 'bucket', acc: 'camera' }, '08/12/2026'],
  ['Bác Sáu Cần Thơ', 12, 3, 1, { skin: '#8D5A3B', hair: 'short', hairC: '#C9C2BA', outfit: 'tee', outC: '#12623F', hat: 'nonla', acc: 'none' }, '05/12/2026'],
  ['Khánh Vy', 11, 7, 3, { skin: '#F6D3B3', hair: 'curly', hairC: '#A8743F', outfit: 'tee', outC: '#E8B04B', hat: 'none', acc: 'bag' }, '11/12/2026'],
  ['Đức Anh', 9, 5, 5, { skin: '#E8B98F', hair: 'short', hairC: '#1F1A17', outfit: 'jacket', outC: '#12623F', hat: 'cap', acc: 'bag' }, '13/12/2026'],
  ['Lan Phương', 8, 2, 0, { skin: '#C98E62', hair: 'long', hairC: '#1F1A17', outfit: 'aodai', outC: '#2F6FA8', hat: 'none', acc: 'none' }, '29/11/2026'],
  ['Team Xanh Travel', 7, 4, 2, { skin: '#E8B98F', hair: 'bun', hairC: '#1F1A17', outfit: 'tee', outC: '#12623F', hat: 'bucket', acc: 'camera' }, '09/12/2026'],
  ['Quang Huy', 6, 6, 3, { skin: '#F6D3B3', hair: 'curly', hairC: '#1F1A17', outfit: 'floral', outC: '#2F6FA8', hat: 'cap', acc: 'none' }, '12/12/2026'],
  ['Mai Anh', 4, 1, 0, { skin: '#E8B98F', hair: 'long', hairC: '#5A3A24', outfit: 'tee', outC: '#C0392B', hat: 'nonla', acc: 'bag' }, '20/11/2026'],
  ['Trọng Nghĩa', 3, 3, 1, { skin: '#8D5A3B', hair: 'short', hairC: '#1F1A17', outfit: 'jacket', outC: '#E8B04B', hat: 'none', acc: 'camera' }, '07/12/2026'],
  ['Ngọc Hân', 2, 2, 2, { skin: '#F6D3B3', hair: 'bun', hairC: '#1F1A17', outfit: 'aodai', outC: '#C0392B', hat: 'none', acc: 'none' }, '13/12/2026']
] as [string, number, number, number, Partial<Character>, string][]).map(([name, all, month, week, c, last], i) => ({ name, all, month, week, c: Object.assign({}, CH_DEF, c), last, regs: ([['bac', 'nam'], ['bac', 'trung'], ['trung'], ['nam'], ['bac'], ['bac']] as RegionKey[][])[i] || [] }));

const pc = (n: string): Character => Object.assign({}, CH_DEF, PLAYERS.find((x) => x.name === n)?.c);
export const FR: Friend[] = [
  { id: 'quang-huy', name: 'Quang Huy', c: Object.assign(pc('Quang Huy'), { rc: 'cham' }), places: { 'ho-guom': '02/03/2026', 'ha-long': '14/04/2026', 'hoi-an': '30/04/2026', 'da-nang': '01/05/2026', 'da-lat': '20/09/2026', 'mui-ne': '12/12/2026' }, self: ['ninh-binh', 'khanh-hoa', 'tp-hcm', 'can-tho', 'hai-phong', 'thanh-hoa'], quiz: 'bien', since: '03/2026', likes: 12 },
  { id: 'mai-anh', name: 'Mai Anh', c: Object.assign(pc('Mai Anh'), { rc: 'daodo' }), places: { 'sa-pa': '08/02/2026', 'moc-chau': '20/11/2026', 'ho-guom': '01/01/2026', 'trang-an': '10/06/2026' }, self: ['bac-ninh', 'hung-yen', 'phu-tho', 'thai-nguyen', 'hue'], quiz: 'may', since: '01/2026', likes: 8 },
  { id: 'ngoc-han', name: 'Ngọc Hân', c: Object.assign(pc('Ngọc Hân'), { rc: 'hue' }), places: { hue: '13/12/2026', 'cai-rang': '05/07/2026' }, self: ['tp-hcm', 'dong-nai', 'vinh-long', 'an-giang', 'da-nang'], quiz: 'pho', since: '07/2026', likes: 21 },
  { id: 'trong-nghia', name: 'Trọng Nghĩa', c: pc('Trọng Nghĩa'), places: { 'phong-nha': '07/12/2026', 'ha-long': '01/08/2026', 'dong-van': '15/10/2026' }, self: [], quiz: 'phuot', since: '05/2026', likes: 4, priv: true },
  { id: 'thu-trang', name: 'Thu Trang', c: Object.assign({}, CH_DEF, { skin: '#F6D3B3', hair: 'long', hairC: '#1F1A17', outfit: 'aodai', outC: '#F2EEE6', hat: 'nonla', acc: 'none', rc: 'baba' }), places: { 'cai-rang': '21/12/2026', 'phu-quoc': '22/12/2026' }, self: ['can-tho', 'ca-mau', 'dong-thap'], quiz: 'chill', since: '12/2026', likes: 2, request: true },
  { id: 'lan-phuong', name: 'Lan Phương', c: Object.assign({}, CH_DEF, { skin: '#C98E62', hair: 'curly', hairC: '#5A3A24', outfit: 'floral', outC: '#E8B04B', hat: 'bucket', acc: 'camera', rc: 'kho' }), places: { 'da-lat': '02/11/2026', 'nha-trang': '04/11/2026', 'quy-nhon': '06/11/2026' }, self: ['dak-lak', 'gia-lai', 'quang-ngai'], quiz: 'phuot', since: '12/2026', likes: 6, code: 'UNOU-LAN26' },
];
export const frOf = (id: string) => FR.find((f) => f.id === id);
