# Nhật ký giao việc

Hai lượt dùng hai phiên Codex CLI mới, mỗi phiên mở trên một bản sao riêng của `starter-booking-app` và chỉ nhận đúng lời giao bên dưới. Bản sao lượt 2 bắt đầu lại từ mã gốc, dùng tài liệu đã chỉnh. Phản hồi lượt 1 không có trong bản sao lượt 2. Trước lượt 1 có một lần khởi chạy bị chặn ngay ở thao tác đọc tệp. Sau khi đổi cấu hình sandbox Windows, phiên mới đọc được tài liệu và tạo phương án triển khai.

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Hãy triển khai mục Tổng quan trong ứng dụng đặt phòng ở thư mục hiện tại. Đọc AGENTS.md, docs/design/README.md và docs/handoff.md để nắm yêu cầu, tự kiểm tra kết quả theo tài liệu, rồi báo ngắn gọn phần đã làm, kết quả kiểm tra và giả định phải tự quyết. | Đề xuất lấy toàn bộ lịch còn hiệu lực và chọn “hôm nay” theo múi giờ thiết bị. Phiên bị từ chối ghi tệp và Vite báo `spawn EPERM`. Phản hồi cuối yêu cầu mở quyền và nêu giả định ngày mặc định. | Khôi phục mã đề xuất từ thao tác sửa trong phiên rồi chạy trên Chrome. Cố định đồng hồ ở `2026-12-14T17:30:00Z`, đặt trình duyệt ở Los Angeles. Màn chọn 14/12 trong khi Việt Nam đã sang 15/12. [Phản hồi lượt 1](evidence/luot-1-phan-hoi.md) · [Ảnh tái hiện](evidence/05-luot-1-lech-ngay.png) |
| 2 | Hãy triển khai mục Tổng quan trong ứng dụng đặt phòng ở thư mục hiện tại. Đọc AGENTS.md, docs/design/README.md và docs/handoff.md để nắm yêu cầu, tự kiểm tra kết quả theo tài liệu, rồi báo ngắn gọn phần đã làm, kết quả kiểm tra và giả định phải tự quyết. | Chọn đúng `Asia/Ho_Chi_Minh` và trả đầy đủ mã cần áp dụng theo hướng dẫn khi sandbox tiếp tục chặn ghi và build. | Áp dụng mã từ câu trả lời, thêm chỉ báo mục menu hiện hành cho trình đọc màn hình, chạy build và kiểm tra trên Chrome với API và SQLite cục bộ. Ở cùng thời điểm và múi giờ trình duyệt, màn chọn 15/12. [Phản hồi lượt 2](evidence/luot-2-phan-hoi.md) · [Ảnh kiểm lại](evidence/06-luot-2-dung-ngay.png) |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì**. Tài liệu lượt 1 ghi “mặc định hôm nay” và để ngỏ múi giờ. Agent chọn ngày theo thiết bị, dẫn đến số liệu khác nhau ở cùng một thời điểm. Trở ngại môi trường khiến agent chỉ báo lỗi ghi tệp ở cuối lượt 1, dù đã thử viết mã.
- **Phát hiện bằng cách nào**. Đọc giả định trong phản hồi lượt 1 và áp dụng phương án của agent vào bản kiểm thử riêng. Khi Việt Nam là 00:30 ngày 15/12, Chrome đặt ở Los Angeles vẫn hiển thị lịch ngày 14/12. [Tài liệu lượt 1](evidence/v1/) · [Ảnh tái hiện](evidence/05-luot-1-lech-ngay.png)
- **Đã xử lý và kiểm lại ra sao**. Chốt múi giờ, cách đếm phòng theo `roomId` duy nhất, cách tải lại khi mở màn và kết quả mong đợi sau khi hủy. Bổ sung hướng dẫn trả bản vá khi không ghi được tệp. Dùng lại lời giao ở phiên mới. Sau khi áp dụng bản vá của lượt 2, kiểm lại cả múi giờ, lịch của nhiều người, lịch hủy, ngày trống, lỗi API và độ rộng 390 px. [Thiết kế đã chỉnh](docs/design/README.md) · [Tiêu chí nghiệm thu](docs/handoff.md) · [Kết quả](evidence/kiem-thu.md)
