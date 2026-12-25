---
title: "Thuế trên giao dịch"
description: "Gán mã thuế cho một dòng, số tiền đã bao gồm thuế và chưa bao gồm thuế, và ô đánh dấu khác nhau thế nào giữa các loại chứng từ."
sourceHash: "faf4d62d41a2"
---
Khi bạn đã có ít nhất một [mã thuế](/tax/tax-codes/), cột `Tax Code` sẽ xuất hiện trên các dòng của giao dịch. Chọn một mã trên một dòng và Manager sẽ tính thuế cho dòng đó.

## Đã bao gồm hay chưa bao gồm thuế

Giá có thể được báo **trước** thuế (“100 cộng thuế”) hoặc **đã bao gồm** thuế (“110 đã gồm thuế”). Bạn cho Manager biết con số bạn đang gõ thuộc loại nào.

<div data-widget="tax"></div>

Cách tính, với số tiền 110 và thuế suất 10%:

| Bạn gõ | Ý nghĩa | Thuế | Chưa thuế | Tổng cộng |
|---|---|--:|--:|--:|
| 110, chưa bao gồm thuế | 110 trước thuế | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, đã bao gồm thuế | 110 đã gồm thuế | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Thuế được tính và làm tròn trên từng dòng.

## Ô đánh dấu khác nhau trên các loại chứng từ khác nhau

Chỗ này hay làm người dùng nhầm.

| Chứng từ | Số tiền được hiểu là | Để đổi, hãy đánh dấu |
|---|---|---|
| Báo giá, đơn đặt hàng và hóa đơn bán hàng; giấy báo có | **Chưa bao gồm** thuế | `Amounts are tax inclusive` |
| Báo giá, đơn đặt hàng và hóa đơn mua hàng; phiếu ghi nợ | **Chưa bao gồm** thuế | `Amounts are tax inclusive` |
| Chi phí xin thanh toán | **Chưa bao gồm** thuế | `Amounts are tax inclusive` |
| Phiếu thu và phiếu chi | **Đã bao gồm** thuế | `Amounts are tax exclusive` |
| Bút toán nhật ký | **Đã bao gồm** thuế, luôn luôn | – |

Lý do: hóa đơn thường được lập từ các mức giá trước thuế. Phiếu thu hoặc phiếu chi thì xuất phát từ số tiền thực sự đã qua ngân hàng, vốn đã bao gồm thuế.

Nếu bạn luôn làm theo một cách, hãy đặt ô đánh dấu trong `Form Defaults` của thẻ đó.

::: warning Giá của mặt hàng không được quy đổi
Giá bán hoặc giá mua lưu trên một mặt hàng tồn kho hoặc không tồn kho được điền vào đúng như đã lưu. Đánh dấu hay bỏ đánh dấu ô này không tính lại giá đó. Hãy quyết định giá mặt hàng của bạn có bao gồm thuế hay không, rồi đặt ô đánh dấu cho khớp.
:::

## Những gì được ghi sổ

Số tiền chưa thuế đi vào tài khoản trên dòng. Thuế đi vào tài khoản của mã thuế, thông thường là `Tax payable`.

Một lần bán hàng 100 cộng thuế 10%:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải thu | 110.00 | |
| Bán hàng | | 100.00 |
| Thuế phải nộp | | 10.00 |

Một lần mua hàng 100 cộng thuế 10%:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Chi phí sửa chữa | 100.00 | |
| Thuế phải nộp | 10.00 | |
| Tài khoản phải trả | | 110.00 |

Sau cả hai giao dịch, `Tax payable` bằng không: bạn đã thu 10 và đã trả 10.

## Những dòng không nên dùng mã thuế

- **Thanh toán hóa đơn.** Dòng phiếu thu hoặc phiếu chi ghi vào `Accounts receivable` hoặc `Accounts payable` không có mã thuế. Thuế đã được xử lý trên hóa đơn.
- **Tiền không phải từ bán hàng hay mua hàng:** chuyển khoản, khoản vay, tiền của chủ sở hữu, tiền lương.
- **Nộp tiền cho cơ quan thuế.** Đó là một phiếu chi vào `Tax payable`, không có mã thuế.
- **Hàng mua mà bạn không được khấu trừ thuế.** Hãy nhập toàn bộ số tiền, không có mã thuế, để thuế trở thành một phần của giá gốc.

## Chi phí có một phần dùng cho cá nhân

Khi một phần của khoản mua dùng cho mục đích cá nhân của chủ sở hữu, thuế trên phần đó thường không được khấu trừ. Hãy tách khoản mua thành hai dòng: phần của doanh nghiệp có mã thuế, còn phần cá nhân, gồm cả thuế của nó, không có mã thuế và được ghi cho chủ sở hữu.

::: example Nhiên liệu 110 đã gồm thuế 10%, một nửa dùng cho cá nhân
Nhập trên một phiếu chi, nơi số tiền đã bao gồm thuế:

| Dòng | Tài khoản | Số tiền | Mã số thuế |
|---|---|--:|---|
| Phần của doanh nghiệp | Chi phí xe | 55.00 | GST 10% |
| Phần cá nhân | Tài khoản vốn của chủ sở hữu, ghi là rút vốn | 55.00 | Không có |

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Chi phí xe | 50.00 | |
| Thuế phải nộp | 5.00 | |
| Tài khoản vốn (chủ sở hữu) | 55.00 | |
| Tiền mặt và các khoản tương đương tiền | | 110.00 |

Chỉ 5 trong số 10 tiền thuế được khấu trừ, và các báo cáo thuế thể hiện một khoản mua 50.
:::

Cách tách này cũng dùng được trên hóa đơn mua hàng hoặc chi phí xin thanh toán. Hãy hỏi kế toán của bạn xem tỷ lệ nào được chấp nhận.

## Thuế trên bút toán nhật ký

Nếu một dòng của bút toán nhật ký cần xuất hiện trong các báo cáo thuế, hãy gán cho nó một mã thuế. Số tiền được hiểu là đã bao gồm thuế, và Manager tách thuế ra. Dùng `For tax purposes, this is` để cho biết nó được tính là bán hàng hay mua hàng.

## Nhiều thuế suất trên một chứng từ

Mỗi dòng có mã thuế riêng, nên một hóa đơn có thể gồm cả những dòng chịu thuế suất phổ thông, thuế suất giảm và thuế suất 0%.

## Cột thuế trên chứng từ in

Hãy đánh dấu `Show tax amount column` trên chứng từ để in thuế của từng dòng. Tổng của từng mã thuế được in ở cuối.

## Tính thuế theo cơ sở tiền mặt

Nếu bạn kê khai thuế khi được thanh toán chứ không phải khi xuất hóa đơn, bạn vẫn nhập mọi thứ theo cùng một cách. Trong `Accounting method` trên các báo cáo thuế, hãy chọn `Cash basis`. Xem [Báo cáo thuế](/tax/tax-reports/).
