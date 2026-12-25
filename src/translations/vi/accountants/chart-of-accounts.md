---
title: "Sơ đồ tài khoản"
description: "Cách xây dựng danh sách tài khoản của bạn. Nhóm, dòng tổng phụ, các tài khoản Manager tự thêm và cách bố cục quyết định các báo cáo của bạn."
sourceHash: "ec0c81c82ef0"
---
Sơ đồ tài khoản là danh sách các tài khoản mà giao dịch của bạn được phân loại vào. Trong Manager, đó cũng là bố cục của thẻ `Summary`, của bảng cân đối kế toán và của báo cáo thu nhập: thứ tự bạn đặt ở đây chính là thứ tự chúng được hiển thị.

Mở sơ đồ tài khoản tại `Settings` → `Chart of Accounts`.

## Hai phía

Màn hình có hai khung.

| Khung | Chứa | Nút |
|---|---|---|
| `Balance Sheet` | Ba đề mục cố định: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Các nhóm và tài khoản thu nhập, chi phí của bạn | `New Group`, `New Account`, `New Total` |

Mỗi dòng có nút `Edit` và các mũi tên để chuyển dòng lên hoặc xuống.

Không có “loại tài khoản” nào để chọn. Một tài khoản là tài sản vì bạn đặt nó dưới `Assets`. Nó là chi phí vì bạn đặt nó trong một nhóm chi phí.

Không thể đổi tên `Assets` và `Liabilities`. Riêng `Equity` thì có thể: bấm `Edit` bên cạnh để đặt tên khác, ví dụ “Quỹ hội viên” cho một câu lạc bộ hoặc “Quỹ tích lũy” cho một tổ chức từ thiện.

## Lên kế hoạch trước khi xây dựng

Sơ đồ tài khoản quyết định các báo cáo có thể cho bạn biết những gì, vì vậy hãy dành vài phút cho nó trước khi nhập giao dịch.

- **Bắt đầu từ các biểu mẫu bạn phải nộp.** Nếu tờ khai thuế yêu cầu tách riêng chi phí xe và chi phí đi lại, hãy tạo hai tài khoản riêng. Ghi vào các tài khoản khớp với biểu mẫu dễ hơn nhiều so với việc tách một tài khoản khi đã sát hạn nộp.
- **Nghĩ xem bạn sẽ muốn so sánh những gì.** Tạo một tài khoản cho mỗi con số bạn muốn theo dõi tháng này so với tháng khác hoặc năm này so với năm khác. Đừng thu thập những chi tiết bạn sẽ không bao giờ dùng.
- **Tạo những tài khoản dùng được lâu dài.** Tài khoản đã có giao dịch thì không thể xóa. “Sự kiện” là một tài khoản tốt. “Tiệc từ thiện 2026” thì không: nhiều năm sau nó vẫn còn trên các báo cáo của bạn. Hãy dùng [dự án](/accountants/divisions-and-projects/) cho những công việc chỉ làm một lần, và đừng bao giờ tạo mỗi khách hàng một tài khoản.
- **Ghi lại cái gì vào đâu.** Mỗi tài khoản một dòng, nói rõ những giao dịch nào thuộc về nó, sẽ giúp ích cho người làm sổ sách sau bạn.

::: tip Thử trong một doanh nghiệp thử nghiệm
Tạo một doanh nghiệp thứ hai, xây dựng sơ đồ tài khoản ở đó và nhập vài giao dịch tiêu biểu. Xem `Summary` và các báo cáo. Bỏ đi một doanh nghiệp thử nghiệm dễ hơn sắp xếp lại sổ sách thật.
:::

## Thêm tài khoản thu nhập hoặc chi phí

1. Ở phía `Profit and Loss Statement`, bấm `New Account`.
2. Điền vào biểu mẫu và bấm `Create`.

