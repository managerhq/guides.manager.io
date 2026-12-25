---
title: "Danh sách và công cụ xử lý hàng loạt"
description: "Chọn cột, đặt giá trị mặc định cho bản ghi mới, xuất ra bảng tính, và tạo, sửa hoặc xóa nhiều bản ghi cùng lúc."
sourceHash: "38eaa623057d"
---
Bốn nút nhỏ ở góc dưới bên phải của mọi danh sách làm được rất nhiều việc: `Edit columns`, `Form Defaults`, `Batch Operations` và `Copy to clipboard`.

## Chỉnh sửa cột

Mỗi danh sách có thể hiển thị nhiều cột hơn hẳn so với lúc đầu.

1. Bấm `Edit columns`.
2. Đánh dấu các cột cần hiển thị. Kéo để đổi thứ tự của chúng.
3. Bấm `Update`.

Các trường tùy chỉnh cũng được đưa ra để chọn làm cột. Cột `Timestamp` cũng vậy: nó cho biết mỗi bản ghi được thay đổi lần cuối khi nào.

Lựa chọn này được lưu cho thẻ đó.

## Tìm kiếm

Ô `Search` ẩn những dòng không chứa nội dung bạn gõ. Nó tìm trong văn bản của mọi cột đang hiển thị: tên, số tham chiếu, mô tả, số tiền. Một dòng chữ bên dưới danh sách cho biết có bao nhiêu dòng đang bị ẩn, kèm một liên kết để xóa tìm kiếm.

Cách so khớp:

- Gõ nhiều từ để thu hẹp kết quả. Một dòng phải chứa tất cả các từ đó, theo thứ tự bất kỳ: “bob ware” và “ware bob” đều tìm ra “Bob's Hardware”.
- Một phần của từ cũng khớp, và chữ hoa hay chữ thường không tạo ra khác biệt.
- Số và ngày được so khớp như văn bản. “55” tìm ra hóa đơn 55, và cả số dư 1,550.00.
- Dấu ngoặc kép không có ý nghĩa đặc biệt. Đừng gõ chúng.
- Toàn bộ danh sách được tìm, không chỉ trang bạn đang xem.
- Chỉ những cột đang hiển thị mới được tìm. Để tìm theo thông tin khác, trước hết hãy thêm cột của nó bằng `Edit columns`.
- Tổng của các cột ở cuối danh sách đổi thành tổng của những dòng tìm được.

::: example
Một khách hàng hỏi về món hàng họ đã mua đầu năm 2015. Trên `Sales Invoices`, hãy tìm đồng thời tên của họ và “2015” để chỉ thấy những hóa đơn đó.
:::

## Sắp xếp

Bấm vào tiêu đề một cột để sắp xếp danh sách theo cột đó. Bấm lần nữa để đảo ngược thứ tự.

Sắp xếp và tìm kiếm hoạt động cùng nhau: sắp xếp trước rồi tìm, hoặc ngược lại, và cả hai đều giữ hiệu lực. `Copy to clipboard` và các thao tác hàng loạt dùng danh sách đúng như bạn đã thu hẹp.

## Duyệt qua từng bản ghi

Khi bạn mở một bản ghi bằng `View` từ danh sách, các mũi tên ở góc trên bên phải màn hình xem sẽ đưa bạn đến bản ghi đầu tiên, trước đó, kế tiếp và cuối cùng của danh sách ấy mà không cần quay lại danh sách. Giữa các mũi tên, bạn thấy mình đang ở đâu, ví dụ 5 / 51.

Các mũi tên đi theo danh sách đúng như lúc bạn rời nó, kể cả nội dung tìm kiếm và thứ tự sắp xếp. Hãy tìm một khách hàng trên `Sales Invoices`, mở hóa đơn đầu tiên, rồi duyệt qua chỉ những hóa đơn của khách hàng đó.

Để lọc chính xác hơn, hãy dùng [truy vấn nâng cao](/reports/custom-reports/).

## Form mặc định

`Form Defaults` quy định một bản ghi mới trên thẻ đó bắt đầu với những gì. Bấm vào đó, điền biểu mẫu theo đúng dạng mà một bản ghi mới nên có, rồi bấm `Update`. `Reset` xóa các giá trị mặc định.

