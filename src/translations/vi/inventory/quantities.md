---
title: "Các loại số lượng Manager theo dõi"
navTitle: "Các loại số lượng"
description: "SL tồn, SL hiện có, SL chờ giao, Số lượng nhận, Số lượng đặt trước và các loại còn lại. Mỗi loại có nghĩa gì, điều gì làm nó thay đổi, và một trình mô phỏng để bạn thử."
sourceHash: "7a78d14c9cc2"
---
Phần lớn các hệ thống quản lý kho chỉ giữ một con số cho mỗi mặt hàng: có bao nhiêu. Manager giữ nhiều con số, vì câu hỏi “chúng ta có bao nhiêu?” có hơn một câu trả lời trung thực.

Giả sử hôm qua bạn đã xuất hóa đơn cho khách hàng 10 chiếc ghế và số ghế đó vẫn còn trong kho của bạn, chờ đơn vị vận chuyển. Bạn có bao nhiêu chiếc ghế? Mười chiếc đang nằm đó. Không chiếc nào là của bạn. Manager thể hiện cả hai sự thật này.

## Hai câu hỏi

**Ai sở hữu hàng?** Quyền sở hữu thay đổi theo **hóa đơn**. Hóa đơn mua hàng làm cho hàng trở thành của bạn. Hóa đơn bán hàng làm cho hàng trở thành của khách hàng. Quyền sở hữu là điều mà sổ sách kế toán của bạn quan tâm: giá trị hàng tồn kho trên bảng cân đối kế toán là giá trị của những gì bạn sở hữu.

**Hàng đang ở đâu?** Vị trí thay đổi theo **phiếu biên nhận và phiếu giao hàng**. Phiếu biên nhận đưa hàng lên kệ của bạn. Phiếu giao hàng lấy hàng khỏi kệ. Các chứng từ này không mang giá trị tiền và không bao giờ đụng đến các tài khoản của bạn.

Khoảng cách giữa hai câu hỏi tạo ra thêm hai con số: hàng bạn sở hữu nhưng chưa về, và hàng trên kệ của bạn nhưng không còn là của bạn.

## Các cột số lượng

Trên thẻ `Inventory Items`, bấm `Edit columns` để hiển thị chúng.

| Cột | Ý nghĩa | Cách tính |
|---|---|---|
| `Qty on hand` | Thực tế đang nằm trong tay bạn | Hàng đã nhận trừ hàng đã giao |
| `Qty to receive` | Bạn đã được xuất hóa đơn, nhưng hàng chưa về | Hóa đơn mua hàng trừ phiếu biên nhận |
| `Qty to deliver` | Bạn đã xuất hóa đơn, nhưng chưa giao hàng | Hóa đơn bán hàng trừ phiếu giao hàng |
| `Qty owned` | Những gì thuộc về bạn | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Đã hứa trên các đơn đặt hàng bán chưa xuất hóa đơn hoặc chưa giao | Từ các đơn đặt hàng bán |
| `Qty available` | Số lượng bạn còn có thể hứa với một khách hàng mới | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Nằm trên các đơn đặt hàng mua chưa được xuất hóa đơn hoặc chưa nhận | Từ các đơn đặt hàng mua |
| `Qty to be available` | Số lượng bạn sẽ có thể bán khi mọi thứ đang trên đường đã về tới | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Mức tồn kho bạn muốn duy trì | Điểm đặt hàng lại được đặt trên mặt hàng |
| `Qty to order` | Cần mua bao nhiêu để trở lại mức mong muốn | `Qty desired` − `Qty to be available`, khi kết quả lớn hơn không |

Công thức cần nhớ:

**SL hiện có = SL tồn + Số lượng nhận − SL chờ giao**

## Hãy thử

Ghi nhận các chứng từ cho một mặt hàng và quan sát các con số.

