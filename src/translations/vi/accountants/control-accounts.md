---
title: "Tài khoản kiểm soát"
description: "Các dòng trên bảng cân đối kế toán tổng hợp khách hàng, nhà cung cấp, tài khoản ngân hàng và các sổ chi tiết khác của bạn, và cách tách chúng."
sourceHash: "9ddcd3f29660"
---
Tài khoản kiểm soát là một dòng trên bảng cân đối kế toán đại diện cho nhiều số dư riêng lẻ.

::: owner
`Accounts receivable` trên bảng cân đối kế toán của bạn cho biết khách hàng nợ bạn tổng cộng 12,400. Nó không cho biết ai nợ. Thẻ `Customers` thì có: mỗi khách hàng có số dư riêng, và các số dư đó cộng lại bằng 12,400. Dòng trên bảng cân đối kế toán là tài khoản kiểm soát. Danh sách khách hàng đứng sau nó được gọi là sổ chi tiết.
:::

## Các tài khoản kiểm soát Manager tạo ra

| Sổ chi tiết (thẻ) | Tài khoản kiểm soát mặc định | Vị trí |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Tài sản |
| `Customers` | `Accounts receivable` | Tài sản |
| `Suppliers` | `Accounts payable` | Nợ và Phải trả |
| `Inventory Items` | `Inventory on hand` | Tài sản |
| `Fixed Assets` | `Fixed assets, at cost` và `Fixed assets, accumulated depreciation` | Tài sản |
| `Intangible Assets` | `Intangible assets, at cost` và `Intangible assets, accumulated amortization` | Tài sản |
| `Investments` | `Investments` | Tài sản |
| `Employees` | `Employee clearing account` | Nợ và Phải trả |
| `Capital Accounts` | `Capital Accounts` | Vốn Chủ Sở Hữu |
| `Special Accounts` | `Special Accounts` | Tài sản |

Mỗi tài khoản xuất hiện khi bạn thêm bản ghi đầu tiên trên thẻ tương ứng.

## Dùng tài khoản kiểm soát trong một giao dịch

Khi bạn chọn một tài khoản kiểm soát trên một dòng, Manager hỏi bạn muốn nói đến tài khoản chi tiết nào:

- `Accounts receivable` yêu cầu chọn khách hàng trong trường `Customer`, và có thể chọn thêm hóa đơn trong trường `Invoice`.
- `Accounts payable` yêu cầu chọn nhà cung cấp trong trường `Supplier`, và có thể chọn thêm hóa đơn trong trường `Invoice`.
- `Fixed assets, at cost` yêu cầu chọn tài sản trong trường `Fixed asset`.
- `Capital Accounts` yêu cầu chọn tài khoản vốn.
- `Employee clearing account` yêu cầu chọn nhân viên trong trường `Employee`.

Nếu bạn để trống tài khoản chi tiết, Manager không biết phải thay đổi số dư của ai và ghi số tiền vào `Suspense`.

## Vì sao bạn có thể cần nhiều hơn một tài khoản

Mặc định, mỗi sổ chi tiết cho bạn một dòng. Đôi khi như vậy là chưa đủ:

| Tình huống | Tài khoản kiểm soát tùy chỉnh cần tạo |
|---|---|
| Thẻ tín dụng là một khoản nợ, không phải tài sản | Một tài khoản kiểm soát thuộc nợ phải trả, “Thẻ tín dụng”, dành cho tài khoản ngân hàng |
| Bạn muốn mỗi ngân hàng hiển thị trên một dòng riêng | Mỗi ngân hàng một tài khoản kiểm soát |
| Các khoản cho vay và đi vay với bên liên quan, được theo dõi dưới dạng tài khoản đặc biệt | “Các khoản cho vay phải thu” thuộc tài sản và “Các khoản vay phải trả” thuộc nợ phải trả |
| Xe cộ và máy móc trình bày riêng | “Phương tiện vận tải, theo nguyên giá”, “Máy móc, theo nguyên giá” và các tài khoản khấu hao lũy kế tương ứng |
| Nguyên vật liệu và thành phẩm trình bày riêng | Hai tài khoản kiểm soát hàng tồn kho |
| Phải thu thương mại và phải thu khác | Hai tài khoản kiểm soát khách hàng |
| Lương phải trả và các khoản cho nhân viên vay | Hai tài khoản kiểm soát nhân viên |

