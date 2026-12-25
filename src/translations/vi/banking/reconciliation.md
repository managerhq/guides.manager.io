---
title: "Đối chiếu ngân hàng"
description: "Chứng minh rằng sổ sách của bạn khớp với sao kê ngân hàng, và tìm ra chênh lệch khi chúng không khớp."
sourceHash: "27eb22e19144"
---
Đối chiếu nghĩa là kiểm tra xem số dư trong Manager có khớp với số dư trên sao kê ngân hàng vào cùng một ngày hay không. Việc này giúp phát hiện giao dịch bị thiếu, giao dịch trùng, số tiền sai và giao dịch ghi nhầm tài khoản. Hãy làm cho mọi tài khoản, mỗi khi có sao kê mới.

## Ý tưởng

Sổ sách của bạn và sổ sách của ngân hàng mô tả cùng một tài khoản, chỉ khác nhau ở một điểm: **thời điểm**. Bạn ghi một khoản chi vào ngày bạn thực hiện. Ngân hàng ghi nó vào ngày khoản chi được xử lý.

Manager xử lý việc này bằng ngày ngân hàng xử lý trên từng giao dịch (xem [Tài khoản ngân hàng và tiền mặt](/banking/bank-accounts/)):

- **Số dư đã xử lý tại một ngày** = tất cả những gì ngân hàng đã xử lý tính đến ngày đó. Đây là con số phải bằng số trên sao kê.
- Các giao dịch **đang chờ xử lý** đã có trên sổ sách của bạn nhưng chưa có trên sao kê.

Hãy thực hành với ví dụ bên dưới. Ban đầu sổ sách có một chỗ sai. Sau khi sửa xong, dùng nút “+ Thêm” ở phía trên để thử một số tiền gõ nhầm, rồi một tờ séc ngân hàng chưa xử lý.

<div data-widget="reconciliation"></div>

## Đối chiếu một tài khoản

Bật thẻ `Bank Reconciliations` bằng `Customize`.

1. Mở `Bank Reconciliations` và bấm `New Bank Reconciliation`.
2. Nhập:
   - `Date`: ngày kết thúc của sao kê ngân hàng.
   - `Bank account`: tài khoản.
   - `Statement balance`: số dư cuối kỳ in trên sao kê.
3. Bấm `Create`.

Manager so sánh số dư trên sao kê với tổng của tất cả giao dịch trong tài khoản đã được ngân hàng xử lý vào hoặc trước ngày đó.

| `Status` | Ý nghĩa |
|---|---|
| `Reconciled` | Hai con số khớp nhau. Bạn đã xong |
| `Not reconciled` | Hai con số khác nhau. Cột `Discrepancy` cho biết chênh lệch bao nhiêu |

Không có việc đánh dấu từng dòng một. Nếu các tổng số khớp nhau tại ngày sao kê thì tài khoản đã được đối chiếu.

Bấm `View` trên một lần đối chiếu để xem bảng tính chi tiết, bạn có thể in ra để lưu hồ sơ:

| Dòng | Ý nghĩa |
|---|---|
| `Closing balance as per bank statement` | Con số bạn đã nhập |
| `Pending deposit`, `Pending withdrawal` | Mỗi dòng cho một giao dịch đã có trên sổ sách của bạn tính đến ngày đó nhưng ngân hàng chưa xử lý |
| `Adjusted closing balance as per bank statement` | Số dư trên sao kê sau khi tính các khoản đang chờ xử lý đó |
| `Closing balance as per balance sheet` | Số dư của tài khoản trên sổ sách của bạn vào ngày đó |
| `Discrepancy` | Chênh lệch giữa hai dòng cuối. Bằng không khi đã đối chiếu khớp |

## Tìm chênh lệch

Bấm vào số tiền ở `Discrepancy`. Manager dẫn bạn qua từng bước kiểm tra:

