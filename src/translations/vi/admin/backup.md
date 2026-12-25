---
title: "Sao lưu và khôi phục"
description: "Tạo một bản sao của doanh nghiệp để có thể khôi phục sau một sai sót, khi máy tính hỏng hoặc bị mất trộm. Sao lưu bao lâu một lần, cất ở đâu và cách lấy lại dữ liệu."
sourceHash: "2274e2bbb696"
---
Bản sao lưu là bản sao của một doanh nghiệp, gói trong một tệp duy nhất. Nhờ nó bạn lấy lại được sổ sách sau khi ổ đĩa hỏng, máy tính xách tay bị mất trộm, hoặc sau một sai sót không thể hoàn tác. Không có nó, bạn có thể mất tất cả.

Trên phiên bản máy tính để bàn và phiên bản máy chủ, **việc sao lưu là trách nhiệm của bạn**. Không có gì tự động làm thay bạn.

## Tạo bản sao lưu

1. Mở doanh nghiệp.
2. Bấm `Backup` ở góc trên bên phải.
3. Chọn các tùy chọn:

| Tùy chọn | Tác dụng |
|---|---|
| `Timestamp` | Thêm ngày hôm nay vào tên tệp, ví dụ `Northwind (2026-03-31).manager`. Hãy đánh dấu ô này để các bản sao lưu không ghi đè lên nhau |
| `Attachments` | Đưa vào cả các tệp bạn đã đính kèm vào bản ghi. Khi đó bản sao lưu là một tệp `.tar` chứa doanh nghiệp cùng các tệp đính kèm |

4. Lưu tệp.

Mỗi bản sao lưu chứa một doanh nghiệp. Nếu bạn có nhiều doanh nghiệp, hãy sao lưu từng doanh nghiệp.

::: warning Tệp đính kèm nằm riêng
Tệp `.manager` chứa toàn bộ dữ liệu kế toán của bạn: giao dịch, cài đặt, lịch sử và nhật ký email đã gửi. Nó **không** chứa các tệp đính kèm như hóa đơn mua hàng đã quét. Nếu bạn dùng tệp đính kèm, hãy đánh dấu `Attachments`, nếu không chúng sẽ không có trong bản sao lưu.
:::

## Cất bản sao lưu ở đâu

Bản sao lưu nằm cùng ổ đĩa với bản gốc bảo vệ bạn khỏi sai sót, nhưng không bảo vệ được khi mất máy tính. Hãy cất các bản sao ở nơi khác:

- một ổ đĩa ngoài mà bạn rút ra sau khi sao lưu,
- một dịch vụ lưu trữ đám mây,
- một máy tính khác.

Hãy giữ nhiều hơn một bản. Nếu có gì đó sai từ ba tuần trước mà hôm nay bạn mới phát hiện, thì bản sao lưu hôm qua cũng mang đúng lỗi đó.

## Bao lâu một lần

Phép thử rất đơn giản: hãy sao lưu đủ thường xuyên để bạn sẵn lòng, và có khả năng, nhập lại mọi thứ đã ghi kể từ lần sao lưu gần nhất.

| Hoạt động | Sao lưu |
|---|---|
| Sử dụng hằng ngày | Mỗi ngày bạn nhập dữ liệu, hoặc ít nhất mỗi tuần |
| Trước một thao tác hàng loạt hoặc trước khi nhập sao kê ngân hàng | Lần nào cũng sao lưu |
| Trước khi cập nhật Manager | Lần nào cũng sao lưu |
| Sau khi kết thúc một tháng hoặc một năm | Giữ bản sao lưu đó vĩnh viễn |

Một thói quen đơn giản: đánh dấu `Timestamp`, và cuối mỗi ngày làm việc sao lưu vào một thư mục được dịch vụ lưu trữ đám mây của bạn đồng bộ.

## Khôi phục bản sao lưu

Khôi phục nghĩa là nhập bản sao lưu thành một doanh nghiệp.

