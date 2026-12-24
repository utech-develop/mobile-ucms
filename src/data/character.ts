/** Tuỳ chọn nhân vật và trang phục vùng miền (trích từ mockup). */
export type Character = { name: string; skin: string; hair: string; hairC: string; outfit: string; outC: string; hat: string; acc: string; rc?: string };
export type CharOptionKey = 'skin' | 'hair' | 'hairC' | 'outfit' | 'outC' | 'hat' | 'acc';
export const CH: Record<CharOptionKey, [value: string, label: string][]> = {
  skin: [['#F6D3B3', 'Sáng'], ['#E8B98F', 'Trung bình'], ['#C98E62', 'Ngăm'], ['#8D5A3B', 'Nâu']],
  hair: [['short', 'Tóc ngắn'], ['long', 'Tóc dài'], ['bun', 'Búi tó'], ['curly', 'Xoăn']],
  hairC: [['#1F1A17', 'Đen'], ['#5A3A24', 'Nâu'], ['#A8743F', 'Hạt dẻ'], ['#C9C2BA', 'Bạc']],
  outfit: [['tee', 'Áo phông'], ['aodai', 'Áo dài'], ['jacket', 'Áo gió'], ['floral', 'Sơ mi hoa']],
  outC: [['#12623F', 'Xanh lá'], ['#2F6FA8', 'Xanh biển'], ['#C0392B', 'Đỏ'], ['#E8B04B', 'Vàng'], ['#F2EEE6', 'Trắng']],
  hat: [['none', 'Không đội'], ['nonla', 'Nón lá'], ['cap', 'Mũ lưỡi trai'], ['bucket', 'Mũ tai bèo']],
  acc: [['none', 'Không'], ['bag', 'Ba lô'], ['camera', 'Máy ảnh']]
};
export const CH_DEF: Character = { name: '', skin: '#E8B98F', hair: 'short', hairC: '#1F1A17', outfit: 'tee', outC: '#12623F', hat: 'nonla', acc: 'bag' };

export type Costume = { id: string; name: string; note: string; place: string };
/** 8 bộ trang phục vùng miền, mở khoá khi check-in ở `place` */
export const RC: Costume[] = [
  { id: 'tuthan', name: 'Áo tứ thân, nón quai thao', note: 'Trang phục phụ nữ Bắc Bộ xưa', place: 'ho-guom' },
  { id: 'daodo', name: 'Người Dao đỏ, khăn đội đỏ', note: 'Áo chàm thêu viền đỏ, khăn đỏ to', place: 'sa-pa' },
  { id: 'hmong', name: "Người H'Mông, váy xoè thổ cẩm", note: 'Váy xếp ly nhiều màu, khăn kẻ', place: 'dong-van' },
  { id: 'thai', name: 'Người Thái, áo cóm, khăn piêu', note: 'Áo ngắn hàng cúc bạc, váy dài', place: 'moc-chau' },
  { id: 'hue', name: 'Áo dài tím, khăn vấn Huế', note: 'Sắc tím đặc trưng xứ Huế', place: 'hue' },
  { id: 'cham', name: 'Người Chăm, áo dài và khăn Chăm', note: 'Áo trắng viền đỏ, khăn quấn', place: 'mui-ne' },
  { id: 'kho', name: "Người K'Ho, thổ cẩm Tây Nguyên", note: 'Áo đen dệt sọc đỏ trắng', place: 'da-lat' },
  { id: 'baba', name: 'Áo bà ba, khăn rằn', note: 'Trang phục miền Tây sông nước', place: 'cai-rang' },
];
export const rcOf = (id?: string) => RC.find((r) => r.id === id);
