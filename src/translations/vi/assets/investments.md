---
title: "Đầu tư"
description: "Ghi nhận cổ phiếu và các chứng khoán khác mà doanh nghiệp nắm giữ, và trình bày chúng theo giá trị thị trường."
sourceHash: "7a347889c95d"
---
Thẻ `Investments` dành cho các chứng khoán doanh nghiệp sở hữu: cổ phiếu, chứng chỉ quỹ, trái phiếu. Manager theo dõi số lượng của từng loại và trình bày chúng trên bảng cân đối kế toán theo giá trị thị trường.

Thẻ này không dành cho tiền gửi có kỳ hạn hay tài khoản tiết kiệm, vốn là [tài khoản ngân hàng](/banking/bank-accounts/), cũng không dành cho thiết bị của chính doanh nghiệp, vốn là [tài sản cố định](/assets/fixed-assets/).

## Thiết lập

1. Bật `Investments` bằng `Customize`.
2. Bấm `New Investment`. Nhập `Name` và, nếu muốn, một `Code`, chẳng hạn mã chứng khoán.

Hai tài khoản xuất hiện: `Investments` (tài sản) và `Investment gains (losses)` (thu nhập).

## Mua

Ghi một phiếu chi.

1. Bật cột số lượng: đánh dấu `Column` → `Qty`.
2. Trên dòng, chọn tài khoản `Investments` rồi chọn khoản đầu tư.
3. Nhập `Qty` đã mua và giá.

## Bán

Ghi một phiếu thu theo cùng cách đó: tài khoản `Investments`, khoản đầu tư, `Qty` đã bán và giá. Nhập số lượng là số dương. Phiếu chi cộng thêm đơn vị vào số bạn nắm giữ, còn phiếu thu lấy bớt ra.

## Phí môi giới và các phí khác

Phí khi bán làm giảm số tiền bạn nhận được. Hãy thêm nó vào phiếu thu thành dòng thứ hai, ghi vào một tài khoản chi phí như “Phí môi giới”, với số tiền **âm**.

::: example
Bạn bán 10 cổ phiếu với giá 75.00 và công ty môi giới giữ lại 15.00. Phiếu thu có một dòng 10 cổ phiếu giá 75.00 ghi vào `Investments`, và một dòng −15.00 ghi vào “Phí môi giới”. Tổng cộng 735.00 là số tiền về đến tài khoản ngân hàng của bạn.
:::

Phí khi mua là dòng thứ hai, số dương, trên phiếu chi. Nó được ghi vào một tài khoản chi phí hay được cộng vào giá vốn của khoản đầu tư, bằng cách ghi vào `Investments` → khoản đầu tư, là tùy vào quy định thuế và kế toán của bạn. Hãy hỏi kế toán của bạn.

## Giá thị trường

Vào `Settings` → `Investment Market Prices` và bấm `New Investment Market Price`. Nhập `Date`, `Investment` và giá mỗi đơn vị. Nếu giá được niêm yết bằng ngoại tệ, hãy chọn loại tiền.

Hãy thêm một mức giá mỗi khi bạn muốn cập nhật việc định giá: chẳng hạn vào mỗi cuối tháng hoặc cuối năm.

## Các khoản đầu tư được định giá thế nào

Bảng cân đối kế toán trình bày mỗi khoản đầu tư theo **số lượng × giá thị trường mới nhất** vào ngày báo cáo hoặc trước đó.

Chênh lệch giữa giá trị đó và số tiền bạn đã trả được ghi vào `Investment gains (losses)` trên báo cáo thu nhập. Cũng như với ngoại tệ, Manager tính lại con số này mỗi lần chạy báo cáo. Bạn không bao giờ phải ghi bút toán đánh giá lại.

Thẻ `Investments` hiển thị `Qty`, `Market price` và `Market value` của từng khoản.

::: example
Bạn mua 100 cổ phiếu với giá 20.00: giá vốn 2,000. Cuối năm, giá thị trường là 23.00.

- Bảng cân đối kế toán: `Investments` 2,300.
- Báo cáo thu nhập: `Investment gains (losses)` 300.

Năm sau bạn bán cả 100 cổ phiếu với giá 22.00 và thu về 2,200. Năm đó cho thấy khoản lỗ 100. Tính cả hai năm, khoản lãi là 200, đúng bằng số bạn thực sự kiếm được.
:::

`Reports` → `Realized investment gains (losses)` cho thấy phần lãi đến từ các lần bán thực tế.

Chừng nào một khoản đầu tư chưa có giá thị trường nào ghi ngày trùng hoặc trước ngày báo cáo, nó được ghi nhận theo số tiền bạn đã trả để mua.

## Cổ tức và tiền lãi

Ghi một phiếu thu vào một tài khoản thu nhập như “Thu nhập cổ tức”. Việc này không làm thay đổi số lượng hay giá trị của khoản đầu tư.