Những giá trị mặc định hữu ích nhất:

| Thẻ | Mặc định |
|---|---|
| `Sales Invoices` | Đánh dấu `Automatic reference`; thời hạn `Due date` bạn thường dùng; một chân trang có thông tin thanh toán; `Also acts as delivery note` nếu bạn không dùng phiếu giao hàng |
| `Purchase Invoices` | `Also acts as goods receipt` nếu bạn không dùng phiếu biên nhận |
| `Sales Quotes` | `Automatic reference`; số ngày `Valid for` |
| `Receipts`, `Payments` | Tài khoản ngân hàng chính của bạn |
| Mọi chứng từ | Một `Custom theme`; giá trị cho các trường tùy chỉnh |

Giá trị mặc định chỉ ảnh hưởng đến bản ghi mới. Để thay đổi các bản ghi đã có, hãy dùng `Batch Update`.

Những điều cần biết:

- `Form Defaults` có trên cả các danh sách bản ghi chứ không chỉ chứng từ: `Customers`, `Suppliers`, `Inventory Items`, v.v.
- Ngày không thể là giá trị mặc định. Bản ghi mới bắt đầu với ngày hôm nay.
- `Clone` và `Copy to` mang theo nội dung của chứng từ gốc, và nội dung đó thay cho các giá trị mặc định.

### Số tham chiếu

Trường `Reference` trên chứng từ nhận bất kỳ văn bản nào: số của riêng bạn, số séc, số hóa đơn của nhà cung cấp. Nếu thay vào đó bạn đánh dấu `Automatic reference`, Manager sẽ điền số khi bạn bấm `Create`.

Số tự động lớn hơn một đơn vị so với số lớn nhất đã dùng trên loại chứng từ đó. Để tìm số lớn nhất, Manager chỉ xét các chữ số trong từng số tham chiếu hiện có, bỏ qua chữ cái và dấu câu.

::: warning Tiền tố và số tự động không đi được với nhau
Nếu hóa đơn gần nhất của bạn được gõ là “INV2018-45”, Manager đọc nó thành 201845, và số tự động tiếp theo là 201846. Hãy dùng số thuần túy trên mọi loại chứng từ mà bạn đánh số tự động.
:::

Mỗi loại chứng từ có dãy số riêng. Bạn có thể đánh số tự động cho hóa đơn bán hàng mà vẫn gõ số của chính nhà cung cấp trên hóa đơn mua hàng.

Để bắt đầu một dãy số từ một số cụ thể, hãy gõ số đó trên chứng từ đầu tiên và đánh dấu `Automatic reference` từ chứng từ thứ hai trở đi.

## Sao chép vào bộ nhớ đệm

`Copy to clipboard` sao chép danh sách đúng như đang hiển thị, với các cột, nội dung tìm kiếm và cách sắp xếp của bạn, để bạn dán vào bảng tính. Đây là cách xuất dữ liệu từ Manager. Nó dùng được trên mọi danh sách và mọi báo cáo.

## Thao tác hàng loạt

Danh sách thả xuống `Batch Operations` gồm có:

| Thao tác | Tác dụng |
|---|---|
| `Batch Create` | Tạo nhiều bản ghi từ các dòng của bảng tính |
| `Batch Update` | Thay đổi nhiều bản ghi hiện có từ các dòng của bảng tính |
| `Batch Recode` | Đổi một trường thành cùng một giá trị trên nhiều bản ghi. Để chuyển các dòng phiếu thu và phiếu chi sang tài khoản khác, xem `Find & recode` trong [Phiếu thu và phiếu chi](/banking/receipts-and-payments/) |
| `Batch Delete` | Xóa những bản ghi bạn đánh dấu |
| `Batch View` | Hiển thị nhiều chứng từ trên một trang, để in |

::: warning Hãy sao lưu trước
Thao tác hàng loạt thay đổi rất nhiều thứ cùng lúc và không có một lệnh hoàn tác duy nhất. Hãy tạo [bản sao lưu](/admin/backup/) trước khi chạy một lô lớn.
:::

### Tạo hàng loạt

