---
title: "Phiếu ghi nợ"
description: "Ghi nhận khoản giảm số tiền bạn nợ nhà cung cấp khi trả lại hàng, bị tính giá quá cao hoặc được chiết khấu sau."
sourceHash: "c7f8e7cf32bd"
---
Phiếu ghi nợ là chứng từ tương ứng với giấy báo có ở phía mua hàng. Nó làm giảm số tiền bạn nợ nhà cung cấp, đồng thời làm giảm khoản chi phí hoặc hàng tồn kho bạn đã ghi nhận.

Nhà cung cấp thường gọi chứng từ họ gửi cho bạn là “giấy báo có”, vì đứng từ phía họ thì đúng là như vậy. Trong Manager, bạn nhập nó thành phiếu ghi nợ.

Hãy dùng phiếu ghi nợ khi:

- bạn trả lại hàng cho nhà cung cấp,
- nhà cung cấp tính giá quá cao và điều chỉnh lại, hoặc
- nhà cung cấp chiết khấu cho bạn sau khi đã xuất hóa đơn.

Bật `Debit Notes` bằng `Customize`.

## Tạo phiếu ghi nợ

Từ hóa đơn mua hàng: `Copy to` → `New Debit Note`. Xóa những dòng không liên quan và chỉnh lại các dòng còn lại.

Hoặc bấm `New Debit Note`.

| Trường | Nhập gì |
|---|---|
| `Issue date` | Ngày ghi trên chứng từ ghi có của nhà cung cấp |
| `Reference` | Số chứng từ của nhà cung cấp |
| `Supplier` | Chứng từ do ai gửi |
| `Purchase Invoice` | Hóa đơn mà phiếu này liên quan, hoặc để nguyên `Automatic` |
| Các dòng | Cùng các mặt hàng hoặc tài khoản như trên hóa đơn, với số lượng và đơn giá cần ghi giảm |
| `Also acts as goods receipt` | Dành cho mặt hàng tồn kho bị trả lại: hàng rời khỏi kho của bạn cùng với phiếu ghi nợ này |

Hãy nhập số dương.

Nếu bạn dùng phiếu biên nhận và hàng trả lại trước đây đã được nhận bằng một phiếu biên nhận, bạn có thể không đánh dấu `Also acts as goods receipt` mà ghi nhận việc hàng rời kho bằng một phiếu biên nhận có số lượng âm.

Phiếu ghi nợ là để bạn tự theo dõi. Thông thường bạn không gửi nó cho nhà cung cấp.

## Phiếu ghi nợ làm gì

Một phiếu ghi nợ 100 cộng thuế 10%:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải trả (nhà cung cấp) | 110.00 | |
| Tài khoản chi phí, hoặc Hàng tồn kho hiện có | | 100.00 |
| Thuế phải nộp | | 10.00 |

- Nếu hóa đơn chưa được thanh toán, số dư của hóa đơn giảm xuống.
- Nếu bạn đã thanh toán rồi thì nhà cung cấp nợ lại bạn. Tình trạng của họ chuyển thành `Overpaid`. Khoản ghi có này sẽ được trừ vào hóa đơn tiếp theo của họ.

Nếu bạn chọn một hóa đơn đã thanh toán trong `Purchase Invoice`, khoản ghi có nằm lại trên hóa đơn đó và chính hóa đơn sẽ hiện `Overpaid`. Hãy để nguyên trường này ở `Automatic` nếu bạn muốn khoản ghi có chuyển sang hóa đơn tiếp theo. Xem [Hóa đơn mua hàng](/purchases/purchase-invoices/).

::: note Nếu lần mua đó không phải là hóa đơn
Phiếu ghi nợ làm giảm `Accounts payable`. Nếu bạn mua bằng một phiếu chi thông thường thì không có gì đi qua `Accounts payable`, vì vậy đừng dùng phiếu ghi nợ. Khi tiền được trả lại, hãy ghi một phiếu thu vào đúng tài khoản chi phí hoặc mục đã dùng khi mua.
:::

## Nhận lại tiền

Nếu nhà cung cấp hoàn tiền cho bạn thay vì để lại khoản ghi có:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, rồi chọn nhà cung cấp đó.
3. Dòng: `Accounts payable` → nhà cung cấp. Số tiền: khoản được hoàn.
