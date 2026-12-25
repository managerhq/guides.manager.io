---
title: "Thời gian tính phí và chi phí chi hộ"
navTitle: "Thời gian tính phí và chi phí chi hộ"
description: "Ghi lại số giờ làm việc và các chi phí trả thay cho khách hàng ngay khi phát sinh, rồi lập hóa đơn sau chỉ bằng một bước."
sourceHash: "ae06c467bf8b"
---
Nếu bạn tính phí theo giờ, hoặc trả chi phí thay cho khách hàng rồi tính lại cho họ, bạn cần một nơi để tập hợp các khoản đó cho đến khi lập hóa đơn. Manager có một nơi cho mỗi loại.

## Thời gian tính phí

### Thiết lập

Bật `Billable Time` bằng `Customize`. Nếu một khách hàng có mức phí theo giờ thường dùng, hãy nhập nó ở khách hàng trong `Autofill` → `Billable Time` → `Hourly rate`.

### Ghi thời gian

Mở `Billable Time` và bấm `New Billable Time`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày thực hiện công việc |
| `Customer` | Làm cho khách hàng nào |
| `Description` | Đã làm gì. Nội dung này trở thành văn bản trên dòng hóa đơn |
| `Hourly rate` | Được điền từ khách hàng |
| `Hours`, `Minutes` | Thời gian đã bỏ ra |
| `Status` | Ban đầu là `Uninvoiced`. Cứ để nguyên: việc lập hóa đơn sẽ đổi nó giúp bạn |

Thời gian tính phí là bản ghi công việc cần tính tiền. Nó không phải máy chấm công: không có giờ bắt đầu và giờ kết thúc, và không đưa dữ liệu sang phiếu trả lương.

Để ghi lại ai đã làm việc hoặc đó là loại công việc gì, hãy thêm [trường tùy chỉnh](/customize/custom-fields/) vào thời gian tính phí, ví dụ tên nhân viên hoặc danh sách các loại dịch vụ. Chúng có thể hiển thị thành cột trên thẻ, nơi bạn có thể tìm kiếm và sắp xếp theo chúng.

### Lập hóa đơn

1. Mở thẻ `Customers`. Cột `Uninvoiced` cho biết giá trị thời gian chưa tính tiền của từng khách hàng.
2. Bấm vào số tiền. Manager liệt kê các mục đã ghi.
3. Đánh dấu những mục cần tính tiền và bấm `New Sales Invoice`.

Manager tạo một hóa đơn có một dòng cho mỗi mục và chuyển các mục đó sang `Invoiced`. Mỗi mục giờ hiển thị hóa đơn mà nó đã được đưa vào.

Hóa đơn này là một hóa đơn bình thường. Hãy `Edit` nó để thêm dòng khác, đổi giá hoặc chiết khấu trước khi gửi. Hãy bắt đầu từ danh sách `Uninvoiced` rồi thêm các dòng khác sau: trên hóa đơn không có nút nào để kéo thời gian vào.

### Tính ít hơn số đã ghi

| Khi nào | Làm gì |
|---|---|
| Trước khi lập hóa đơn, bạn sẽ không bao giờ tính tiền khoản này | Chỉnh sửa mục đó và đặt `Status` thành `Written-off` |
| Trước khi lập hóa đơn, bạn sẽ tính tiền một phần | Chỉnh sửa mục đó và giảm thời gian hoặc mức phí |
| Trong khi lập hóa đơn | Chỉnh sửa hóa đơn mới và hạ giá hoặc nhập `Discount` trên dòng |
| Sau khi lập hóa đơn | Một [giấy báo có](/sales/credit-notes/) có một dòng ghi vào `Billable time - invoiced`, với hóa đơn được chọn. Nếu đơn giản là khách hàng không thể trả, hãy xóa sổ khoản nợ: xem [Bút toán nhật ký](/accountants/journal-entries/) |

### Các trạng thái

| Trạng thái | Ý nghĩa |
|---|---|
| `Uninvoiced` | Đã ghi và đang chờ tính tiền |
| `Invoiced` | Đã nằm trên một hóa đơn bán hàng |
| `Written-off` | Sẽ không tính tiền. Chỉnh sửa mục đó, đặt trạng thái và ngày bạn từ bỏ khoản này |

### Ảnh hưởng đến sổ sách của bạn

::: accountant
Thời gian tính phí được ghi nhận là thu nhập khi công việc được thực hiện, không phải khi lập hóa đơn.

Khi ghi một mục trị giá 300:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Thời gian được hóa đơn (tài sản) | 300.00 | |
| Thời gian được lập hóa đơn - tăng giảm (thu nhập) | | 300.00 |

Khi mục đó được lập hóa đơn, bút toán trên được ghi đảo vào ngày hóa đơn và dòng hóa đơn ghi Có `Billable time - invoiced`:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải thu | 300.00 | |
| Thời gian được thanh toán đã xuất hóa đơn (thu nhập) | | 300.00 |
| Thời gian được lập hóa đơn - tăng giảm (thu nhập) | 300.00 | |
| Thời gian được hóa đơn (tài sản) | | 300.00 |

Thu nhập thuần qua hai bước là 300, được ghi nhận khi công việc được thực hiện. `Billable time` trên bảng cân đối kế toán là công việc dở dang chưa tính tiền của bạn. Việc xóa sổ ghi đảo bút toán đầu tiên vào ngày xóa sổ.

Nếu bạn đổi giá trên hóa đơn, chỉ dòng `Billable time - invoiced` thay đổi. Bút toán đảo luôn là 300 đã ghi. Lập hóa đơn cho thời gian đó với giá 250 thì thu nhập cuối cùng là 250: 300 đã ghi nhận trước đó, trừ 300 ghi đảo, cộng 250 lập hóa đơn.
:::

