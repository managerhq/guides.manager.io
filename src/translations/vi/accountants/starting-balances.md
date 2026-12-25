---
title: "Số dư đầu kỳ"
description: "Cách đưa một doanh nghiệp đang hoạt động vào Manager. Chọn ngày bắt đầu và nhập những gì bạn có và nợ vào ngày đó."
sourceHash: "54928ee58f72"
---
Một doanh nghiệp hoàn toàn mới không có gì để đưa vào: hãy bỏ qua hướng dẫn này. Một doanh nghiệp đã tồn tại thì có số dư ngân hàng, hóa đơn chưa thanh toán, hàng trong kho, thiết bị và các khoản nợ vào ngày bắt đầu dùng Manager. Đó là số dư đầu kỳ của doanh nghiệp.

## Chọn ngày bắt đầu

Chọn ngày mà từ đó mọi giao dịch sẽ được nhập vào Manager. Ngày đầu tiên của năm tài chính là dễ nhất, vì bạn có thể lấy số liệu từ bảng cân đối kế toán cuối năm trước. Ngày đầu tiên của bất kỳ tháng nào cũng được.

Số dư đầu kỳ của bạn là số dư **vào cuối ngày liền trước**.

Manager không có trường nào cho ngày bắt đầu. Số dư đầu kỳ chỉ đơn giản được đặt trước mọi giao dịch có ngày. Bạn giữ đúng ngày bắt đầu bằng cách không nhập giao dịch thông thường nào có ngày trước ngày đó.

## Nhập số dư đầu kỳ ở đâu

Vào `Settings` → `Starting Balances`. Màn hình liệt kê một mục cho mỗi loại tài khoản có thể có số dư đầu kỳ. Mở một mục và bấm `New Starting Balance`.

| Mục | Bạn nhập gì |
|---|---|
| `Bank and Cash Accounts` | Tài khoản và `Cleared balance` của nó: số dư trên sao kê ngân hàng tại thời điểm bắt đầu |
| `Sales Invoices` | Đối với hóa đơn đã được thanh toán một phần trước ngày bắt đầu: hóa đơn đó và `Partial payment` |
| `Purchase Invoices` | Tương tự, đối với hóa đơn của nhà cung cấp |
| `Inventory Items` | Số lượng và `Average cost` của từng mặt hàng |
| `Fixed Assets` | `Acquisition cost` và `Accumulated depreciation` của từng tài sản |
| `Intangible Assets` | Nguyên giá và khấu hao lũy kế |
| `Investments` | Số lượng và `Market price` |
| `Employees` | Số dư là `Debit` hay `Credit`, và số tiền |
| `Capital Accounts` | `Debit` hay `Credit`, và số tiền |
| `Special Accounts` | `Debit` hay `Credit`, và số tiền |
| `Balance Sheet Accounts` | Đối với các tài khoản do bạn tự tạo: `Debit` hay `Credit`, và số tiền |
| `Exchange Rates` | Tỷ giá của từng ngoại tệ tại thời điểm bắt đầu |

Tài khoản thu nhập và chi phí không có số dư đầu kỳ. Chúng bắt đầu từ số không.

::: tip Nợ hay Có?
Tài sản có số dư bên Nợ. Nợ phải trả và vốn chủ sở hữu có số dư bên Có. Vì vậy, một khoản vay bạn còn nợ là số dư Có. Tiền lương bạn còn nợ nhân viên là số dư Có. Tiền nhân viên nợ bạn là số dư Nợ.
:::

## Tài khoản ngân hàng

Nhập số dư ghi trên sao kê ngân hàng vào cuối ngày liền trước ngày bắt đầu của bạn, vào trường `Cleared balance`.

Nếu có những tờ séc bạn đã ký phát hoặc những khoản tiền bạn đã nộp mà chưa xuất hiện trên sao kê, hãy nhập từng khoản như một phiếu chi hoặc phiếu thu thông thường, ghi ngày phát sinh của nó, và để ở trạng thái đang chờ xử lý. Xem [Đối chiếu ngân hàng](/banking/reconciliation/).

Để kiểm tra, hãy xem thẻ `Bank and Cash Accounts`. `Cleared balance` phải bằng số trên sao kê, và `Actual balance` phải bằng số dư trong sổ sách cũ của bạn, phần chênh lệch là `Pending deposits` và `Pending withdrawals`.

## Khách hàng và nhà cung cấp

Không có một “số dư đầu kỳ” duy nhất cho một khách hàng. Manager cần biết những hóa đơn nào chưa thanh toán, để các khoản thanh toán được khớp đúng và để bản kê giao dịch cùng các báo cáo tuổi nợ được chính xác.

1. Với mỗi hóa đơn chưa thanh toán tại thời điểm bắt đầu, hãy tạo hóa đơn đó trong thẻ `Sales Invoices` với ngày phát hành, ngày đến hạn và số tham chiếu **gốc**.
2. Nếu một hóa đơn đã được thanh toán một phần, vào `Settings` → `Starting Balances` → `Sales Invoices`, bấm `New Starting Balance`, chọn hóa đơn và nhập số tiền đã nhận vào `Partial payment`.

Làm tương tự cho nhà cung cấp với `Purchase Invoices`.

Một khách hàng đã trả trước cho bạn, hoặc được bạn nợ một khoản hoàn tiền, được nhập dưới dạng giấy báo có.

