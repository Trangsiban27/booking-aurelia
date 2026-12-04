# Quy tắc tái sử dụng component

## Bắt buộc tìm kiếm trước khi viết mới

Trước khi tạo bất kỳ component mới nào, phải thực hiện các bước sau theo thứ tự:

1. **Tìm trong dự án:** kiểm tra `src/components`, đặc biệt là `src/components/ui`, cùng các component, hook và tiện ích liên quan. Dùng `rg` để tìm cả định nghĩa và nơi đang sử dụng nhằm hiểu đúng API và cách tích hợp.
2. **Kiểm tra thư viện đã có:** đọc `package.json` và tìm component phù hợp trong các dependency hiện tại. Với UI, ưu tiên component shadcn/ui đã cài; nếu chưa có trong dự án, kiểm tra registry và tài liệu chính thức của shadcn/ui trước khi tự viết.
3. **Tìm giải pháp mã nguồn mở:** tìm trên tài liệu chính thức, registry hoặc repository của các thư viện liên quan. Đọc API và ví dụ thực tế để đánh giá khả năng đáp ứng yêu cầu; không chỉ dựa vào tên package hay đoạn mô tả trong kết quả tìm kiếm.
4. **Chọn cách triển khai:** tái sử dụng trực tiếp, tùy chỉnh hoặc kết hợp các component có sẵn trước. Chỉ viết từ đầu khi những lựa chọn đã kiểm tra không đáp ứng yêu cầu hoặc có chi phí tích hợp lớn hơn giải pháp tự viết.

Không được bỏ qua bước tìm kiếm chỉ vì component có vẻ đơn giản hoặc muốn kiểm soát toàn bộ giao diện.

## Tiêu chí lựa chọn

- Phù hợp với Next.js, React, TypeScript và Tailwind CSS đang dùng trong dự án; kiểm tra yêu cầu Client Component, SSR và hydration khi có liên quan.
- Đáp ứng hành vi, khả năng truy cập, tương tác bàn phím và cách quản lý state/validation của dự án.
- Có giấy phép phù hợp và tình trạng bảo trì rõ ràng; xem tài liệu, phiên bản và các lỗi liên quan trước khi chọn.
- Ưu tiên dependency hiện có. Không thêm một thư viện lớn khi component hiện tại hoặc tính năng nền tảng đã giải quyết đầy đủ yêu cầu.
- Giữ thiết kế của dự án bằng API, variant hoặc class tùy chỉnh. Việc giao diện mặc định khác thiết kế chưa đủ để quyết định viết lại từ đầu.

## Trước khi quyết định viết từ đầu

Nêu ngắn gọn trong cập nhật công việc:

- Những component/thư viện đã kiểm tra, kèm đường dẫn file hoặc liên kết nguồn.
- Lý do cụ thể các lựa chọn đó chưa đáp ứng yêu cầu.
- Phần cần tự viết và cách tận dụng các primitive có sẵn cho phần còn lại.

Nếu không thể tìm kiếm hoặc truy cập nguồn, phải nói rõ giới hạn đó; không khẳng định rằng không có giải pháp phù hợp khi chưa kiểm tra.

## Sau khi tích hợp

Kiểm tra hành vi thực tế liên quan đến thay đổi, chẳng hạn click, focus, bàn phím, validation, trạng thái disabled và đồng bộ state. Không xem việc giao diện hiển thị đúng là bằng chứng component đã hoạt động đúng.
