/** Trắc nghiệm và bình chọn nhóm (trích từ mockup). */
import type { DestKey } from './tours';
export type QuizKey = 'may' | 'bien' | 'pho' | 'an' | 'chill' | 'phuot';
export type QuizType = { name: string; line: string; dests: DestKey[]; rc: string; color: string };
export const QT: Record<QuizKey, QuizType> = {
  may: { name: 'Lữ khách Săn Mây', line: 'Bạn mê sương sớm, gió lạnh và những con dốc dẫn lên biển mây.', dests: ['sapa', 'dalat'], rc: 'daodo', color: '#5E8C9E' },
  bien: { name: 'Lữ khách Biển Xanh', line: 'Nắng vàng, nước trong và một chiếc ghế bố là đủ cho kỳ nghỉ của bạn.', dests: ['phuquoc', 'halong'], rc: 'cham', color: '#1F8FB0' },
  pho: { name: 'Lữ khách Phố Cổ', line: 'Bạn thích lang thang ngõ nhỏ, nghe chuyện cũ và chụp những góc tường rêu.', dests: ['hoian', 'hanoi'], rc: 'tuthan', color: '#B7791F' },
  an: { name: 'Lữ khách Ăn Hết Mình', line: 'Với bạn, mỗi chuyến đi là một bản đồ món ngon phải thử cho bằng hết.', dests: ['hanoi', 'hoian'], rc: 'baba', color: '#C0392B' },
  chill: { name: 'Lữ khách Nghỉ Dưỡng', line: 'Bạn đi để được nghỉ thật sự: resort yên tĩnh, spa và hoàng hôn chậm rãi.', dests: ['phuquoc', 'dalat'], rc: 'hue', color: '#7E57C2' },
  phuot: { name: 'Lữ khách Xách Ba Lô', line: 'Một chiếc ba lô, đôi giày bền và cung đường chưa ai kể cho bạn nghe.', dests: ['sapa', 'halong'], rc: 'hmong', color: '#2E7D32' },
};
/** [câu hỏi, [đáp án, "kiểu chính kiểu phụ"][]] */
export const QS: [question: string, options: [label: string, types: string][]][] = [
  ['Sáng đầu tiên ở một nơi lạ, bạn sẽ…', [['Dậy thật sớm săn bình minh trên đồi', 'may phuot'], ['Ra biển ngâm chân, hít gió', 'bien chill'], ['Đi bộ tìm quán ăn sáng của người địa phương', 'an pho'], ['Ngủ nướng rồi gọi đồ ăn lên phòng', 'chill']]],
  ['Trong ba lô của bạn luôn có…', [['Áo khoác mỏng và khăn quàng', 'may'], ['Kem chống nắng và đồ bơi', 'bien'], ['Một chiếc máy ảnh', 'pho'], ['Giày leo núi và đèn pin', 'phuot']]],
  ['Tấm ảnh bạn muốn đăng nhất sau chuyến đi', [['Biển mây trắng xoá dưới chân', 'may'], ['Hoàng hôn đỏ rực trên biển', 'bien chill'], ['Góc phố treo đầy đèn lồng', 'pho'], ['Một bàn đầy món lạ', 'an']]],
  ['Dư ra 1 triệu, bạn sẽ…', [['Ở thêm một đêm homestay trên núi', 'may phuot'], ['Đi cano lặn ngắm san hô', 'bien'], ['Ăn một bữa đặc sản thật đã', 'an'], ['Đi spa, massage', 'chill']]],
  ['Đi cùng ai là vui nhất?', [['Một mình', 'phuot may'], ['Người yêu', 'chill bien'], ['Hội bạn thân', 'an bien'], ['Cả gia đình', 'pho chill']]],
  ['Phương tiện bạn thích nhất', [['Xe máy, tự lái', 'phuot'], ['Du thuyền', 'bien chill'], ['Đi bộ', 'pho'], ['Xe giường nằm, ngủ một mạch', 'may']]],
  ['Điều làm chuyến đi đáng nhớ', [['Thời tiết se lạnh', 'may'], ['Nắng vàng, nước trong', 'bien'], ['Một câu chuyện lịch sử', 'pho'], ['Món ăn ngon', 'an']]],
  ['Quà bạn mang về', [['Khăn thổ cẩm', 'phuot may'], ['Vỏ ốc, chai cát biển', 'bien'], ['Đèn lồng, tranh vẽ', 'pho'], ['Đặc sản để ăn dần', 'an']]],
];
export const PDATES: [key: string, label: string][] = [['w', 'Cuối tuần gần nhất'], ['dl', 'Tết Dương lịch'], ['tr', 'Trước Tết Nguyên đán'], ['sa', 'Sau Tết Nguyên đán'], ['30', 'Nghỉ lễ 30/4']];
export const PBUD: [key: string, label: string][] = [['lo', 'Dưới 2 triệu/người'], ['mid', '2–4 triệu/người'], ['hi', 'Trên 4 triệu/người']];
/** Màu nền chữ cái đầu của người bình chọn */
export const PAL = ['#177C4D', '#2F6FA8', '#B7791F', '#8E44AD', '#C0392B', '#0F8C84', '#6B4E2E'];