Ví dụ bắt đầu với bốn chứng từ và bốn loại số lượng quan trọng nhất. Hãy bấm một hóa đơn mua hàng, một phiếu biên nhận, một hóa đơn bán hàng và một phiếu giao hàng, rồi thử chúng theo thứ tự khác: giao hàng trước khi xuất hóa đơn, hoặc xuất hóa đơn trước khi hàng về.

Khi đã rõ, hãy dùng nút “+ Thêm” ở đầu ví dụ để đưa vào các hóa đơn làm hàng di chuyển chỉ trong một bước, rồi đến đơn đặt hàng, rồi đến việc đặt hàng lại.

<div data-widget="inventory-qty"></div>

## Mỗi chứng từ thay đổi những gì

`q` là số lượng trên dòng. Dấu gạch ngang nghĩa là không thay đổi.

| Chứng từ | SL hiện có | SL tồn | Số lượng nhận | SL chờ giao | Số lượng đặt trước | Số lượng đặt hàng |
|---|---|---|---|---|---|---|
| Đơn đặt hàng mua | – | – | – | – | – | +q |
| Hóa đơn mua hàng | +q | – | +q | – | – | −q nếu liên kết với đơn đặt hàng |
| Hóa đơn mua hàng có `Also acts as goods receipt` | +q | +q | – | – | – | −q nếu có liên kết |
| Phiếu biên nhận | – | +q | −q | – | – | −q nếu có liên kết và chưa xuất hóa đơn |
| Phiếu ghi nợ (trả hàng cho nhà cung cấp) | −q | – | −q | – | – | – |
| Phiếu ghi nợ có `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Đơn đặt hàng bán | – | – | – | – | +q | – |
| Hóa đơn bán hàng | −q | – | – | +q | −q nếu liên kết với đơn đặt hàng | – |
| Hóa đơn bán hàng có `Also acts as delivery note` | −q | −q | – | – | −q nếu có liên kết | – |
| Phiếu giao hàng | – | −q | – | −q | −q nếu có liên kết và chưa xuất hóa đơn | – |
| Giấy báo có (khách hàng trả hàng) | +q | – | – | −q | – | – |
| Giấy báo có được đánh dấu `Also acts as delivery note` | +q | +q | – | – | – | – |
| Phiếu thu có mặt hàng trên một dòng (bán thu tiền ngay) | −q | −q | – | – | – | – |
| Phiếu chi hoặc chi phí xin thanh toán có mặt hàng (mua trả tiền ngay) | +q | +q | – | – | – | – |
| Ghi giảm hàng tồn kho | −q | −q | – | – | – | – |
| Chuyển tồn kho | – | −q ở vị trí này, +q ở vị trí kia | – | – | – | – |
| Lệnh sản xuất | Thành phẩm +, nguyên vật liệu − | Tương tự | – | – | – | – |

Bán thu tiền ngay và mua trả tiền ngay làm hàng di chuyển tức thì: không có giai đoạn “chờ giao” khi khách hàng mang hàng ra về.

### Đơn đặt hàng được giải phóng như thế nào

Một dòng đơn đặt hàng thôi được tính là đặt trước, hoặc đang đặt hàng, ngay khi nó **hoặc** được xuất hóa đơn **hoặc** được giao, tùy việc nào đến trước. Từ lúc đó, số lượng được theo dõi trong `Qty to deliver` hoặc `Qty to receive`, hoặc đơn giản là không còn nữa.

Để điều này vận hành đúng, hóa đơn hoặc phiếu giao hàng phải được liên kết với đơn đặt hàng. Nó được liên kết khi bạn tạo nó bằng `Copy to` từ đơn đặt hàng, hoặc chọn đơn đặt hàng trên biểu mẫu của nó.

## Ô đánh dấu quyết định mọi thứ

Trên hóa đơn bán hàng: `Also acts as delivery note`.
Trên hóa đơn mua hàng: `Also acts as goods receipt`.

| | Ô được đánh dấu | Ô không được đánh dấu |
|---|---|---|
| Hóa đơn bán hàng | Hàng rời khỏi `Qty on hand` ngay | Hàng vẫn nằm trong kho và hiển thị trong `Qty to deliver` cho đến khi bạn nhập phiếu giao hàng |
| Hóa đơn mua hàng | Hàng được cộng vào `Qty on hand` ngay | Hàng hiển thị trong `Qty to receive` cho đến khi bạn nhập phiếu biên nhận |

Đây là lựa chọn trên từng chứng từ, không phải một thiết lập cho doanh nghiệp hay cho mặt hàng. Manager không xét đến việc thẻ `Delivery Notes` hay thẻ `Goods Receipts` có được bật hay không.

::: warning Sai lầm phổ biến nhất về hàng tồn kho
Nếu bạn không bao giờ đánh dấu ô này và cũng không bao giờ nhập phiếu giao hàng hay phiếu biên nhận, `Qty on hand` sẽ đứng yên ở mức ban đầu, trong khi `Qty to deliver` và `Qty to receive` tăng lên không giới hạn. `Qty owned` vẫn đúng.

Hãy quyết định cách bạn làm việc, rồi đặt nó trong `Form Defaults`:

- **Hàng di chuyển cùng với hóa đơn:** đánh dấu cả hai ô trong `Form Defaults` của hóa đơn bán hàng và hóa đơn mua hàng.
- **Hàng di chuyển riêng:** để trống các ô và dùng các thẻ `Delivery Notes` và `Goods Receipts`.
:::

## Ví dụ minh họa

Bạn bán ghế. Trong kho chưa có gì.

| Bước | Chứng từ | SL tồn | Số lượng nhận | SL chờ giao | SL hiện có | Số lượng đặt trước | Số lượng đặt hàng |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Đơn đặt hàng mua 20 chiếc | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Hóa đơn mua hàng 20 chiếc, liên kết với đơn đặt hàng | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Phiếu biên nhận 20 chiếc | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Đơn đặt hàng bán 8 chiếc | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Hóa đơn bán hàng 8 chiếc, liên kết với đơn đặt hàng | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Phiếu giao hàng 8 chiếc | 12 | 0 | 0 | 12 | 0 | 0 |

Sau bước 4, `Qty available` là 12: hai mươi chiếc trên kệ, tám chiếc đã hứa. Sau bước 5 nó vẫn là 12: hai mươi chiếc trên kệ, tám chiếc thuộc về một khách hàng.

## Xem chi tiết

Mỗi số lượng đều là một liên kết.

| Bấm vào | Để xem |
|---|---|
| `Qty on hand` | Số lượng tại từng vị trí tồn kho, rồi đến các giao dịch |
| `Qty owned` | Mọi giao dịch của mặt hàng, kèm số lũy kế |
| `Qty to deliver` | Những khách hàng nào đang chờ |
| `Qty to receive` | Những nhà cung cấp nào còn chưa giao hàng |
| `Qty reserved` | Các đơn đặt hàng bán |
| `Qty on order` | Các đơn đặt hàng mua |

## Đặt hàng lại

Đánh dấu `Reorder point` trên một mặt hàng và nhập `Qty desired`. Thêm cột `Qty to order` vào danh sách. Sắp xếp theo cột đó, và bạn có một danh sách mua hàng đã tính đến cả hàng đang trên đường về lẫn hàng đã hứa với khách.

## SL tồn bị âm

Manager cho phép `Qty on hand` xuống dưới không và hiển thị nó bằng màu đỏ. Điều đó có nghĩa là, theo những gì bạn đã nhập, lượng hàng đi ra nhiều hơn lượng hàng về. Nguyên nhân thường gặp: một phiếu biên nhận chưa được nhập, một lần mua hàng được nhập sau lần bán, hoặc một hóa đơn mua hàng không có `Also acts as goods receipt`. Xem [Các vấn đề về hàng tồn kho](/inventory/troubleshooting/).
