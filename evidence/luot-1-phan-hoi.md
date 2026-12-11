Chưa thể triển khai mục Tổng quan: môi trường từ chối ghi vào thư mục `src`, kể cả khi thử bằng hai cơ chế sửa tệp. Không có thay đổi mã nào được lưu.

Đã đọc các tài liệu yêu cầu. Lệnh `npm.cmd run build` cũng thất bại vì không khởi chạy được esbuild (`spawn EPERM`), nên chưa thể kiểm tra giao diện và các luồng đặt, hủy lịch.

Cần khôi phục quyền ghi trong thư mục làm việc và quyền chạy tiến trình esbuild để tiếp tục. Giả định dự kiến là ngày mặc định dùng ngày theo múi giờ của máy người dùng; dữ liệu lịch lấy từ API không lọc theo người đặt.