/** Dữ liệu mẫu trích nguyên từ mockup (docs/mockup/app.js.txt). Thay bằng API khi có backend. */
export type DestKey = 'halong' | 'sapa' | 'hoian' | 'dalat' | 'phuquoc' | 'hanoi';
export type CompanyKey = 'xanh' | 'may' | 'song' | 'phuongnam';
export type Destination = { name: string; area: string; intro: string };
export type Company = { name: string; color: string; short: string; city: string; since: number; hot: string; about: string };
/** [ngày ISO, số chỗ còn, giá người lớn] */
export type Departure = [date: string, seats: number, price: number];
/** [tên ngày, [giờ, việc][]] */
export type PlanDay = [title: string, items: [time: string, text: string][]];
export type Tour = {
  id: string; t: string; d: DestKey; co: CompanyKey; days: number; from: string; car: string;
  price: number; kid: number; type: string; dep: Departure[]; plan: PlanDay[]; inc: string[]; exc: string[]; fresh?: boolean;
};
export type Post = { id: string; t: string; d: DestKey; cat: string; date: string; min: number; lead: string };

export const DEST: Record<DestKey, Destination> = {
  halong: { name: 'Hạ Long', area: 'Quảng Ninh', intro: 'Vịnh với gần hai nghìn đảo đá vôi, đi du thuyền, chèo kayak hang Luồn, ngủ đêm trên vịnh.' },
  sapa: { name: 'Sa Pa', area: 'Lào Cai', intro: 'Ruộng bậc thang, bản làng người Mông, Dao và đỉnh Fansipan. Đẹp nhất mùa lúa chín tháng 9.' },
  hoian: { name: 'Hội An', area: 'Quảng Nam', intro: 'Phố cổ đèn lồng, chùa Cầu, làng gốm Thanh Hà và biển An Bàng cách 4 km.' },
  dalat: { name: 'Đà Lạt', area: 'Lâm Đồng', intro: 'Thành phố cao nguyên mát quanh năm, đồi thông, hồ Tuyền Lâm và chợ đêm.' },
  phuquoc: { name: 'Phú Quốc', area: 'Kiên Giang', intro: 'Đảo ngọc với bãi Sao, cáp treo Hòn Thơm, làng chài Hàm Ninh và hoàng hôn Dinh Cậu.' },
  hanoi: { name: 'Hà Nội', area: 'Hà Nội', intro: 'Hồ Gươm, phố cổ 36 phố phường, Văn Miếu và ẩm thực đường phố.' }
};
export const DEST_KEYS = Object.keys(DEST) as DestKey[];

export const CO: Record<CompanyKey, Company> = {
  xanh: { name: 'Du lịch Xanh Travel', color: '#12623F', short: 'XT', city: 'Hà Nội', since: 2016, hot: '024 3936 8899', about: 'Chuyên tour miền Bắc và du thuyền Hạ Long, đoàn nhỏ dưới 30 khách.' },
  may: { name: 'Lữ hành Mây Trắng', color: '#2F6FA8', short: 'MT', city: 'Lào Cai', since: 2012, hot: '0214 387 2211', about: 'Tour trekking Sa Pa, Hà Giang do hướng dẫn viên người địa phương dẫn.' },
  song: { name: 'Sóng Biển Tours', color: '#0F8C84', short: 'SB', city: 'TP. Hồ Chí Minh', since: 2018, hot: '028 3822 5566', about: 'Tour biển đảo phía Nam: Phú Quốc, Côn Đảo, Nam Du.' },
  phuongnam: { name: 'Hành trình Phương Nam', color: '#B7791F', short: 'PN', city: 'Đà Nẵng', since: 2014, hot: '0236 381 4455', about: 'Tour miền Trung và Tây Nguyên, nhận đoàn công ty và MICE.' }
};
export const CO_KEYS = Object.keys(CO) as CompanyKey[];

const mkTour = (
  id: string, t: string, d: DestKey, co: CompanyKey, days: number, from: string, car: string, price: number, kid: number, type: string,
  dep: Departure[], plan: PlanDay[], inc: string[], exc: string[], extra: { fresh?: boolean } = {},
): Tour => ({ id, t, d, co, days, from, car, price, kid, type, dep, plan, inc, exc, ...extra });

