/** Địa danh check-in, 34 tỉnh thành và nét vẽ bản đồ (trích từ mockup). */
import type { DestKey } from './tours';
export type RegionKey = 'bac' | 'trung' | 'nam';
export type Place = { id: string; name: string; area: string; reg: RegionKey; lat: number; lon: number; dest: DestKey | '' };
export type Province = { id: string; name: string; reg: RegionKey; lat: number; lon: number };

export const REG: Record<RegionKey, string> = { bac: 'Miền Bắc', trung: 'Miền Trung', nam: 'Miền Nam' };
export const REG_KEYS = Object.keys(REG) as RegionKey[];

export const PLACES: Place[] = ([
  ['ho-guom', 'Hồ Gươm', 'Hà Nội', 'bac', 21.0288, 105.8525, 'hanoi'], ['ha-long', 'Vịnh Hạ Long', 'Quảng Ninh', 'bac', 20.9101, 107.1839, 'halong'],
  ['sa-pa', 'Sa Pa', 'Lào Cai', 'bac', 22.3364, 103.8438, 'sapa'], ['dong-van', 'Cao nguyên đá Đồng Văn', 'Hà Giang cũ', 'bac', 23.2786, 105.3630, ''],
  ['trang-an', 'Tràng An', 'Ninh Bình', 'bac', 20.2506, 105.9030, ''], ['moc-chau', 'Mộc Châu', 'Sơn La', 'bac', 20.8530, 104.6370, ''],
  ['phong-nha', 'Phong Nha – Kẻ Bàng', 'Quảng Bình cũ', 'trung', 17.5906, 106.2830, ''], ['hue', 'Đại Nội Huế', 'Huế', 'trung', 16.4698, 107.5786, ''],
  ['da-nang', 'Cầu Rồng', 'Đà Nẵng', 'trung', 16.0610, 108.2272, ''], ['hoi-an', 'Phố cổ Hội An', 'Hội An', 'trung', 15.8801, 108.3380, 'hoian'],
  ['quy-nhon', 'Eo Gió', 'Quy Nhơn', 'trung', 13.8970, 109.2800, ''], ['nha-trang', 'Vịnh Nha Trang', 'Nha Trang', 'trung', 12.2388, 109.1967, ''],
  ['da-lat', 'Hồ Xuân Hương', 'Đà Lạt', 'nam', 11.9404, 108.4583, 'dalat'], ['mui-ne', 'Đồi cát Mũi Né', 'Phan Thiết', 'nam', 10.9330, 108.2870, ''],
  ['sai-gon', 'Nhà thờ Đức Bà', 'TP. Hồ Chí Minh', 'nam', 10.7798, 106.6990, ''], ['cai-rang', 'Chợ nổi Cái Răng', 'Cần Thơ', 'nam', 10.0050, 105.7480, ''],
  ['phu-quoc', 'Bãi Sao', 'Phú Quốc', 'nam', 10.0570, 104.0360, 'phuquoc'], ['con-dao', 'Côn Đảo', 'Côn Đảo', 'nam', 8.6830, 106.6090, '']
] as [string, string, string, RegionKey, number, number, DestKey | ''][]).map(([id, name, area, reg, lat, lon, dest]) => ({ id, name, area, reg, lat, lon, dest }));
/** Bán kính check-in GPS (km) */
export const RADIUS_KM = 5;

