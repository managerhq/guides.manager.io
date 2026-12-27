---
title: "Mỗi giao dịch hạch toán những gì"
description: "Tra cứu: các khoản ghi Nợ và ghi Có mà Manager suy ra từ từng loại chứng từ, kể cả ảnh hưởng về thuế, hàng tồn kho và ngoại tệ."
sourceHash: "68c539744401"
---
Manager lưu các chứng từ và suy ra sổ cái từ chúng. Trang này liệt kê những gì mỗi chứng từ hạch toán. Hãy dùng nó để đoán trước ảnh hưởng của một chứng từ, để giải thích một con số, hoặc khi viết phần mềm tạo chứng từ qua [API](/admin/api/).

Quy ước:

- **Nợ** là một khoản ghi Nợ, **Có** là một khoản ghi Có.
- Các bút toán mang ngày của chứng từ, trừ khi có ghi chú khác.
- “Tài khoản của dòng” nghĩa là tài khoản được chọn trên dòng, hoặc tài khoản mà mục trên dòng đó ngầm định.
- Tài khoản kiểm soát luôn được hạch toán cùng với tài khoản chi tiết của nó: khách hàng, nhà cung cấp, nhân viên, tài sản, v.v.
- Các số tiền được quy đổi sang loại tiền tệ mặc định theo tỷ giá hối đoái của chứng từ.

## Chứng từ không hạch toán gì

Những chứng từ này ghi nhận ý định hoặc sự di chuyển thực tế của hàng hóa. Chúng không bao giờ ảnh hưởng đến số dư tài khoản.

| Chứng từ | Ảnh hưởng |
|---|---|
| Báo giá bán hàng, báo giá mua hàng | Không có |
| Đơn đặt hàng bán | `Qty reserved` |
| Đơn đặt hàng mua | `Qty on order` |
| Phiếu giao hàng | `Qty on hand` giảm. `Qty to deliver` giảm, hoặc `Qty to invoice` tăng nếu hàng chưa được lập hóa đơn |
| Phiếu biên nhận | `Qty on hand` tăng. `Qty to receive` giảm, hoặc `Qty awaiting invoice` tăng nếu hàng chưa được lập hóa đơn |
| Chuyển tồn kho | `Qty on hand` chuyển giữa các vị trí kho |

Xem [Các loại số lượng Manager theo dõi](/inventory/quantities/).

## Ngân hàng và tiền mặt

### Phiếu thu

| | Tài khoản |
|---|---|
| Nợ | Tài khoản ngân hàng hoặc tiền mặt (thuộc `Cash & cash equivalents`), với tổng số tiền |
| Có | Tài khoản của dòng, với số tiền chưa thuế của từng dòng |
| Có | Tài khoản của mã thuế (thường là `Tax payable`), với tiền thuế của từng dòng |

Ảnh hưởng thêm:

- Một dòng có mặt hàng tồn kho là một lần bán thu tiền ngay: nó còn hạch toán cặp bút toán giá vốn hàng bán nêu ở mục Hóa đơn bán hàng, và làm giảm `Qty on hand` và `Qty owned`.
- Một dòng không có tài khoản được hạch toán vào `Suspense`.
- Khi dùng `Fixed total`, mọi chênh lệch giữa tổng số và các dòng được hạch toán vào `Suspense`.

### Phiếu chi

| | Tài khoản |
|---|---|
| Nợ | Tài khoản của dòng, với số tiền chưa thuế của từng dòng |
| Nợ | Tài khoản của mã thuế, với tiền thuế của từng dòng |
| Có | Tài khoản ngân hàng hoặc tiền mặt, với tổng số tiền |

Một dòng có mặt hàng tồn kho ghi Nợ `Inventory on hand` và làm tăng `Qty on hand` và `Qty owned`.

### Chuyển tiền nội bộ

| | Tài khoản |
|---|---|
| Nợ | Tài khoản ngân hàng nhận tiền |
| Có | Tài khoản ngân hàng chuyển tiền đi |

