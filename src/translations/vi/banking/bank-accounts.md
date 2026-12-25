---
title: "Tài khoản ngân hàng và tiền mặt"
description: "Thêm tài khoản ngân hàng, két tiền mặt và thẻ tín dụng, và hiểu các số dư Manager hiển thị cho từng tài khoản."
sourceHash: "cf1b30d7cb99"
---
Trong Manager, tài khoản ngân hàng hoặc tiền mặt là bất kỳ nơi nào doanh nghiệp giữ tiền: tài khoản thanh toán, tài khoản tiết kiệm, két tiền mặt, quỹ tiền mặt lẻ, dịch vụ thanh toán như PayPal, hoặc thẻ tín dụng. Manager xử lý tất cả theo cùng một cách.

Nếu chưa bật, hãy bật thẻ `Bank and Cash Accounts` bằng `Customize`.

## Thêm tài khoản

1. Mở `Bank and Cash Accounts` và bấm `New Bank or Cash Account`.
2. Điền biểu mẫu rồi bấm `Create`.

| Trường | Nhập gì |
|---|---|
| `Name` | Tên bạn gọi tài khoản, ví dụ “Tài khoản doanh nghiệp ANZ” hoặc “Két cửa hàng” |
| `Code` | Mã ngắn, không bắt buộc |
| `Currency` | Chỉ hiện nếu bạn có ngoại tệ. Để trống nếu tài khoản dùng loại tiền tệ mặc định của bạn |
| `Division` | Chỉ hiện nếu bạn dùng bộ phận |
| `Control account` | Chỉ hiện nếu bạn đã tạo tài khoản kiểm soát tùy chỉnh cho tài khoản ngân hàng. Dùng trường này để trình bày thẻ tín dụng như một khoản nợ phải trả: xem [Tài khoản kiểm soát](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Đánh dấu để ghi lại số IBAN |
| `Can have pending transactions` | Đánh dấu cho những tài khoản mà một khoản chi có thể được ghi nhận trước khi ngân hàng xử lý. Giải thích ở bên dưới |
| `Credit limit` | Đánh dấu để ghi lại hạn mức thấu chi hoặc hạn mức thẻ |
| `Inactive` | Ẩn tài khoản đã đóng khỏi các danh sách |

Tài khoản mới có số dư bằng không. Để nhập số tiền đang có sẵn trong đó, vào `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Xem [Số dư đầu kỳ](/accountants/starting-balances/).

::: note Chỉ thêm những tài khoản thuộc về doanh nghiệp
Đừng thêm tài khoản ngân hàng cá nhân hoặc thẻ cá nhân mà bạn chỉ thỉnh thoảng dùng cho việc kinh doanh. Thay vào đó, hãy ghi nhận những gì đã mua bằng nó thành một [khoản chi phí xin thanh toán](/purchases/expense-claims/).
:::

Khi bạn thêm tài khoản đầu tiên, Manager tạo hai tài khoản trong sơ đồ tài khoản: `Cash & cash equivalents`, là tổng của tất cả tài khoản ngân hàng và tiền mặt trên bảng cân đối kế toán, và `Inter Account Transfers`, được giải thích trong [Chuyển tiền giữa các tài khoản](/banking/transfers/).

## Tiền vào, tiền ra

Có ba thẻ ghi nhận biến động của tài khoản ngân hàng hoặc tiền mặt:

| Thẻ | Ghi nhận |
|---|---|
| `Receipts` | Tiền nhận được |
| `Payments` | Tiền chi ra |
| `Inter Account Transfers` | Tiền chuyển từ tài khoản này sang tài khoản khác của bạn |

Xem [Phiếu thu và phiếu chi](/banking/receipts-and-payments/).

## Các cột

| Cột | Ý nghĩa |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Các giao dịch đã nhập từ sao kê nhưng chưa được gán tài khoản. Bấm vào con số để xử lý chúng |
| `Cleared balance` | Tổng các giao dịch ngân hàng đã xử lý. Số này phải khớp với sao kê ngân hàng của bạn |
| `Pending deposits` | Tiền bạn đã ghi nhận là đã thu nhưng ngân hàng chưa xử lý |
| `Pending withdrawals` | Các khoản chi bạn đã ghi nhận nhưng ngân hàng chưa xử lý |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Số tiền tài khoản sẽ có khi mọi giao dịch đã được xử lý xong. Đây là số dư trên sổ sách của bạn |
| `Last Bank Reconciliation` | Ngày của lần đối chiếu gần nhất của tài khoản |

Dùng `Edit columns` để chọn những cột được hiển thị.

## Đang chờ xử lý và đã xử lý

Một số giao dịch cần thời gian. Bạn viết séc ngày 28 và nhà cung cấp nộp séc vào ngân hàng ngày 4. Bạn nhận thanh toán bằng thẻ vào thứ Sáu và tiền về tài khoản vào thứ Hai.

Nếu tài khoản được đánh dấu `Can have pending transactions`, mỗi phiếu thu, phiếu chi và giao dịch chuyển tiền của tài khoản đó có một trường `Cleared`:

| Lựa chọn | Ý nghĩa |
|---|---|
| `On the same date` | Ngân hàng xử lý giao dịch vào đúng ngày giao dịch |
| `On a later date` | Nhập ngày giao dịch xuất hiện trên sao kê ngân hàng. Để trống ngày khi bạn vẫn còn đang chờ: khi đó giao dịch ở trạng thái `Pending` |

Trên sổ sách của bạn, giao dịch được tính từ ngày của chính nó. Khi so với sao kê ngân hàng, giao dịch được tính từ ngày ngân hàng xử lý. Chính sự khác biệt đó làm cho việc [đối chiếu ngân hàng](/banking/reconciliation/) thực hiện được.

Với két tiền mặt, đừng đánh dấu `Can have pending transactions`. Tiền mặt không bao giờ ở trạng thái chờ xử lý. Bạn cũng có thể không đánh dấu với tài khoản ngân hàng mà bạn chỉ ghi sổ bằng cách nhập sao kê: giao dịch nhập từ sao kê luôn được coi là đã xử lý vào đúng ngày của nó.

### Khi giao dịch đang chờ được xử lý xong

Trên thẻ `Bank and Cash Accounts`, bấm vào con số dưới `Pending deposits` hoặc `Pending withdrawals` của tài khoản. Manager liệt kê các giao dịch còn đang chờ. Bấm `Edit` ở giao dịch đã về đến ngân hàng và nhập ngày ghi trên sao kê.

## Tài khoản tiền mặt

Tạo một tài khoản tiền mặt cho mỗi nơi bạn giữ tiền mặt thực tế: “Két cửa hàng”, “Quỹ tiền mặt lẻ”. Ghi nhận doanh thu bán hàng thu tiền ngay thành phiếu thu vào két, và việc nộp tiền bán hàng vào ngân hàng thành một giao dịch chuyển tiền nội bộ từ két sang tài khoản ngân hàng.

Hãy kiểm đếm tiền mặt thường xuyên và so với số dư trong Manager. Nếu có chênh lệch, ghi một phiếu chi (thiếu tiền) hoặc phiếu thu (thừa tiền) vào một tài khoản, chẳng hạn “Thừa thiếu tiền mặt”.

## Thẻ tín dụng

Thẻ tín dụng thuộc về doanh nghiệp là một tài khoản ngân hàng có số dư âm. Các lần mua hàng là phiếu chi từ thẻ, nên số dư giảm xuống. Các khoản hoàn tiền và việc thanh toán dư nợ thẻ làm số dư tăng trở lại.

1. Thêm thẻ như một tài khoản ngân hàng. Đánh dấu `Credit limit` để ghi lại hạn mức của thẻ.
2. Ghi nhận mỗi lần mua hàng thành một phiếu chi từ thẻ.
3. Ghi nhận việc thanh toán dư nợ thẻ thành một giao dịch chuyển tiền nội bộ từ tài khoản ngân hàng của bạn sang thẻ.

Nếu bạn đã nợ tiền trên thẻ khi bắt đầu dùng Manager, hãy nhập số dư đầu kỳ của thẻ là một số âm.

Bạn có thể trình bày thẻ trên bảng cân đối kế toán theo hai cách. Cả hai đều đúng.

| Thẻ nằm ở đâu | Cách làm | Phù hợp khi |
|---|---|---|
| Bên trong `Cash & cash equivalents`, làm giảm số này | Không cần làm gì. Đây là mặc định | Bạn muốn nhìn qua là biết còn lại bao nhiêu tiền sau khi trả hết nợ thẻ |
| Là một khoản nợ phải trả | Tạo một tài khoản kiểm soát tùy chỉnh cho tài khoản ngân hàng trong phần nợ phải trả, đặt tên chẳng hạn là “Thẻ tín dụng”, rồi chọn nó ở `Control account` trên thẻ. Xem [Tài khoản kiểm soát](/accountants/control-accounts/) | Bạn muốn thấy riêng những gì mình có và những gì mình nợ. Tốt hơn nếu bạn không trả hết nợ thẻ hằng tháng |

Trên thẻ `Bank and Cash Accounts`, số dư của thẻ tín dụng là số âm trong cả hai trường hợp. Trong phần nợ phải trả trên thẻ `Summary`, cũng số dư đó được hiển thị là một khoản nợ mang số dương.

## Nhập sao kê thay vì gõ tay

Nếu ngân hàng cho phép tải sao kê về, bạn có thể nhập sao kê rồi phân loại từng dòng, thay vì tự nhập từng phiếu thu và phiếu chi. Xem [Nhập sao kê ngân hàng](/banking/import-bank-statements/).
