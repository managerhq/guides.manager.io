---
title: "Manager ghi sổ kế toán giúp bạn như thế nào"
navTitle: "Manager ghi sổ kế toán như thế nào"
description: "Bạn ghi lại việc đã xảy ra dưới dạng phiếu thu, phiếu chi hoặc hóa đơn. Manager chuyển nó thành bút toán kép. Đây là cách hai thứ đó nối với nhau."
sourceHash: "1e9c951303ec"
---
Các hệ thống kế toán đời cũ, và hầu hết sách giáo khoa, bắt đầu từ sổ nhật ký: bạn viết một bút toán, rồi chuyển nó vào sổ cái. Manager làm theo chiều ngược lại. Bạn ghi lại **việc đã xảy ra**, bằng loại chứng từ mà doanh nghiệp vốn đã có, và Manager suy ra bút toán.

## Bạn ghi chứng từ

| Việc đã xảy ra | Bạn nhập gì vào Manager | Thẻ |
|---|---|---|
| Tiền về một tài khoản ngân hàng hoặc tiền mặt | Một phiếu thu | `Receipts` |
| Tiền rời khỏi một tài khoản ngân hàng hoặc tiền mặt | Một phiếu chi | `Payments` |
| Bạn chuyển tiền giữa các tài khoản của chính mình | Một lần chuyển tiền nội bộ | `Inter Account Transfers` |
| Bạn lập hóa đơn cho một khách hàng sẽ trả tiền sau | Một hóa đơn bán hàng | `Sales Invoices` |
| Một nhà cung cấp lập hóa đơn cho bạn và bạn sẽ trả tiền sau | Một hóa đơn mua hàng | `Purchase Invoices` |
| Bạn hoàn tiền cho khách hàng hoặc giảm số tiền họ nợ | Một giấy báo có | `Credit Notes` |
| Một nhà cung cấp giảm số tiền bạn nợ | Một phiếu ghi nợ | `Debit Notes` |
| Ai đó trả một khoản chi phí của doanh nghiệp bằng tiền túi | Một khoản chi phí xin thanh toán | `Expense Claims` |
| Bạn tính lương cho một nhân viên | Một phiếu trả lương | `Payslips` |
| Bất cứ việc gì không hợp với chỗ nào khác | Một bút toán nhật ký | `Journal Entries` |

Mỗi thẻ chỉ được bật khi bạn cần đến. Một doanh nghiệp bán thu tiền ngay và không có hàng tồn kho có thể chỉ dùng `Bank and Cash Accounts`, `Receipts` và `Payments`, ngoài ra không dùng gì khác. Xem [Chọn các thẻ của bạn](/start/tabs/).

## Manager lập các bút toán

Mỗi chứng từ có một khuôn mẫu cố định. Sau đây là vài ví dụ, mỗi ví dụ cho số tiền 100 và không có thuế:

**Một phiếu chi trả tiền thuê từ tài khoản ngân hàng**

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tiền thuê | 100.00 | |
| Tiền mặt và các khoản tương đương tiền | | 100.00 |

**Một hóa đơn bán hàng cho dịch vụ tư vấn**

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải thu | 100.00 | |
| Thu nhập tư vấn | | 100.00 |

**Một phiếu thu từ khách hàng đó, thanh toán hóa đơn**

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tiền mặt và các khoản tương đương tiền | 100.00 | |
| Tài khoản phải thu | | 100.00 |

Trên các chứng từ, bạn chỉ chọn “tài khoản ngân hàng nào”, “khách hàng nào” và “tài khoản thu nhập hoặc chi phí nào”. Bên còn lại đã được ngầm định bởi loại chứng từ.

Danh sách đầy đủ có trong [Mỗi giao dịch hạch toán những gì](/reference/postings/).

## Sổ cái luôn được cập nhật

Manager không lưu các bút toán sổ cái. Nó tính ra chúng từ chứng từ của bạn mỗi lần hiển thị một con số. Từ đó có ba điều hữu ích:

- **Không có bước “ghi sổ”.** Một chứng từ tác động đến các báo cáo ngay khi bạn lưu nó.
- **Sửa chứng từ là sửa được tất cả.** Nếu bạn thay đổi số tiền, ngày hoặc tài khoản trên một hóa đơn cũ, mọi báo cáo đều phản ánh thay đổi đó. Không có gì phải đảo bút toán rồi nhập lại.
- **Xóa là xóa hẳn.** Một chứng từ đã xóa không để lại dấu vết nào trong các tài khoản.

Chính vì sự tự do đó mà Manager còn có [ngày khóa sổ](/accountants/lock-date/): khi một kỳ đã chốt, bạn khóa nó lại để không ai vô tình thay đổi.

## Xem các bút toán phía sau bất kỳ con số nào

Trên thẻ `Summary`, mọi số dư đều là một liên kết. Bấm vào con số bên cạnh `Accounts receivable` và Manager cho biết ai đang nợ tiền. Bấm vào số dư của một khách hàng và nó liệt kê các hóa đơn và phiếu thu tạo nên số dư đó. Bấm vào con số bên cạnh một tài khoản chi phí và bạn thấy mọi giao dịch trong tài khoản đó, với các cột `Debit` và `Credit`.

Khi một con số trông có vẻ sai, đây là cách tìm ra nguyên nhân: bấm vào nó, và cứ bấm tiếp cho đến khi bạn tới chứng từ.

## Những tài khoản bạn không bao giờ phải tạo

Một số tài khoản tự xuất hiện khi bạn bắt đầu dùng một tính năng:

| Khi bạn thêm | Manager thêm tài khoản |
|---|---|
| Một tài khoản ngân hàng hoặc tiền mặt | `Cash & cash equivalents` |
| Một khách hàng | `Accounts receivable` |
| Một nhà cung cấp | `Accounts payable` |
| Một mặt hàng tồn kho | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Một nhân viên | `Employee clearing account` |
| Một tài sản cố định | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Một mã thuế | `Tax payable` |

Mỗi tài khoản như vậy là một dòng duy nhất trên bảng cân đối kế toán, cộng gộp nhiều số dư nhỏ hơn. `Accounts receivable` là tổng số tiền mà tất cả khách hàng nợ; số tiền của từng khách hàng nằm trên thẻ `Customers`. Kế toán viên gọi chúng là **tài khoản kiểm soát**. Bạn có thể đổi tên chúng và có thể tách chúng ra, nhưng không thể xóa chúng khi tính năng đang được dùng. Xem thêm trong [Tài khoản kiểm soát](/accountants/control-accounts/).

Các tài khoản thu nhập và chi phí là do bạn tự thiết kế. Xem [Sơ đồ tài khoản](/accountants/chart-of-accounts/).

## Khi Manager không biết đặt một khoản vào đâu

Nếu bạn lưu một dòng mà không chọn tài khoản, số tiền sẽ đi vào một tài khoản tên là `Suspense`. Nó chỉ xuất hiện trên thẻ `Summary` khi có chứa thứ gì đó. Hãy coi nó như một danh sách việc cần làm: bấm vào số dư, mở từng giao dịch và chọn tài khoản đúng. Một bộ sổ sách hoàn chỉnh không có số dư `Suspense`. Xem [Tài khoản “Đang đợi”](/accountants/suspense/).