Dùng để nhập khách hàng, nhà cung cấp, mặt hàng tồn kho, hóa đơn đầu kỳ, hoặc bất cứ thứ gì khác bạn có trong bảng tính.

1. Trên thẻ, chọn `Batch Operations` → `Batch Create`.
2. Bấm `Copy to clipboard`. Thao tác này sao chép các **tiêu đề cột** mà Manager cần.
3. Dán vào bảng tính. Bạn có một tiêu đề cho mỗi trường.
4. Điền mỗi bản ghi trên một dòng. Để trống những cột bạn không cần.
5. Chọn các tiêu đề cùng các dòng của bạn, sao chép, rồi dán vào ô trong Manager.
6. Bấm `Next`. Manager cho thấy nó đã hiểu những gì.
7. Kiểm tra, rồi bấm `Batch Create`.

Mẹo:

- Khi một cột tham chiếu đến bản ghi khác, chẳng hạn khách hàng trên hóa đơn, bạn có thể gõ **tên hoặc mã** của bản ghi đó.
- Không chắc một cột cần giá trị gì? Hãy tự tay tạo một bản ghi điền đầy đủ mọi thứ, rồi mở `Batch Update` và sao chép nó ra. Dòng đó là mẫu cho bạn.
- Giữ dòng tiêu đề đúng như Manager đã đưa.
- Hãy thử với ba dòng trước.
- Ngày và số phải theo định dạng đặt trong `Settings` → `Date & Number Format`.

### Cập nhật hàng loạt

Vẫn quy trình đi và về như trên, nhưng bắt đầu từ dữ liệu hiện có.

1. Chọn `Batch Update`. Nếu chỉ muốn một số bản ghi, trước hết hãy thu hẹp danh sách bằng `Search` hoặc một truy vấn nâng cao.
2. `Copy to clipboard` sao chép các bản ghi cùng mọi trường của chúng, kể cả một cột khóa dùng để nhận diện từng bản ghi.
3. Dán vào bảng tính và sửa những gì bạn cần. **Đừng sửa hay xóa cột khóa**, và giữ lại mọi cột khác, kể cả những cột bạn không thay đổi. Bạn có thể xóa những dòng không muốn thay đổi.
4. Sao chép tất cả trở lại, `Next`, xem lại, `Batch Update`.

Các cách dùng điển hình: giá bán mới cho mọi mặt hàng; một tài khoản kiểm soát cho nhiều khách hàng; đánh dấu `Also acts as delivery note` trên mọi hóa đơn cũ.

`Batch Update` không thể thêm bản ghi, vì dòng mới không có khóa. Hãy dùng `Batch Create` cho những bản ghi đó.

### Mã hóa lại hàng loạt

Đặt một trường thành một giá trị trên mọi bản ghi bạn chọn. Cách dùng điển hình: chuyển các giao dịch từ tài khoản này sang tài khoản khác khi bạn gộp hai tài khoản.

### Xóa hàng loạt

Đánh dấu các bản ghi rồi xác nhận. Không thể xóa những bản ghi được [ngày khóa sổ](/accountants/lock-date/) bảo vệ, và những bản ghi mà bản ghi khác phụ thuộc vào.

Các cách dùng điển hình: gỡ một sao kê ngân hàng bị nhập hai lần hoặc nhập nhầm tài khoản, và dọn các bản ghi mẫu. Hãy dùng `Search` trước để chỉ những dòng bạn định xóa được liệt kê.

### Xem hàng loạt

Hiển thị các chứng từ được chọn nối tiếp nhau trên một trang duy nhất. In trang đó là in được tất cả: hóa đơn của một tháng, phiếu trả lương của một kỳ lương, phiếu giao hàng trong ngày. Để có một tệp PDF chứa tất cả, hãy in và chọn máy in “Lưu dưới dạng PDF” của máy tính.

::: example
Một khách hàng đã ngừng thanh toán. Trên `Sales Invoices`, tìm tên của họ, chọn `Batch View`, đánh dấu các hóa đơn quá hạn, rồi in một bộ bản sao để gửi kèm thư nhắc nợ.
:::

## Bản sao và Sao chép vào

