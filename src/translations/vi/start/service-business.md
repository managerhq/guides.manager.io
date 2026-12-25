---
title: "Thiết lập cho doanh nghiệp dịch vụ một người"
navTitle: "Doanh nghiệp dịch vụ một người"
description: "Cách thiết lập cho người làm tự do, chuyên gia tư vấn, thợ lành nghề và những người tự kinh doanh khác bán thời gian làm việc của mình. Nên bật thẻ nào, tạo tài khoản nào và bỏ qua những gì."
sourceHash: "dbb04d141310"
---
Cách thiết lập này hợp với bạn nếu bạn làm việc cho chính mình và bán dịch vụ: kế toán viên, luật sư, chuyên gia tư vấn, thợ sửa ống nước, thợ mộc, kỹ thuật viên sửa chữa, nhà thiết kế, lập trình viên. Bạn không giữ hàng tồn kho, không có nhân viên, thường trả tiền ngay khi mua và không có người góp vốn chung.

Bạn muốn báo giá, lập hóa đơn, ghi lại thời gian và chi phí cho từng công việc, tính thuế nếu bắt buộc, và xem mình đã kiếm được bao nhiêu. Mọi việc dưới đây mất khoảng nửa giờ.

## 1. Tạo doanh nghiệp

Tạo doanh nghiệp rồi nhập thông tin và logo của bạn: xem [Cài đặt và tạo doanh nghiệp](/start/install/).

## 2. Bật các thẻ

Bấm `Customize` và đánh dấu chọn các thẻ sau.

| Thẻ | Lý do |
|---|---|
| `Bank and Cash Accounts` | Doanh nghiệp nào cũng cần ít nhất một nơi để tiền, dù đó chỉ là túi của bạn |
| `Receipts`, `Payments` | Tiền vào và tiền ra |
| `Customers`, `Sales Invoices` | Để lập hóa đơn cho khách hàng và xem ai còn nợ bạn |
| `Capital Accounts` | Để ghi nhận tiền bạn đưa vào doanh nghiệp và rút ra khỏi doanh nghiệp |

Chỉ thêm các thẻ sau nếu chúng phù hợp với bạn.