Nói đơn giản: thời gian chưa tính tiền hiển thị là tài sản trên thẻ `Summary` của bạn và đã được tính là thu nhập.

`Reports` → `Billable Time Summary` cho biết tổng số theo khách hàng.

## Chi phí chi hộ

Chi phí chi hộ là khoản chi bạn trả thay cho khách hàng và sẽ tính lại cho họ: phí chuyển phát, lệ phí nộp hồ sơ, vật tư cho công việc của họ.

### Thiết lập

Vào `Settings` → `Billable Expenses` và đánh dấu `Enabled`. Manager thêm tài khoản `Billable expenses`.

### Ghi một khoản

Khi bạn ghi phiếu chi, hóa đơn mua hoặc chi phí xin thanh toán cho khoản chi đó, hãy chọn `Billable expenses` làm tài khoản trên dòng rồi chọn `Customer`.

Lúc này khoản chi chưa phải là chi phí của bạn. Nó nằm trên bảng cân đối kế toán như một khoản cần thu hồi.

Bạn có thể làm tương tự trên một dòng của bút toán nhật ký. [Phiếu ghi nợ](/purchases/debit-notes/) từ nhà cung cấp cho một khoản chi bạn đã ghi là chi hộ cũng được ghi vào `Billable expenses` và cùng khách hàng đó. Nó hiển thị là một số âm cần chuyển sang cho khách hàng.

::: note Thuế trên khoản chi
- **Thuế bạn được khấu trừ** (VAT hoặc GST trên hàng mua vào): dùng mã thuế trên dòng mua hàng như thường lệ. Thuế được ghi vào tài khoản thuế của bạn và chỉ có giá chưa thuế trở thành chi phí chi hộ.
- **Thuế bạn không được khấu trừ**: không dùng mã thuế và nhập toàn bộ giá. Thuế là một phần của khoản chi bạn chuyển sang cho khách hàng.
:::

### Lập hóa đơn

Khoản chi xuất hiện trong cùng cột `Uninvoiced` trên thẻ `Customers`, bên cạnh thời gian tính phí. Bấm vào số tiền, đánh dấu các khoản chi phí và bấm `New Sales Invoice`.

::: accountant
Khi lập hóa đơn, dòng hóa đơn ghi Có `Billable expenses - invoiced` (thu nhập) và khoản chi ban đầu được kết chuyển từ tài sản `Billable expenses` sang `Billable expenses - cost` (chi phí). Khi đó báo cáo thu nhập thể hiện khoản tính lại và giá vốn của nó trên các dòng riêng.
:::

Nếu danh sách có một số âm từ phiếu ghi nợ, hãy đánh dấu nó cùng với khoản chi mà nó liên quan. Nếu không, bạn sẽ tính cho khách hàng toàn bộ khoản chi và giữ lại khoản giảm trừ của nhà cung cấp.

### Cộng thêm và giảm bớt

Dòng hóa đơn bắt đầu bằng đúng số tiền đã chi. Hãy đổi giá trên hóa đơn nếu bạn cộng thêm lãi hoặc quyết định tự chịu một phần chi phí. Chỉ số tiền ghi vào `Billable expenses - invoiced` thay đổi. Số tiền kết chuyển sang `Billable expenses - cost` luôn là số bạn đã trả, nên chênh lệch giữa hai tài khoản chính là lãi hoặc lỗ của bạn trên các khoản tính lại.

::: example
Bạn đã trả 350 mua vật tư cho một khách hàng và lập hóa đơn cho họ 400. `Billable expenses - invoiced` thể hiện 400, `Billable expenses - cost` thể hiện 350, và lãi là 50.
:::

### Khoản chi bạn sẽ không thu hồi

| Khi nào | Làm gì |
|---|---|
| Trước khi lập hóa đơn | Chỉnh sửa phiếu chi hoặc hóa đơn mua và đổi tài khoản trên dòng từ `Billable expenses` sang một tài khoản chi phí thông thường. Nó trở thành chi phí của chính bạn |
| Trong khi lập hóa đơn | Hạ giá hoặc nhập `Discount` trên dòng hóa đơn. Chiết khấu 100% nghĩa là bạn chịu toàn bộ khoản chi |
| Sau khi lập hóa đơn | Một [giấy báo có](/sales/credit-notes/) có một dòng ghi vào `Billable expenses - invoiced`. Việc này làm giảm số tiền khách hàng nợ và giữ nguyên khoản chi. Bạn không thể chọn chính `Billable expenses` trên giấy báo có |

### Đưa một khoản chi vào hóa đơn theo cách thủ công

Danh sách `Uninvoiced` là con đường an toàn. Nếu bạn tự gõ khoản tính lại trên hóa đơn, hãy chọn `Billable expenses - invoiced` làm tài khoản trên dòng. Sau đó cho Manager biết nó thuộc về khoản chi nào:

- **Khoản chi đã được ghi.** Chỉnh sửa phiếu chi hoặc hóa đơn mua. Trên dòng `Billable expenses`, đổi `Invoice` từ `Uninvoiced` thành hóa đơn bán hàng đó.
- **Khoản chi đến sau.** Khi ghi nó, hãy chọn `Billable expenses`, khách hàng, và hóa đơn bán hàng đó trong `Invoice`.

::: warning
Nếu bạn bỏ qua bước này, khoản chi vẫn nằm trong `Billable expenses` như thể còn chờ tính tiền. Cả tài sản lẫn lợi nhuận của bạn đều bị ghi cao hơn thực tế cho đến khi bạn liên kết nó.
:::