1. Manager hiển thị số dư cuối kỳ bạn đã nhập, và số dư của lần đối chiếu trước đó nếu có. Hãy bảo đảm bạn đã gõ đúng.
2. Manager liệt kê các giao dịch còn đang chờ xử lý. Kiểm tra xem có giao dịch nào thực ra đã về đến ngân hàng trước ngày sao kê hay không. Nếu có, bấm `Edit` và nhập ngày ngân hàng xử lý.
3. Manager liệt kê các giao dịch đã được xử lý kể từ lần đối chiếu trước, kèm các nút `New Receipt` và `New Payment` cho những dòng còn thiếu. Biến động thuần của các giao dịch này phải bằng chênh lệch giữa hai số dư cuối kỳ.

So sánh danh sách với sao kê.

| Điều bạn thấy | Cách sửa |
|---|---|
| Một dòng trên sao kê không có trong Manager | Nhập phiếu thu hoặc phiếu chi còn thiếu. Phí ngân hàng và tiền lãi là những khoản hay bị sót nhất |
| Một giao dịch trong Manager không có trên sao kê | Nếu nó chưa về đến ngân hàng, hãy chỉnh sửa và đặt `Cleared` thành `On a later date`, không nhập ngày, để nó ở trạng thái chờ xử lý. Nếu nó không nên tồn tại, hãy xóa đi |
| Cùng một giao dịch có hai lần | Xóa một cái |
| Số tiền khác nhau | Sửa số tiền trong Manager |
| Đúng số tiền, sai tài khoản | Chỉnh sửa giao dịch và chọn đúng tài khoản ngân hàng |
| Ngày ngân hàng xử lý nằm sau ngày sao kê, hoặc trước ngày đó, trong khi sao kê cho thấy điều ngược lại | Sửa ngày ngân hàng xử lý |

Mẹo hữu ích:

- **Chênh lệch bằng đúng số tiền của một giao dịch:** giao dịch đó bị thiếu hoặc bị trùng.
- **Chênh lệch bằng hai lần số tiền của một giao dịch:** một phiếu thu đã bị nhập thành phiếu chi hoặc ngược lại.
- **Chênh lệch chia hết cho 9:** hai chữ số đã bị đảo chỗ, ví dụ 540 gõ thành 450.
- **Danh sách dài:** Manager đề nghị bạn nhập số dư cuối ngày của một ngày ở giữa kỳ. Đọc số dư ngày đó trên sao kê và nhập vào. Nửa đã khớp coi như đã đối chiếu xong, và bạn chỉ còn kiểm tra nửa kia. Lặp lại như vậy, bạn sẽ sớm chỉ phải xem vài ngày thay vì cả tháng.
- **Chênh lệch đã có từ một sao kê trước đó:** hãy đối chiếu ngày trước đó trước. Làm lần lượt từ ngày gần nhất đã đối chiếu khớp trở đi.

Khi bạn đã sửa xong nguyên nhân, trạng thái tự chuyển thành `Reconciled`. Bạn không cần chỉnh sửa lần đối chiếu.

## Séc và tiền gửi đang trên đường

Một tờ séc viết ngày 28 tháng 6 mà ngân hàng xử lý ngày 3 tháng 7 là đúng ở cả hai nơi:

- Trên sổ sách của bạn, tiền đã đi ra ngày 28 tháng 6. Kết quả kinh doanh tháng 6 và bảng cân đối kế toán ngày 30 tháng 6 đã bao gồm nó.
- Trên sao kê ngày 30 tháng 6, nó không xuất hiện. Ngày ngân hàng xử lý là 3 tháng 7, nên lần đối chiếu ngày 30 tháng 6 không tính nó.

Đó là lý do tài khoản cần được đánh dấu `Can have pending transactions`: tùy chọn này cho mỗi giao dịch một ngày ngân hàng xử lý tách biệt với ngày của chính giao dịch.

## Bao lâu một lần

Ít nhất hằng tháng, cho mọi tài khoản ngân hàng và thẻ tín dụng. Nếu bạn nhập sao kê hằng tuần, việc so `Cleared balance` với số dư của ngân hàng mỗi lần chỉ mất vài giây.

## Sau khi đối chiếu

Thẻ `Bank and Cash Accounts` hiển thị ngày đó ở `Last Bank Reconciliation`. Khi cả một kỳ đã được đối chiếu và kiểm tra, hãy cân nhắc đặt [ngày khóa sổ](/accountants/lock-date/).
