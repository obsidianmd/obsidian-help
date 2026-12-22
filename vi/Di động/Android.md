---
permalink: android
aliases:
  - Obsidian cho Android
---
Ứng dụng di động Obsidian cho Android mang khả năng ghi chú mạnh mẽ đến thiết bị Android của bạn. Bạn có thể tải xuống từ [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) hoặc dưới dạng [tệp APK](https://obsidian.md/download).
Ứng dụng hỗ trợ Android phiên bản 6.0 trở lên.

Trang này đề cập đến các tính năng dành riêng cho Android bao gồm widget, ô Cài đặt nhanh và lối tắt.

## Đồng bộ hóa

Để đồng bộ hóa ghi chú của bạn với Obsidian trên Android, xem [[Đồng bộ hóa ghi chú giữa các thiết bị]].

## Vị trí kho

Khi bạn khởi chạy Obsidian trên Android, bạn sẽ được yêu cầu chọn nơi lưu trữ dữ liệu kho của bạn. Bạn có thể chọn **bộ nhớ thiết bị** (được đề xuất) hoặc **bộ nhớ ứng dụng**.

### Bộ nhớ thiết bị

Với tùy chọn **bộ nhớ thiết bị**, dữ liệu của bạn được lưu trữ tại vị trí chia sẻ trên thiết bị. Điều này cho phép kho Obsidian của bạn được truy cập bởi các ứng dụng và dịch vụ khác, chẳng hạn như các công cụ [[Đồng bộ hóa ghi chú giữa các thiết bị|đồng bộ hóa]] của bên thứ ba.

Đây là tùy chọn được đề xuất vì nó tương thích tốt hơn với các công cụ đồng bộ hóa và đảm bảo dữ liệu của bạn được giữ lại ngay cả khi bạn gỡ cài đặt ứng dụng. Tuy nhiên, tùy chọn này yêu cầu quyền bổ sung để truy cập các tệp trên thiết bị của bạn.

Do hạn chế của Android, Obsidian sẽ yêu cầu quyền truy cập "Tất cả tệp" để hoạt động ổn định. Google khuyến nghị điều này cho các ứng dụng như Obsidian được coi là "ứng dụng quản lý tài liệu". [Tìm hiểu thêm](https://developer.android.com/training/data-storage/manage-all-files).

Ứng dụng chỉ sử dụng quyền này để giúp bạn truy cập dữ liệu trên thiết bị của mình. Dữ liệu của bạn không bao giờ được chúng tôi truy cập. Để tìm hiểu thêm về cách chúng tôi bảo vệ dữ liệu và đảm bảo quyền riêng tư của bạn, hãy truy cập [trang Bảo mật](https://obsidian.md/security) của chúng tôi.

### Bộ nhớ ứng dụng

Với tùy chọn **bộ nhớ ứng dụng**, dữ liệu của bạn được lưu trữ trong bộ nhớ riêng tư của ứng dụng Obsidian. Điều này giữ dữ liệu của bạn cách ly khỏi các ứng dụng khác để tăng cường quyền riêng tư.

Đây là tùy chọn tốt nếu bạn không sử dụng bất kỳ công cụ đồng bộ hóa bên ngoài nào và muốn cách ly dữ liệu ghi chú ở cấp ứng dụng chặt chẽ hơn.

Với tùy chọn này, bạn có thể sử dụng [[Giới thiệu về Obsidian Sync|Obsidian Sync]] và các plugin đồng bộ hóa bên thứ ba có sẵn thông qua [[Phần mở rộng từ cộng đồng]], nhưng bạn không thể sử dụng các công cụ như Syncthing phụ thuộc vào bộ nhớ chia sẻ.

> [!warning] Gỡ cài đặt Obsidian sẽ xóa ghi chú cục bộ của bạn nếu bạn đang sử dụng bộ nhớ ứng dụng
> Nếu bạn sử dụng tùy chọn **Bộ nhớ ứng dụng**, dữ liệu kho cục bộ của bạn sẽ bị xóa nếu bạn gỡ cài đặt ứng dụng. Dữ liệu kho Obsidian của bạn trên các thiết bị khác sẽ không bị xóa.

## Widget

Obsidian cho Android cung cấp nhiều tùy chọn widget để truy cập nhanh kho và ghi chú của bạn từ màn hình chính. Các widget có sẵn bao gồm:

- **Xem ghi chú** — Hiển thị ghi chú và nội dung của nó trên màn hình chính. Widget hiển thị định dạng Markdown thông dụng, ẩn siêu dữ liệu đầu tệp và giới hạn ở 500 dòng. Nhấn vào widget để mở ghi chú đã chọn.
- **Ghi chú mới** — Tạo ghi chú mới trong kho.
- **Ghi chú hằng ngày** — Mở ghi chú hằng ngày hôm nay.
- **Tìm kiếm** — Mở tìm kiếm trong kho.
- **Mở Obsidian** — Khởi chạy ứng dụng Obsidian.

### Thêm widget

1. Chạm và giữ vùng trống trên màn hình chính.
2. Chọn **Widget**.
3. Tìm Obsidian, sau đó chọn widget bạn muốn thêm.

> [!note] Ghi chú
> Widget của Obsidian có thể thay đổi kích thước và mặc định là 2x1. Để thay đổi kích thước widget, chạm và giữ nó, sau đó kéo các tay cầm thay đổi kích thước.

Bạn có thể thêm nhiều widget cùng loại để mở các ghi chú khác nhau hoặc chạy các tìm kiếm khác nhau.

### Tùy chỉnh widget

Để cấu hình widget, chạm và giữ nó trên màn hình chính, sau đó chọn **Chỉnh sửa** hoặc **Cấu hình**.

> [!note] Ghi chú
> Khi chọn kho, hãy chọn một kho từ danh sách, hoặc chọn **Kho đang mở hiện tại** để sử dụng bất kỳ kho nào đang mở khi bạn sử dụng widget.
>
> **Kho đang mở hiện tại** có sẵn cho các widget Ghi chú mới, Ghi chú hằng ngày và Tìm kiếm.
>
> ![[android-currently-open-vault-selection.png|400]]

Tùy chọn cấu hình widget **Xem ghi chú**:

![[android-view-note-configuration.png|400]]

Tùy chọn cấu hình widget **Ghi chú mới**:

![[android-new-note-configuration.png|400]]

Tùy chọn cấu hình widget **Ghi chú hằng ngày**:

![[android-daily-note-configuration.png|400]]

Tùy chọn cấu hình widget **Tìm kiếm**:

![[android-search-configuration.png|400]]

> [!note] Nâng cấp từ phiên bản trước
> Các widget được tạo trong phiên bản trước có thể hiển thị **Nhấn để mở Obsidian một lần để cập nhật**. Mở Obsidian để hoàn tất việc cập nhật chúng.

## Ô Cài đặt nhanh

Yêu cầu Android 7.0 trở lên.

Thêm ô Cài đặt nhanh Obsidian để truy cập nhanh ứng dụng từ thanh thông báo.

- **Mở ghi chú** — Mở một ghi chú cụ thể.
- **Ghi chú mới** — Tạo ghi chú mới.
- **Ghi chú hằng ngày** — Mở ghi chú hằng ngày hôm nay.
- **Tìm kiếm** — Mở tìm kiếm.
- **Mở Obsidian** — Khởi chạy ứng dụng Obsidian.

> [!note] Ghi chú
> Bạn chỉ có thể thêm một ô Cài đặt nhanh cho mỗi loại.

Các ô sử dụng cùng tùy chọn với widget tương ứng. Ô **Mở ghi chú** bao gồm **Kho**, **Ghi chú** và **Mở trong**, nhưng không có các tùy chọn hiển thị Xem ghi chú.

### Thêm ô

1. Mở thanh thông báo, thường bằng cách vuốt xuống từ thanh trạng thái. Bạn có thể cần vuốt thêm một lần nữa để xem thêm tùy chọn.
2. Chọn **Chỉnh sửa** trong các ô Cài đặt nhanh.
3. Tìm ô Obsidian, sau đó kéo nó đến vị trí bạn muốn.
4. Để cấu hình ô, chạm và giữ nó.

Các ô Ghi chú mới, Ghi chú hằng ngày và Tìm kiếm hoạt động ngay khi bạn thêm chúng. Nhấn vào một ô sẽ chạy hành động thay vì mở cấu hình, sử dụng kho đang mở trừ khi bạn đã chọn một kho cụ thể. Xóa ô sẽ xóa cài đặt của nó.

![[android-tiles.png|400]]

## Lối tắt ứng dụng

Yêu cầu Android 7.1 trở lên.

Obsidian cung cấp các lối tắt ứng dụng mà bạn có thể truy cập theo nhiều cách:

- Chạm và giữ biểu tượng ứng dụng Obsidian.
- Kéo lối tắt ra màn hình chính.
- Tìm kiếm Obsidian trong launcher.

Các lối tắt có sẵn:

- **Ghi chú mới** — Tạo ghi chú mới trong kho của bạn.
- **Quản lý kho** — Mở trình chọn kho để chuyển đổi kho.
- **Hôm nay** — Mở ghi chú hằng ngày hôm nay. (Yêu cầu plugin cốt lõi Ghi chú hằng ngày)
- **Ghi chú duy nhất mới** — Tạo ghi chú duy nhất mới. (Yêu cầu plugin cốt lõi Tạo ghi chú duy nhất)

![[android-app-shortcuts.png|400]]

> [!note] Ghi chú
> Các lối tắt trong Obsidian 1.11 không thể cấu hình và sẽ được cải tiến trong các phiên bản sau để cung cấp nhiều tùy chọn linh hoạt hơn phù hợp với ghi chú cụ thể của bạn.