| Trường | Tác dụng |
|---|---|
| `Name` | Tên của tài khoản trên màn hình và trong báo cáo |
| `Code` | Tùy chọn. Nếu bạn dùng mã, tài khoản hiển thị dưới dạng “Mã - Tên” trong các danh sách |
| `Group` | Nhóm chứa tài khoản. Tài khoản không thuộc nhóm nào được hiển thị dưới `Uncategorized` |
| `Cash Flow Statement` | Biến động của tài khoản được tính vào hoạt động kinh doanh, hoạt động đầu tư hay hoạt động tài chính |
| `Autofill` → `Line description` | Nội dung được điền vào dòng khi tài khoản này được chọn |
| `Autofill` → `Tax Code` | Mã thuế được điền vào dòng khi tài khoản này được chọn. Chỉ hiển thị khi bạn đã có một mã thuế |
| `Inactive` | Ẩn tài khoản khỏi các danh sách mà không ảnh hưởng đến lịch sử của nó |

::: tip Bắt đầu với ít tài khoản
Hãy tạo một tài khoản khi bạn muốn thấy tổng số của nó trên báo cáo. “Chi phí xe” là hữu ích. Một tài khoản riêng cho từng chiếc xe thì hiếm khi cần: hãy dùng [dự án hoặc bộ phận](/accountants/divisions-and-projects/) hoặc một trường tùy chỉnh cho việc đó.
:::

## Nhóm và dòng tổng ở phía báo cáo thu nhập

Nhóm tập hợp các tài khoản dưới một đề mục có dòng tổng phụ. Khi tạo một nhóm, bạn cho biết đó là `Income group`, `Expense group`, hay `Subgroup of` một nhóm khác.

`New Total` thêm một dòng tổng lũy kế giữa các nhóm. Đó là cách để có một báo cáo nhiều bước:

| Dòng | Loại |
|---|---|
| Doanh thu bán hàng | Nhóm thu nhập |
| Giá vốn hàng bán | Nhóm chi phí |
| **Lợi nhuận gộp** | Tổng |
| Chi phí hoạt động | Nhóm chi phí |
| **Lợi nhuận từ hoạt động kinh doanh** | Tổng |
| Thu nhập khác | Nhóm thu nhập |
| Chi phí tài chính | Nhóm chi phí |
| **Lãi (lỗ) ròng** | Dòng tổng cuối cùng, luôn có sẵn. Bạn có thể đổi tên |

## Thêm tài khoản thuộc bảng cân đối kế toán

Bấm `New Account` ở phía `Balance Sheet`. Các trường giống như trên. Hãy dùng tài khoản bảng cân đối kế toán của riêng bạn cho những thứ Manager không có tính năng chuyên biệt, chẳng hạn một khoản vay, chi phí trả trước, chi phí phải trả hoặc một khoản tiền cọc đã trả.

Dùng `New Group` để tạo các đề mục như “Tài sản ngắn hạn” và “Tài sản dài hạn”. Nhóm có thể nằm trong nhóm.

Trước khi tạo một tài khoản thuộc bảng cân đối kế toán, hãy kiểm tra xem Manager đã có tính năng cho việc đó chưa:

| Đối với | Hãy dùng mục này thay cho một tài khoản thông thường |
|---|---|
| Tài khoản ngân hàng, tiền mặt, thẻ tín dụng | Thẻ `Bank and Cash Accounts` |
| Tiền khách hàng nợ bạn | `Customers` và `Sales Invoices` |
| Tiền bạn nợ nhà cung cấp | `Suppliers` và `Purchase Invoices` |
| Thiết bị và xe cộ | `Fixed Assets` |
| Hàng trong kho | `Inventory Items` |
| Vốn góp và các khoản rút vốn của chủ sở hữu | `Capital Accounts` |
| Nhiều khoản vay hoặc khoản tiền cọc cùng loại | `Special Accounts` |
| Tiền lương còn nợ nhân viên | `Employees` và `Payslips` |

Mỗi tính năng đó theo dõi số dư riêng cho từng tài khoản ngân hàng, khách hàng, tài sản hay cá nhân, điều mà một tài khoản thông thường không làm được.