## Tạo tài khoản kiểm soát tùy chỉnh

1. Vào `Settings` → `Control Accounts`.
2. Chọn loại sổ chi tiết mà tài khoản dành cho.
3. Bấm `New Control Account`.
4. Nhập `Name`, có thể nhập thêm `Code`, và chọn `Group` trên bảng cân đối kế toán nơi tài khoản thuộc về. Bấm `Create`.

## Gán bản ghi vào tài khoản

Khi một sổ chi tiết đã có ít nhất một tài khoản kiểm soát tùy chỉnh, mọi bản ghi trong sổ chi tiết đó đều có trường `Control account` trên biểu mẫu.

1. Mở bản ghi bằng `Edit`: tài khoản ngân hàng, khách hàng, tài sản cố định, v.v.
2. Chọn tài khoản kiểm soát trong `Control account`.
3. Bấm `Update`.

Nếu để trống trường này, bản ghi vẫn thuộc tài khoản kiểm soát mặc định. Tài sản cố định có hai trường, một cho nguyên giá và một cho khấu hao lũy kế.

Tất cả giao dịch của bản ghi, cả trong quá khứ lẫn tương lai, chuyển ngay sang tài khoản kiểm soát mới. Nếu không còn bản ghi nào dùng tài khoản kiểm soát mặc định, nó biến mất khỏi sơ đồ tài khoản. Nó vẫn là mặc định: một bản ghi mới để trống trường `Control account` sẽ làm nó xuất hiện trở lại.

::: example Tài sản cố định theo loại
Một doanh nghiệp muốn đất đai và nhà cửa, xe cộ và đồ nội thất nằm trên các dòng riêng, mỗi loại có khấu hao lũy kế riêng.

1. Trong `Settings` → `Control Accounts`, tạo ba tài khoản kiểm soát cho tài sản cố định theo nguyên giá: “Đất đai và nhà cửa”, “Xe cộ” và “Đồ nội thất”.
2. Tạo thêm ba tài khoản cho khấu hao lũy kế: “Đất đai và nhà cửa, khấu hao lũy kế” và tương tự cho hai loại còn lại.
3. Đặt cả sáu tài khoản vào cùng một nhóm trên bảng cân đối kế toán, để mỗi dòng nguyên giá nằm cạnh dòng khấu hao của nó.
4. Chỉnh sửa từng tài sản trên thẻ `Fixed Assets` và chọn hai tài khoản kiểm soát của nó.
:::

::: example Thẻ tín dụng
1. `Settings` → `Control Accounts`, loại tài khoản ngân hàng, `New Control Account`, tên “Thẻ tín dụng”, nhóm `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, tên “Company Visa”, `Control account` “Thẻ tín dụng”.
3. Ghi các khoản mua bằng thẻ là phiếu chi từ “Company Visa”. Ghi việc trả nợ thẻ là một khoản chuyển tiền nội bộ từ tài khoản ngân hàng của bạn sang “Company Visa”.

Số dư của thẻ giờ xuất hiện trong phần nợ phải trả.
:::

## Khi bạn không còn cần đến một tài khoản kiểm soát

Mở tài khoản kiểm soát bằng `Edit` và đánh dấu chọn `Inactive`. Tài khoản được ẩn khỏi các danh sách chọn và vẫn giữ lịch sử của nó. Chỉ những tài khoản kiểm soát do bạn tạo mới có thể ngừng sử dụng theo cách này, các tài khoản có sẵn thì không.
