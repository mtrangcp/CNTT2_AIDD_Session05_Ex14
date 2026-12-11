# Bàn giao màn Tổng quan

## Chạy ứng dụng

Dùng Node.js từ 22.13. Chạy `npm.cmd ci` (hoặc `npm ci` trên macOS/Linux). Mở hai terminal rồi chạy `npm.cmd run server` và `npm.cmd run dev`. Web ở http://localhost:5190, Vite chuyển tiếp `/api` sang cổng 5191.

- Điều hướng ở `src/main.jsx`, các màn ở `src/`, CSS chung ở `src/styles.css`.
- `GET /api/rooms` trả danh sách phòng. `GET /api/bookings` trả lịch đang hiệu lực, đã lọc `cancelled_at IS NULL` trên SQLite. Dùng toàn bộ lịch, gồm cả người đặt khác Nam.
- Trường lịch gồm `id`, `roomId`, `roomName`, `title`, `date`, `startTime`, `endTime`. Lịch ngày khác không tính vào chỉ số của ngày đang xem.
- Kiểm tra mở được màn từ menu, đổi ngày, một ngày có lịch, một ngày trống, hủy lịch rồi xem lại. Đối chiếu với API và chạy `npm.cmd run build`.