::: warning Đừng tự tạo “Tài khoản phải thu”
Nếu bạn tạo một tài khoản thông thường có tên đó, Manager không thể gắn hóa đơn bán hàng với khách hàng, phân tích tuổi nợ, hay áp một khoản tiền cọc hoặc khoản trả thừa vào hóa đơn. Điều tương tự cũng đúng với “Tài khoản phải trả” tự tạo. Hãy thêm một khách hàng hoặc một nhà cung cấp, và tài khoản thật sẽ xuất hiện.
:::

## Các tài khoản Manager thêm cho bạn

Khi bạn bắt đầu dùng một tính năng, các tài khoản nó cần sẽ xuất hiện trong sơ đồ tài khoản. Bạn có thể đổi tên chúng, đặt mã và chuyển chúng sang nhóm khác. Bạn không thể xóa chúng khi tính năng đang được dùng. Một tài khoản có sẵn đã được đổi tên vẫn hiển thị tên gốc, bị gạch ngang, bên cạnh tên mới trên màn hình này, nên bạn luôn biết nó là tài khoản nào. Ví dụ:

| Tài khoản | Xuất hiện khi |
|---|---|
| `Retained earnings` | Luôn luôn |
| `Cash & cash equivalents` | Bạn thêm một tài khoản ngân hàng hoặc tiền mặt |
| `Accounts receivable` | Bạn thêm một khách hàng |
| `Accounts payable` | Bạn thêm một nhà cung cấp |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Bạn thêm một mặt hàng tồn kho |
| `Tax payable` | Bạn thêm một mã thuế có thuế suất |
| `Employee clearing account` | Bạn thêm một nhân viên |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Bạn thêm một tài sản cố định |
| `Capital Accounts` | Bạn thêm một tài khoản vốn |
| `Foreign exchange gains (losses)` | Bạn thêm một ngoại tệ |

Danh sách đầy đủ có trong [Các tài khoản có sẵn](/reference/built-in-accounts/).

::: tip Sắp xếp trước các tài khoản có sẵn
Một tài khoản có sẵn chỉ xuất hiện khi tính năng của nó đã có một bản ghi. Để đặt vị trí, đổi tên và đặt mã cho nó trước khi bắt đầu, hãy thêm ngay một bản ghi: một tài khoản ngân hàng, một khách hàng, một tài sản cố định. Tài khoản sẽ xuất hiện và bạn có thể sắp xếp nó.
:::

## Sắp xếp thứ tự

Dùng các mũi tên trên mỗi dòng để di chuyển tài khoản và nhóm. Thứ tự ở đây là thứ tự trên `Summary` và trên các báo cáo tài chính. Thông lệ phổ biến là xếp tài sản theo tính thanh khoản giảm dần (ngân hàng, phải thu, hàng tồn kho, tài sản cố định) và nợ phải trả theo hạn thanh toán từ sớm nhất đến muộn nhất.

## Thay đổi sơ đồ tài khoản về sau

- **Đổi tên hoặc di chuyển** một tài khoản là an toàn vào bất kỳ lúc nào. Báo cáo của các kỳ trước sẽ dùng tên và vị trí mới, vì sổ cái được tính lại từ đầu mỗi lần.
- **Gộp** hai tài khoản: không có nút gộp. Hãy dùng `Batch Recode` trên các thẻ chứa giao dịch, hoặc chức năng tìm và đổi tài khoản, để chuyển giao dịch từ tài khoản này sang tài khoản kia, rồi xóa tài khoản trống. Xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).
- **Xóa** một tài khoản chỉ thực hiện được khi không có gì dùng đến nó. Nếu không, hãy đánh dấu `Inactive` cho tài khoản.

## Sơ đồ tài khoản dựng sẵn

Nếu bạn không muốn bắt đầu từ con số không, hãy xem trong `Extensions` trên thanh trên cùng. Ở đó có một công cụ dựng sơ đồ tài khoản, và một số gói quốc gia có kèm sơ đồ tài khoản. Xem [Phần mở rộng](/customize/extensions/).
