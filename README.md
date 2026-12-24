# Unou Du lịch – app điện thoại

App React Native cho khách du lịch: tìm và giữ chỗ tour, tô bản đồ 34 tỉnh, check-in địa danh, nhân vật với trang phục vùng miền, bạn bè, trắc nghiệm, bình chọn nhóm, tổng kết năm. Dựng theo mockup trong `docs/mockup`.

Công nghệ: Expo SDK 58, Expo Router, TypeScript, react-native-svg. Trạng thái lưu trên máy bằng AsyncStorage.

## Chạy thử

Cần Node 22 trở lên.

```bash
npm install
npx expo start
```

- **Điện thoại thật:** cài Expo Go, quét mã QR hiện trong cửa sổ lệnh (điện thoại và máy tính chung mạng).
- **Trình duyệt:** bấm `w`. Bản web chỉ để xem nhanh, nên thu cửa sổ còn khoảng 390 px.
- **Máy ảo Android:** bấm `a` (cần Android Studio).

## Tài khoản và dữ liệu thử

| Việc | Dùng |
|---|---|
| Đăng nhập bằng số điện thoại | Số bất kỳ dạng `0xxxxxxxxx`, mã OTP `123456` |
| Xem đơn mẫu | Mã `UNU-261205-0417`, số `0912345678` |
| Kết bạn | Mã `UNOU-LAN26` |
| Check-in không cần đi | Tab Check-in, mục "Check-in địa danh", mở "Thử không cần GPS" |

## Phần đang là mô phỏng

Tour, giá, công ty, bạn bè, bảng xếp hạng là dữ liệu mẫu trong `src/data`. Đăng nhập SMS, Google, Facebook, Zalo và gửi yêu cầu giữ chỗ chưa gọi máy chủ. "Hôm nay" của lịch khởi hành cố định ở 08/12/2026 (`NOW` trong `src/lib/format.ts`) để dữ liệu mẫu không hết hạn.

Khi có API, điểm thay thế là `src/data` (nguồn đọc) và các hành động trong `src/store/app.ts` (`signIn`, `createBooking`, `savePoll`...).

## Kiểm tra trước khi giao

```bash
npm run typecheck
npm run lint
```

Quy tắc code và bảng đường dẫn: [docs/HUONG-DAN-CODE.md](docs/HUONG-DAN-CODE.md).
