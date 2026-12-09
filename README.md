# Cú Học Giỏi

Ứng dụng luyện tập **Toán, Tiếng Việt, Tiếng Anh lớp 1–5** cho học sinh tiểu học, chủ đề bám theo chương trình
bộ sách Kết nối tri thức với cuộc sống và Tiếng Anh Global Success.

- **Dùng trên web:** https://future-edu-vn.github.io/bevuihoc/ (mở trên iPad/điện thoại → Thêm vào Màn hình chính)
- **Android:** tải tệp `.apk` ở mục [Releases](https://github.com/future-edu-vn/bevuihoc/releases)
- 4 trò chơi vận động (câu cá, bắn bóng bay, đập chuột chũi, đua xe) dùng chung kho câu hỏi của từng bài.
- Miễn phí, không quảng cáo, không tài khoản, chạy được khi mất mạng.
- Trước đây có tên “Bé Vui Học”; đổi tên ngày 09/12/2026 để tránh trùng với sản phẩm khác.
- **Hướng dẫn cài đặt, cài giọng đọc, chuyển máy:** [HUONG-DAN.md](HUONG-DAN.md)

## Quyền riêng tư
Ứng dụng không thu thập và không gửi đi bất kỳ dữ liệu nào. Tên của con, sao, nhãn dán và tiến độ chỉ lưu trên thiết bị.

## Báo lỗi, góp ý
Email: sondn3105@gmail.com (kèm ảnh chụp màn hình câu hỏi bị sai).

## Cấu trúc
| Tệp | Vai trò |
|---|---|
| `index.html` | Toàn bộ ứng dụng (một tệp HTML, dữ liệu nhúng) |
| `sw.js`, `manifest.json` | Chạy offline, cài lên màn hình chính |
| `android-app/` | Đóng gói APK bằng Capacitor; `tts-shim.js` dùng bộ đọc tiếng của Android |
| `.github/workflows/apk.yml` | Tự build APK trên GitHub Actions, ký bằng khóa trong Secrets, đăng lên Releases |

## Giấy phép
Mã nguồn: MIT (`LICENSE`). Nội dung: CC BY-NC 4.0 (`LICENSE-CONTENT.md`).
Không phải sản phẩm của Nhà xuất bản Giáo dục Việt Nam.

Người phát triển: Đặng Ngọc Sơn.
