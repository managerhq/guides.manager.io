---
title: "Mã thuế"
description: "Thiết lập thuế bán hàng, VAT hoặc GST. Thuế suất, thuế gộp nhiều thành phần, cơ chế tính thuế ngược, và tài khoản ghi nhận số thuế thu được."
sourceHash: "c373a0837853"
---
Nếu bạn tính thuế bán hàng, thuế giá trị gia tăng (VAT) hoặc thuế hàng hóa và dịch vụ (GST), hoặc được khấu trừ thuế trên những gì bạn mua, bạn khai báo điều đó với Manager bằng mã thuế (trên màn hình, Manager gọi là “Mã số thuế”). Trong Manager, mã thuế là một mức thuế suất có tên mà bạn gán cho một dòng của giao dịch. Manager sẽ tính thuế và luôn theo dõi tổng số bạn đang nợ cơ quan thuế.

Nếu bạn không đăng ký nộp loại thuế nào như vậy, hãy bỏ qua phần này. Khi không có mã thuế, các trường về thuế không xuất hiện.

::: tip Trước hết hãy xem có bộ thiết lập làm sẵn không
Mở `Extensions` trên thanh trên cùng. Nhiều nước có một gói tạo sẵn các mã thuế phù hợp, đôi khi cả báo cáo tờ khai thuế, cho bạn. Xem [Phần mở rộng](/customize/extensions/).
:::

## Thuế vận hành thế nào trong sổ sách của bạn

Thuế bạn tính cho khách hàng không phải là thu nhập của bạn. Bạn thu hộ nhà nước. Thuế bạn trả cho nhà cung cấp, nếu được khấu trừ, không phải là chi phí của bạn. Cả hai đều đi vào một tài khoản trên bảng cân đối kế toán, `Tax payable`:

- Thuế trên doanh số bán làm tăng số bạn nợ.
- Thuế trên hàng mua làm giảm số đó.
- Số dư là số bạn phải nộp cho cơ quan thuế, hoặc số họ phải hoàn lại cho bạn.

## Tạo mã thuế

Vào `Settings` → `Tax Codes` rồi bấm `New Tax Code`.

| Trường | Nhập gì |
|---|---|
| `Name` | Tên bạn sẽ thấy khi chọn mã, ví dụ “GST 10%” hoặc “VAT 20% phổ thông” |
| `Label` | Không bắt buộc. Nội dung được in trên chứng từ thay cho tên |
| Thuế suất | `Zero (0%)`, `Pass-through (100%)` hoặc `Custom %` |
| `Rate` | Với `Custom %`: tỷ lệ phần trăm |
| `Account` | Nơi ghi nhận thuế. Hãy để nguyên là `Tax payable` trừ khi bạn cần các tài khoản riêng |
| `Reverse charged` | Xem bên dưới |
| `Custom sales invoice title`, `Custom credit note title` | Ví dụ khi hóa đơn dùng mã này phải mang tiêu đề “Hóa đơn thuế” |
| `Inactive` | Ẩn một mã bạn không còn dùng |

### Tôi cần những mã nào?

Hãy tạo một mã cho mỗi cách xử lý thuế mà tờ khai thuế yêu cầu bạn báo cáo riêng. Một bộ mã điển hình:

| Mã | Thuế suất | Dùng cho |
|---|---|---|
| Thuế suất phổ thông | Thuế suất của nước bạn | Phần lớn doanh số bán và hàng mua |
| Thuế suất giảm | Một thuế suất thấp hơn | Hàng hóa và dịch vụ chịu thuế suất giảm |
| Thuế suất 0% | `Zero (0%)` | Chịu thuế ở mức 0%, chẳng hạn hàng xuất khẩu. Vẫn được báo cáo |
| Miễn thuế | `Zero (0%)` | Hàng hóa, dịch vụ được miễn thuế, nếu tờ khai yêu cầu tổng giá trị của chúng |

Mã có thuế suất 0% không tính ra đồng thuế nào, nhưng giao dịch vẫn xuất hiện trong các báo cáo thuế. Một dòng hoàn toàn không có mã thuế thì bị bỏ ra ngoài các báo cáo thuế. Đó là khác biệt giữa “chịu thuế ở mức 0%” và “không liên quan gì đến thuế”.

## Nhiều thuế suất trong một mã

Có những nơi tính hai loại thuế trên cùng một lần bán hàng, chẳng hạn thuế liên bang và thuế bang. Hãy chọn `Custom %`, rồi `Multiple rates`, và thêm một dòng cho mỗi thành phần với `Name`, `Rate` và `Account` của nó. Các thuế suất được cộng lại, và báo cáo thể hiện từng thành phần.

Mỗi thành phần được tính riêng trên số tiền của dòng. Nếu một loại thuế được tính chồng lên loại thuế kia, hãy nhập thuế suất thực tế cho thành phần đó.

Nếu các thành phần được nộp cho những cơ quan khác nhau, hoặc vào những ngày khác nhau, hãy cho mỗi thành phần một tài khoản nợ phải trả riêng. Khi đó `Summary` cho thấy bạn nợ mỗi cơ quan bao nhiêu, và bạn nộp cho từng cơ quan bằng một phiếu chi vào tài khoản của riêng nó.

::: example Thuế bang, thuế hạt và thuế giao thông công cộng
Một lần bán hàng chịu thuế 4% của bang, 1.5% của hạt và 0.75% của một khu giao thông công cộng. Một mã, “Thuế bán hàng 6.25%”, có ba thành phần, ghi vào “Thuế bán hàng của bang phải nộp”, “Thuế bán hàng của hạt phải nộp” và “Thuế giao thông công cộng phải nộp”.

