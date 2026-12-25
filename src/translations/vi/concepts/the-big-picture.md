---
title: "Kế toán trong mười phút"
navTitle: "Kế toán trong mười phút"
description: "Toàn bộ ý tưởng của việc ghi sổ kế toán gói trong một trang, dành cho người chưa từng học về nó. Kèm một tiệm bánh nhỏ để bạn tự mình điều hành."
sourceHash: "d15c51860822"
---
Bạn không cần là kế toán viên mới dùng được Manager. Nhưng bạn cần hình dung đại khái các con số trên màn hình có nghĩa gì, vì Manager hiển thị chúng cho bạn ngay từ ngày đầu tiên. Trang này giúp bạn có được hình dung đó.

## Ghi sổ kế toán trả lời câu hỏi gì

Việc ghi sổ kế toán trả lời hai câu hỏi:

1. **Hiện tại doanh nghiệp đang ở vị thế nào?** Doanh nghiệp có những gì, và ai có quyền đối với những thứ đó?
2. **Trong một kỳ, doanh nghiệp làm ăn ra sao?** Doanh nghiệp có kiếm được nhiều hơn số đã tiêu hao không?

Mỗi câu hỏi có một báo cáo riêng. Báo cáo thứ nhất là **bảng cân đối kế toán**. Báo cáo thứ hai là **báo cáo thu nhập**, còn gọi là báo cáo kết quả kinh doanh. Trong Manager, cả hai nằm cạnh nhau trên màn hình đầu tiên bạn thấy, thẻ `Summary`.

## Năm loại tài khoản

Mọi thứ bạn ghi nhận đều được xếp vào các **tài khoản**. Một tài khoản chỉ là một ngăn có tên, như “tiền trong ngân hàng” hay “tiền thuê”. Mỗi tài khoản thuộc về một trong năm loại:

| Loại | Chứa gì | Ví dụ | Báo cáo |
|---|---|---|---|
| **Tài sản** | Những gì doanh nghiệp có | Tiền trong ngân hàng, tiền khách hàng nợ bạn, hàng tồn kho, thiết bị | Bảng cân đối kế toán |
| **Nợ phải trả** | Những gì doanh nghiệp nợ người khác (trên màn hình, Manager ghi là “Nợ và Phải trả”) | Hóa đơn của nhà cung cấp chưa trả, các khoản vay, thuế thu hộ nhà nước | Bảng cân đối kế toán |
| **Vốn chủ sở hữu** | Phần còn lại cho các chủ sở hữu | Tiền chủ sở hữu góp vào, cộng với lợi nhuận giữ lại trong doanh nghiệp | Bảng cân đối kế toán |
| **Thu nhập** | Những gì doanh nghiệp kiếm được | Doanh thu bán hàng, tiền lãi nhận được | Kết quả kinh doanh |
| **Chi phí** | Những gì doanh nghiệp đã tiêu hao để kiếm được thu nhập đó | Tiền thuê, tiền lương, giá vốn của hàng đã bán | Kết quả kinh doanh |

## Quy tắc duy nhất

Mọi thứ doanh nghiệp có đều từ đâu đó mà ra. Hoặc ai đó cho vay, hoặc các chủ sở hữu góp vào, hoặc doanh nghiệp tự kiếm được. Vì vậy điều sau luôn đúng:

**Tài sản = Nợ phải trả + Vốn chủ sở hữu**

Câu đó được gọi là phương trình kế toán. Nó là lý do bảng cân đối kế toán luôn “cân”. Đó không phải điều bạn phải cố làm cho đúng: nếu mọi sự kiện đều được ghi nhận đúng cách, nó không thể sai.

Lợi nhuận thuộc về các chủ sở hữu, nên **lợi nhuận là một phần của vốn chủ sở hữu**. Khi doanh nghiệp kiếm được 100, tài sản của nó tăng 100 và vốn chủ sở hữu cũng vậy. Đó là mối liên kết giữa hai báo cáo.

## Mỗi sự kiện tác động đến hai tài khoản

Vì phương trình phải luôn đúng, không gì có thể thay đổi ở chỉ một chỗ. Nếu tiền về ngân hàng thì luôn có một lý do: khách hàng trả tiền, một khoản vay được giải ngân, chủ sở hữu góp thêm vốn. Việc ghi nhận cả hai mặt của mọi sự kiện được gọi là **ghi sổ kép**.

Hai mặt đó có những cái tên kỳ lạ, **Nợ** và **Có**. Tạm thời hãy coi chúng là “bên trái” và “bên phải”. Bài hướng dẫn tiếp theo, [Nợ và Có](/concepts/debits-and-credits/), giải thích chúng cặn kẽ.

