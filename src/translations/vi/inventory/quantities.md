---
title: "Các loại số lượng Manager theo dõi"
navTitle: "Các loại số lượng"
description: "SL tồn, SL hiện có, SL chờ giao, SL chờ xuất hóa đơn, Số lượng nhận, Số lượng đặt trước và các loại còn lại. Mỗi loại có nghĩa gì, điều gì làm nó thay đổi, và một trình mô phỏng để bạn thử."
sourceHash: "41f0388ef16c"
---
Phần lớn các hệ thống quản lý kho chỉ giữ một con số cho mỗi mặt hàng: có bao nhiêu. Manager giữ nhiều con số, vì câu hỏi “chúng ta có bao nhiêu?” có hơn một câu trả lời trung thực.

Giả sử hôm qua bạn đã xuất hóa đơn cho khách hàng 10 chiếc ghế và số ghế đó vẫn còn trong kho của bạn, chờ đơn vị vận chuyển. Bạn có bao nhiêu chiếc ghế? Mười chiếc đang nằm đó. Không chiếc nào là của bạn. Manager thể hiện cả hai sự thật này.

## Hai câu hỏi

**Ai sở hữu hàng?** Quyền sở hữu thay đổi theo **hóa đơn**. Hóa đơn mua hàng làm cho hàng trở thành của bạn. Hóa đơn bán hàng làm cho hàng trở thành của khách hàng. Quyền sở hữu là điều mà sổ sách kế toán của bạn quan tâm: giá trị hàng tồn kho trên bảng cân đối kế toán là giá trị của những gì bạn sở hữu.

**Hàng đang ở đâu?** Vị trí thay đổi theo **phiếu biên nhận và phiếu giao hàng**. Phiếu biên nhận đưa hàng lên kệ của bạn. Phiếu giao hàng lấy hàng khỏi kệ. Các chứng từ này không mang giá trị tiền và không bao giờ đụng đến các tài khoản của bạn.

Khoảng cách giữa hai câu hỏi tạo ra thêm hai con số: hàng bạn sở hữu nhưng chưa về, và hàng trên kệ của bạn nhưng không còn là của bạn.

Khoảng cách này cũng có thể theo chiều ngược lại, khi hàng di chuyển trước hóa đơn: hàng trên kệ của bạn nhưng chưa phải là của bạn, và hàng đã rời đi nhưng vẫn là của bạn. Điều đó tạo ra thêm hai con số nữa.

## Các cột số lượng

Trên thẻ `Inventory Items`, bấm `Edit columns` để hiển thị chúng.

| Cột | Ý nghĩa | Cách tính |
|---|---|---|
| `Qty on hand` | Thực tế đang nằm trong tay bạn | Hàng đã nhận trừ hàng đã giao |
| `Qty to receive` | Bạn đã được xuất hóa đơn, nhưng hàng chưa về | Hóa đơn mua hàng trừ phiếu biên nhận |
| `Qty awaiting invoice` | Hàng đã về, nhưng nhà cung cấp chưa xuất hóa đơn cho bạn | Phiếu biên nhận trừ hóa đơn mua hàng |
| `Qty to deliver` | Bạn đã xuất hóa đơn, nhưng chưa giao hàng | Hóa đơn bán hàng trừ phiếu giao hàng |
| `Qty to invoice` | Bạn đã giao hàng, nhưng chưa xuất hóa đơn | Phiếu giao hàng trừ hóa đơn bán hàng |
| `Qty owned` | Những gì thuộc về bạn | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Đã hứa trên các đơn đặt hàng bán chưa xuất hóa đơn hoặc chưa giao | Từ các đơn đặt hàng bán |
| `Qty available` | Số lượng bạn còn có thể hứa với một khách hàng mới | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Nằm trên các đơn đặt hàng mua chưa được xuất hóa đơn hoặc chưa nhận | Từ các đơn đặt hàng mua |
| `Qty to be available` | Số lượng bạn sẽ có thể bán khi mọi thứ đang trên đường đã về tới | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Mức tồn kho bạn muốn duy trì | Điểm đặt hàng lại được đặt trên mặt hàng |
| `Qty to order` | Cần mua bao nhiêu để trở lại mức mong muốn | `Qty desired` − `Qty to be available`, khi kết quả lớn hơn không |

`Qty to deliver` và `Qty to invoice` là hai mặt của cùng một số dư, được giữ riêng cho từng khách hàng: hóa đơn bán hàng trừ phiếu giao hàng. Khi một khách hàng đã được xuất hóa đơn nhiều hơn số bạn đã giao, phần chênh lệch là `Qty to deliver`. Khi bạn đã giao nhiều hơn số đã xuất hóa đơn, phần chênh lệch là `Qty to invoice`. Một khách hàng không bao giờ có cả hai cho cùng một mặt hàng.

`Qty to receive` và `Qty awaiting invoice` hoạt động theo cùng cách đó cho từng nhà cung cấp.

