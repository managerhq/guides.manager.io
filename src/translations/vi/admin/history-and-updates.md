---
title: "Lịch sử, cập nhật và bảo trì"
navTitle: "Lịch sử và cập nhật"
description: "Xem ai đã thay đổi gì và khi nào, giữ cho Manager luôn được cập nhật và hiểu số phiên bản."
sourceHash: "0a3f02673854"
---
## Lịch sử

Manager ghi lại mọi thay đổi trong một doanh nghiệp: mọi bản ghi được tạo, sửa hoặc xóa.

Mở doanh nghiệp rồi bấm `History` ở góc trên bên phải. Bạn cần có quyền truy cập đầy đủ vào doanh nghiệp.

| Cột | Cho biết |
|---|---|
| `Timestamp` | Khi nào |
| `User` | Ai. Trên phiên bản máy tính để bàn chỉ có một người dùng |
| `Description` | Bản ghi nào |
| `Action` | Tạo, cập nhật hay xóa |

Bạn có thể lọc theo người dùng, theo loại bản ghi hoặc theo hành động. Bấm `View` trên một dòng để xem các giá trị của bản ghi trước và sau thay đổi, trong đó giá trị cũ bị gạch ngang.

Để chỉ xem lịch sử của một bản ghi, hãy mở bản ghi đó bằng `View` rồi bấm nút `History` nhỏ ở cuối màn hình. Nút này trả lời câu hỏi “hóa đơn này được tạo khi nào, và từ đó đến nay ai đã sửa nó?” mà không cần tìm kiếm.

Gửi email không phải là thay đổi trong sổ sách của bạn, nên không có trong `History`. Email đã gửi có danh sách riêng: xem bên dưới.

Công dụng:

- **Có gì đó đã thay đổi mà bạn không biết vì sao.** Tìm bản ghi trong `History` để xem ai đã sửa và trước đó nó như thế nào.
- **Có gì đó đã bị xóa.** `History` cho thấy nó từng chứa gì, để bạn nhập lại.
- **Cần đảo ngược một thay đổi.** Nút `Undo` ở cuối một trang lịch sử đưa các thay đổi hiển thị trên trang đó về giá trị trước kia. Nếu một hành động đã thay đổi nhiều bản ghi, chúng được hoàn nguyên cùng lúc. Bản thân một lần hoàn tác thì không thể hoàn tác lại, vì vậy hãy đọc kỹ những gì trang liệt kê trước đã.
- **Rà soát.** Chủ doanh nghiệp hoặc kế toán viên có thể xem lướt những gì đã được nhập kể từ lần xem gần nhất.

::: warning Trước khi hoàn tác
- `Undo` không chỉ giới hạn ở thay đổi mới nhất. Bạn có thể hoàn tác bất kỳ mục nào trong danh sách, theo bất kỳ thứ tự nào.
- Nó chỉ có tác dụng khi bản ghi vẫn đúng như sau thay đổi đó. Nếu từ đó bản ghi đã bị sửa thêm, sẽ không có gì xảy ra: hãy hoàn tác thay đổi sau trước, hoặc sửa bản ghi bằng tay.
- Mục mà bạn hoàn tác sẽ biến mất khỏi `History`.
- Các bản ghi tham chiếu lẫn nhau. Chẳng hạn, hoàn tác việc tạo một tài sản cố định sẽ ảnh hưởng đến hóa đơn mua hàng đã mua tài sản đó. Khi có bản ghi khác phụ thuộc vào bản ghi bạn định hoàn nguyên, hãy tạo [bản sao lưu](/admin/backup/) trước.
:::

Lịch sử là một phần của tệp doanh nghiệp, nên nó đi theo các bản sao lưu.

## Email và tệp đính kèm

Bên cạnh `History`:

- `Emails` liệt kê mọi email đã gửi từ doanh nghiệp, kèm trạng thái.
- `Attachments` liệt kê mọi tệp đã đính kèm vào bất kỳ bản ghi nào, khi đã có ít nhất một tệp.

## Cập nhật Manager

Manager được cải tiến liên tục và phiên bản mới ra mắt thường xuyên. Bạn không cần cài mọi phiên bản. Hãy cập nhật khi một bản phát hành có thứ bạn cần, hoặc cứ một hai tháng một lần để không bị tụt lại.

### Số phiên bản

