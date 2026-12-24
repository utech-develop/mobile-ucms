# Hướng dẫn code app Unou Du lịch

App React Native (Expo SDK 58, Expo Router, TypeScript) dựng lại mockup điện thoại Unou.

## Nguồn chuẩn

- `docs/mockup/app.js.txt`: mã mockup (nội dung chữ, dữ liệu, hành vi). **Chữ tiếng Việt chép nguyên văn.**
- `docs/mockup/app.css.txt`: CSS. Phần cuối (từ "Ứng dụng điện thoại") là bản điện thoại và đè lên phần trước.
- `docs/mockup/screens/*.png`: ảnh từng màn 390x844.

Mockup viết theo kiểu ghi đè dần (`home`, `list`, `detail`, `mapPage`, `render`... được gán lại nhiều lần). Bản cuối cùng mới là bản đang dùng.

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `src/app` | Màn hình, mỗi file là một đường dẫn. Giữ mỏng, phần lớn tách sang `src/features/<nhóm>` |
| `src/ui` | Thành phần dùng chung, nhập từ `@/ui` |
| `src/data` | Dữ liệu mẫu |
| `src/store/app.ts` | Trạng thái và hành động |
| `src/store/selectors.ts` | Phép tính trên trạng thái |
| `src/lib/format.ts` | Tiền, ngày, số điện thoại, bỏ dấu |
| `src/art` | Hình SVG |

## Quy tắc

1. Chữ dùng `<T>`, không dùng `<Text>` gốc. Màu lấy từ `C`. Biểu tượng dùng `<Icon>`.
2. Mọi màn bọc bằng `<Screen title=...>`; màn gốc của tab truyền thêm `root`.
3. `useApp((s) => s.x)` phải trả về giá trị có sẵn trong state. Không trả về mảng hay đối tượng mới, sẽ lặp vô hạn.
4. Chuyển màn bằng `useRouter()` của `expo-router`. Tab dùng `router.navigate`, màn con dùng `router.push`.
5. Bấm được thì cao tối thiểu 44 (chip 38), có `accessibilityRole` và nhãn.
6. Không dùng API chỉ có trên web (`window`, `document`, `localStorage`) nếu chưa chặn bằng `Platform.OS === 'web'`.
7. Bỏ các câu chỉ đúng với trang web hoặc mockup, ví dụ "bấm chuột phải", "cài đặt trình duyệt". Giữ ghi chú dữ liệu mẫu.
8. Trạng thái form là `useState` trong màn. Lỗi hiện ngay dưới ô nhập và giữ nguyên chữ đã gõ.

## Bảng đường dẫn

| Mockup | App |
|---|---|
| `#trang-chu` `#tour` `#ban-do` `#ban-be` `#toi` | `/` `/tour` `/ban-do` `/ban-be` `/toi` |
| `#tour-<id>` `#dd-<id>` `#dn-<id>` `#bai-<id>` `#bb-<id>` `#bc-<id>` | `/tour/<id>` `/dd/<id>` `/dn/<id>` `/bai/<id>` `/bb/<id>` `/bc/<id>` |
| Bảng "Tour đã lưu" | `/da-luu` |
| Còn lại | cùng tên, ví dụ `/nhan-vat` |

`/dang-nhap` nhận tham số `ret` là đường dẫn quay lại. Dùng `loginHref('/ban-be')`.