Vì số dư được giữ riêng cho từng khách hàng và từng nhà cung cấp, số của người này không bù trừ cho số của người khác. Nếu bạn còn nợ một khách hàng 10 chiếc ghế và đã giao 4 chiếc ghế cho một khách hàng khác mà chưa xuất hóa đơn, mặt hàng hiển thị `Qty to deliver` là 10 và `Qty to invoice` là 4.

Công thức cần nhớ, khi hóa đơn luôn đến trước:

**SL hiện có = SL tồn + Số lượng nhận − SL chờ giao**

Công thức đầy đủ, dùng khi hàng cũng di chuyển trước hóa đơn:

**SL hiện có = SL tồn + Số lượng nhận − SL chờ nhận hóa đơn − SL chờ giao + SL chờ xuất hóa đơn**

## Hãy thử

Ghi nhận các chứng từ cho một mặt hàng và quan sát các con số.

Ví dụ bắt đầu với bốn chứng từ và bốn loại số lượng quan trọng nhất. Hãy bấm một hóa đơn mua hàng, một phiếu biên nhận, một hóa đơn bán hàng và một phiếu giao hàng, rồi thử chúng theo thứ tự khác: giao hàng trước khi xuất hóa đơn, hoặc nhận hàng trước khi nhà cung cấp xuất hóa đơn cho bạn. `Qty to invoice` và `Qty awaiting invoice` xuất hiện trong ví dụ vào lần đầu tiên bạn cần đến chúng.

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

### Khi hàng di chuyển trước hóa đơn

Bảng trên giả định hóa đơn đến trước. Khi hàng di chuyển trước, số lượng còn lại trong cặp sẽ thay đổi:

| Chứng từ | Điều gì thay đổi |
|---|---|
| Phiếu giao hàng cho hàng chưa xuất hóa đơn | `Qty to invoice` +q, còn `Qty to deliver` không thay đổi |
| Hóa đơn bán hàng cho hàng đã giao | `Qty to invoice` −q, còn `Qty to deliver` không thay đổi |
| Phiếu biên nhận cho hàng chưa được xuất hóa đơn | `Qty awaiting invoice` +q, còn `Qty to receive` không thay đổi |
| Hóa đơn mua hàng cho hàng đã nhận | `Qty awaiting invoice` −q, còn `Qty to receive` không thay đổi |

Số lượng sở hữu và số lượng tồn thay đổi như trong bảng trên.

Manager đối chiếu hóa đơn với các lần hàng di chuyển theo khách hàng và mặt hàng, hoặc theo nhà cung cấp và mặt hàng, chứ không theo từng chứng từ. Hóa đơn bán hàng không cần nêu phiếu giao hàng, và cả hai cũng không cần được liên kết với một đơn đặt hàng bán.

Một chứng từ có thể làm mỗi việc một phần. Nếu một khách hàng đã được xuất hóa đơn cho 6 chiếc ghế vẫn còn ở chỗ bạn và bạn giao 10 chiếc, `Qty to deliver` giảm 6 và `Qty to invoice` tăng 4.

### Đơn đặt hàng được giải phóng như thế nào

Một dòng đơn đặt hàng thôi được tính là đặt trước, hoặc đang đặt hàng, ngay khi nó **hoặc** được xuất hóa đơn **hoặc** được giao, tùy việc nào đến trước. Từ lúc đó, số lượng được theo dõi theo khách hàng hoặc nhà cung cấp, không theo đơn đặt hàng, hoặc đơn giản là không còn nữa:

| Việc nào xảy ra trước | Số lượng chuyển đến đâu |
|---|---|
| Hóa đơn bán hàng | `Qty to deliver`, cho đến khi bạn giao hàng |
| Phiếu giao hàng | `Qty to invoice`, cho đến khi bạn xuất hóa đơn |
| Hóa đơn mua hàng | `Qty to receive`, cho đến khi hàng về |
| Phiếu biên nhận | `Qty awaiting invoice`, cho đến khi nhà cung cấp xuất hóa đơn cho bạn |

Đó là lý do chỉ cần một trong hai việc là đủ để xong với đơn đặt hàng. Dù nửa nào còn chưa đến, vẫn có một số lượng tiếp tục nhắc bạn về nó.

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

Vẫn lần bán hàng đó nhưng hàng đi trước. Các bước 1 đến 4 như ở trên.

| Bước | Chứng từ | SL tồn | SL chờ giao | SL chờ xuất hóa đơn | SL hiện có | Số lượng đặt trước |
|---|---|--:|--:|--:|--:|--:|
| 4 | Đơn đặt hàng bán 8 chiếc | 20 | 0 | 0 | 20 | 8 |
| 5 | Phiếu giao hàng 8 chiếc, liên kết với đơn đặt hàng | 12 | 0 | 8 | 20 | 0 |
| 6 | Hóa đơn bán hàng 8 chiếc | 12 | 0 | 0 | 12 | 0 |

