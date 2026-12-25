---
title: "Báo cáo tài chính"
description: "Tạo báo cáo thu nhập, bảng cân đối kế toán, báo cáo lưu chuyển dòng tiền và báo cáo biến động vốn chủ sở hữu, có các cột so sánh."
sourceHash: "3a6493047119"
---
Báo cáo tài chính là những báo cáo bạn gửi cho chủ sở hữu, ngân hàng và cơ quan thuế. Chúng nằm trên thẻ `Reports`, trong nhóm `Financial Statements`.

## Báo cáo hoạt động thế nào trong Manager

Báo cáo được lưu lại, giống như chứng từ.

1. Bấm vào tên một báo cáo. Bạn sẽ thấy các báo cáo cùng loại mà bạn đã tạo trước đó.
2. Bấm `New Report`.
3. Điền biểu mẫu và bấm `Create`.

Báo cáo được tính lại từ đầu mỗi lần bạn mở, nên nó luôn phản ánh dữ liệu hiện tại của bạn. Để tạo phiên bản của năm nay, hãy mở báo cáo của năm ngoái, bấm `Clone` và đổi ngày.

Thứ Manager lưu là định nghĩa của báo cáo: ngày, tiêu đề, các cột và các tùy chọn. Nó không lưu các con số. Từ đó suy ra hai điều:

- Xóa một báo cáo đã lưu không làm mất gì cả. Bạn có thể tạo lại và nhận được đúng những con số đó, vì các giao dịch không hề bị đụng đến.
- Bạn có thể thiết lập một báo cáo cho cả năm ngay từ ngày đầu năm. Mỗi lần bạn mở, nó hiển thị số liệu từ đầu năm đến hiện tại.

Mọi con số trong báo cáo đều có thể bấm vào để xem các giao dịch đằng sau nó. Từ một báo cáo, bạn có thể `Print`, tạo `PDF`, `Email` nó, hoặc `Copy to clipboard` để dán vào bảng tính.

## Các tùy chọn mà hầu hết báo cáo đều có

| Tùy chọn | Tác dụng |
|---|---|
| `Title`, `Description` | Phần đầu đề của báo cáo |
| Các cột | Một hoặc nhiều kỳ. Xem bên dưới |
| `Accounting method` | `Accrual basis` hoặc `Cash basis`. Xem [Lợi nhuận không phải là tiền](/concepts/profit-vs-cash/) |
| `Rounding` | Làm tròn các con số, ví dụ đến hàng đơn vị hoặc hàng nghìn |
| `Groups to collapse` | Hiển thị một nhóm tài khoản thành một dòng duy nhất |
| `Show account codes` | Hiển thị mã bên cạnh tên tài khoản |
| `Exclude zero balances` | Bỏ qua các tài khoản không có số dư |
| `Footer` | Văn bản ở cuối báo cáo |

## Cột so sánh

Một báo cáo có thể có nhiều cột. Mỗi cột có ngày riêng và, trên một số báo cáo, có bộ phận riêng.

Bấm `Add comparative column` để thêm một cột. Một số cách dùng:

| Bạn muốn | Các cột |
|---|---|
| Năm nay so với năm ngoái | Hai cột với ngày của từng năm |
| Theo từng tháng | Mười hai cột, mỗi tháng một cột |
| Theo từng chi nhánh | Mỗi [bộ phận](/accountants/divisions-and-projects/) một cột, cùng ngày |
| Trong kỳ và lũy kế | Một cột cho tháng, một cột cho từ đầu năm đến hiện tại |

## Báo cáo thu nhập

Thu nhập trừ chi phí trong một kỳ. Mỗi cột có ngày `From` và `To`, một tên tùy chọn và một bộ phận tùy chọn.

Bố cục của nó, kể cả các dòng tổng phụ như lợi nhuận gộp, lấy từ phần lãi lỗ trong [sơ đồ tài khoản](/accountants/chart-of-accounts/) của bạn.

Cách đọc:

