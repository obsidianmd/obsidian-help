---
permalink: share-sheet
description: Lưu nội dung từ các trang web và ứng dụng khác vào kho lưu trữ Obsidian của bạn bằng cách sử dụng Bảng chia sẻ.
---
Bảng chia sẻ của Obsidian cho phép bạn ghi lại nội dung từ các trang web. Nó cũng hoạt động với các ứng dụng như YouTube và các mạng xã hội khác.

## iOS

> [!note]
> - Bảng chia sẻ gốc có sẵn trên iOS và iPadOS 18 trở lên.
> - Các tính năng Bảng chia sẻ được mô tả trong phần này yêu cầu Obsidian 1.13.0 hoặc mới hơn.

Sử dụng Bảng chia sẻ để nhanh chóng gửi nội dung từ ứng dụng khác sang Obsidian:

1. Trong ứng dụng khác, nhấn nút **Chia sẻ**.
2. Chọn **Obsidian**.
3. Chọn một Vị trí.
4. Xem lại hoặc chỉnh sửa nội dung đã ghi lại.
5. Nhấn **Lưu**.

![[ios-share-sheet-extension.png#phone|300]]

### Vị trí

Vị trí cho phép bạn quyết định nội dung được chia sẻ sẽ đi đâu trước khi bạn lưu.

Vị trí có thể ghi lại vào:

- **Ghi chú mới** — Tạo ghi chú mới trong kho hoặc thư mục.
- **Ghi chú hằng ngày** — Thêm vào cuối hoặc đầu ghi chú hằng ngày hôm nay.
- **Ghi chú đã đánh dấu trang** — Thêm vào cuối hoặc đầu ghi chú đã đánh dấu trang.
- **Ghi chú** — Chọn một ghi chú hiện có trong kho của bạn.
- **Dấu trang mới** — Lưu URL được chia sẻ vào dấu trang Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Tùy chỉnh vị trí

Bạn có thể tạo Vị trí cho các quy trình làm việc phổ biến, chẳng hạn như lưu bài viết vào hộp thư đến, thêm trích dẫn vào ghi chú hằng ngày, hoặc thêm liên kết vào dấu trang.

Để tùy chỉnh Vị trí:

1. Mở Obsidian từ Bảng chia sẻ iOS.
2. Nhấn vào Vị trí hiện tại trên thanh công cụ.
3. Nhấn nút **+** để tạo Vị trí mới, hoặc chọn Vị trí hiện có để chỉnh sửa.
4. Chọn kho, hành vi và các cài đặt tùy chọn.

Tùy thuộc vào loại `Hành vi`, bạn có thể cấu hình các tùy chọn như:

- Thư mục
- Mẫu
- Nhóm đánh dấu
- Vị trí thêm vào cuối hoặc đầu
- Liệu liên kết được chia sẻ có ghi lại **Toàn bộ văn bản** hay chỉ **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Sử dụng mẫu khi chia sẻ

Bạn có thể sử dụng mẫu khi chia sẻ nội dung từ Bảng chia sẻ. Mẫu cho phép bạn định dạng nội dung web đã ghi lại với các chi tiết như tiêu đề trang, tác giả, trang web nguồn và ngày xuất bản.

Để thiết lập Vị trí với mẫu:

1. Mở Obsidian từ Bảng chia sẻ iOS.
2. Nhấn vào Vị trí hiện tại trên thanh công cụ.
3. Nhấn nút **+** để tạo Vị trí mới.
4. Nhập tên cho Vị trí.
5. Chọn một kho.
6. Đặt **Hành vi** thành **Ghi chú mới**.
7. Trong phần **Tùy chọn**, nhấn **Mẫu**.
8. Chọn một ghi chú từ kho của bạn để sử dụng làm mẫu.
9. Nhấn **Lưu** để lưu Vị trí.

![[ios-share-sheet-set-template.png#phone|300]]

Khi bạn chia sẻ liên kết bằng Vị trí này, Obsidian áp dụng mẫu trước, sau đó thêm nội dung được chia sẻ.

Các placeholder mẫu được hỗ trợ:

| Placeholder | Mô tả |
| --- | --- |
| `{{author}}` | Tác giả của bài viết |
| `{{description}}` | Mô tả hoặc tóm tắt bài viết |
| `{{domain}}` | Tên miền của trang web |
| `{{favicon}}` | URL của favicon trang web |
| `{{image}}` | URL của hình ảnh chính bài viết |
| `{{published}}` | Ngày xuất bản bài viết, sử dụng định dạng ngày mặc định |
| `{{published: YYYY-MM-DD}}` | Ngày xuất bản sử dụng định dạng ngày tùy chỉnh |
| `{{site}}` | Tên của trang web |
| `{{title}}` | Tiêu đề của bài viết |
| `{{url}}` | URL bài viết |
| `{{wordCount}}` | Tổng số từ trong nội dung đã trích xuất |

Bạn cũng có thể sử dụng các placeholder ngày và giờ mẫu tiêu chuẩn:

| Placeholder | Mô tả |
| --- | --- |
| `{{date}}` | Ngày hiện tại |
| `{{date: YYYY-MM-DD}}` | Ngày hiện tại sử dụng định dạng tùy chỉnh |
| `{{time}}` | Thời gian hiện tại |
| `{{time: HH:mm}}` | Thời gian hiện tại sử dụng định dạng tùy chỉnh |