Trên màn hình xem của một chứng từ:

- `Clone` bắt đầu một chứng từ mới cùng loại với cùng nội dung.
- `Copy to` bắt đầu một chứng từ loại khác từ chứng từ đó: báo giá thành đơn đặt hàng, đơn đặt hàng thành hóa đơn, hóa đơn thành giấy báo có, hóa đơn thành phiếu thu, bất kỳ chứng từ nào thành giao dịch định kỳ.

Cả hai đều không lưu gì cho đến khi bạn bấm `Create`, nên bạn có thể sửa chứng từ mới trước.

Bản nhân bản sao chép mọi thứ trừ số tham chiếu. Số tham chiếu bắt đầu ở trạng thái trống, hoặc là `Automatic reference` nếu đó là mặc định của biểu mẫu, nên bản nhân bản không bao giờ lặp lại số của chứng từ gốc. Hãy kiểm tra ngày trước khi lưu.

`Copy to` chỉ liệt kê những loại chứng từ có thẻ đã được bật. Khi các mặt hàng được sao chép từ chứng từ bán hàng sang chứng từ mua hàng, hoặc ngược lại, hãy kiểm tra giá và tài khoản trên chứng từ mới.

Báo cáo cũng có `Clone`. Nó sao chép các thiết lập của báo cáo chứ không sao chép số liệu: hãy nhân bản báo cáo của kỳ trước rồi đổi ngày.

## Phép tính trong các trường số

Các trường số trên biểu mẫu, như `Qty`, `Unit price` và `Amount`, nhận một phép tính thay cho một con số. Gõ `3*12.5`, `1200/12` hoặc `(40+25)*2` và Manager sẽ dùng kết quả. Hãy dùng `+`, `-`, `*`, `/` và dấu ngoặc đơn, không dùng dấu bằng.

Các số tổng trên biểu mẫu cập nhật ngay khi bạn gõ. Nếu phép tính chưa hoàn chỉnh hoặc không hợp lệ, trường sẽ bị đánh dấu lỗi cho đến khi bạn sửa. Chỉ kết quả được lưu: khi sửa bản ghi sau này, bạn thấy con số chứ không thấy phép tính.

## Tệp đính kèm

Trên màn hình xem của một chứng từ, và của các bản ghi như khách hàng, nhà cung cấp và mặt hàng tồn kho, bạn có thể đính kèm tệp: một hóa đơn được quét, một hợp đồng đã ký, ảnh chụp một biên lai.

- Để thêm tệp, bấm `New Attachment` ở cuối màn hình xem rồi chọn tệp, hoặc kéo tệp thả vào vùng đó.
- Bấm vào tên tệp đính kèm để mở nó. Gỡ tệp khỏi bản ghi không ảnh hưởng đến tệp gốc trên máy tính của bạn.
- `Attachments` ở góc trên bên phải của doanh nghiệp liệt kê mọi tệp đính kèm cùng bản ghi mà nó thuộc về. Dùng `Edit` ở đó để đổi tên tệp.
- Khi bạn gửi một chứng từ qua [email](/customize/email/), bạn có thể gửi kèm các tệp đính kèm của nó.

Tệp đính kèm được lưu tách biệt với phần còn lại của dữ liệu doanh nghiệp. Hãy đánh dấu `Attachments` khi bạn tạo [bản sao lưu](/admin/backup/), nếu không chúng sẽ bị bỏ ra ngoài.

## Thư mục

Có những tệp không thuộc về một giao dịch cụ thể nào: tờ khai thuế của năm, một hợp đồng thuê, một hợp đồng bảo hiểm. Thư mục là nơi để đính kèm chúng.

Bật thẻ `Folders` bằng `Customize`, bấm `New Folder` và nhập `Description` cho thư mục, chẳng hạn “Hồ sơ thuế 2025”. Sau đó mở thư mục bằng `View` và đính kèm tệp như trên bất kỳ bản ghi nào khác.

Thư mục không ảnh hưởng gì đến sổ sách của bạn. Để ghi thêm thông tin về từng thư mục, hãy thêm một [trường tùy chỉnh](/customize/custom-fields/) đặt trên thư mục và hiển thị nó thành một cột.