Hàng bán được giao ra ngoài hạt không chịu thuế của hạt. Với những lần bán đó, hãy tạo mã thứ hai, “Thuế bán hàng 4.75%”, chỉ gồm thành phần của bang và của khu giao thông công cộng, ghi vào chính hai tài khoản ấy.
:::

Hãy tạo một mã cho mỗi tổ hợp thành phần có thể áp dụng. Khi thuế suất của một thành phần thay đổi, hãy tạo các mã mới với thuế suất mới và giữ nguyên các tài khoản.

## Đi qua (100%)

Với `Pass-through (100%)`, toàn bộ số tiền của dòng là thuế. Hãy dùng nó khi bạn nộp riêng tiền thuế mà không có số tiền chưa thuế đi kèm, chẳng hạn VAT hàng nhập khẩu nộp cho hải quan hoặc cho đại lý giao nhận.

## Tính thuế ngược (reverse charge)

Theo cơ chế tính thuế ngược, bạn mua hàng mà không bị tính thuế và phải tự kê khai khoản thuế đó, như thể bạn vừa là người bán vừa là người mua. Cơ chế này thường gặp với dịch vụ mua từ nước ngoài.

Hãy đánh dấu `Reverse charged` trên một mã `Custom %`. Khi đó Manager tính thuế và ghi sổ hai lần, một lần là thuế phải nộp và một lần là thuế được khấu trừ. Hai khoản triệt tiêu nhau trong `Tax payable`, số tiền bạn trả cho nhà cung cấp không đổi, và cả hai số liệu đều xuất hiện trong các báo cáo thuế của bạn.

::: example Phần mềm mua từ nước ngoài giá 1,000, tính thuế ngược 5%
| Tài khoản | Nợ | Có |
|---|--:|--:|
| Chi phí máy tính | 1,000.00 | |
| Thuế phải nộp | 50.00 | |
| Thuế phải nộp | | 50.00 |
| Tài khoản phải trả | | 1,000.00 |

Bạn trả cho nhà cung cấp 1,000. Khoản 50 được báo cáo vừa là thuế trên doanh số bán vừa là thuế trên hàng mua của mã này.
:::

Một mã có thuế suất 0% cũng để lại cùng số dư ấy, nhưng tờ khai thuế thường yêu cầu cả hai số liệu. Mã tính thuế ngược sinh ra là để làm việc đó.

## Chế độ thuế suất khoán

Theo chế độ thuế suất khoán, bạn tính cho khách hàng thuế suất phổ thông nhưng nộp cho cơ quan thuế một tỷ lệ phần trăm thấp hơn, và bạn không khấu trừ thuế trên hàng mua. Phần chênh lệch là của bạn, được giữ lại làm thu nhập.

Hãy thiết lập bằng một mã `Multiple rates` có hai thành phần:

| Thành phần | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Khoản thuế khách hàng nhìn thấy | Ví dụ “GST” | 10 | Tài khoản thuế của bạn |
| Phần bạn giữ lại | Để trống | -3 | Chính tài khoản thuế đó |

Khách hàng bị tính 10%. Chỉ 7% nằm lại trong tài khoản thuế. 3% còn lại được cộng vào tài khoản thu nhập trên dòng.

::: example Một lần bán hàng 100 theo mã này
| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải thu | 110.00 | |
| Bán hàng | | 103.00 |
| Thuế phải nộp | | 7.00 |
:::

Cả hai thành phần đều được tính trên số tiền trước thuế. Nếu chế độ của bạn quy định tỷ lệ phần trăm tính trên tổng số đã bao gồm thuế, hãy quy đổi trước. Theo chế độ như vậy, đừng dùng mã thuế trên hàng mua: hãy nhập chúng với thuế đã gộp vào giá gốc.

## Các tài khoản thuế riêng

Theo mặc định, mọi mã đều ghi vào `Tax payable`. Nếu bạn cần các số dư riêng, chẳng hạn cho hai loại thuế khác nhau nộp cho hai cơ quan, hãy tạo các tài khoản nợ phải trả trong [sơ đồ tài khoản](/accountants/chart-of-accounts/) và chọn chúng trong `Account` trên mã thuế.

## Để mã thuế tự điền

Hiếm khi bạn muốn tự tay chọn mã thuế trên từng dòng.

| Đặt mặc định trên | Ở đâu | Tác dụng |
|---|---|---|
| Một tài khoản | `Settings` → `Chart of Accounts` → tài khoản → `Autofill` → `Tax Code` | Chọn tài khoản trên một dòng sẽ tự điền mã |
| Một mặt hàng tồn kho hoặc không tồn kho | Mặt hàng → `Autofill` → `Tax Code` | Chọn mặt hàng sẽ tự điền mã |

## Thay đổi thuế suất

Khi nhà nước thay đổi một thuế suất, hãy **tạo một mã thuế mới** cho thuế suất mới và đánh dấu `Inactive` trên mã cũ. Đừng sửa thuế suất trên mã hiện có: làm vậy sẽ tính lại thuế trên mọi giao dịch cũ đã dùng mã đó.

Một mã đã ngừng dùng không còn được đưa ra khi bạn chọn mã thuế trên một dòng. Các giao dịch cũ vẫn giữ mã đó, và bạn có thể bỏ đánh dấu `Inactive` nếu mã được dùng trở lại. Mã đã được dùng thì không thể xóa. Đổi tên mã cũ, ví dụ thành “GST 10% (đến hết 2025)”, giúp các báo cáo cũ dễ đọc hơn.

## Tiếp theo

- [Thuế trên giao dịch](/tax/tax-on-transactions/): số tiền đã bao gồm thuế và chưa bao gồm thuế.
- [Báo cáo thuế](/tax/tax-reports/): số liệu cho tờ khai của bạn, và việc nộp thuế.