::: warning Hóa đơn cũ và lợi nhuận năm nay
Một hóa đơn có ngày trước ngày bắt đầu sẽ ghi nhận thu nhập của nó vào ngày cũ đó. Nếu thẻ `Summary` của bạn hiển thị toàn bộ thời gian, khoản thu nhập đó được tính vào con số lợi nhuận. Hãy đặt kỳ của thẻ Tổng hợp là năm tài chính hiện tại để loại nó ra: trên thẻ `Summary`, bấm `Edit`, đánh dấu chọn `Show balances for specified period` và đặt khoảng ngày. Xem [Thẻ Tổng hợp](/reports/summary/).
:::

## Hàng tồn kho

Với mỗi mặt hàng, trong `Settings` → `Starting Balances` → `Inventory Items`:

1. Chọn mặt hàng trong `Inventory Item`.
2. Đánh dấu chọn `Qty on hand` và nhập số lượng tại từng vị trí kho.
3. Nếu bạn đã mua hàng mà hàng chưa về, đánh dấu chọn `Qty to receive` và nhập số lượng theo từng nhà cung cấp. Nếu bạn đã bán hàng mà chưa giao, đánh dấu chọn `Qty to deliver` và nhập số lượng theo từng khách hàng.
4. Nhập `Average cost` cho mỗi đơn vị. Manager hiển thị `Qty owned` và `Total cost`.

Sau đó, hãy thêm một chi phí đơn vị cho mặt hàng để những lần bán đầu tiên của bạn có giá vốn: xem [Tính giá hàng tồn kho](/inventory/costing/).

::: warning Hóa đơn cũ cũng làm thay đổi tồn kho
Một hóa đơn chưa thanh toán mà bạn nhập với ngày gốc vẫn tính các mặt hàng tồn kho trên đó. Hóa đơn bán hàng cũ đưa số đơn vị của nó ra khỏi kho, còn hóa đơn mua hàng cũ đưa số đơn vị của nó vào kho, cộng thêm vào số dư đầu kỳ. Vì vậy, số lượng đầu kỳ của một mặt hàng là số lượng **trước** các hóa đơn đó:

- cộng số đơn vị trên các hóa đơn bán hàng cũ chưa thanh toán vào số bạn đã kiểm đếm, và
- không tính số đơn vị trên các hóa đơn mua hàng cũ chưa thanh toán.

Nếu hàng đã được giao hoặc đã nhận, hãy đánh dấu chọn `Also acts as delivery note` hoặc `Also acts as goods receipt` trên hóa đơn cũ. Sau đó kiểm tra rằng `Qty on hand` trên thẻ `Inventory Items` bằng đúng số hàng thực có trên kệ vào ngày bắt đầu của bạn.
:::

## Tài sản cố định

Trước tiên hãy tạo từng tài sản trên thẻ `Fixed Assets`. Sau đó, trong `Starting Balances` → `Fixed Assets`, nhập `Acquisition cost` ban đầu của tài sản và `Accumulated depreciation` tính đến ngày bắt đầu. Phần chênh lệch là giá trị ghi sổ của nó.

## Những khoản còn lại trên bảng cân đối kế toán

Các khoản vay, thuế còn nợ, chi phí phải trả, các khoản trả trước: hãy tạo tài khoản trong sơ đồ tài khoản, rồi nhập số dư của nó trong `Balance Sheet Accounts`.

Đối với `Tax payable`, cách đơn giản nhất là nhập số bạn còn nợ cơ quan thuế tại thời điểm bắt đầu vào bên Có của tài khoản đó.

## Số liệu cân đối như thế nào

Mỗi số dư đầu kỳ tự động ghi vế đối ứng vào `Retained earnings`. Bạn không bao giờ phải nhập một con số để làm cho cân, và không có gì “mất cân đối” khi bạn mới làm được một phần.

Khi bạn đã nhập xong mọi thứ, `Retained earnings` bằng tài sản trừ nợ phải trả trừ vốn của chủ sở hữu tại thời điểm bắt đầu, đúng như nó phải thế.

## Kiểm tra kết quả

1. Mở `Reports` → `Balance Sheet`, tạo một báo cáo có ngày là ngày liền trước ngày bắt đầu của bạn.
2. So sánh từng dòng với bảng cân đối kế toán cuối kỳ từ hệ thống cũ.
3. So sánh tổng của `Accounts receivable` với danh sách hóa đơn khách hàng chưa thanh toán cũ của bạn, và `Accounts payable` với các hóa đơn nhà cung cấp chưa thanh toán.

Nếu `Retained earnings` khác với hệ thống cũ thì có khoản nào đó bị thiếu hoặc bị nhập sai bên, hoặc bảng cân đối kế toán cũ vốn không cân. Hãy tìm nguyên nhân và sửa số dư đầu kỳ đó. Đừng ghi một bút toán điều chỉnh vào `Retained earnings` để ép các con số khớp nhau: làm vậy sẽ che giấu lỗi và để một tài khoản khác bị sai.

## Nếu hệ thống cũ của bạn xuất được bảng cân đối số phát sinh

Hãy dùng nó làm danh sách kiểm tra. Mọi dòng thuộc bảng cân đối kế toán trên đó đều phải được đưa vào Manager qua một trong các mục ở trên. Các dòng thu nhập và chi phí trên bảng cân đối số phát sinh cuối năm đã nằm trong lợi nhuận giữ lại và không cần nhập.

Nếu bạn bắt đầu giữa năm và muốn có thu nhập, chi phí từ đầu năm đến nay trong Manager, hãy nhập các giao dịch từ đầu năm, hoặc ghi một bút toán nhật ký có ngày là ngày liền trước ngày bắt đầu, với tổng lũy kế từ đầu năm của từng tài khoản thu nhập và chi phí, đối ứng với `Retained earnings`.