export const TOURS: Tour[] = [
  { id: 'halong-2n1d', t: 'Hạ Long 2 ngày 1 đêm, ngủ du thuyền 5 sao', d: 'halong', co: 'xanh', days: 2, from: 'Hà Nội', car: 'Xe limousine + du thuyền', price: 3290000, kid: 2490000, type: 'Nghỉ dưỡng',
    dep: [['2026-12-12', 6, 3290000], ['2026-12-19', 2, 3290000], ['2026-12-26', 14, 3490000], ['2027-01-09', 20, 3290000]],
    plan: [['Hà Nội – Vịnh Hạ Long', [['07:30', 'Đón khách tại phố cổ'], ['11:30', 'Lên du thuyền, ăn trưa'], ['14:30', 'Hang Sửng Sốt, chèo kayak'], ['19:00', 'Ăn tối, câu mực đêm']]], ['Vịnh Lan Hạ – Hà Nội', [['06:00', 'Tập thái cực quyền trên boong'], ['08:00', 'Làng chài Cửa Vạn'], ['11:00', 'Trả phòng, ăn trưa sớm'], ['17:30', 'Về đến Hà Nội']]]],
    inc: ['Xe limousine 2 chiều', 'Cabin đôi có ban công', '4 bữa ăn trên tàu', 'Vé tham quan, kayak', 'Hướng dẫn viên tiếng Việt'], exc: ['Đồ uống gọi thêm', 'Chi phí cá nhân', 'Phụ thu phòng đơn 1.200.000đ'] },
  { id: 'sapa-3n2d', t: 'Sa Pa 3 ngày: bản Cát Cát, Fansipan, ruộng bậc thang', d: 'sapa', co: 'may', days: 3, from: 'Hà Nội', car: 'Xe giường nằm', price: 2890000, kid: 2190000, type: 'Khám phá',
    dep: [['2026-12-11', 9, 2890000], ['2026-12-18', 0, 2890000], ['2027-01-01', 4, 3190000], ['2027-01-15', 22, 2890000]],
    plan: [['Hà Nội – Sa Pa', [['21:30', 'Xe giường nằm rời Hà Nội'], ['05:30', 'Đến Sa Pa, nghỉ ngơi']]], ['Fansipan – bản Cát Cát', [['08:00', 'Cáp treo Fansipan'], ['14:00', 'Đi bộ bản Cát Cát'], ['19:00', 'Chợ đêm Sa Pa']]], ['Lao Chải – Tả Van – Hà Nội', [['08:00', 'Trekking 9 km qua ruộng bậc thang'], ['12:30', 'Ăn trưa nhà dân'], ['16:00', 'Xe về Hà Nội']]]],
    inc: ['Xe giường nằm 2 chiều', '2 đêm khách sạn 3 sao', 'Hướng dẫn viên người Mông', 'Ăn theo chương trình'], exc: ['Vé cáp treo Fansipan 750.000đ', 'Chi phí cá nhân'] },
  { id: 'hoian-4n3d', t: 'Đà Nẵng – Hội An – Bà Nà 4 ngày 3 đêm', d: 'hoian', co: 'phuongnam', days: 4, from: 'Đà Nẵng', car: 'Xe du lịch 16–45 chỗ', price: 4590000, kid: 3290000, type: 'Văn hoá',
    dep: [['2026-12-14', 12, 4590000], ['2026-12-21', 5, 4590000], ['2027-01-04', 18, 4390000]],
    plan: [['Đón sân bay – Sơn Trà', [['10:00', 'Đón tại sân bay Đà Nẵng'], ['15:00', 'Chùa Linh Ứng, bán đảo Sơn Trà']]], ['Bà Nà Hills', [['08:00', 'Cáp treo, Cầu Vàng'], ['17:00', 'Về khách sạn']]], ['Hội An', [['09:00', 'Làng gốm Thanh Hà'], ['16:00', 'Phố cổ, thả đèn hoa đăng']]], ['Mỹ Khê – tiễn sân bay', [['08:00', 'Tắm biển Mỹ Khê'], ['12:00', 'Tiễn sân bay']]]],
    inc: ['3 đêm khách sạn 4 sao', 'Vé Bà Nà, vé phố cổ', 'Ăn sáng và 5 bữa chính', 'Hướng dẫn viên'], exc: ['Vé máy bay', 'Đồ uống'] },
  { id: 'dalat-3n2d', t: 'Đà Lạt 3 ngày: đồi chè Cầu Đất, hồ Tuyền Lâm', d: 'dalat', co: 'song', days: 3, from: 'TP. Hồ Chí Minh', car: 'Xe giường nằm', price: 2490000, kid: 1890000, type: 'Nghỉ dưỡng',
    dep: [['2026-12-17', 16, 2490000], ['2026-12-24', 3, 2790000], ['2027-01-07', 20, 2490000]],
    plan: [['TP. HCM – Đà Lạt', [['22:00', 'Xe rời TP. HCM'], ['06:00', 'Đến Đà Lạt, ăn sáng']]], ['Cầu Đất – Tuyền Lâm', [['08:00', 'Đồi chè Cầu Đất'], ['14:00', 'Thiền viện Trúc Lâm, hồ Tuyền Lâm'], ['19:00', 'Chợ đêm']]], ['Thung lũng Tình Yêu – về', [['08:00', 'Thung lũng Tình Yêu'], ['13:00', 'Xe về TP. HCM']]]],
    inc: ['Xe giường nằm 2 chiều', '2 đêm khách sạn 3 sao', 'Vé tham quan', 'Hướng dẫn viên'], exc: ['Bữa tối tự túc', 'Chi phí cá nhân'] },
  { id: 'phuquoc-3n2d', t: 'Phú Quốc 3 ngày: cáp treo Hòn Thơm, lặn ngắm san hô', d: 'phuquoc', co: 'song', days: 3, from: 'Phú Quốc', car: 'Xe du lịch + cano', price: 3890000, kid: 2690000, type: 'Biển đảo',
    dep: [['2026-12-13', 8, 3890000], ['2026-12-20', 11, 3890000], ['2026-12-30', 1, 4290000], ['2027-01-10', 24, 3690000]],
    plan: [['Đón sân bay – Nam đảo', [['10:00', 'Đón sân bay Phú Quốc'], ['16:00', 'Hoàng hôn Dinh Cậu']]], ['Cano 4 đảo', [['08:00', 'Cano ra Hòn Móng Tay, Gầm Ghì'], ['11:00', 'Lặn ngắm san hô'], ['15:00', 'Cáp treo Hòn Thơm']]], ['Bãi Sao – tiễn', [['08:00', 'Tắm biển Bãi Sao'], ['12:00', 'Tiễn sân bay']]]],
    inc: ['2 đêm resort 4 sao', 'Cano, đồ lặn', 'Vé cáp treo', 'Ăn theo chương trình'], exc: ['Vé máy bay', 'Chi phí cá nhân'] },
  { id: 'hanoi-1n', t: 'City tour Hà Nội 1 ngày: Lăng Bác, Văn Miếu, phố cổ', d: 'hanoi', co: 'xanh', days: 1, from: 'Hà Nội', car: 'Xe du lịch', price: 890000, kid: 590000, type: 'Văn hoá',
    dep: [['2026-12-10', 18, 890000], ['2026-12-12', 4, 890000], ['2026-12-13', 26, 890000], ['2026-12-19', 30, 890000]],
    plan: [['Một ngày ở Hà Nội', [['07:30', 'Đón khách tại phố cổ'], ['08:15', 'Lăng Chủ tịch Hồ Chí Minh'], ['09:40', 'Văn Miếu – Quốc Tử Giám'], ['11:30', 'Ăn trưa phố cổ'], ['14:00', 'Hoàng thành Thăng Long'], ['17:30', 'Trả khách']]]],
    inc: ['Xe du lịch', 'Vé tham quan', 'Bữa trưa', 'Hướng dẫn viên'], exc: ['Đồ uống', 'Chi phí cá nhân'] },
  mkTour('halong-1n', 'Hạ Long 1 ngày: du thuyền vịnh, hang Sửng Sốt, Ti Tốp', 'halong', 'xanh', 1, 'Hà Nội', 'Xe limousine + tàu tham quan', 1290000, 990000, 'Biển đảo',
    [['2026-12-10', 3, 1290000], ['2026-12-13', 22, 1290000], ['2026-12-20', 30, 1290000]],
    [['Hà Nội – Vịnh Hạ Long – Hà Nội', [['07:30', 'Đón khách tại phố cổ'], ['11:00', 'Lên tàu, thăm hang Sửng Sốt'], ['13:00', 'Ăn trưa trên tàu'], ['14:30', 'Đảo Ti Tốp'], ['20:00', 'Về đến Hà Nội']]]],
    ['Xe limousine 2 chiều', 'Tàu tham quan', 'Bữa trưa trên tàu', 'Vé thắng cảnh'], ['Đồ uống', 'Chi phí cá nhân'], { fresh: true }),
  mkTour('sapa-2n1d', 'Sa Pa 2 ngày 1 đêm: Hàm Rồng, đèo Ô Quy Hồ', 'sapa', 'may', 2, 'Hà Nội', 'Xe limousine', 1990000, 1490000, 'Khám phá',
    [['2026-12-12', 5, 1990000], ['2026-12-19', 14, 1990000], ['2027-01-02', 18, 2190000]],
    [['Hà Nội – Sa Pa', [['06:30', 'Xe rời Hà Nội'], ['13:00', 'Nhận phòng, ăn trưa'], ['15:00', 'Núi Hàm Rồng']]], ['Ô Quy Hồ – Hà Nội', [['08:00', 'Đèo Ô Quy Hồ, cổng trời'], ['13:00', 'Xe về Hà Nội']]]],
    ['Xe limousine 2 chiều', '1 đêm khách sạn 3 sao', 'Ăn theo chương trình', 'Hướng dẫn viên'], ['Chi phí cá nhân']),
  mkTour('hoian-1n', 'Hội An 1 ngày: phố cổ, rừng dừa Bảy Mẫu, thả đèn hoa đăng', 'hoian', 'phuongnam', 1, 'Đà Nẵng', 'Xe du lịch', 690000, 490000, 'Văn hoá',
    [['2026-12-09', 12, 690000], ['2026-12-11', 20, 690000], ['2026-12-14', 25, 690000]],
    [['Đà Nẵng – Hội An – Đà Nẵng', [['13:30', 'Đón khách tại khách sạn'], ['14:30', 'Thuyền thúng rừng dừa Bảy Mẫu'], ['17:00', 'Phố cổ Hội An'], ['19:00', 'Thả đèn hoa đăng'], ['21:00', 'Về Đà Nẵng']]]],
    ['Xe du lịch', 'Vé phố cổ, thuyền thúng', 'Bữa tối', 'Hướng dẫn viên'], ['Đồ uống'], { fresh: true }),
  mkTour('dalat-2n1d', 'Đà Lạt 2 ngày 1 đêm: săn mây Cầu Đất, đồi chè', 'dalat', 'song', 2, 'TP. Hồ Chí Minh', 'Xe giường nằm', 1690000, 1290000, 'Nghỉ dưỡng',
    [['2026-12-11', 4, 1690000], ['2026-12-18', 16, 1690000], ['2026-12-25', 2, 1890000]],
    [['TP. HCM – Đà Lạt', [['22:00', 'Xe rời TP. HCM'], ['05:00', 'Săn mây Cầu Đất'], ['14:00', 'Nhận phòng, chợ Đà Lạt']]], ['Đà Lạt – TP. HCM', [['08:00', 'Hồ Xuân Hương, ga Đà Lạt'], ['13:00', 'Xe về TP. HCM']]]],
    ['Xe giường nằm 2 chiều', '1 đêm khách sạn 3 sao', 'Vé tham quan'], ['Bữa tối tự túc']),
  mkTour('phuquoc-4n3d', 'Phú Quốc 4 ngày 3 đêm: Grand World, VinWonders, Safari', 'phuquoc', 'song', 4, 'Phú Quốc', 'Xe du lịch', 5490000, 3990000, 'Nghỉ dưỡng',
    [['2026-12-15', 10, 5490000], ['2026-12-22', 6, 5690000], ['2027-01-05', 20, 5290000]],
    [['Đón sân bay – Grand World', [['10:00', 'Đón sân bay'], ['18:00', 'Grand World, show Tinh hoa Việt Nam']]], ['VinWonders', [['09:00', 'Vui chơi cả ngày VinWonders']]], ['Safari – Nam đảo', [['08:30', 'Vinpearl Safari'], ['16:00', 'Sunset Town']]], ['Tiễn sân bay', [['10:00', 'Tự do mua sắm'], ['12:00', 'Tiễn sân bay']]]],
    ['3 đêm resort 4 sao', 'Vé VinWonders, Safari', 'Ăn sáng', 'Xe đưa đón'], ['Vé máy bay', 'Bữa trưa, tối']),
  mkTour('hanoi-battrang', 'Hà Nội 1 ngày: làng gốm Bát Tràng, phố đường tàu', 'hanoi', 'xanh', 1, 'Hà Nội', 'Xe du lịch', 750000, 490000, 'Văn hoá',
    [['2026-12-09', 2, 750000], ['2026-12-14', 16, 750000], ['2026-12-21', 24, 750000]],
    [['Một ngày ở Hà Nội', [['08:00', 'Đón khách tại phố cổ'], ['09:00', 'Làng gốm Bát Tràng, tự nặn gốm'], ['12:00', 'Ăn trưa'], ['15:00', 'Phố đường tàu, cà phê trứng'], ['17:00', 'Trả khách']]]],
    ['Xe du lịch', 'Vé, đất nặn gốm', 'Bữa trưa', 'Hướng dẫn viên'], ['Đồ uống'], { fresh: true }),
];

