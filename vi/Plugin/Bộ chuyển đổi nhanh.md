---
permalink: plugins/quick-switcher
description: Quick switcher là plugin cốt lõi cho phép bạn tìm kiếm và mở ghi chú chỉ bằng bàn phím.
aliases:
  - Plugin/Quick switcher
---
Trình chuyển nhanh là một [[Plugin cốt lõi|plugin cốt lõi]] cho phép bạn tìm kiếm và mở ghi chú chỉ bằng bàn phím.

## Mở trình chuyển nhanh

Có nhiều cách để mở trình chuyển nhanh khi nó đã được kích hoạt:
- Nhấn `Ctrl+O` (hoặc `Cmd+O` trên macOS) để mở trình chuyển nhanh;
- Trên máy tính, chọn **File** → **Open Quickly...** trong menu ứng dụng;
- Trên điện thoại, khi bạn không đang chỉnh sửa ghi chú, chọn ![[lucide-search.svg#icon]] trong [[Điều hướng#Thanh điều hướng|thanh điều hướng]].

## Mở ghi chú bằng trình chuyển nhanh

1. [[#Mở trình chuyển nhanh]].
2. Nhập để tìm kiếm ghi chú theo tên hoặc bí danh.
3. Điều hướng đến ghi chú bằng các phím mũi tên.
4. Nhấn `Enter` để mở ghi chú đã chọn.

> [!info] Khớp mờ
> Gợi ý tệp khớp các chữ cái theo thứ tự, ngay cả khi bạn bỏ qua một số chữ. Ví dụ, `dn` có thể khớp với `Daily notes`.

Nếu văn bản không khớp với bất kỳ ghi chú nào, bạn có thể nhấn `Enter` để tạo ghi chú với tên đó. Ngay cả khi văn bản khớp với một hoặc nhiều ghi chú tương tự, bạn vẫn có thể tạo ghi chú với tên chính xác đó bằng cách nhấn `Shift+Enter`.

Bạn có thể mở ghi chú đã chọn trong thẻ mới bằng cách nhấn `Ctrl+Enter` (hoặc `Cmd+Enter` trên macOS).

> [!tip] Chuyển đổi giữa hai ghi chú
> Nếu từ khóa tìm kiếm trống, trình chuyển nhanh sẽ hiển thị các ghi chú gần đây nhất. Chuyển đổi giữa hai ghi chú bằng cách mở trình chuyển nhanh, nhấn phím mũi tên `Xuống`, rồi nhấn `Enter`.


> [!info] Tệp bị loại trừ
> Các tệp khớp với mẫu [[Cài đặt#Tệp bị loại trừ|Tệp bị loại trừ]] của bạn sẽ bị giảm mức ưu tiên trong kết quả trình chuyển nhanh.

## Tìm kiếm menu của tệp

Bạn có thể thực hiện một thao tác trên tệp, chẳng hạn như đổi tên hoặc di chuyển, mà không cần mở tệp trước.

1. [[#Mở trình chuyển nhanh]] và tìm tệp.
2. Nhấn phím mũi tên `Phải` để tìm kiếm trong menu của tệp. Trên iPhone với [[Ứng dụng di động#Native interface|giao diện hệ thống]], vuốt sang trái trên tệp.
3. Nhập để tìm thao tác, sau đó chọn hoặc nhấn `Enter`.

Để tìm kiếm menu của tệp đang hoạt động, chạy lệnh **Quick switcher: Search current file menu** từ [[Khay lệnh|bảng lệnh]].
