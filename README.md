# Bài 14 · Bộ khởi động cho thành viên mới

Ứng dụng đặt phòng có mục **Tổng quan** để xem số phòng, số lịch còn hiệu lực, số phòng có lịch và các khung giờ của ngày chọn. Màn lấy dữ liệu từ API kết nối SQLite và dùng giờ Việt Nam để xác định ngày mặc định.

## Chạy ứng dụng

Cần Node.js từ 22.13. Mở terminal trong thư mục này và chạy `npm.cmd ci` trên PowerShell hoặc `npm ci` trên macOS/Linux. Sau đó chạy hai lệnh sau ở hai terminal riêng (đổi `npm` thành `npm.cmd` nếu dùng PowerShell):

```sh
npm run server
npm run dev
```

Mở <http://localhost:5190> và bấm **Tổng quan**. Nếu dùng cơ sở dữ liệu mới, chọn **14/12/2026** để xem lịch có sẵn. Cơ sở dữ liệu cục bộ được tạo khi API khởi động.

## Tài liệu bàn giao

- [Quy ước làm việc](AGENTS.md), [thiết kế và lý do chọn chỉ số](docs/design/README.md), [hướng dẫn bàn giao và nghiệm thu](docs/handoff.md).
- [Lời giao mẫu](docs/loi-giao-mau.md) dùng làm tin nhắn đầu tiên trong một hội thoại mới.
- [Nhật ký giao việc](ai-log.md) ghi kết quả của hai lượt và những gì đã chỉnh.
- [Minh chứng](evidence/README.md) gồm ảnh giao diện, phản hồi của hai phiên và kết quả kiểm thử.