1. Vào màn hình `Businesses`.
2. Bấm `Add Business` → `Import Business`.
3. Chọn tệp sao lưu: một tệp `.manager`, hoặc một tệp `.tar` nếu có kèm tệp đính kèm.
4. Bấm `Import Business`.

Việc nhập **không bao giờ ghi đè** lên một doanh nghiệp đang có. Nếu đã có doanh nghiệp trùng tên, doanh nghiệp vừa nhập được thêm vào với một con số sau tên, chẳng hạn “Northwind(1)”. Hãy kiểm tra xem đó có đúng là bản bạn cần không, rồi xóa bản cũ và đổi tên bản mới.

Doanh nghiệp được nhập mang tên của tệp. Vì vậy bản sao lưu tạo với `Timestamp` sẽ có ngày trong tên, chẳng hạn “Northwind (2026-03-31)”, giúp bạn biết mình đang xem bản nào. Muốn bỏ ngày đi, hãy đổi tên tệp trước khi nhập, hoặc dùng `Rename` sau đó. Tên in trên chứng từ của bạn không bị ảnh hưởng: đó là `Business Name` trong `Settings` → `Business Details`.

Hãy mở doanh nghiệp vừa nhập và xem `Summary` trước khi tin dùng. Sau đó bảo đảm chỉ còn một bản được sử dụng. Hai doanh nghiệp có tên gần giống nhau rất dễ khiến người ta nhập liệu nhầm chỗ.

Hãy tập khôi phục một lần, trước khi bạn thật sự cần đến.

Bản sao lưu tạo bằng phiên bản Manager mới hơn không mở được bằng phiên bản cũ hơn. Hãy cập nhật Manager trước.

## Hoàn tác mà không cần bản sao lưu

Với một sai sót đơn lẻ, có thể bạn hoàn toàn không cần đến bản sao lưu:

- **Sửa hoặc xóa** giao dịch sai. Các báo cáo sẽ tự điều chỉnh theo.
- **Lịch sử**, ở góc trên bên phải của doanh nghiệp, liệt kê mọi thay đổi kèm người thực hiện và thời điểm, đồng thời cho thấy bản ghi trông như thế nào trước đó. Xem [Lịch sử, cập nhật và bảo trì](/admin/history-and-updates/).
- **Doanh nghiệp đã gỡ bỏ** không bị xóa hẳn. Nó được chuyển vào thùng rác, và bạn có thể khôi phục từ đó.

## Gỡ bỏ một doanh nghiệp

Trên màn hình `Businesses`, bấm `Remove Business`, chọn doanh nghiệp rồi xác nhận. Doanh nghiệp được chuyển vào thùng rác.

Bấm biểu tượng thùng rác để xem các doanh nghiệp đã gỡ bỏ. Từ đó bạn có thể dùng `Restore Business`. Chỉ có thể xóa vĩnh viễn khi doanh nghiệp đã nằm trong thùng rác hơn 30 ngày.

## Phiên bản đám mây

Trên phiên bản đám mây, dịch vụ giữ các bản sao lưu cho bạn. Bạn vẫn có thể tự tải về bản sao lưu của mình bằng `Backup`, và nên làm vậy vào mỗi dịp cuối năm.

## Máy tính để bàn: một bản sao tự động ở nơi khác

Phiên bản máy tính để bàn giữ mọi doanh nghiệp trong một thư mục dữ liệu. Nếu bạn chuyển thư mục đó vào bên trong một thư mục được dịch vụ lưu trữ đám mây đồng bộ, mọi thay đổi sẽ tự động được sao chép ra khỏi máy tính của bạn: xem [Di chuyển doanh nghiệp](/admin/moving-data/). Đây là một lớp bảo vệ bổ sung hữu ích, chứ không thay thế được các bản sao lưu có ghi ngày, vì sai sót cũng được đồng bộ theo.
