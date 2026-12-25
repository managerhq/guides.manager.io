---
title: "Email"
description: "Gửi hóa đơn, bản kê và phiếu trả lương ngay từ Manager. Cách thiết lập máy chủ thư và soạn mẫu thư."
sourceHash: "ade6c2793dca"
---
Khi email đã được thiết lập, nút `Email` sẽ xuất hiện trên các chứng từ và báo cáo. Bấm vào nút này sẽ mở một thư có đính kèm chứng từ dưới dạng PDF, sẵn sàng để gửi.

## Thiết lập

Vào `Settings` → `Email Settings` → `SMTP server`.

Chọn một `Protocol`:

### SMTP

Dùng máy chủ thư đi của chính nhà cung cấp email của bạn. Thư được gửi đi từ địa chỉ của bạn.

| Trường | Nhập gì |
|---|---|
| Máy chủ | Máy chủ thư đi của nhà cung cấp, ví dụ `smtp.gmail.com` |
| `Port` | 465, 587 hoặc 25, theo quy định của nhà cung cấp |
| `Username` | Thường là địa chỉ email đầy đủ của bạn |
| `Password` | Mật khẩu email của bạn, hoặc một mật khẩu ứng dụng |
| `Email address` | Chỉ cần khi tên đăng nhập của bạn không phải là địa chỉ email |

Các trang trợ giúp của nhà cung cấp email liệt kê những thông tin này trong mục “Cài đặt SMTP”.

Tùy chọn:

- `Send a copy of every email to this address`: giúp bạn có bản lưu trong hộp thư của chính mình.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: chỉ dùng cho máy chủ thư của riêng bạn có chứng chỉ tự ký. Đừng đánh dấu ô này với Gmail, Outlook và các nhà cung cấp khác.

Nhà cung cấp có thể giới hạn số thư bạn được gửi mỗi ngày. Nếu bạn gửi nhiều, hoặc muốn tách hóa đơn khỏi thư cá nhân, hãy dùng một hộp thư riêng hoặc một dịch vụ chuyển tiếp thư cho Manager.

::: warning Gmail, Yahoo, Outlook và đăng nhập hai bước
Các nhà cung cấp dùng xác minh hai bước sẽ không chấp nhận mật khẩu thông thường của bạn ở đây. Hãy tạo một **mật khẩu ứng dụng** trong phần cài đặt bảo mật của tài khoản email và dùng mật khẩu đó.
:::

### HTTP

Gửi thư qua một dịch vụ chuyển tiếp trên web thay vì qua máy chủ thư của bạn. Nhập địa chỉ của dịch vụ và một địa chỉ `Reply-to` để thư trả lời đến được với bạn. Manager vận hành một dịch vụ công cộng miễn phí tại `email.manager.io`. Cách này hữu ích khi mạng của bạn chặn SMTP, hoặc khi bạn không muốn thiết lập hộp thư.

### Kiểm tra

Hãy dùng `Test email settings` trước khi bấm `Update`. Nếu kiểm tra thất bại, thông báo thường cho biết lý do: sai mật khẩu, sai cổng, hoặc nhà cung cấp từ chối đăng nhập.

## Gửi một chứng từ

1. Mở chứng từ hoặc báo cáo bằng `View`.
2. Bấm `Email`.
3. Ô `To` được điền sẵn từ trường `Email` của khách hàng, nhà cung cấp hoặc nhân viên. Để gửi cho nhiều người, hãy ngăn cách các địa chỉ bằng dấu phẩy hoặc dấu chấm phẩy.
4. Kiểm tra `Subject` và nội dung thư. Bạn có thể sửa cả hai cho riêng email này.
5. Bấm `Send`.

Chứng từ được đính kèm dưới dạng PDF. Bản xem trước của PDF hiển thị bên cạnh thư, nên bạn thấy chính xác những gì người nhận sẽ nhận được.

Thư được gửi dưới dạng văn bản có định dạng. Các dấu xuống dòng được giữ nguyên, và Markdown đơn giản có tác dụng: `**bold**` được gửi đi thành chữ đậm.

### Gửi kèm các tệp hỗ trợ