Số phiên bản gồm một ngày và một số bản dựng: `26.5.15.3605` là phiên bản phát hành ngày 15 tháng 5 năm 2026. Danh sách các bản phát hành, kèm những thay đổi trong từng bản, có tại [www.manager.io/releases](https://www.manager.io/releases/).

Phiên bản bạn đang chạy được hiển thị bằng chữ màu xám ở cuối mọi màn hình. Trong phiên bản máy tính để bàn, nó còn nằm ở `Help` → `About`. Hãy nêu số phiên bản khi bạn nhờ trợ giúp.

### Phiên bản máy tính để bàn

1. Tạo [bản sao lưu](/admin/backup/) cho từng doanh nghiệp.
2. Tải phiên bản hiện hành từ [www.manager.io/download](https://www.manager.io/download/).
3. Cài đè lên bản cũ. Đừng gỡ cài đặt gì trước. Trên macOS, kéo Manager mới vào Applications và để nó thay thế bản cũ.

Việc cài đặt không đụng đến dữ liệu của bạn. Mỗi doanh nghiệp được tự động nâng cấp vào lần đầu bạn mở nó.

### Phiên bản máy chủ

Xem [Phiên bản máy chủ](/admin/server-edition/).

### Phiên bản đám mây

Luôn chạy phiên bản mới nhất. Bạn không cần làm gì cả.

::: warning Bạn không thể quay lại
Một khi phiên bản mới hơn đã mở một doanh nghiệp, phiên bản cũ hơn sẽ không mở được nó nữa. Điều này quan trọng khi có hai máy tính tham gia: nếu kế toán viên của bạn cập nhật rồi gửi trả doanh nghiệp cho bạn, bạn cũng phải cập nhật thì mới nhập được. Phiên bản đám mây luôn ở phiên bản mới nhất, vì vậy hãy cập nhật phiên bản máy tính để bàn trước khi nhập một bản sao lưu lấy từ đám mây.

Nếu có lúc bạn buộc phải quay về phiên bản cũ hơn, cách duy nhất là khôi phục một bản sao lưu tạo trước khi cập nhật.
:::

## Ngôn ngữ và giao diện

- Nút chuyển ngôn ngữ trên thanh trên cùng đổi ngôn ngữ các màn hình của Manager cho riêng bạn. Nó không thay đổi dữ liệu của bạn, cũng không thay đổi những gì được in bằng lời lẽ của chính bạn. Manager có khoảng bảy mươi ngôn ngữ.
- Nút bật chế độ tối nằm ngay bên cạnh.

### Đổi ngôn ngữ thì dịch gì và không dịch gì

Manager dịch các từ ngữ của chính nó: tên thẻ, nhãn trường, nút, tiêu đề báo cáo và tên các tài khoản có sẵn. Nó không dịch bất cứ thứ gì do bạn gõ vào: các tài khoản và nhóm bạn tạo, tên mặt hàng, mô tả, tên các trường tùy chỉnh (Manager gọi là “Dữ liệu tùy biến”), chân trang.

Các nhãn có sẵn trên chứng từ in ra theo ngôn ngữ bạn đang làm việc tại thời điểm đó. Để lập một hóa đơn bằng tiếng Pháp cho một khách hàng, hãy chuyển sang tiếng Pháp, mở hóa đơn rồi in hoặc gửi email, sau đó chuyển lại.

Nếu bạn làm việc bằng hai ngôn ngữ:

- Đặt tên các tài khoản của riêng bạn bằng cả hai ngôn ngữ, ví dụ “Donaciones | Donations”. Các tài khoản có sẵn đã được dịch cho bạn.
- Viết mô tả, điều khoản thanh toán và chân trang bằng ngôn ngữ của người sẽ đọc chứng từ.
- Chuyển qua lại và xem chứng từ của bạn ở từng ngôn ngữ trước khi gửi đi.

Với tiếng Ả Rập, Dhivehi, Do Thái, Kurd, Pashto, Ba Tư hoặc Urdu, toàn bộ màn hình và chứng từ của bạn chạy từ phải sang trái.

## Thu hồi dung lượng ổ đĩa

Trên màn hình `Businesses`, mỗi doanh nghiệp hiển thị kích thước tệp của nó. Bấm vào kích thước để đến `Vacuum`, chức năng dựng lại tệp và giải phóng dung lượng mà các bản ghi đã xóa để lại. Hiếm khi cần đến chức năng này.

## Ngày khóa sổ

Để ngăn việc sửa đổi các kỳ đã hoàn tất, xem [Ngày khóa sổ](/accountants/lock-date/).
