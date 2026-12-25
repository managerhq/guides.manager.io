---
title: "Cuối năm tài chính và lợi nhuận giữ lại"
description: "Manager không có bút toán kết chuyển. Lợi nhuận giữ lại hoạt động thế nào, cần làm gì khi kết thúc năm tài chính, và một danh sách kiểm tra."
navTitle: "Cuối năm tài chính"
sourceHash: "44fa56712d7b"
---
Trong nhiều hệ thống kế toán, bạn phải “khóa sổ cuối năm”: một quy trình kết chuyển lợi nhuận của năm vào lợi nhuận giữ lại và đưa các tài khoản thu nhập, chi phí về số không. Manager không có quy trình như vậy, vì không cần đến.

## Cách hoạt động

Mọi số tiền ghi vào một tài khoản thu nhập hoặc chi phí cũng đồng thời được tính vào `Retained earnings` trên bảng cân đối kế toán.

Vì vậy:

- **Bảng cân đối kế toán luôn bao gồm lợi nhuận tính đến hiện tại.** Tại bất kỳ ngày nào, `Retained earnings` là toàn bộ lãi lỗ đã ghi nhận từ trước đến ngày đó, cộng với mọi khoản ghi trực tiếp vào `Retained earnings`.
- **Báo cáo thu nhập chỉ cộng số liệu của một khoảng ngày.** Với khoảng từ ngày 1 tháng 1 đến ngày 31 tháng 12, báo cáo thể hiện năm đó. Năm mới bắt đầu từ số không vì bạn yêu cầu khoảng ngày khác.

::: owner
Hãy nghĩ đến một chiếc ô tô. Đồng hồ công tơ mét cho biết tổng số kilômét xe đã chạy từ trước đến nay: đó là lợi nhuận giữ lại. Đồng hồ đo hành trình cho biết số kilômét kể từ lần gần nhất bạn chọn bắt đầu đếm: đó là báo cáo thu nhập. Bắt đầu một năm mới là bấm nút đặt lại đồng hồ đo hành trình. Đồng hồ công tơ mét không hề thay đổi.
:::

Trên thẻ `Summary`, `Net profit (loss)` ở bên phải đã nằm sẵn trong `Retained earnings` ở bên trái.

## “Chuyển sang năm mới” trong Manager nghĩa là gì

Chỉ một việc: thay đổi khoảng ngày bạn xem.

1. Trên thẻ `Summary`, bấm `Edit`.
2. Đánh dấu chọn `Show balances for specified period`.
3. Đặt `From` là ngày đầu tiên của năm tài chính mới.
4. Bấm `Update`.

Đối với báo cáo, hãy tạo báo cáo mới, hoặc tạo bản sao báo cáo của năm trước rồi đổi ngày.

## Xem lợi nhuận của năm tách khỏi các năm trước

Bảng cân đối kế toán thể hiện một con số `Retained earnings` duy nhất. Để xem con số đó hình thành thế nào, hãy dùng `Reports` → `Statement of Changes in Equity`. Đối với lợi nhuận giữ lại, báo cáo này thể hiện số dư đầu kỳ, lãi hoặc lỗ trong kỳ, các biến động khác và số dư cuối kỳ.

## Chuyển lợi nhuận cho chủ sở hữu

Lợi nhuận được xử lý thế nào tùy thuộc vào loại hình doanh nghiệp. Không việc nào trong số này diễn ra tự động.

| Doanh nghiệp | Thông thường | Cách làm |
|---|---|---|
| Doanh nghiệp một chủ | Lợi nhuận thuộc về chủ sở hữu. Nhiều người để lại trong `Retained earnings`; một số chuyển sang tài khoản vốn của chủ sở hữu | Bút toán nhật ký: ghi Nợ `Retained earnings`, ghi Có `Capital Accounts` → chủ sở hữu |
| Công ty hợp danh | Lợi nhuận được chia cho các thành viên hợp danh theo thỏa thuận | Bút toán nhật ký: ghi Nợ `Retained earnings`, ghi Có tài khoản vốn của từng thành viên hợp danh |
| Công ty | Lợi nhuận nằm lại trong `Retained earnings` cho đến khi công bố chia cổ tức | Bút toán nhật ký: ghi Nợ `Retained earnings`, ghi Có một tài khoản “Cổ tức phải trả” |