Hai tài khoản ngân hàng được hạch toán trực tiếp. Tài khoản `Inter Account Transfers` chỉ được dùng khi một khoản chuyển tiền được ghi thành một phiếu chi và một phiếu thu riêng, mỗi phiếu đều hạch toán vào tài khoản đó: xem [Chuyển tiền giữa các tài khoản](/banking/transfers/).

### Đối chiếu ngân hàng

Không hạch toán gì. Nó so sánh số dư trên sao kê với các giao dịch đã được ngân hàng xử lý.

## Bán hàng

### Hóa đơn bán hàng

| | Tài khoản |
|---|---|
| Nợ | `Accounts receivable` (khách hàng, hóa đơn này), với tổng số tiền |
| Có | Tài khoản của dòng, với số tiền chưa thuế của từng dòng. Với mặt hàng tồn kho: `Inventory - sales`, hoặc tài khoản thu nhập tùy chỉnh của mặt hàng |
| Có | Tài khoản của mã thuế, với tiền thuế |

Với mỗi dòng có mặt hàng tồn kho, còn có thêm:

| | Tài khoản | Số tiền |
|---|---|---|
| Nợ | `Inventory - cost`, hoặc tài khoản chi phí tùy chỉnh của mặt hàng | Số lượng × chi phí đơn vị của mặt hàng tại ngày hóa đơn |
| Có | `Inventory on hand` | Cùng số tiền đó |

Tùy chọn:

| Tùy chọn | Bút toán |
|---|---|
| `Rounding` | Chênh lệch do làm tròn được ghi vào `Rounding expense` |
| `Withholding tax` | Nợ `Withholding tax receivable` (khách hàng), Có `Accounts receivable`, với số tiền bị khấu trừ |

Số lượng: `Qty owned` giảm. `Qty to deliver` tăng, hoặc `Qty on hand` giảm nếu `Also acts as delivery note` được đánh dấu. Nếu hàng đã được giao trước hóa đơn, `Qty to invoice` giảm và `Qty to deliver` không thay đổi.

### Giấy báo có

Ngược lại với hóa đơn bán hàng.

| | Tài khoản |
|---|---|
| Nợ | Tài khoản của dòng, số tiền chưa thuế |
| Nợ | Tài khoản của mã thuế, tiền thuế |
| Có | `Accounts receivable` (khách hàng; hóa đơn được chọn, hoặc được khớp tự động) |

Với mặt hàng tồn kho: Nợ `Inventory on hand`, Có `Inventory - cost`, theo chi phí đơn vị tại ngày của giấy báo có.

### Phí thanh toán chậm

| | Tài khoản |
|---|---|
| Nợ | `Accounts receivable` (khách hàng, hóa đơn đó) |
| Có | `Late payment fees` |

### Thời gian lập hóa đơn

| Khi nào | Nợ | Có |
|---|---|---|
| Khi nhập | `Billable time` (khách hàng) | `Billable time - movement` |
| Khi lập hóa đơn, vào ngày hóa đơn | `Billable time - movement` | `Billable time` (khách hàng) |
| | (và dòng hóa đơn ghi Có `Billable time - invoiced`) | |
| Khi xóa sổ, vào ngày xóa sổ | `Billable time - movement` | `Billable time` (khách hàng) |

### Biên lai khấu trừ thuế

| | Tài khoản |
|---|---|
| Nợ | `Withholding tax` |
| Có | `Withholding tax receivable` (khách hàng) |

## Mua hàng

### Hóa đơn mua hàng

| | Tài khoản |
|---|---|
| Nợ | Tài khoản của dòng, số tiền chưa thuế. Với mặt hàng tồn kho: `Inventory on hand` |
| Nợ | Tài khoản của mã thuế, tiền thuế |
| Có | `Accounts payable` (nhà cung cấp, hóa đơn này), với tổng số tiền |

Tùy chọn:

