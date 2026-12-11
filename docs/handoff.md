# Bàn giao màn Tổng quan

## Chạy ứng dụng

Dùng Node.js từ 22.13. Chạy `npm.cmd ci` (hoặc `npm ci` trên macOS/Linux). Mở hai terminal rồi chạy `npm.cmd run server` và `npm.cmd run dev`. Web ở http://localhost:5190, Vite chuyển tiếp `/api` sang cổng 5191.

- Điều hướng ở `src/main.jsx`, các màn ở `src/`, CSS chung ở `src/styles.css`.
- `GET /api/rooms` trả danh sách phòng. `GET /api/bookings` trả lịch đang hiệu lực, đã lọc `cancelled_at IS NULL` trên SQLite. Dùng toàn bộ lịch, gồm cả người đặt khác Nam.
- Trường lịch gồm `id`, `roomId`, `roomName`, `title`, `date`, `startTime`, `endTime`. Lịch ngày khác không tính vào chỉ số của ngày đang xem.
- Kiểm tra mở được màn từ menu, đổi ngày, một ngày có lịch, một ngày trống, hủy lịch rồi xem lại. Đối chiếu với API và chạy `npm.cmd run build`.

## Tiêu chí kiểm tra

1. Với SQLite mới, ngày `2026-12-14` có 3 phòng, 2 lịch và 2 phòng có lịch. Danh sách gồm lịch của Nam và Hà theo giờ tăng dần.
2. Thêm một lịch cùng phòng nhưng khác giờ trong ngày này. Hai chỉ số lịch và phòng có lịch lần lượt là 3 và 2. Hủy lịch vừa thêm bằng Lịch của tôi, mở lại Tổng quan và chọn lại ngày 14/12. Phải còn 2 lịch, 2 phòng có lịch. Đối chiếu với `GET /api/bookings` hoặc đếm các dòng có `cancelled_at` bằng `null` trong kết quả `npm.cmd run show:bookings`.
3. Với dữ liệu mẫu, ngày `2026-12-16` hiện 3 phòng, 0 lịch, 0 phòng có lịch và thông báo ngày trống. Nếu API phòng hoặc lịch lỗi, hiện báo lỗi và ẩn chỉ số.
4. Đối chiếu ví dụ múi giờ trong tài liệu thiết kế. Giữ các màn cũ truy cập được và kiểm tra menu cùng ô chọn ngày ở chiều rộng 390 px.
5. Khi môi trường chặn tiến trình con của Vite, ghi rõ lỗi build và bàn giao mã để người giao chạy build và Chrome ở môi trường có quyền. Dùng cơ sở dữ liệu cục bộ riêng khi tạo/hủy lịch kiểm thử.