| Dòng | Câu hỏi nó trả lời |
|---|---|
| Doanh thu trừ giá vốn hàng bán = lợi nhuận gộp | Bạn có bán với giá cao hơn giá vốn của hàng hóa không? |
| Lợi nhuận gộp trừ chi phí hoạt động | Mức lãi gộp đó có đủ trang trải chi phí vận hành doanh nghiệp không? |
| `Net profit (loss)` | Phần còn lại |

`Profit and Loss Statement by Group` hiển thị chi tiết của một nhóm, hữu ích khi báo cáo chính đã thu gọn nhóm đó.

## Bảng cân đối kế toán

Tài sản, nợ phải trả và vốn chủ sở hữu tại một ngày. Mỗi cột chỉ có một `Date`.

`Layout` quyết định cách sắp xếp:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` bao gồm toàn bộ lợi nhuận đến ngày báo cáo. Không có dòng “lợi nhuận năm nay” riêng: để xem phần tách đó, hãy dùng báo cáo biến động vốn chủ sở hữu, trên màn hình có tên “Báo Cáo Chuyển Đổi Giá Trị Tài Sản”.

`Balance Sheet by Group` hiển thị chi tiết của một nhóm.

## Báo cáo lưu chuyển dòng tiền

Giải thích vì sao số dư ngân hàng thay đổi trong một kỳ, chia thành ba phần:

| Phần | Nội dung thường gặp |
|---|---|
| Hoạt động kinh doanh | Tiền thu từ khách hàng, tiền trả cho nhà cung cấp và nhân viên, thuế |
| Hoạt động đầu tư | Mua và bán thiết bị và các khoản đầu tư |
| Hoạt động tài chính | Các khoản vay nhận được và đã trả, vốn góp và các khoản rút vốn của chủ sở hữu |

Báo cáo này có hai dạng: `Direct method`, liệt kê tiền thu vào và chi ra, và `Indirect method`, bắt đầu từ lợi nhuận rồi điều chỉnh cho những khoản mục không phải bằng tiền.

Biến động của một tài khoản rơi vào phần nào được đặt trên chính tài khoản đó, trong trường `Cash Flow Statement`. Các nhóm cho báo cáo này được tạo tại `Settings` → `Cash Flow Statement Groups`.

## Báo Cáo Chuyển Đổi Giá Trị Tài Sản

Với mỗi tài khoản vốn chủ sở hữu trong một kỳ: số dư đầu kỳ, các biến động, số dư cuối kỳ. Với `Retained earnings`, báo cáo hiển thị lãi hoặc lỗ trong kỳ thành một dòng riêng. Đây là nơi bạn thấy lợi nhuận của năm tách khỏi lợi nhuận các năm trước.

## Bảng cân đối số phát sinh và sổ cái

Trong nhóm `General Ledger`:

| Báo cáo | Hiển thị |
|---|---|
| `Trial Balance` | Mọi tài khoản cùng với số dư Nợ hoặc số dư Có của nó. Tổng ghi Nợ bằng tổng ghi Có |
| `General Ledger Summary` | Với mỗi tài khoản: số dư đầu kỳ, phát sinh Nợ, phát sinh Có, số dư cuối kỳ |
| `General Ledger Transactions` | Mọi bút toán, cho tất cả tài khoản hoặc một tài khoản |

Đây là những thứ kế toán hoặc kiểm toán viên sẽ yêu cầu.

## Báo cáo từ những số liệu bạn đã có sẵn

Đôi khi bạn cần một báo cáo cho một kỳ chưa bao giờ được nhập vào Manager: ngân hàng yêu cầu báo cáo thu nhập của năm ngoái, hoặc bạn muốn có các năm trước làm cột so sánh. Nếu bạn biết các số tổng, ví dụ từ một bảng tính, bạn không cần nhập từng giao dịch.

1. Tạo một bút toán nhật ký có ngày là ngày cuối cùng của kỳ.
2. Ghi Có mỗi tài khoản thu nhập với số tổng của nó trong kỳ và ghi Nợ mỗi tài khoản chi phí với số tổng của nó.
3. Cân bút toán bằng `Retained earnings`: ghi Nợ nếu kỳ đó có lãi.
4. Tạo `Profit and Loss Statement` cho kỳ đó. Lặp lại cho từng kỳ trước đó và thêm chúng làm cột so sánh.

Bảng cân đối kế toán không bị ảnh hưởng, vì lợi nhuận đằng nào cũng là một phần của `Retained earnings`. Xem [Bút toán nhật ký](/accountants/journal-entries/).

## Ngân sách và dự báo

Trong nhóm `Forecasts` trên thẻ `Reports` có hai báo cáo. Chúng hoạt động khác nhau.

### Ngân sách

Ngân sách là một kế hoạch cho một kỳ mà bạn đem so sánh với những gì thực sự đã xảy ra. Nó được gõ thẳng vào chính báo cáo.

1. Bấm `Profit and Loss Statement (Actual vs Budget)`, rồi bấm `New Report`.
2. Nhập `From` và `To`, chọn `Accounting method`, và chọn một `Division` nếu ngân sách dành cho một bộ phận.
3. Thêm một dòng cho mỗi tài khoản thu nhập và chi phí bạn lập ngân sách, kèm `Amount` của nó cho kỳ đó. Nhập thu nhập là số dương và chi phí là số âm.
4. Nếu muốn, đánh dấu `Exclude zero balances` và `Round decimals`. Bấm `Create`.

Báo cáo hiển thị số thực tế và số ngân sách cạnh nhau cho kỳ đó. Một báo cáo chứa một ngân sách. Để có ngân sách cho từng tháng, hãy tạo báo cáo đầu tiên, rồi `Clone` nó cho mỗi tháng tiếp theo và đổi ngày cùng các số tiền.

Hãy xây dựng [sơ đồ tài khoản](/accountants/chart-of-accounts/) của bạn trước: bạn chỉ lập được ngân sách cho những tài khoản đã tồn tại.

### Dự báo

Dự báo ước tính thu nhập và chi phí trong tương lai từ một số tiền ban đầu và một tỷ lệ tăng trưởng.

1. Vào `Settings` → `Forecasts` và bấm `New Forecast`.
2. Nhập `Date` của số tiền dự báo đầu tiên và chọn tần suất lặp lại trong `Repeat`, từ `Every day` đến `Every year`, hoặc `Never` cho một số tiền duy nhất.
3. Nếu nó lặp lại, nhập `Growth`: tỷ lệ phần trăm mà mỗi số tiền lớn hơn số tiền trước đó. Dùng số âm cho mức sụt giảm.
4. Thêm một dòng cho mỗi tài khoản, kèm `Amount` ban đầu của nó. Thu nhập là số dương, chi phí là số âm.
5. Vào `Reports` → `Forecast Profit & Loss Statement` → `New Report` và thêm một cột cho mỗi kỳ bạn muốn xem. Báo cáo này xuất hiện khi bạn đã có một dự báo.

::: example
Một dự báo có ngày 1 tháng 4, `Every month`, `Growth` 5%, với doanh thu 10,000, cho ra 10,000 trong tháng 4, 10,500 trong tháng 5 và 11,025 trong tháng 6.
:::

Những điều cần biết:

- **Mọi dự báo đều được tính vào mọi báo cáo dự báo.** Bạn không thể chọn báo cáo dùng những dự báo nào. Đánh dấu `Inactive` trên một dự báo để loại nó ra.
- Bạn có thể tận dụng điều đó. Tạo một dự báo cho thu nhập tăng 5% và một dự báo khác cho chi phí tăng 2%, báo cáo sẽ kết hợp cả hai.
- Hãy đặt `Repeat` khớp với các cột bạn định đưa vào báo cáo. Với các cột theo tháng, hãy nhập số tiền hàng tháng lặp lại `Every month`.

Khi đã hài lòng với một dự báo, hãy gõ các con số của nó vào một báo cáo ngân sách để theo dõi kết quả thực tế so với dự báo.

## Chia sẻ báo cáo

Hãy đặt tiêu đề rõ ràng cho báo cáo và ghi cả kỳ báo cáo. Nếu tháng nào bạn cũng gửi cùng một bộ báo cáo, hãy giữ một báo cáo đã lưu cho mỗi loại và sao chép nó mỗi tháng.