| Tùy chọn | Bút toán |
|---|---|
| `Freight-in` | Số tiền cước vận chuyển được cộng vào các dòng hàng tồn kho theo tỷ lệ giá trị của chúng |
| `Withholding tax` | Nợ `Accounts payable`, Có `Withholding tax payable` (nhà cung cấp) |

Số lượng: `Qty owned` tăng. `Qty to receive` tăng, hoặc `Qty on hand` tăng nếu `Also acts as goods receipt` được đánh dấu. Nếu hàng đã được nhận trước hóa đơn, `Qty awaiting invoice` giảm và `Qty to receive` không thay đổi.

### Phiếu ghi nợ

Ngược lại với hóa đơn mua hàng: Nợ `Accounts payable`; Có tài khoản của dòng hoặc `Inventory on hand`; Có thuế.

### Chi phí xin thanh toán

| | Tài khoản |
|---|---|
| Nợ | Tài khoản của dòng, số tiền chưa thuế |
| Nợ | Tài khoản của mã thuế, tiền thuế |
| Có | Tùy theo `Paid by`: một nhân viên → `Employee clearing account`; một tài khoản vốn → `Capital Accounts`; một người chi hộ chi phí → `Expense claims` |

## Tiền lương

### Phiếu trả lương

| | Tài khoản | Số tiền |
|---|---|---|
| Nợ | Tài khoản chi phí của từng khoản thu nhập | Các khoản thu nhập |
| Có | Tài khoản của từng khoản khấu trừ | Các khoản khấu trừ |
| Có | `Employee clearing account` (nhân viên) | Tiền thực trả = thu nhập − khấu trừ |
| Nợ | Tài khoản chi phí của từng khoản đóng góp | Các khoản đóng góp |
| Có | Tài khoản nợ phải trả của từng khoản đóng góp | Các khoản đóng góp |

## Tài sản

### Mục nhập khấu hao (tài sản cố định)

| | Tài khoản |
|---|---|
| Nợ | `Fixed assets - depreciation`, hoặc tài khoản chi phí tùy chỉnh của tài sản |
| Có | `Fixed assets, accumulated depreciation` (tài sản) |

### Mục nhập khấu hao (tài sản vô hình)

| | Tài khoản |
|---|---|
| Nợ | `Intangible assets - amortization` |
| Có | `Intangible assets, accumulated amortization` (tài sản) |

### Thanh lý tài sản cố định hoặc tài sản vô hình

Không phải là một chứng từ: nó phát sinh khi bạn đánh dấu ô đánh dấu thanh lý trên tài sản. Vào ngày thanh lý:

| | Tài khoản | Số tiền |
|---|---|---|
| Nợ | Khấu hao lũy kế (tài sản) | Khấu hao lũy kế |
| Nợ | `Fixed assets - loss on disposal`, hoặc tài khoản được chọn | Giá trị ghi sổ |
| Có | `Fixed assets, at cost` (tài sản) | Nguyên giá |

Tiền bán tài sản được ghi vào nguyên giá của tài sản đó, với ngày vào hoặc trước ngày thanh lý, làm giảm số tiền ghi vào lỗ thanh lý. Xem [Tài sản cố định](/assets/fixed-assets/).

## Hàng tồn kho

### Ghi giảm hàng tồn kho

| | Tài khoản | Số tiền |
|---|---|---|
| Nợ | Tài khoản ghi giảm được chọn (mặc định: tài khoản chi phí ghi giảm hàng tồn kho) | Số lượng × chi phí đơn vị tại ngày đó |
| Có | `Inventory on hand` | Cùng số tiền đó |

### Lệnh sản xuất

| | Tài khoản | Số tiền |
|---|---|---|
| Có | `Inventory on hand`, cho từng nguyên vật liệu | Số lượng × chi phí đơn vị |
| Có | Từng tài khoản chi phí ngoài tồn kho được thêm vào | Số tiền đã nhập |
| Nợ | `Inventory on hand`, cho thành phẩm | Tổng các khoản trên |

