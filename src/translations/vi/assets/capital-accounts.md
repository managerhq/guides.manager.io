---
title: "Tài khoản vốn"
description: "Theo dõi số tiền mỗi chủ sở hữu đã góp vào doanh nghiệp, đã rút ra và phần lợi nhuận họ được hưởng."
sourceHash: "7187821dab87"
---
Một tài khoản vốn ghi nhận phần vốn của một chủ sở hữu trong doanh nghiệp. Hãy dùng nó cho chủ doanh nghiệp tư nhân, thành viên hợp danh và thành viên của những doanh nghiệp tương tự do chính chủ sở hữu điều hành.

::: owner
Trong sổ sách, doanh nghiệp và chủ sở hữu là hai chủ thể tách biệt, kể cả khi pháp luật coi là một. Khi bạn chuyển tiền riêng của mình vào tài khoản ngân hàng của doanh nghiệp, doanh nghiệp không kiếm được số tiền đó: doanh nghiệp nợ bạn số tiền đó. Khi bạn rút tiền ra cho bản thân, doanh nghiệp không chi tiêu số tiền đó: doanh nghiệp đã trả lại cho bạn một phần vốn của bạn. Tài khoản vốn là nơi ghi nhận cả hai việc này.
:::

## Thiết lập

1. Bật `Capital Accounts` bằng `Customize`.
2. Bấm `New Capital Account` và nhập tên chủ sở hữu. Thêm một tài khoản cho mỗi chủ sở hữu.

Tất cả các tài khoản vốn được cộng lại thành dòng `Capital Accounts` trong phần vốn chủ sở hữu trên bảng cân đối kế toán. Số dư của từng tài khoản nằm trên thẻ `Capital Accounts`.

Bạn cần bao nhiêu tài khoản tùy vào doanh nghiệp: một cho chủ doanh nghiệp tư nhân, một cho mỗi thành viên của công ty hợp danh, một cho mỗi người thụ hưởng của một quỹ tín thác, một cho mỗi thành viên của một quỹ.

Bạn có thể đổi tên dòng này trên bảng cân đối kế toán, ví dụ thành “Vốn của chủ sở hữu” đối với chủ doanh nghiệp tư nhân. Hãy sửa tài khoản trong `Settings` → `Chart of Accounts`.

Khi một chủ sở hữu rời đi, không thể xóa tài khoản vốn của họ vì có các giao dịch tham chiếu đến nó. Hãy sửa tài khoản và đánh dấu `Inactive`.

## Ghi nhận giao dịch của chủ sở hữu

| Việc đã xảy ra | Ghi bằng | Dòng |
|---|---|---|
| Chủ sở hữu góp tiền vào doanh nghiệp | Phiếu thu | `Capital Accounts` → chủ sở hữu |
| Chủ sở hữu rút tiền ra | Phiếu chi | `Capital Accounts` → chủ sở hữu |
| Doanh nghiệp trả một hóa đơn cá nhân cho chủ sở hữu | Phiếu chi | `Capital Accounts` → chủ sở hữu |
| Chủ sở hữu tự bỏ tiền túi trả một khoản chi phí của doanh nghiệp | [Chi phí xin thanh toán](/purchases/expense-claims/) với chủ sở hữu trong `Paid by` | Tài khoản chi phí |
| Chủ sở hữu lấy hàng tồn kho cho bản thân | [Vị trí kho, chuyển kho và ghi giảm](/inventory/locations-and-write-offs/) | Tài khoản: `Capital Accounts` → chủ sở hữu |
| Một khoản chi có một phần là cá nhân, chẳng hạn hóa đơn điện thoại | Phiếu chi có hai dòng | Tài khoản chi phí cho phần của doanh nghiệp, `Capital Accounts` → chủ sở hữu cho phần còn lại |

Không khoản nào trong số này là thu nhập hay chi phí, nên không khoản nào làm thay đổi lợi nhuận.

## Tài khoản phụ: xem số dư gồm những gì

Số dư của một tài khoản vốn chỉ là một con số. Để xem nó được cấu thành ra sao, hãy dùng tài khoản phụ. Vào `Settings` → `Capital subaccounts` và tạo, ví dụ:

- Vốn góp
- Rút vốn
- Phân phối lợi nhuận

Cùng một bộ tài khoản phụ áp dụng cho mọi tài khoản vốn. Khi ghi vào `Capital Accounts`, bạn sẽ chọn chủ sở hữu rồi chọn tài khoản phụ.

`Reports` → `Capital Accounts Summary` cho thấy số dư đầu kỳ, biến động theo từng tài khoản phụ và số dư cuối kỳ của mỗi chủ sở hữu.

## Lợi nhuận

Lợi nhuận không tự động được cộng vào các tài khoản vốn. Nó tích lũy trong `Retained earnings`.

- **Chủ doanh nghiệp tư nhân:** bạn có thể để nguyên ở đó. Vốn chủ sở hữu bằng `Capital Accounts` cộng `Retained earnings`, và cả hai đều thuộc về bạn.
- **Công ty hợp danh:** cuối năm, hãy chia lợi nhuận cho các thành viên bằng một bút toán nhật ký. Việc này giúp lợi nhuận không dồn lại trong `Retained earnings` hết năm này qua năm khác, và cho thấy bao nhiêu trong số đó giờ thuộc về từng thành viên.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Lợi nhuận giữ lại | 60,000.00 | |
| Tài khoản vốn → Thành viên A → Phân phối lợi nhuận | | 36,000.00 |
| Tài khoản vốn → Thành viên B → Phân phối lợi nhuận | | 24,000.00 |

Xem [Cuối năm tài chính](/accountants/year-end/).

## Tiền lương của chủ sở hữu

Ở nhiều nước, chủ doanh nghiệp tư nhân hoặc thành viên hợp danh không thể là nhân viên của chính doanh nghiệp mình, và số tiền họ lấy ra là khoản rút vốn chứ không phải tiền lương. Hãy ghi nó vào tài khoản vốn của họ. Một giám đốc công ty có tên trên bảng lương là một [nhân viên](/payroll/employees/). Hãy hỏi kế toán của bạn xem trường hợp nào áp dụng cho bạn.

## Công ty

Vốn chủ sở hữu của một công ty thường là vốn cổ phần và lợi nhuận giữ lại, không phải các tài khoản vốn. Hãy tạo một tài khoản “Vốn cổ phần” trong `Equity` ở sơ đồ tài khoản. Với tài khoản vay của giám đốc hoặc cổ đông, hãy dùng một [tài khoản đặc biệt](/assets/special-accounts/) hoặc một tài khoản nợ phải trả.
