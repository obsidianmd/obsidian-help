---
permalink: ribbon
publish: true
mobile: true
description: 'Tìm hiểu cách sử dụng ribbon, một khu vực dành cho các lệnh thường dùng trong Obsidian, và tùy chỉnh nó trên máy tính để bàn và thiết bị di động.'
---
Ribbon đóng vai trò là nơi chứa các lệnh thường dùng trong Obsidian.

Trên máy tính, nó nằm ở [[Thanh bên#Mở thanh bên ẩn|Thanh bên trái]] và vẫn hiển thị ngay cả khi thanh bên trái đóng. Các kho mới sẽ ẩn Ribbon trên máy tính. Để bật, xem [[#Hiển thị Ribbon]].

Trên máy tính bảng, nó nằm ở bên trái, giống như trên máy tính, khi **Hiển thị Ribbon** được bật. Điện thoại không có Ribbon theo mặc định. Chạy các hành động của nó từ [[Khay lệnh]], hoặc thêm chúng vào [[Điều hướng#Thanh điều hướng|thanh điều hướng]].

## Các hành động

Mỗi hành động được biểu diễn bằng một biểu tượng trên Ribbon. Di chuột qua các biểu tượng này sẽ hiển thị chú thích, trong khi chọn chúng sẽ kích hoạt hành động liên quan. Trên di động, bạn có thể nhấn vào các biểu tượng này để kích hoạt chúng.

Khi Ribbon bị ẩn, bạn có thể chạy hầu hết các hành động của nó từ [[Khay lệnh]]. Bộ chuyển kho, trợ giúp và [[Cài đặt]] nằm trong [[Quản lý kho|Hồ sơ kho]] ở cuối thanh bên trái.

## Tùy chỉnh Ribbon

Bố cục Ribbon tùy chỉnh của bạn được ghi nhớ qua các phiên làm việc. Nó đồng bộ hóa với các thiết bị khác và ứng dụng di động khi cài đặt ứng dụng (trong các tệp `workspace.json` và `workspace-mobile.json`) được đồng bộ hóa.

### Máy tính

Trên phiên bản máy tính, bạn có thể tùy chỉnh Ribbon như sau:

- Sắp xếp lại thứ tự các hành động trên Ribbon bằng cách kéo và thả các biểu tượng.
- Để ẩn các hành động cụ thể, nhấp chuột phải vào khoảng trống trong Ribbon và bỏ chọn các hành động bạn muốn ẩn.

#### Ẩn Ribbon

Bạn có thể ẩn Ribbon bằng bất kỳ cách nào sau đây:

- Nhấp chuột phải vào Ribbon và chọn **Ẩn Ribbon**.
- Trong menu ứng dụng, chọn **Chế độ xem** → **Ribbon**.
- Mở **[[Cài đặt]]** → **Giao diện người dùng**, và tắt **Hiển thị Ribbon**.

#### Hiển thị Ribbon

Để hiển thị Ribbon ở phía bên trái của cửa sổ, sử dụng bất kỳ cách nào sau đây:

- Trong menu ứng dụng, chọn **Chế độ xem** → **Ribbon**.
- Nhấp chuột phải vào nút bật/tắt thanh bên trái ![[obsidian-icon-side-bar-left.svg#icon]] và chọn **Ribbon**.
- Mở **[[Cài đặt]]** → **Giao diện người dùng**, và bật **Hiển thị Ribbon**.

> [!tip] CSS tùy chỉnh
> Nếu bạn đang sử dụng chủ đề cộng đồng hoặc CSS tùy chỉnh, hãy đảm bảo nó không ẩn Ribbon thông qua các quy tắc kiểu tùy chỉnh.

### Di động

> [!note] Giao diện hệ thống
> Trên điện thoại, các cài đặt này chỉ xuất hiện khi [[Ứng dụng di động#Giao diện hệ thống|giao diện hệ thống]] bị tắt. Để mở menu Ribbon, chọn **Mở menu** ![[lucide-menu.svg#icon]] ở cuối thanh điều hướng.

Trong phiên bản di động của Obsidian, bạn có thể thực hiện các hành động truy cập nhanh, sắp xếp lại các mục và tùy chỉnh menu Ribbon. Để truy cập các tùy chỉnh này, thực hiện các bước sau:

1. Mở **[[Cài đặt]]** của Obsidian ![[lucide-cog.svg#icon]].
2. Chọn **Giao diện người dùng**.
3. Chọn **Cấu hình menu Ribbon**.

#### Truy cập nhanh

Theo mặc định, tùy chọn truy cập nhanh được đặt thành "Mở menu Ribbon" khi *nhấn ngắn*. Nếu bạn chọn tùy chọn khác làm truy cập nhanh:

- Tùy chọn đã chọn sẽ được kích hoạt khi *nhấn ngắn*.
- Truy cập menu Ribbon sẽ chuyển sang *nhấn giữ*.

> [!info] Các tùy chọn truy cập nhanh phụ thuộc vào cài đặt Obsidian và các plugin cốt lõi bạn đã bật.

#### Sắp xếp lại và hiển thị

Để thay đổi thứ tự các mục trong menu Ribbon, nhấn và giữ nút **kéo và thả** ![[lucide-menu.svg#icon]] và di chuyển mục đã chọn lên hoặc xuống.

Bạn có thể hiển thị hoặc ẩn các mục trong menu Ribbon bằng nút **xóa** màu đỏ ![[lucide-minus-circle.svg#icon]] hoặc nút **thêm** màu xanh lá ![[lucide-plus-circle.svg#icon]] để chuyển đổi hiển thị của chúng.
 
 ![[ribbon-rearrange-visibility.jpeg#interface]]