export const POSTS: Post[] = [
  { id: 'mua-lua-sapa', t: 'Mùa lúa chín Sa Pa: đi tháng nào, ở bản nào', d: 'sapa', cat: 'Mùa đẹp', date: '05/12/2026', min: 6, lead: 'Lúa ở Lao Chải, Tả Van chín vàng từ giữa tháng 9 đến đầu tháng 10. Đây là mấy điều nên biết trước khi đặt tour.' },
  { id: 'an-gi-hoian', t: 'Ăn gì ở Hội An ngoài cao lầu và bánh mì', d: 'hoian', cat: 'Ẩm thực', date: '02/12/2026', min: 5, lead: 'Cơm gà, bánh bao bánh vạc, chè bắp Cẩm Nam… và giờ nào quán mở để không đi hụt.' },
  { id: 'du-thuyen-halong', t: 'Chọn du thuyền Hạ Long: vịnh Hạ Long hay Lan Hạ?', d: 'halong', cat: 'Kinh nghiệm', date: '28/11/2026', min: 7, lead: 'Lan Hạ vắng hơn, nước trong hơn nhưng đi xa hơn. So sánh hai tuyến để chọn tour phù hợp.' },
  { id: 'phuquoc-mua-kho', t: 'Phú Quốc mùa khô: từ tháng 11 đến tháng 4', d: 'phuquoc', cat: 'Mùa đẹp', date: '24/11/2026', min: 4, lead: 'Biển êm, trời trong, đúng mùa lặn ngắm san hô ở Nam đảo.' }
];