Các ví dụ cụ thể có trong [Bút toán nhật ký](/accountants/journal-entries/).

## Cách thiết lập đơn giản hơn cho doanh nghiệp một chủ

Nếu bạn là chủ sở hữu duy nhất thì toàn bộ lợi nhuận là của bạn, và mọi thứ trong `Retained earnings` cũng vậy. Khi đó bạn hoàn toàn có thể không cần đến tài khoản vốn và các bút toán chuyển cuối năm.

1. Vào `Settings` → `Chart of Accounts`, bấm `Edit` bên cạnh `Retained earnings` và đổi tên nó, ví dụ thành “Vốn của chủ sở hữu”.
2. Khi bạn đưa tiền vào doanh nghiệp, hãy ghi phiếu thu vào tài khoản đó. Khi bạn rút tiền ra, hãy ghi phiếu chi vào tài khoản đó.
3. Đặt cho các dòng đó một mô tả nhất quán, chẳng hạn “Rút vốn” và “Góp vốn”.

Khi đó bảng cân đối kế toán chỉ có một dòng vốn chủ sở hữu. Để xem năm nay bạn đã rút bao nhiêu, hãy tạo một `Statement of Changes in Equity` cho năm đó: các biến động trên tài khoản được cộng theo mô tả, nên mọi dòng có mô tả “Rút vốn” xuất hiện thành một con số bên cạnh lợi nhuận của năm.

Cách này chỉ phù hợp với doanh nghiệp có một chủ sở hữu. Khi có thành viên góp vốn hoặc cổ đông, bạn cần biết phần của từng người, và đó chính là mục đích của [tài khoản vốn](/assets/capital-accounts/).

## Danh sách kiểm tra cuối năm

| Bước | Hướng dẫn |
|---|---|
| Đối chiếu từng tài khoản ngân hàng với sao kê tại ngày kết thúc năm | [Đối chiếu ngân hàng](/banking/reconciliation/) |
| Xử lý hết `Suspense` và các giao dịch ngân hàng chưa phân loại | [Tài khoản “Đang đợi”](/accountants/suspense/) |
| Rà soát `Aged Receivables`. Xóa sổ các khoản nợ sẽ không thu được | [Khách hàng](/sales/customers/) |
| Rà soát `Aged Payables`. Kiểm tra xem còn hóa đơn nhà cung cấp nào chưa nhập không | [Nhà cung cấp](/purchases/suppliers/) |
| Kiểm kê hàng tồn kho. Ghi giảm phần thiếu hụt. Chạy `Inventory Cost Correction` | [Tính giá hàng tồn kho](/inventory/costing/) |
| Nhập khấu hao của năm | [Tài sản cố định và khấu hao](/assets/fixed-assets/) |
| Nhập các khoản trích trước và trả trước | [Bút toán nhật ký](/accountants/journal-entries/) |
| Nhập tỷ giá hối đoái cho ngày kết thúc năm, nếu bạn có ngoại tệ | [Thiết lập tiền tệ](/currencies/setup/) |
| Kiểm tra `Tax payable` so với các tờ khai thuế của bạn | [Báo cáo thuế](/tax/tax-reports/) |
| Lập báo cáo thu nhập, bảng cân đối kế toán và bảng cân đối số phát sinh | [Báo cáo tài chính](/reports/financial-statements/) |
| Tạo một bản sao lưu và lưu giữ nó | [Sao lưu và khôi phục](/admin/backup/) |
| Đặt ngày khóa sổ là ngày kết thúc năm | [Ngày khóa sổ](/accountants/lock-date/) |
| Chuyển kỳ của thẻ `Summary` sang năm mới | Xem ở trên |
