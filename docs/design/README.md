# Thiết kế màn Tổng quan

Thêm mục **Tổng quan** theo menu [mockup tham chiếu](mockup-tham-chieu.png). Giữ Phòng họp là màn mặc định. Tổng quan cho phép xem lịch theo ngày, mặc định hôm nay, và cho biết ngày đang xem.

| Nội dung | Lý do |
|---|---|
| Tổng số phòng | Biết quy mô phòng có thể đặt. |
| Lịch đặt trong ngày | Biết khối lượng lịch của ngày đang xem. |
| Phòng có lịch | Biết số phòng đã có lượt đặt trong ngày. |
| Danh sách khung giờ | Thấy cuộc họp nào dùng phòng nào, giờ nào. |

Danh sách hiện tên cuộc họp, phòng, giờ bắt đầu và giờ kết thúc. Sắp theo giờ bắt đầu. Hiện thông báo riêng khi đang tải, không có lịch hoặc API lỗi. Dùng tông màu và thành phần hiện có, để các thẻ xếp dọc trên màn hẹp. Phần ảnh mockup dùng để xác định mục điều hướng.

## Quy tắc hiển thị

- Đặt mục Tổng quan sau Lịch của tôi. Khi mở màn, mặc định lấy ngày theo `Asia/Ho_Chi_Minh` rồi cho đổi ngày bằng ô chọn ngày. Ghi chú múi giờ gần ô chọn. Ví dụ `2026-12-14T17:30:00Z` phải chọn `2026-12-15` dù trình duyệt ở Los Angeles.
- **Tổng số phòng** là số bản ghi từ API phòng. **Lịch đặt trong ngày** là số bản ghi còn hiệu lực có `booking.date` bằng ngày chọn, kể cả lịch đã qua trong ngày đó. **Phòng có lịch** là số `roomId` khác nhau trong tập lịch đã lọc. Hai lịch của cùng một phòng chỉ tính một phòng.
- Dùng nhãn **Ngày đang xem**, **Tổng số phòng**, **Lịch đặt trong ngày**, **Phòng có lịch** và **Danh sách khung giờ**. Nếu người dùng xóa ngày, dùng lại mặc định hôm nay. Nếu cùng giờ bắt đầu, xếp theo mã lịch tăng dần.
- Mở lại Tổng quan sau khi đặt, đổi giờ hoặc hủy thì tải lại dữ liệu. Khi API lỗi, báo lỗi và ẩn chỉ số. Ngày trống hợp lệ vẫn hiện tổng số phòng và hai chỉ số lịch bằng 0.