Các tệp đính kèm vào bản ghi có thể được gửi trong cùng email. Trước hết hãy đính kèm chúng trên màn hình xem của chứng từ: xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/). Khi đó màn hình email sẽ liệt kê từng tệp kèm một ô đánh dấu, bên cạnh tệp PDF. Hãy đánh dấu những tệp cần gửi kèm.

::: example
Bạn gửi email một báo giá lắp đặt hệ thống chiếu sáng. Bản vẽ và các điều khoản hợp đồng đã được đính kèm vào báo giá, nên bạn đánh dấu cả hai, và khách hàng nhận được ba tệp: báo giá, bản vẽ và các điều khoản.
:::

## Mẫu thư

Để không phải gõ lại cùng một nội dung mỗi lần, hãy đặt tiêu đề và nội dung mặc định cho từng loại chứng từ.

Vào `Settings` → `Email Settings` → `Email Templates`. Có mẫu thư cho báo giá, đơn đặt hàng và hóa đơn bán hàng, giấy báo có, phiếu giao hàng, bản kê khách hàng, báo giá, đơn đặt hàng và hóa đơn mua hàng, phiếu ghi nợ, phiếu thu, phiếu chi và phiếu trả lương. Mỗi mẫu được liệt kê khi thẻ tương ứng đã được bật.

Mỗi mẫu thư có `Subject` và `Message body`. Bạn vẫn có thể sửa cả hai trên từng email trước khi gửi.

Có một mã giữ chỗ được thay thế khi email được tạo: `{{reference}}`, tức số tham chiếu của chứng từ. Hãy gõ chính xác như vậy, không có khoảng trắng bên trong dấu ngoặc nhọn. Mã này dùng được cả trong tiêu đề lẫn trong nội dung thư.

::: example Mẫu thư cho hóa đơn bán hàng
**Tiêu đề:** Hóa đơn {{reference}} từ Northwind Traders

**Nội dung:**
Kính gửi Quý khách hàng,

Chúng tôi xin gửi kèm hóa đơn của Quý khách. Thông tin thanh toán nằm ở cuối hóa đơn.

Cảm ơn Quý khách đã hợp tác.
:::

Không có mã giữ chỗ cho tên khách hàng hay số tiền. Hãy giữ lời lẽ chung chung, hoặc tự thêm tên vào trước khi gửi.

Những gì không có mẫu thư, chẳng hạn báo cáo tài chính, sẽ bắt đầu với tên của nó làm tiêu đề và nội dung thư để trống.

## Nhật ký email đã gửi

Mọi thư đã gửi đều được ghi lại. Mở `Emails` ở góc trên bên phải của doanh nghiệp để xem thư nào đã được gửi, gửi cho ai và khi nào. Nếu có nhiều người dùng gửi email, một danh sách thả xuống sẽ lọc danh sách theo người dùng. `View` hiển thị thư đúng như lúc được gửi đi. Không thể chỉnh sửa email đã gửi.

Nhật ký cho biết Manager đã chuyển thư cho máy chủ thư. Nó không cho bạn biết người nhận đã mở thư hay chưa.

## Gửi nhiều thư cùng lúc

Không có nút “gửi email tất cả” hàng loạt cho hóa đơn. Để gửi bản kê cho mọi khách hàng, hãy mở từng bản kê và gửi đi. Để in hàng loạt, `Batch View` hiển thị nhiều chứng từ trên một trang: xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).

## Nếu email không đến

| Hiện tượng | Kiểm tra |
|---|---|
| Kiểm tra thất bại với lỗi đăng nhập | Tên đăng nhập, mật khẩu, mật khẩu ứng dụng |
| Kiểm tra thất bại với lỗi kết nối | Tên máy chủ và cổng. Mạng của bạn hoặc nhà cung cấp internet có thể chặn cổng: hãy thử 587 |
| Đã gửi nhưng khách hàng không nhận được | Thư mục thư rác của họ. Gửi từ địa chỉ thuộc tên miền của chính bạn, qua nhà cung cấp của chính bạn, cho khả năng thư đến nơi cao nhất |
| Không có nút `Email` | Thiết lập email chưa được lưu |