## Thử ngay: điều hành một tiệm bánh

Bấm vào các sự kiện dưới đây theo thứ tự bất kỳ. Hãy quan sát hai thứ: bút toán được ghi nhận, và hai thanh luôn dài bằng nhau.

Ví dụ bắt đầu ở mức nhỏ, với năm sự kiện. Khi đã hiểu, hãy dùng nút “+ Thêm” ở phía trên ví dụ để đưa vào hai báo cáo, tiếp đó là bán chịu và vay tiền, rồi đến hàng tồn kho.

<div data-widget="ledger"></div>

Những điều đáng thử:

Ở phiên bản đơn giản:

- Bấm `Owner puts in 10,000`. Tiền là 10,000 và chưa kiếm được gì. **Tiền vào không đồng nghĩa với thu nhập.**
- Bấm `Buy an oven for 3,000`. Hai thanh không đổi độ dài. **Mua một thứ dùng được lâu dài không phải là chi phí.** Nó chỉ đổi một tài sản lấy một tài sản khác.
- Bấm `Sell 400 of bread for cash`, rồi `Pay 600 rent`. Thu nhập làm phần của các chủ sở hữu lớn lên, chi phí làm nó nhỏ đi.

Sau khi thêm hai báo cáo, hãy lặp lại các lần bấm đó và xem mỗi sự kiện rơi vào báo cáo nào.

Sau khi thêm bán chịu và khoản vay:

- Bấm `Borrow 5,000 from the bank`. Tiền tăng còn lợi nhuận thì không. Đi vay cũng không phải là thu nhập.
- Bấm `Invoice a café 1,200 for cakes`. Lợi nhuận tăng dù chưa có đồng nào về. **Bạn có thu nhập khi bán được hàng, không phải khi được trả tiền.**
- Bấm `The café pays 1,200`. Tiền tăng. Lợi nhuận không đổi.
- Bấm `Owner takes out 500`. Tiền giảm. Lợi nhuận không đổi. **Tiền chủ sở hữu rút ra không phải là chi phí.**

Sau khi thêm hàng tồn kho:

- Bấm `Buy 800 of flour on credit`. Chưa có chi phí: bột mì là một tài sản nằm trên kệ của bạn.
- Bấm `Invoice a café 1,200 for cakes`. Lần này việc bán hàng còn chuyển 500 nguyên liệu từ trên kệ vào chi phí, nên lợi nhuận tăng 700 chứ không phải 1,200.

::: manager Trong Manager trông như thế nào
Bạn không bao giờ phải gõ các bút toán như ở trên. Bạn điền một phiếu thu, một phiếu chi, một hóa đơn bán hàng hoặc một hóa đơn mua hàng, và Manager lập bút toán. Các tài khoản `Cash & cash equivalents`, `Accounts receivable` và `Accounts payable` của tiệm bánh là những tài khoản Manager tạo cho bạn. Xem [Manager ghi sổ kế toán giúp bạn như thế nào](/concepts/documents-not-journals/).
:::

## Cùng ví dụ đó dưới dạng bảng

Nếu bạn thích đọc hơn là bấm chuột, đây là một lộ trình đi qua một tháng của tiệm bánh.

| Sự kiện | Tài sản | Nợ phải trả | Vốn chủ sở hữu | Lợi nhuận đến lúc này |
|---|--:|--:|--:|--:|
| Chủ sở hữu góp vào 10,000 | 10,000 | 0 | 10,000 | 0 |
| Vay ngân hàng 5,000 | 15,000 | 5,000 | 10,000 | 0 |
| Mua một lò nướng giá 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Mua chịu 800 tiền bột mì | 15,800 | 5,800 | 10,000 | 0 |
| Lập hóa đơn 1,200 cho một quán cà phê (giá vốn của bánh là 500) | 16,500 | 5,800 | 10,700 | 700 |
| Quán cà phê trả 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Trả 600 tiền thuê | 15,900 | 5,800 | 10,100 | 100 |

Ở mọi dòng, tài sản bằng nợ phải trả cộng vốn chủ sở hữu.

## Những điều cần nhớ

- **Bảng cân đối kế toán** là một bức ảnh chụp tại một ngày. **Báo cáo thu nhập** là một thước phim về một kỳ.
- Tài sản = Nợ phải trả + Vốn chủ sở hữu, luôn luôn như vậy.
- Lợi nhuận là phần tăng thêm của vốn chủ sở hữu do doanh nghiệp tự kiếm được.
- Tiền và lợi nhuận là hai thứ khác nhau. [Lợi nhuận không phải là tiền](/concepts/profit-vs-cash/) giải thích vì sao.