export const PROV: Province[] = ([
  ['lai-chau', 'Lai Châu', 'bac', 22.35, 103.2], ['dien-bien', 'Điện Biên', 'bac', 21.6, 102.95], ['son-la', 'Sơn La', 'bac', 21.15, 104.0],
  ['lao-cai', 'Lào Cai', 'bac', 22.05, 104.3], ['tuyen-quang', 'Tuyên Quang', 'bac', 22.45, 105.1], ['cao-bang', 'Cao Bằng', 'bac', 22.7, 106.1],
  ['lang-son', 'Lạng Sơn', 'bac', 21.85, 106.65], ['thai-nguyen', 'Thái Nguyên', 'bac', 21.9, 105.75], ['phu-tho', 'Phú Thọ', 'bac', 21.05, 105.2],
  ['ha-noi', 'Hà Nội', 'bac', 20.98, 105.7], ['bac-ninh', 'Bắc Ninh', 'bac', 21.4, 106.35], ['quang-ninh', 'Quảng Ninh', 'bac', 21.15, 107.35],
  ['hai-phong', 'Hải Phòng', 'bac', 20.8, 106.6], ['hung-yen', 'Hưng Yên', 'bac', 20.55, 106.2], ['ninh-binh', 'Ninh Bình', 'bac', 20.2, 105.95],
  ['thanh-hoa', 'Thanh Hoá', 'trung', 19.95, 105.4], ['nghe-an', 'Nghệ An', 'trung', 19.15, 104.85], ['ha-tinh', 'Hà Tĩnh', 'trung', 18.3, 105.75],
  ['quang-tri', 'Quảng Trị', 'trung', 17.25, 106.45], ['hue', 'Huế', 'trung', 16.35, 107.55], ['da-nang', 'Đà Nẵng', 'trung', 15.65, 108.0],
  ['quang-ngai', 'Quảng Ngãi', 'trung', 14.85, 108.15], ['gia-lai', 'Gia Lai', 'trung', 13.95, 108.55], ['dak-lak', 'Đắk Lắk', 'trung', 12.85, 108.45],
  ['khanh-hoa', 'Khánh Hoà', 'trung', 12.05, 109.05], ['lam-dong', 'Lâm Đồng', 'trung', 11.65, 108.0],
  ['dong-nai', 'Đồng Nai', 'nam', 11.35, 107.05], ['tay-ninh', 'Tây Ninh', 'nam', 11.0, 106.05], ['tp-hcm', 'TP. Hồ Chí Minh', 'nam', 10.65, 106.85],
  ['dong-thap', 'Đồng Tháp', 'nam', 10.4, 105.75], ['vinh-long', 'Vĩnh Long', 'nam', 10.05, 106.25], ['an-giang', 'An Giang', 'nam', 10.25, 104.95],
  ['can-tho', 'Cần Thơ', 'nam', 9.7, 105.75], ['ca-mau', 'Cà Mau', 'nam', 9.15, 105.1],
] as [string, string, RegionKey, number, number][]).map(([id, name, reg, lat, lon]) => ({ id, name, reg, lat, lon }));
/** Địa danh -> tỉnh, thành */
export const PLACE_PROV: Record<string, string> = { 'ho-guom': 'ha-noi', 'ha-long': 'quang-ninh', 'sa-pa': 'lao-cai', 'dong-van': 'tuyen-quang', 'trang-an': 'ninh-binh', 'moc-chau': 'son-la', 'phong-nha': 'quang-tri', hue: 'hue', 'da-nang': 'da-nang', 'hoi-an': 'da-nang', 'quy-nhon': 'gia-lai', 'nha-trang': 'khanh-hoa', 'da-lat': 'lam-dong', 'mui-ne': 'lam-dong', 'sai-gon': 'tp-hcm', 'cai-rang': 'can-tho', 'phu-quoc': 'an-giang', 'con-dao': 'tp-hcm' };
/** Tỉnh, thành -> điểm đến có tour */
export const PROV_DEST: Record<string, DestKey> = { 'quang-ninh': 'halong', 'lao-cai': 'sapa', 'da-nang': 'hoian', 'lam-dong': 'dalat', 'an-giang': 'phuquoc', 'ha-noi': 'hanoi' };

/** Đổi kinh/vĩ độ sang toạ độ bản đồ (khung 482 x 600) */
export const project = (lon: number, lat: number): [number, number] => [(lon - 102) * 38 * Math.cos((16 * Math.PI) / 180), (23.6 - lat) * 38];

export const placeOf = (id: string) => PLACES.find((p) => p.id === id);
export const provOf = (id: string) => PROV.find((p) => p.id === id);
