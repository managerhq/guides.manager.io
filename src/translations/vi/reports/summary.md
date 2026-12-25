---
title: "Thẻ Tổng hợp"
description: "Cách đọc màn hình đầu tiên của mọi doanh nghiệp, đặt kỳ mà nó bao trùm và dùng nó để tìm ra vấn đề."
sourceHash: "8e867a6b164a"
---
`Summary` là thẻ đầu tiên của mọi doanh nghiệp. Nó hiển thị hai báo cáo tài chính chính của bạn cạnh nhau, luôn được cập nhật:

| Bên trái: `Balance Sheet` | Bên phải: `Profit and Loss Statement` |
|---|---|
| Doanh nghiệp có gì và nợ gì | Doanh nghiệp đã kiếm được và đã chi những gì |
| `Assets`, `Liabilities`, `Equity` | Thu nhập, chi phí, `Net profit (loss)` |
| Tình hình tại một ngày | Số tổng trong một kỳ |

Các tài khoản và thứ tự của chúng lấy từ [sơ đồ tài khoản](/accountants/chart-of-accounts/) của bạn.

## Cách đọc

Hãy bắt đầu với năm con số.

| Nhìn vào | Nó cho bạn biết |
|---|---|
| `Net profit (loss)` | Doanh nghiệp lãi hay lỗ trong kỳ |
| `Cash & cash equivalents` | Bạn có bao nhiêu tiền |
| `Accounts receivable` | Khách hàng nợ bạn bao nhiêu |
| `Accounts payable` | Bạn nợ nhà cung cấp bao nhiêu |
| Tổng `Equity` | Phần còn lại cho các chủ sở hữu nếu mọi thứ được bán đi và mọi khoản nợ được trả theo giá trị ghi sổ |

Hai phép kiểm tra cho thấy sổ sách ổn thỏa:

- Tài sản = Nợ phải trả + Vốn chủ sở hữu. Trong Manager điều này luôn đúng.
- Không có dòng `Suspense`. Nếu có, tức là còn thứ gì đó chưa hoàn tất: xem [Tài khoản “Đang đợi”](/accountants/suspense/).

Nếu những từ này còn mới với bạn, hãy đọc [Kế toán trong mười phút](/concepts/the-big-picture/).

## Mỗi con số là một liên kết

Bấm vào bất kỳ số dư nào để xem nó gồm những gì.

- `Accounts receivable` → danh sách khách hàng có số dư → các hóa đơn và khoản thanh toán của một khách hàng → chứng từ.
- Một tài khoản chi phí → mọi giao dịch được hạch toán vào đó.
- `Retained earnings` → các bút toán thu nhập và chi phí đằng sau nó.

Nút `Transactions` liệt kê mọi bút toán trong doanh nghiệp.

## Đặt kỳ

Một doanh nghiệp mới hiển thị mọi thứ đã từng được nhập. Trong năm đầu tiên thì như vậy là ổn. Sau đó, phần lãi lỗ sẽ hiển thị tất cả các năm cộng lại, vì vậy bạn cần đặt một kỳ.

1. Trên thẻ `Summary`, bấm `Edit`, bên cạnh tiêu đề.
2. Đánh dấu `Show balances for specified period`.
3. Nhập `From`: ngày đầu tiên của năm tài chính hiện tại của bạn.
4. Để `To` là hôm nay, hoặc chọn một ngày. Nếu để hôm nay, màn hình luôn là số liệu hiện tại, và các giao dịch có ngày trong tương lai bị bỏ ra cho đến khi tới ngày đó.
5. Bấm `Update`.

Khi đó bảng cân đối kế toán được hiển thị tại ngày `To`, còn báo cáo thu nhập bao trùm từ `From` đến `To`.

Vào đầu mỗi năm tài chính, hãy quay lại và dời ngày `From` về sau. Bắt đầu một năm mới trong Manager chỉ cần có vậy: xem [Cuối năm tài chính](/accountants/year-end/).

::: tip Chuyển từ một hệ thống khác sang?
Nếu bạn đã nhập các hóa đơn cũ chưa thanh toán có ngày trước ngày bắt đầu của mình, hãy đặt kỳ ngay. Nếu không, thu nhập trên những hóa đơn cũ đó sẽ được tính vào lợi nhuận hiển thị.
:::

## Các tùy chọn khác trong biểu mẫu Chỉnh sửa

| Tùy chọn | Tác dụng |
|---|---|
| `Show balances on cash basis` | Bỏ qua các hóa đơn chưa thanh toán, nên thu nhập và chi phí được tính khi đã thanh toán. Chỉ để hiển thị. Xem [Lợi nhuận không phải là tiền](/concepts/profit-vs-cash/) |
| `Show account codes` | Hiển thị mã của từng tài khoản bên cạnh tên của nó |
| `Exclude zero balances` | Ẩn các tài khoản không có gì |
| `Groups to collapse` | Hiển thị mỗi nhóm được chọn thành một dòng, để màn hình ngắn hơn |

## Lợi nhuận giữ lại và lợi nhuận ròng

`Retained earnings` ở bên trái đã bao gồm `Net profit (loss)` hiển thị ở bên phải. Lợi nhuận thuộc về các chủ sở hữu, nên nó là một phần của vốn chủ sở hữu ngay từ lúc được tạo ra. Manager không có bước nào “kết chuyển” nó vào cuối năm.

## Tổng hợp không phải là báo cáo để gửi đi

Đó là một màn hình làm việc. Để có một báo cáo dùng để in, gửi email hoặc đưa cho ngân hàng, hãy dùng thẻ `Reports`: xem [Báo cáo tài chính](/reports/financial-statements/).

## Ẩn số liệu

Hai biểu tượng nhỏ gần phía trên của vùng làm việc sẽ có ích khi có người đang nhìn qua vai bạn hoặc khi bạn đang chia sẻ màn hình: một biểu tượng thu gọn danh sách thẻ, biểu tượng kia che các số liệu tài chính.
