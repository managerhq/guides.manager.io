---
title: "Giấy báo có và hoàn tiền"
description: "Giảm số tiền khách hàng nợ do trả hàng, sai sót hoặc chiết khấu, và trả lại tiền cho khách."
sourceHash: "d6652e82c708"
---
Giấy báo có là chứng từ ngược với hóa đơn. Nó làm giảm số tiền khách hàng nợ bạn và giảm thu nhập của bạn đúng bằng số tiền đó. Hãy dùng giấy báo có khi:

- khách hàng trả lại hàng,
- bạn đã tính tiền cao hơn mức đúng,
- bạn đồng ý chiết khấu sau khi đã lập hóa đơn, hoặc
- một hóa đơn lẽ ra không nên phát hành nhưng khách hàng đã nhận được.

Bật `Credit Notes` bằng `Customize`.

## Tạo giấy báo có

Cách nhanh nhất là đi từ hóa đơn: mở hóa đơn, `Copy to` → `New Credit Note`. Manager sao chép khách hàng cùng các dòng và liên kết giấy báo có với hóa đơn. Hãy xóa những dòng không được ghi giảm và điều chỉnh số lượng hoặc giá.

Hoặc bấm `New Credit Note` trên thẻ `Credit Notes`.

| Trường | Nhập gì |
|---|---|
| `Issue date` | Ngày ghi giảm |
| `Reference` | Số giấy báo có |
| `Customer` | Khách hàng được ghi giảm nợ |
| `Sales Invoice` | Hóa đơn mà giấy báo có liên quan. Cứ để hiển thị `Automatic` nếu muốn Manager trừ khoản này vào các hóa đơn cũ nhất của khách hàng |
| Các dòng | Nội dung được ghi giảm: cùng mặt hàng hoặc tài khoản, số lượng và giá như trên hóa đơn |
| `Amounts are tax inclusive` | Giống như trên hóa đơn |
| `Also acts as delivery note` | Dành cho mặt hàng tồn kho bị trả lại: hàng được nhập lại kho bằng chính giấy báo có này |

Nhập số lượng và số tiền dưới dạng số dương. Bản thân giấy báo có đã mang nghĩa “trừ”.

::: tip Giảm giá mà không có hàng trả lại
Nếu bạn giảm tiền cho một mặt hàng tồn kho và khách hàng vẫn giữ hàng, hãy để trống `Qty` trên dòng đó và nhập số tiền giảm vào `Unit price`. Khi không có số lượng, giấy báo có làm giảm thu nhập và không đụng đến hàng tồn kho.
:::

Nếu bạn dùng phiếu giao hàng và không đánh dấu `Also acts as delivery note`, hãy ghi nhận hàng trả về bằng một [phiếu giao hàng](/sales/delivery-notes/) có `Qty` âm.

## Tác dụng của giấy báo có

Một giấy báo có 200 cộng thuế 10%:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Bán hàng | 200.00 | |
| Thuế phải nộp | 20.00 | |
| Tài khoản phải thu (khách hàng) | | 220.00 |

- Nếu hóa đơn chưa được thanh toán, số còn nợ của hóa đơn giảm 220.
- Nếu hóa đơn đã được thanh toán, khách hàng giờ có khoản dư có 220 trên tài khoản của họ. Tình trạng của họ chuyển thành `Overpaid`.

Với mặt hàng tồn kho, hàng trả lại quay về `Inventory on hand` và giá vốn hàng bán được ghi đảo.

## Trả lại tiền

Nếu khách hàng có khoản dư có và muốn được hoàn tiền thay vì để dành cho lần sau, hãy ghi một phiếu chi:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, rồi chọn khách hàng.
3. Dòng: `Account` `Accounts receivable`, rồi chọn khách hàng. Số tiền: khoản hoàn lại.
4. `Create`.

Số dư của khách hàng trở về không. Nhập số tiền dưới dạng số dương. Nếu khoản hoàn tiền thuộc về một hóa đơn cụ thể, hãy chọn hóa đơn đó trong `Invoice`; nếu không, cứ để `Automatic`.

::: warning Phiếu chi chỉ chuyển tiền
Phiếu chi hoàn tiền ghi vào `Accounts receivable` không làm giảm thu nhập, không giảm thuế và cũng không nhập hàng lại kho. Giấy báo có mới làm những việc đó. Nếu khách hàng được hoàn tiền vì trả hàng hoặc vì bị tính tiền cao hơn mức đúng, hãy phát hành giấy báo có trước, rồi chi trả khoản dư có mà nó tạo ra.
:::

## Hoàn tiền cho giao dịch bán thu tiền ngay

Một khoản bán hàng được ghi bằng phiếu thu, không có hóa đơn, chưa hề đi qua `Accounts receivable`, nên giấy báo có không có gì để ghi giảm. Hãy đảo khoản bán hàng theo đúng cách nó đã được ghi: bằng phiếu thu, dùng số âm.

1. Mở phiếu thu gốc và bấm `Clone`, hoặc bắt đầu một `New Receipt`.
2. Giữ một dòng cho mỗi thứ được hoàn tiền, với cùng `Item` hoặc `Account` và cùng `Tax Code` như lúc bán.
3. Nhập `Qty` âm cho hàng được trả về. Nếu không có cột `Qty`, hãy đánh dấu `Column` → `Qty`. Trường hợp giảm tiền mà không có hàng trả lại, hãy để trống `Qty` và nhập số tiền dưới dạng số âm.
4. `Create`. Phiếu thu có tổng âm: tiền rời khỏi tài khoản ngân hàng, còn thu nhập và thuế giảm xuống.

::: warning Đừng hoàn tiền bán mặt hàng bằng phiếu chi
Trên phiếu chi, mặt hàng tồn kho có nghĩa là bạn đang mua nó. Khoản hoàn tiền nhập theo cách đó bị coi là một lần mua: nó không đảo khoản bán hàng hay giá vốn, và nó làm thay đổi chi phí trung bình của mặt hàng. Phiếu thu với số lượng âm được coi là một lần bán đảo ngược. Hàng quay về `Inventory on hand` và giá vốn hàng bán được ghi giảm trở lại.
:::

Nếu người mua trả tiền ngay cũng đã được tạo là khách hàng và muốn có khoản dư có trên tài khoản hơn là nhận lại tiền, bạn có thể phát hành giấy báo có thay cho cách trên.

## Nên dùng cách nào

| Tình huống | Hãy làm thế này |
|---|---|
| Hóa đơn có sai sót và chưa được gửi đi | Chỉnh sửa hóa đơn |
| Hóa đơn đã gửi và cần đảo một phần | Giấy báo có cho phần đó |
| Hóa đơn đã gửi và sai hoàn toàn | Giấy báo có cho toàn bộ số tiền, rồi lập hóa đơn mới đúng |
| Hoàn tiền cho giao dịch bán thu tiền ngay không có hóa đơn | Phiếu thu âm. Xem [Hoàn tiền cho giao dịch bán thu tiền ngay](#refunding-a-cash-sale) |
| Khách hàng lỡ trả thừa | Không cần giấy báo có. Khoản trả thừa đã là một khoản dư có. Hoàn lại bằng phiếu chi, hoặc để dành cho hóa đơn tiếp theo |
| Khách hàng sẽ không bao giờ trả | Giấy báo có nếu quy định thuế cho phép bạn thu hồi lại thuế; nếu không thì dùng một [bút toán nhật ký](/accountants/journal-entries/) xóa nợ khó đòi |
