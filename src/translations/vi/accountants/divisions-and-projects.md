---
title: "Bộ phận và dự án"
description: "Hai cách để xem lợi nhuận của một phần doanh nghiệp. Bộ phận cho những phần cố định như chi nhánh, dự án cho những công việc có khởi đầu và kết thúc."
sourceHash: "bb71ad9292a0"
---
Một bộ sổ vẫn có thể trả lời “chi nhánh Sydney đang hoạt động thế nào?” hoặc “chúng ta có lãi với công trình cải tạo nhà Smith không?”. Manager có hai công cụ cho việc này: bộ phận (trên màn hình, Manager gọi là “Mục theo dõi”) và dự án.

| | Bộ phận | Dự án |
|---|---|---|
| Dùng cho | Những phần cố định của doanh nghiệp: chi nhánh, phòng ban, quỹ, dòng sản phẩm | Những công việc có bắt đầu và kết thúc: một hợp đồng xây dựng, một sự kiện, một hợp đồng dịch vụ với khách hàng |
| Theo dõi | Thu nhập, chi phí, và cả tài sản lẫn nợ phải trả | Chỉ thu nhập và chi phí |
| Thiết lập tại | `Settings` → `Divisions` | Thẻ `Projects` |
| Cho bạn | Báo cáo thu nhập và bảng cân đối kế toán theo từng bộ phận, đặt cạnh nhau | Con số lợi nhuận của từng dự án |

Bạn có thể dùng cả hai cùng lúc.

## Bộ phận

### Tạo bộ phận

`Settings` → `Divisions` → `New Division`. Nhập `Name` và có thể nhập thêm `Code`.

Khi một bộ phận ngừng hoạt động, hãy chỉnh sửa nó và đánh dấu chọn `Inactive`. Bộ phận sẽ không còn được đưa ra để chọn trên giao dịch mới và vẫn có trong báo cáo của các kỳ trước.

### Gắn bộ phận cho giao dịch

Khi đã có một bộ phận, trường `Division` xuất hiện ở hai loại vị trí.

**Trên các dòng của giao dịch**, khi tài khoản trên dòng là tài khoản thu nhập hoặc chi phí, tài khoản bảng cân đối kế toán do bạn tạo, hoặc `Retained earnings`. Bạn chọn bộ phận cho dòng đó.

**Trên các bản ghi**, đối với những thứ thuộc trọn về một bộ phận. Bạn đặt bộ phận một lần trên bản ghi và mọi giao dịch của bản ghi đó sẽ theo:

- tài khoản ngân hàng và tiền mặt
- khách hàng và nhà cung cấp
- nhân viên
- tài sản cố định và tài sản vô hình
- mặt hàng tồn kho
- tài khoản vốn và tài khoản đặc biệt
- người chi trả chi phí xin thanh toán

Một bản ghi không có bộ phận thuộc về toàn doanh nghiệp. Số dư của nó xuất hiện trên các báo cáo của toàn doanh nghiệp và không nằm trong cột của bộ phận nào.

Để chia một khoản chi phí cho nhiều bộ phận, hãy nhập nó trên nhiều dòng, mỗi bộ phận một dòng, mỗi dòng mang phần số tiền của mình.

::: tip Thêm bộ phận vào một doanh nghiệp đang có
Bạn không cần bắt đầu lại. Hãy tạo các bộ phận, rồi chỉnh sửa từng tài khoản ngân hàng, khách hàng, nhà cung cấp, tài sản và các bản ghi khác để chọn bộ phận cho nó. Các giao dịch trước đây của chúng sẽ theo.
:::

### Khi các bộ phận giao dịch với nhau

Nếu tài khoản ngân hàng của một bộ phận trả chi phí của bộ phận khác thì bộ phận thứ nhất đã cho bộ phận thứ hai vay tiền. Manager giữ cho từng bộ phận cân đối bằng cách ghi phần chênh lệch vào một tài khoản có tên `Interdivisional loan`. Tài khoản này hiện trên bảng cân đối kế toán của bộ phận và bù trừ về không trên toàn doanh nghiệp.

### Báo cáo theo bộ phận

Trên `Profit and Loss Statement`, `Balance Sheet` và `Trial Balance`, mỗi cột có thể được đặt cho một bộ phận. Hãy thêm mỗi bộ phận một cột để so sánh chúng cạnh nhau, và để trống `Division` ở một cột nữa để hiển thị toàn doanh nghiệp. Xem [Báo cáo tài chính](/reports/financial-statements/).

Cột của một bộ phận chỉ chứa những gì được gắn với bộ phận đó. Thu nhập và chi phí chưa gắn bộ phận chỉ xuất hiện trong cột toàn doanh nghiệp, nên tổng các cột bộ phận có thể không bằng cột đó.

`Reports` → `Division Exception Report` tìm ra những gì bạn quên gắn bộ phận. Với một kỳ, báo cáo liệt kê các tài khoản thu nhập và chi phí có số tiền chưa gắn bộ phận. Bấm vào một số tiền để xem các giao dịch, và mở từng giao dịch bằng `Edit` để thêm bộ phận. Báo cáo chỉ có thể cho bạn biết là thiếu bộ phận, chứ không cho biết bộ phận đã chọn có đúng hay không.

## Dự án

### Tạo dự án

Bật thẻ `Projects` bằng `Customize`. Bấm `New Project` và nhập `Name`.

### Gắn dự án cho giao dịch

Trường `Project` xuất hiện trên các dòng của phiếu thu, phiếu chi, hóa đơn bán hàng và hóa đơn mua hàng, giấy báo có và phiếu ghi nợ, bút toán nhật ký, chi phí xin thanh toán, phiếu trả lương, phiếu ghi giảm hàng tồn kho và đơn đặt hàng. Trường này được đưa ra khi dòng là thu nhập hoặc chi phí. Những dòng chỉ chuyển tiền giữa các tài khoản bảng cân đối kế toán, chẳng hạn thanh toán một hóa đơn, thì không được gắn dự án. Thu nhập hoặc chi phí đã được gắn dự án trên hóa đơn rồi, và gắn thêm cho khoản thanh toán sẽ tính nó hai lần.

Đừng thêm tài khoản vào sơ đồ tài khoản cho một dự án. Dự án rồi sẽ kết thúc, còn tài khoản thì nằm lại mãi trên các báo cáo của bạn.

### Đọc thẻ Dự án

| Cột | Ý nghĩa |
|---|---|
| `Income` | Thu nhập được gắn với dự án |
| `Expenses` | Chi phí được gắn với dự án |
| `Profit` | Thu nhập trừ chi phí. Bấm vào để xem báo cáo lợi nhuận của dự án |
| `Purchase Orders` | Các đơn đặt hàng của dự án chưa được lập hóa đơn: những chi phí bạn đã cam kết |
| `Revised profit` | Lợi nhuận trừ các khoản cam kết đó |

Khi một dự án hoàn thành, hãy đánh dấu chọn `Inactive` trên dự án. Nó biến mất khỏi các danh sách và vẫn giữ lịch sử của mình.

## Tôi nên dùng cái nào?

- Nếu có lúc bạn muốn có **bảng cân đối kế toán** cho nó, hoặc nó sẽ tồn tại chừng nào doanh nghiệp còn tồn tại: một bộ phận.
- Nếu nó có kết thúc, và bạn chỉ muốn biết nó có lãi hay không: một dự án.
- Nếu bạn chỉ muốn gắn nhãn, ví dụ nhân viên bán hàng nào đã thực hiện một giao dịch bán, hãy dùng [trường tùy chỉnh](/customize/custom-fields/).
