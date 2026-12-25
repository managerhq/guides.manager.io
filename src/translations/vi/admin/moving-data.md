---
title: "Di chuyển doanh nghiệp và nơi lưu dữ liệu của bạn"
navTitle: "Di chuyển doanh nghiệp"
description: "Manager lưu dữ liệu của bạn ở đâu, cách chuyển một doanh nghiệp sang máy tính khác hoặc phiên bản khác, và cách chia sẻ nó với kế toán viên của bạn."
sourceHash: "5a6219c20207"
---
## Dữ liệu của bạn nằm ở đâu

Mỗi doanh nghiệp là một tệp có phần mở rộng `.manager`, mang tên của doanh nghiệp. Mọi phiên bản đều dùng cùng một định dạng.

Trên phiên bản máy tính để bàn và phiên bản máy chủ, các tệp nằm trong một **thư mục dữ liệu**. Theo mặc định, đó là thư mục tên `Manager.io` bên trong thư mục Documents của bạn.

| Trong thư mục dữ liệu | Chứa |
|---|---|
| ``Businesses`` | Mỗi doanh nghiệp một tệp `.manager` |
| ``Blobs``, ``Packs`` | Nội dung của các tệp đính kèm |
| ``Trash`` | Các doanh nghiệp bạn đã gỡ bỏ |
| ``Users`` | Tài khoản người dùng (phiên bản máy chủ) |

Mỗi lần mở, màn hình `Businesses` liệt kê các tệp `.manager` mà nó tìm thấy trong thư mục ``Businesses``. Không có gì thuộc về sổ sách của bạn được lưu trong chính chương trình.

Các bản cài đặt từ những phiên bản trước đây có thể vẫn giữ dữ liệu trong thư mục dữ liệu ứng dụng của hệ thống. Manager tiếp tục dùng thư mục đó nếu nó tìm thấy các doanh nghiệp của bạn ở đấy.

### Đổi thư mục dữ liệu (máy tính để bàn)

Dùng menu: `File` → `Change Data Folder...`. Chọn thư mục rồi khởi động lại Manager. `File` → `Reset Data Folder` đưa về thư mục mặc định.

Đổi thư mục không di chuyển các tệp của bạn. Bạn phải tự sao chép nội dung thư mục cũ sang thư mục mới, trong lúc Manager đang đóng.

Lý do để đổi: để đặt dữ liệu trên một ổ đĩa khác, hoặc bên trong một thư mục được dịch vụ lưu trữ đám mây đồng bộ.

::: warning Mỗi lúc chỉ một máy tính
Đồng bộ thư mục dữ liệu cho bạn một bản sao ở nơi khác. Nó không biến Manager thành phần mềm nhiều người dùng. Đừng bao giờ mở cùng một doanh nghiệp trên hai máy tính cùng lúc: bạn sẽ nhận về các bản sao xung đột nhau. Để nhiều người làm việc cùng lúc, hãy dùng phiên bản máy chủ hoặc phiên bản đám mây.
:::

## Chuyển doanh nghiệp sang máy tính khác

1. Trên máy tính cũ: mở doanh nghiệp, bấm `Backup`, đánh dấu `Attachments` nếu bạn dùng tệp đính kèm, rồi lưu tệp.
2. Đưa tệp sang máy tính mới.
3. Trên máy tính mới: cài Manager, sau đó `Add Business` → `Import Business` và chọn tệp.

Cách này dùng được giữa Windows, macOS và Linux.

Manager trên máy tính mới phải cùng phiên bản hoặc mới hơn. Nếu không chắc, hãy cài phiên bản mới nhất ở đó trước.

## Chuyển giữa các phiên bản

Cũng hai bước ấy chuyển một doanh nghiệp giữa phiên bản máy tính để bàn, máy chủ và đám mây theo bất kỳ chiều nào:

1. `Backup` tại nơi doanh nghiệp đang nằm.
2. `Add Business` → `Import Business` tại nơi nó cần đến.

| Từ → đến | Ghi chú |
|---|---|
| Máy tính để bàn → Đám mây hoặc Máy chủ | Sau đó thêm người dùng cho nhóm của bạn. Ngừng dùng bản trên máy tính để bàn, hoặc gỡ bỏ nó, để không ai nhập dữ liệu nhầm chỗ |
| Đám mây hoặc Máy chủ → Máy tính để bàn | Tài khoản người dùng không thuộc về tệp doanh nghiệp, và phiên bản máy tính để bàn không có đăng nhập |
| Máy chủ → Đám mây, hoặc máy chủ này → máy chủ khác | Tài khoản người dùng không đi theo: hãy tạo lại. Quyền thiết lập cho từng tên đăng nhập được lưu trong doanh nghiệp, nên chúng lại có hiệu lực ngay khi một người dùng có cùng tên đăng nhập được giao doanh nghiệp đó |

## Làm việc với kế toán viên của bạn

| Cách sắp xếp | Thực hiện |
|---|---|
| Cả hai cùng dùng phiên bản máy tính để bàn | Gửi một bản sao lưu. Kế toán viên nhập nó, làm việc, rồi gửi lại một bản sao lưu để bạn nhập. **Trong thời gian đó chỉ một trong hai người được nhập dữ liệu**, vì không thể gộp hai bản sao lại với nhau |
| Bạn dùng đám mây hoặc máy chủ | Thêm kế toán viên của bạn làm người dùng. Cả hai làm việc trong cùng một doanh nghiệp, cùng lúc nếu muốn |
| Kế toán viên chỉ cần xem | Gửi một bản sao lưu. Họ nhập nó để rà soát, rồi gửi cho bạn danh sách các thay đổi cần thực hiện |

Để tìm một kế toán viên am hiểu Manager, hãy xem danh bạ trên [www.manager.io](https://www.manager.io/accountants/).

## Sao chép doanh nghiệp

Để thử một việc gì đó rủi ro, hoặc để bắt đầu một doanh nghiệp mới có cùng thiết lập với một doanh nghiệp sẵn có:

1. Tạo bản sao lưu.
2. Nhập nó. Nó xuất hiện như một doanh nghiệp thứ hai với một con số sau tên.
3. Đổi tên: mở doanh nghiệp rồi bấm `Rename` bên cạnh tên ở phía trên cùng.

Trong `Extensions` còn có một công cụ sao chép thiết lập, không kèm giao dịch, từ doanh nghiệp này sang doanh nghiệp khác.

## Đổi tên doanh nghiệp

Mở doanh nghiệp rồi bấm `Rename` bên cạnh tên của nó. Tệp trên ổ đĩa cũng được đổi tên theo.

Việc này chỉ đổi tên trong danh sách `Businesses`. Tên in trên hóa đơn và báo cáo là `Business Name` trong `Settings` → `Business Details`, và bạn đổi nó ở đó. Cả hai thay đổi đều không đụng đến dữ liệu kế toán hay các bản sao lưu bạn đã tạo trước đó.

## Tệp không mở được

| Thông báo | Ý nghĩa | Cách xử lý |
|---|---|---|
| Cần phiên bản mới hơn | Tệp được lưu lần cuối bằng một phiên bản Manager mới hơn phiên bản bạn đang chạy | Cập nhật Manager |
| Cơ sở dữ liệu bị hỏng | Tệp bị hư hại, thường do sự cố ổ đĩa hoặc do quá trình đồng bộ bị gián đoạn | Khôi phục bản sao lưu mới nhất của bạn. Thông báo cũng giải thích một quy trình phục hồi dành cho người dùng am hiểu kỹ thuật |