/** [lượt xem, lượt lưu, giữ chỗ, hạng kỳ trước] cho [7 ngày, 30 ngày] */
export type Interest = [views: number, saves: number, bookings: number, prevRank: number];
export const INT: Record<string, [Interest, Interest]> = {
  'halong-2n1d': [[4820, 612, 38, 2], [18240, 2210, 141, 1]], 'sapa-3n2d': [[4410, 590, 31, 1], [17020, 2050, 122, 2]],
  'phuquoc-3n2d': [[3960, 540, 27, 5], [12880, 1630, 96, 4]], 'hoian-4n3d': [[3120, 402, 22, 3], [13410, 1580, 88, 3]],
  'dalat-3n2d': [[2870, 377, 19, 4], [10270, 1240, 71, 5]], 'hanoi-1n': [[2540, 210, 44, 8], [9110, 820, 152, 7]],
  'halong-1n': [[2410, 260, 29, 9], [6020, 610, 70, 9]], 'phuquoc-4n3d': [[2230, 351, 12, 6], [9650, 1290, 41, 6]],
  'sapa-2n1d': [[1980, 233, 17, 7], [7340, 820, 55, 8]], 'hoian-1n': [[1620, 140, 25, 12], [3880, 330, 58, 11]],
  'dalat-2n1d': [[1410, 188, 9, 10], [5120, 610, 33, 10]], 'hanoi-battrang': [[1180, 96, 14, 11], [2760, 210, 30, 12]],
};

export const TOUR_TYPES = [...new Set(TOURS.map((t) => t.type))];