| Thẻ hoặc thiết lập | Thêm nếu |
|---|---|
| `Sales Quotes` | Khách hàng muốn có báo giá, bản dự toán hoặc đề xuất trước khi bạn bắt đầu |
| `Billable Time` | Bạn tính phí theo giờ. Xem [Thời gian tính phí và chi phí chi hộ](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Bạn trả tiền vật tư hoặc các chi phí khác thay cho khách hàng rồi tính lại cho họ |
| `Expense Claims` | Bạn thường trả chi phí của doanh nghiệp bằng tiền cá nhân. Xem [Chi phí xin thanh toán](/purchases/expense-claims/) |
| `Inter Account Transfers` | Bạn có nhiều hơn một tài khoản ngân hàng hoặc tiền mặt và chuyển tiền qua lại giữa chúng |
| `Fixed Assets` | Bạn sở hữu thiết bị, dụng cụ hoặc xe mà bạn trích khấu hao. Xem [Tài sản cố định](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Bạn mua chịu và trả hóa đơn của nhà cung cấp sau |

Nếu chưa chắc về một thẻ nào đó, cứ để nó tắt. Bạn có thể thêm vào đúng ngày bạn cần.

## 3. Thêm tài khoản ngân hàng của bạn

Thêm từng tài khoản mà doanh nghiệp sử dụng: xem [Tài khoản ngân hàng và tiền mặt](/banking/bank-accounts/). Thẻ tín dụng của doanh nghiệp và hộp tiền mặt chi vặt cũng được thêm theo cách đó.

## 4. Tạo các tài khoản của bạn

Vào `Settings` → `Chart of Accounts` và tạo các tài khoản thu nhập và chi phí bạn cần. Hãy giữ danh sách thật ngắn.

| Loại | Ví dụ |
|---|---|
| Thu nhập | “Phí dịch vụ”, hoặc “Công việc tính theo giờ” và “Công việc giá cố định” nếu bạn muốn xem riêng từng loại. “Thu nhập khác” cho những khoản lặt vặt |
| Chi phí | “Tiền thuê”, “Điện thoại và internet”, “Đi lại”, “Dụng cụ và thiết bị”, “Bảo hiểm”, “Phí dịch vụ chuyên môn”, “Phí ngân hàng” |

::: tip Khớp với tờ khai thuế của bạn
Hãy xem các khoản mục chi phí trên tờ khai thuế mà bạn nộp với tư cách người tự kinh doanh, và đặt tên các tài khoản chi phí theo đó. Cuối năm, các con số cứ thế điền thẳng vào.
:::

Những tài khoản mà các thẻ cần đến sẽ được Manager thêm khi bạn dùng thẻ lần đầu: `Accounts receivable` cùng với hóa đơn đầu tiên, `Billable time` cùng với lần ghi thời gian đầu tiên. Bạn có thể đổi tên chúng, nhưng không thể xóa khi chúng đang được dùng. Với chủ sở hữu duy nhất, `Retained earnings` đơn giản là phần lợi nhuận bạn để lại trong doanh nghiệp. Bạn có thể đổi tên nó thành một tên như “Vốn chủ sở hữu”. Xem [Sơ đồ tài khoản](/accountants/chart-of-accounts/).

## 5. Thêm chính bạn làm chủ sở hữu

Mở `Capital Accounts` và thêm một tài khoản vốn mang tên bạn. Tiền bạn đưa vào là một phiếu thu ghi vào tài khoản đó. Tiền bạn rút ra cho bản thân là một phiếu chi ghi vào tài khoản đó. Cả hai đều không phải thu nhập hay chi phí. Xem [Tài khoản vốn](/assets/capital-accounts/).

## 6. Thuế, nếu bạn phải tính

Nếu bạn phải tính thuế bán hàng, VAT hoặc GST trên dịch vụ của mình, hãy tạo các mã thuế tại `Settings` → `Tax Codes` trước hóa đơn đầu tiên: xem [Mã thuế](/tax/tax-codes/). Trước đó hãy xem `Extensions` trên thanh trên cùng, phòng khi đã có sẵn bộ thiết lập cho quốc gia của bạn. Nếu dịch vụ của bạn không chịu thuế, hãy bỏ qua bước này và các trường về thuế sẽ không hiện ra làm vướng bạn.

## 7. Làm cho hóa đơn trông đúng ý

- Đặt số hóa đơn tự động và điều khoản thanh toán thường dùng bằng `Form Defaults` trên thẻ `Sales Invoices`.
- Đưa thông tin ngân hàng và hướng dẫn thanh toán của bạn vào chân trang: xem [Chủ đề và chân trang](/customize/themes-and-footers/).
- Thiết lập [email](/customize/email/) để bạn có thể gửi hóa đơn từ Manager.

## Công việc hằng ngày

| Việc xảy ra | Bạn ghi nhận gì |
|---|---|
| Khách hàng hỏi giá | Một báo giá. Khi họ chấp nhận, dùng `Copy to` để tạo hóa đơn |
| Bạn làm việc tính theo giờ | Thời gian tính phí, ghi ngay trong lúc làm. Đưa vào hóa đơn khi bạn tính tiền khách hàng |
| Bạn hoàn thành một công việc | Một hóa đơn bán hàng |
| Khách hàng thanh toán | Một phiếu thu cho hóa đơn đó. Xem [Thu tiền khách hàng](/sales/getting-paid/) |
| Bạn mua thứ gì đó cho doanh nghiệp từ tài khoản của doanh nghiệp | Một phiếu chi, ghi vào tài khoản chi phí |
| Bạn mua thứ gì đó cho doanh nghiệp bằng tiền của chính mình | Một khoản chi phí xin thanh toán, với chính bạn trong ô `Paid by` |
| Bạn mua vật tư cho công việc của một khách hàng | Một phiếu chi ghi vào `Billable expenses`, có chọn khách hàng |
| Bạn rút tiền cho bản thân | Một phiếu chi ghi vào tài khoản vốn của bạn |

## Giữ cho đơn giản

- Nếu mọi khách hàng đều trả tiền ngay và không ai cần hóa đơn, bạn có thể bỏ `Customers` và `Sales Invoices`, và ghi mỗi lần bán hàng thành một phiếu thu.
- Nếu bạn bắt đầu giữa chừng một năm, hoặc chuyển từ phần mềm khác sang, hãy nhập tình hình đầu kỳ của bạn: xem [Thiết lập để dùng thật](/start/setup-checklist/).
- Chưa chắc một thứ gì đó sẽ hoạt động ra sao? Hãy thử trước trong một [doanh nghiệp thử](/start/practice-business/).