### Chi phí đơn vị

Mọi “chi phí đơn vị” nêu trên là mục của mặt hàng đó trong `Settings` → `Inventory Unit Costs` có ngày gần nhất vào hoặc trước ngày giao dịch. Nếu không có mục nào, giá vốn bằng không. Xem [Tính giá hàng tồn kho](/inventory/costing/).

## Bút toán nhật ký

Đúng các khoản ghi Nợ và ghi Có đã nhập, cộng với các dòng thuế ở nơi có dùng mã thuế. Chênh lệch do bút toán không cân được hạch toán vào `Suspense`.

## Số dư đầu kỳ

Mỗi số dư đầu kỳ được hạch toán vào tài khoản của chính nó và lấy vế đối ứng từ `Retained earnings`. Số dư đầu kỳ đứng trước mọi giao dịch có ngày. Xem [Số dư đầu kỳ](/accountants/starting-balances/).

## Thuế

| Trên dòng | Bút toán |
|---|---|
| Số tiền chưa bao gồm thuế | Số tiền chưa thuế ghi vào tài khoản của dòng; thuế được cộng thêm và ghi vào tài khoản của mã thuế |
| Số tiền đã bao gồm thuế | Thuế = số tiền ÷ (100 + thuế suất) × thuế suất, được tách ra khỏi số tiền; phần còn lại ghi vào tài khoản của dòng |
| Mã thuế có `Reverse charged` | Thuế được hạch toán hai lần, một lần ghi Nợ và một lần ghi Có, bù trừ nhau bằng không |
| Mã thuế `Pass-through (100%)` | Toàn bộ số tiền của dòng ghi vào tài khoản của mã thuế |
| Mã thuế có nhiều thuế suất | Mỗi thành phần ghi vào tài khoản riêng của nó |

## Các bút toán Manager thêm vào khi lập báo cáo

Những bút toán này không được lưu và không gắn với chứng từ nào. Chúng được tính lại mỗi lần chạy một báo cáo.

| Bút toán | Tác dụng | Xem |
|---|---|---|
| Lợi nhuận chuyển vào vốn chủ sở hữu | Mọi bút toán vào một tài khoản thu nhập hoặc chi phí cũng được tính vào `Retained earnings` trên bảng cân đối kế toán | [Cuối năm tài chính](/accountants/year-end/) |
| Đánh giá lại ngoại tệ | Tính lại từng số dư ngoại tệ theo tỷ giá gần nhất vào hoặc trước ngày báo cáo; chênh lệch ghi vào `Foreign exchange gains (losses)` | [Lãi và lỗ chênh lệch tỷ giá](/currencies/gains-and-losses/) |
| Đánh giá lại khoản đầu tư | Tính lại từng khoản đầu tư theo số lượng × giá thị trường gần nhất; chênh lệch ghi vào `Investment gains (losses)` | [Đầu tư](/assets/investments/) |
| Hàng tồn kho âm | Chuyển giá trị của những mặt hàng có số lượng sở hữu bằng không hoặc âm từ `Inventory on hand` sang `Negative inventory clearing` | [Các vấn đề về hàng tồn kho](/inventory/troubleshooting/) |
| Tự động khớp hóa đơn | Phân bổ các phiếu thu, phiếu chi và giấy báo có không chỉ rõ hóa đơn nào vào các hóa đơn theo thứ tự ngày đến hạn | [Thu tiền](/sales/getting-paid/) |
| Cơ sở tiền mặt | Khi một báo cáo dùng `Cash basis`: loại bỏ phần chưa thanh toán trong thu nhập, chi phí và thuế của từng hóa đơn | [Lợi nhuận không phải là tiền](/concepts/profit-vs-cash/) |
| Khoản vay giữa các bộ phận | Cân đối từng bộ phận khi một giao dịch liên quan đến nhiều bộ phận | [Bộ phận và dự án](/accountants/divisions-and-projects/) |
