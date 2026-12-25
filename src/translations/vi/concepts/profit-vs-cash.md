---
title: "Lợi nhuận không phải là tiền"
description: "Vì sao một doanh nghiệp có lãi vẫn có thể hết tiền, cơ sở dồn tích và cơ sở tiền mặt nghĩa là gì, và Manager cho bạn xem cả hai như thế nào."
sourceHash: "eaab2c916b02"
---
Những người mới làm chủ doanh nghiệp thường nhìn số dư ngân hàng để đánh giá doanh nghiệp đang làm ăn ra sao. Đó là con số không dùng được cho việc này. Một doanh nghiệp có thể có lãi mà vẫn thiếu tiền, hoặc đang lỗ mà số dư ngân hàng vẫn dồi dào.

## Vì sao hai thứ này khác nhau

Có bốn việc làm tiền thay đổi mà không đụng đến lợi nhuận, hoặc làm lợi nhuận thay đổi mà không đụng đến tiền:

| Sự kiện | Tiền | Lợi nhuận |
|---|---|---|
| Bạn lập hóa đơn cho một khách hàng sẽ trả vào tháng sau | Chưa thay đổi | Tăng ngay |
| Một nhà cung cấp lập hóa đơn cho bạn và bạn trả vào tháng sau | Chưa thay đổi | Giảm ngay |
| Bạn mua thiết bị hoặc hàng tồn kho | Giảm ngay | Chưa thay đổi (về sau nó trở thành chi phí, dưới dạng khấu hao hoặc khi hàng được bán) |
| Bạn vay tiền, trả nợ vay, hoặc chủ sở hữu góp thêm hay rút tiền | Thay đổi | Không bao giờ thay đổi |

## Hai cách tính

**Cơ sở dồn tích** tính thu nhập khi bạn tạo ra nó (ngày hóa đơn) và tính chi phí khi bạn phát sinh nó (ngày hóa đơn của nhà cung cấp). Đây là cách kế toán viên đo lường kết quả hoạt động, và là cách Manager ghi sổ kế toán cho bạn.

**Cơ sở tiền mặt** tính thu nhập khi tiền về và tính chi phí khi tiền đi. Một số cơ quan thuế cho phép doanh nghiệp nhỏ báo cáo theo cách này.

Ví dụ dưới đây là cùng một doanh nghiệp được tính theo cả hai cách. Nó bắt đầu với một hóa đơn: hãy thay đổi tháng lập hóa đơn và tháng hóa đơn được thanh toán. Sau đó dùng nút “+ Thêm” ở phía trên để thêm các lần thanh toán từng phần, tiếp theo là một hóa đơn của nhà cung cấp và tiền thuê.

<div data-widget="cash-accrual"></div>

## Cùng ví dụ đó dưới dạng bảng

Một khách hàng được lập hóa đơn 4,000 vào tháng Một, trả một nửa vào tháng Hai và phần còn lại vào tháng Ba. Một hóa đơn của nhà cung cấp trị giá 1,500 đề ngày trong tháng Một và được trả vào tháng Hai. Tiền thuê là 500 mỗi tháng.

| Tháng | Dồn tích: thu nhập | Dồn tích: chi phí | Dồn tích: lợi nhuận | Tiền mặt: thu nhập | Tiền mặt: chi phí | Tiền mặt: lợi nhuận |
|---|--:|--:|--:|--:|--:|--:|
| Tháng Một | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Tháng Hai | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Tháng Ba | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Tháng Tư | 0 | 500 | (500) | 0 | 500 | (500) |
| **Tổng** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Các số tổng khớp nhau. Chỉ có thời điểm là khác.

## Trong Manager, bạn chọn theo từng báo cáo

Bạn không bao giờ phải khai với Manager rằng “doanh nghiệp này theo cơ sở tiền mặt”. Bạn luôn nhập hóa đơn theo ngày lập và nhập phiếu thu theo ngày tiền về. Sau đó, trên từng báo cáo, bạn chọn `Accounting method`: `Accrual basis` (cơ sở dồn tích) hoặc `Cash basis` (cơ sở tiền mặt).

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` và các báo cáo thuế đều có tùy chọn này.
- Thẻ `Summary` có một ô đánh dấu, `Show balances on cash basis`, trong biểu mẫu `Edit` của nó.

Theo cơ sở tiền mặt, Manager tính mỗi hóa đơn theo tỷ lệ phần đã được thanh toán. Một hóa đơn đã trả một nửa thể hiện một nửa thu nhập và một nửa thuế của nó. Các hóa đơn chưa thanh toán không còn nằm trong `Accounts receivable` và `Accounts payable`.

::: tip Tôi nên dùng cách nào?
Hãy dùng cơ sở dồn tích để điều hành doanh nghiệp: nó cho bạn biết mình có thực sự kiếm ra tiền hay không. Chỉ dùng cơ sở tiền mặt ở những chỗ quy định thuế của bạn yêu cầu. Nếu bạn không chắc cách nào áp dụng cho mình, hãy hỏi kế toán viên hoặc cơ quan thuế.
:::

## Theo dõi tiền

Để xem tiền đã đi đâu, hãy dùng những thứ sau:

- Thẻ `Bank and Cash Accounts` hiển thị số dư của từng tài khoản.
- Báo cáo `Cash Flow Statement` giải thích sự thay đổi của tiền trong một kỳ, chia thành hoạt động kinh doanh, hoạt động đầu tư và hoạt động tài chính.
- Báo cáo `Aged Receivables` cho biết ai đang nợ bạn tiền và đã nợ bao lâu. Hóa đơn chưa thanh toán là lợi nhuận mà bạn chưa tiêu được.

Xem thêm trong [Báo cáo tài chính](/reports/financial-statements/).
