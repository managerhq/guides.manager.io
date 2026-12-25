---
title: "Chuyển tiền giữa các tài khoản"
description: "Chuyển tiền giữa các tài khoản ngân hàng và tiền mặt của chính bạn mà không bị ghi thành thu nhập hay chi phí."
sourceHash: "5e8de1d3eefe"
---
Chuyển tiền từ tài khoản này sang tài khoản khác của bạn không làm doanh nghiệp giàu lên hay nghèo đi. Nó không được phép xuất hiện là thu nhập ở tài khoản này và chi phí ở tài khoản kia. Manager có một chứng từ riêng cho việc này: chuyển tiền nội bộ.

Các lần chuyển tiền điển hình:

- Nộp tiền mặt từ két vào ngân hàng
- Bổ sung quỹ tiền mặt lẻ
- Chuyển tiền sang tài khoản tiết kiệm
- Thanh toán dư nợ thẻ tín dụng
- Chuyển tiền giữa một tài khoản ngoại tệ và tài khoản chính của bạn

## Ghi một lần chuyển tiền

Bật `Inter Account Transfers` bằng `Customize`. Mở thẻ đó và bấm `New Inter Account Transfer`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày tiền được chuyển |
| `Reference` | Không bắt buộc |
| `Description` | Không bắt buộc |
| `Paid from` | Tài khoản tiền đi ra |
| `Amount` | Số tiền là bao nhiêu |
| `Received in` | Tài khoản tiền đi vào |

Nếu một trong hai tài khoản có thể có giao dịch đang chờ xử lý, mỗi bên có trường `Cleared` riêng, vì tiền có thể rời ngân hàng này vào thứ Hai và đến ngân hàng kia vào thứ Tư.

Bấm `Create`. Một tài khoản giảm xuống và tài khoản kia tăng lên cùng một số tiền.

Giao dịch chuyển tiền không xuất hiện trên thẻ `Receipts` hay thẻ `Payments`. Bạn thấy nó trên thẻ `Inter Account Transfers` và trong các giao dịch của từng tài khoản trong hai tài khoản.

Việc ghi nhận một lần chuyển tiền không làm tiền di chuyển. Bạn vẫn phải thực hiện lệnh chuyển tiền ở ngân hàng, hoặc mang tiền mặt đi nộp.

## Chuyển tiền giữa các loại tiền tệ

Nếu hai tài khoản dùng hai loại tiền tệ khác nhau, một trường `Amount` thứ hai xuất hiện bên cạnh `Received in`. Nhập số tiền đã rời tài khoản thứ nhất và số tiền đã đến tài khoản thứ hai. Tỷ giá ngân hàng áp dụng cho bạn được suy ra từ hai số tiền đó.

Nếu cả hai tài khoản đều dùng ngoại tệ và là hai ngoại tệ khác nhau, một trường `Exchange rate` cũng xuất hiện để Manager có thể quy đổi giá trị lần chuyển tiền sang loại tiền tệ mặc định của bạn. Xem [Giao dịch bằng ngoại tệ](/currencies/transactions/).

## Chuyển tiền và sao kê ngân hàng đã nhập

Khi bạn nhập sao kê cho cả hai tài khoản, một lần chuyển tiền xuất hiện hai lần: là một phiếu chi trong sao kê của tài khoản này và là một phiếu thu trong sao kê của tài khoản kia. Nếu bạn phân loại một bên là chi phí và bên kia là thu nhập thì cả hai đều sai.

Hãy phân loại cả hai vào tài khoản `Inter Account Transfers` và, ở mỗi bên, chọn tài khoản ngân hàng còn lại:

| Dòng đã nhập | Tài khoản | Sau đó chọn |
|---|---|---|
| Phiếu chi 2,000 từ tài khoản chính | `Inter Account Transfers` | Tài khoản tiết kiệm |
| Phiếu thu 2,000 vào tài khoản tiết kiệm | `Inter Account Transfers` | Tài khoản chính |

Hai dòng này triệt tiêu lẫn nhau. `Inter Account Transfers` là một tài khoản trung gian: tiền chỉ đi qua nó và cuối cùng số dư của nó phải bằng không.

Nếu bạn chỉ nhập sao kê cho một trong hai tài khoản, hãy tự ghi lần chuyển tiền thành một giao dịch chuyển tiền nội bộ và bỏ qua dòng đã nhập, nếu không tài khoản kia sẽ không bao giờ nhận được phần của mình.

::: warning Tài khoản Chuyển tiền nội bộ còn số dư
Nếu `Inter Account Transfers` có số dư trên thẻ `Summary` thì một vế của lần chuyển tiền nào đó đang bị thiếu: một phiếu chi đã được phân loại vào đó nhưng phiếu thu tương ứng thì chưa, hoặc hai số tiền khác nhau. Bấm vào số dư để xem các giao dịch và tìm ra giao dịch chưa có vế đối ứng.
:::

Một [quy tắc ngân hàng](/banking/bank-rules/) có thể làm việc này thay bạn. Ví dụ: mô tả chứa `TRANSFER TO SAVINGS`, tài khoản `Inter Account Transfers`.
