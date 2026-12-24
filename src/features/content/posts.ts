import type { Post } from '@/data/tours';

/** Thân bài mẫu, mỗi bài ba đoạn ngắn. Thay bằng nội dung CMS khi có backend. */
export const POST_BODY: Record<Post['id'], string[]> = {
  'mua-lua-sapa': [
    'Ruộng bậc thang ở Lao Chải và Tả Van chuyển từ xanh sang vàng trong khoảng giữa tháng 9 đến đầu tháng 10. Đây là giai đoạn nhiều người muốn đi nhất, nên các chuyến trong tháng này thường đông khách và chỗ nghỉ được đặt sớm hơn bình thường.',
    'Mùa lúa chín cũng là mùa mưa. Sương buổi sáng có thể dày và đường mòn trơn hơn. Hãy mang giày có đế bám, áo mưa mỏng và một lớp áo ấm, vì buổi tối ở Sa Pa lạnh hơn Hà Nội rõ rệt.',
    'Chọn bản nào tùy sức khỏe và thời gian có sẵn. Hai bản Lao Chải và Tả Van cách nhau khá xa khi đi bộ, nên hãy tính thêm thời gian. Nếu muốn nhẹ hơn, hỏi công ty có xe đưa tới điểm ngắm ruộng rồi chỉ đi bộ một đoạn ngắn không.',
  ],
  'an-gi-hoian': [
    'Ngoài cao lầu và bánh mì, phố cổ Hội An có nhiều món ăn quen thuộc khác. Cơm gà Hội An thường có gà xé, rau sống và nước xốt ngọt nhẹ. Bánh bao bánh vạc có lớp vỏ dẻo, nhân thịt hoặc tôm, ăn kèm nước chấm pha chua ngọt.',
    'Chè bắp Cẩm Nam là món ngọt được nhiều người nhắc tới, thường bán vào buổi chiều và tối. Các quán nổi tiếng hay đông vào giờ tan làm, nên nếu muốn ngồi yên thì nên đi sớm hoặc ghé lúc vắng khách.',
    'Quán ăn ở Hội An thường mở từ sáng đến khoảng trưa, buổi chiều nhiều quán nghỉ rồi mở lại vào tối. Trước khi đi, hãy kiểm tra giờ mở cửa, nhất là với những món chỉ bán vài giờ trong ngày.',
  ],
  'du-thuyen-halong': [
    'Lan Hạ nằm ở phía nam, vắng khách hơn vịnh Hạ Long chính. Đổi lại, hành trình đi xa hơn và thời gian di chuyển trên đường dài hơn. Hạ Long là vùng đông tàu nhất, thuận tiện cho tour ngắn và các điểm tham quan quen thuộc như hang Sửng Sốt, đảo Ti Tốp.',
    'Khi so sánh hai tuyến, hãy xem tàu có bao nhiêu cabin, bữa ăn được phục vụ trên tàu hay ghé đảo, có cho tắm biển không và giờ về có hợp với lịch làm việc không. Những tiêu chí này thường quan trọng hơn tên tuyến.',
    'Nếu chỉ đi một đêm và muốn xem nhiều điểm trong ngày, một tuyến đông tàu sẽ tiện hơn. Nếu muốn yên tĩnh và có thời gian chèo kayak, hãy chọn tuyến ít tàu và xác nhận trước số khách mỗi chuyến.',
  ],
  'phuquoc-mua-kho': [
    'Phú Quốc có hai mùa rõ rệt. Mùa khô kéo dài từ khoảng tháng 11 đến tháng 4 với biển êm và trời trong, phù hợp cho việc đi cano quanh đảo và lặn ngắm san hô ở phía nam.',
    'Mùa mưa thường vào khoảng tháng 5 đến tháng 10 với nhiều cơn mưa lớn. Khi sóng cao, công ty có thể đổi lịch cano, nên hãy hỏi trước về phương án dự phòng nếu lịch trình có hoạt động trên biển.',
    'Khi lên lịch, nên chọn giữa mùa khô và ưu tiên Nam đảo nếu muốn gần sân bay và các khu nghỉ dưỡng. Mang theo kem chống nắng và thuốc say sóng, vì đường biển có thể làm nhiều người khó chịu.',
  ],
};