Sau bước 5, số ghế đã rời đi, đơn đặt hàng không còn giữ chỗ gì nữa, và bạn vẫn sở hữu 20 chiếc: tám chiếc trong `Qty to invoice` vẫn là của bạn cho đến khi bạn xuất hóa đơn cho chúng.

## Xem chi tiết

Mỗi số lượng đều là một liên kết.

| Bấm vào | Để xem |
|---|---|
| `Qty on hand` | Số lượng tại từng vị trí tồn kho, rồi đến các giao dịch |
| `Qty owned` | Mọi giao dịch của mặt hàng, kèm số lũy kế |
| `Qty to deliver` | Những khách hàng nào đang chờ |
| `Qty to invoice` | Những khách hàng nào đang giữ hàng bạn chưa xuất hóa đơn |
| `Qty to receive` | Những nhà cung cấp nào còn chưa giao hàng |
| `Qty awaiting invoice` | Những nhà cung cấp nào còn chưa xuất hóa đơn cho bạn |
| `Qty reserved` | Các đơn đặt hàng bán |
| `Qty on order` | Các đơn đặt hàng mua |

## Đặt hàng lại

Đánh dấu `Reorder point` trên một mặt hàng và nhập `Qty desired`. Thêm cột `Qty to order` vào danh sách. Sắp xếp theo cột đó, và bạn có một danh sách mua hàng đã tính đến cả hàng đang trên đường về lẫn hàng đã hứa với khách.

## Vì sao lại vận hành như vậy

Có ba lựa chọn trong cách Manager đếm mà bạn nên biết lý do.

### Đơn đặt hàng chỉ cần một trong hai

Có vẻ như một đơn đặt hàng nên được để mở cho đến khi nó vừa được xuất hóa đơn vừa được giao. Manager buông đơn ra sau việc đầu tiên trong hai việc, vì những lý do sau:

- **Không phải ai cũng dùng cả hai chứng từ.** Nếu bạn đánh dấu `Also acts as delivery note`, hoặc hoàn toàn không theo dõi việc giao hàng, một quy tắc chờ cả hai sẽ khiến mọi đơn đặt hàng mở mãi mãi.
- **Chỉ một chứng từ phải được liên kết với đơn đặt hàng.** Nửa thứ hai được tìm theo khách hàng và mặt hàng, nên nó vẫn được tính ngay cả khi không ai chọn đơn đặt hàng trên chứng từ đó.
- **Không có gì bị mất.** Nửa còn chưa đến không bị quên, nó được chuyển đi: sang `Qty to deliver` hoặc `Qty to invoice` với lần bán hàng, sang `Qty to receive` hoặc `Qty awaiting invoice` với lần mua hàng. Các con số đó nằm lại cho đến khi chứng từ thứ hai được nhập.

Vậy một đơn đặt hàng trả lời một câu hỏi: trên đơn có còn thứ gì mà chưa ai xử lý không? Bạn còn nợ khách hàng những gì, hay khách hàng còn nợ bạn những gì, là câu hỏi về khách hàng, và Manager trả lời nó ở đó.

### Hóa đơn và các lần giao hàng được đối chiếu theo mặt hàng, không theo từng cái một

Mười chiếc ghế cùng loại có thể thay thế cho nhau. Nếu bạn đã giao 10 chiếc cho một khách hàng trong ba chuyến và xuất hóa đơn một lần vào cuối tháng, việc dòng hóa đơn nào ứng với chuyến nào không quan trọng: 10 chiếc đã giao và 10 chiếc đã xuất hóa đơn thì không còn gì tồn đọng.

Đó là lý do hóa đơn bán hàng không cần nêu các phiếu giao hàng của nó, và việc xuất hóa đơn gộp cho nhiều lần giao hàng nhỏ vận hành được mà không cần thêm bước nào.

### Từng khách hàng và từng nhà cung cấp được đếm riêng

Hàng bạn còn nợ một khách hàng không được bù bằng hàng bạn đã giao cho người khác. Nếu cộng hai số đó lại với nhau, 10 chiếc ghế còn nợ một khách hàng và 10 chiếc đã giao cho một khách hàng khác mà chưa có hóa đơn sẽ hiện ra như không còn việc gì phải làm, trong khi có hai việc phải làm. Với nhà cung cấp cũng vậy.

## SL tồn bị âm

Manager cho phép `Qty on hand` xuống dưới không và hiển thị nó bằng màu đỏ. Điều đó có nghĩa là, theo những gì bạn đã nhập, lượng hàng đi ra nhiều hơn lượng hàng về. Nguyên nhân thường gặp: một phiếu biên nhận chưa được nhập, một lần mua hàng được nhập sau lần bán, hoặc một hóa đơn mua hàng không có `Also acts as goods receipt`. Xem [Các vấn đề về hàng tồn kho](/inventory/troubleshooting/).
