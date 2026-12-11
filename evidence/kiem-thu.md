# Kết quả kiểm thử trên Chrome và SQLite

- PASS `npm.cmd run build` trên Node.js 22.18.0.
- PASS Lịch hủy qua API không còn trong GET /api/bookings.
- PASS Phòng họp vẫn là mặc định. Lúc 00:30 tại Việt Nam và 09:30 hôm trước ở Los Angeles, Tổng quan chọn ngày 15/12.
- PASS Ngày 14/12 có 3 lịch ở 2 trong 3 phòng. Có lịch của Hà, lịch đã hủy vắng mặt và thứ tự đúng.
- PASS Hủy qua giao diện giảm từ 3 xuống 2 lịch, vẫn 2 phòng có lịch. Đối chiếu SQLite xác nhận bản ghi có cancelled_at.
- PASS Ngày trống có chỉ số 3/0/0 và nội dung dành cho ngày trống. Màn 390 px không cuộn ngang.
- PASS Có thông báo khi đang tải và khi API trả 503. Không hiển thị số liệu thiếu dưới dạng số 0.
