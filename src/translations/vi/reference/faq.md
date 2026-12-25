---
title: "Câu hỏi và sự cố thường gặp"
navTitle: "Câu hỏi thường gặp"
description: "Câu trả lời ngắn gọn cho những câu hỏi mọi người hay hỏi nhất, mỗi câu kèm liên kết đến bài hướng dẫn đầy đủ."
sourceHash: "2faf14128f93"
---
## Bắt đầu

**Phiên bản dành cho máy tính để bàn có thật sự miễn phí không?** Có. Phiên bản này có đầy đủ mọi tính năng, không giới hạn thời gian và không cần đăng ký. Xem [Manager là gì?](/start/what-is-manager/).

**Dữ liệu của tôi nằm ở đâu?** Mỗi doanh nghiệp là một tệp, nằm trong thư mục `Manager.io` bên trong thư mục Documents của bạn. Xem [Di chuyển doanh nghiệp](/admin/moving-data/).

**Nút Lưu ở đâu?** Không có nút lưu cho cả doanh nghiệp. Mỗi biểu mẫu được lưu khi bạn bấm `Create` hoặc `Update`.

**Tôi chỉ thấy bốn thẻ.** Bấm `Customize` bên dưới các thẻ và đánh dấu những thẻ bạn cần. Xem [Chọn các thẻ của bạn](/start/tabs/).

**Tôi không tìm thấy một trường mà bài hướng dẫn nhắc đến.** Các trường chỉ xuất hiện khi dùng được. `Tax Code` cần có ít nhất một mã thuế; `Currency` cần có một ngoại tệ; `Division` cần có một bộ phận; `Control account` cần có một tài khoản kiểm soát tùy chỉnh. Những trường khác nằm sau một ô đánh dấu trên biểu mẫu.

**Hai người có thể dùng phiên bản dành cho máy tính để bàn cùng lúc không?** Không. Hãy dùng phiên bản máy chủ hoặc phiên bản đám mây. Xem [Người dùng và phân quyền](/admin/users-and-permissions/).

## Thẻ Tổng hợp

**Có một tài khoản tên là “Đang đợi”.** Có thứ gì đó chưa hoàn chỉnh. Bấm vào số dư và sửa từng giao dịch. Xem [Tài khoản “Đang đợi”](/accountants/suspense/).

**Lợi nhuận trông cao quá mức.** Hãy kiểm tra lần lượt: kỳ của thẻ Tổng hợp bao trùm hơn một năm ([Thẻ Tổng hợp](/reports/summary/)); khoản vay hoặc tiền của chủ sở hữu bị ghi thành thu nhập ([Không phải thu nhập, không phải chi phí](/concepts/not-income-not-expense/)); tiền khách hàng thanh toán vừa được ghi thành doanh thu vừa đã có trên hóa đơn ([Thu tiền](/sales/getting-paid/)); mặt hàng tồn kho không có chi phí đơn vị ([Tính giá hàng tồn kho](/inventory/costing/)).

**Lợi nhuận trông thấp quá mức.** Thiết bị hoặc hàng tồn kho bị ghi thành chi phí; tiền trả nhà cung cấp vừa được ghi thành chi phí vừa đã có trên hóa đơn mua hàng; tiền trả lương vừa được ghi thành chi phí vừa đã có trên phiếu trả lương.

**Số dư ngân hàng của tôi đúng, nhưng lợi nhuận lại không bằng số tiền tôi có trong ngân hàng.** Đó là hai thứ khác nhau. Xem [Lợi nhuận không phải là tiền](/concepts/profit-vs-cash/).

**Làm sao để bắt đầu một năm tài chính mới?** Đổi ngày `From` trên thẻ `Summary`. Không cần làm gì khác. Xem [Cuối năm tài chính](/accountants/year-end/).

**“Lợi nhuận giữ lại” thay đổi mỗi ngày.** Tài khoản này bao gồm cả lợi nhuận tính đến hiện tại. Manager hoạt động như vậy. Xem [Cuối năm tài chính](/accountants/year-end/).

**Có số dư trong “Chuyển tiền nội bộ”.** Một khoản chuyển tiền đang thiếu một vế. Xem [Chuyển tiền giữa các tài khoản](/banking/transfers/).

## Ngân hàng

**Số dư trong Manager không khớp với ngân hàng của tôi.** Hãy so sánh `Cleared balance`, chứ không phải `Actual balance`, với sao kê, rồi đối chiếu. Xem [Đối chiếu ngân hàng](/banking/reconciliation/).

**Tôi đã nhập một sao kê hai lần.** Những dòng có cùng ngày và cùng số tiền với các giao dịch đã được ngân hàng xử lý sẽ bị bỏ qua, nên thường không có gì bị trùng. Xem [Nhập sao kê ngân hàng](/banking/import-bank-statements/).

**Làm sao để ghi nhận một thẻ tín dụng?** Như một tài khoản ngân hàng thuộc một tài khoản kiểm soát nợ phải trả. Xem [Tài khoản ngân hàng và tiền mặt](/banking/bank-accounts/).

**Làm sao để ghi nhận một khoản vay?** Số tiền nhận được ghi vào một tài khoản nợ phải trả, không ghi vào thu nhập. Xem [Tài khoản đặc biệt](/assets/special-accounts/).

## Bán hàng và mua hàng

**Một hóa đơn vẫn hiện là chưa thanh toán sau khi tôi đã ghi nhận khoản thanh toán.** Có lẽ phiếu thu đã được ghi vào một tài khoản thu nhập. Nó phải được ghi vào `Accounts receivable` → khách hàng. Xem [Thu tiền](/sales/getting-paid/).

**Một khách hàng trả tiền trước.** Ghi phiếu thu vào `Accounts receivable` → khách hàng. Số tiền này sẽ được trừ vào hóa đơn tiếp theo của họ. Xem [Thu tiền](/sales/getting-paid/).

**Làm sao để hoàn tiền cho khách hàng?** Với một lần bán hàng đã lập hóa đơn: lập một giấy báo có, rồi một phiếu chi vào `Accounts receivable`. Với một lần bán thu tiền ngay được ghi bằng phiếu thu: lập một phiếu thu âm. Xem [Giấy báo có và hoàn tiền](/sales/credit-notes/).

**Làm sao để có số hóa đơn tự động?** Đánh dấu `Automatic reference`, và đặt nó trong `Form Defaults` để nó luôn được bật. Xem [Hóa đơn bán hàng](/sales/sales-invoices/).

**Số hóa đơn tự động nhảy lên một con số khổng lồ.** Một hóa đơn trước đó có số tham chiếu chứa chữ cái hoặc dấu câu, chẳng hạn “INV2018-45”. Manager chỉ đọc các chữ số, nên số đó được tính là 201845. Hãy đổi số tham chiếu đó thành một số thuần túy. Xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).

**Làm sao để đưa thông tin tài khoản ngân hàng của tôi lên hóa đơn?** Bằng một chân trang. Xem [Chủ đề và chân trang](/customize/themes-and-footers/).

**Tôi có thể gửi kèm các tệp khác với hóa đơn gửi qua email không?** Có. Trước hết hãy đính kèm chúng vào hóa đơn, rồi đánh dấu chúng trên màn hình gửi email. Xem [Email](/customize/email/).

**Tôi có thể biết khách hàng đã mở email của tôi hay chưa không?** Không. `Emails` cho biết những gì đã gửi, gửi cho ai và khi nào.

**Tôi có thể đưa tên khách hàng vào mẫu email không?** Không. Chỗ giữ chỗ duy nhất là `{{reference}}`, tức số của chứng từ. Xem [Email](/customize/email/).

**Làm sao để xóa sổ một khoản nợ khó đòi?** Xem [Bút toán nhật ký](/accountants/journal-entries/).

**Làm sao để ghi nhận một khoản chiết khấu?** Trên hóa đơn, hãy bật cột chiết khấu. Sau khi đã lập hóa đơn, hãy phát hành một giấy báo có.

## Hàng tồn kho

**“SL tồn” không bao giờ thay đổi.** Đánh dấu `Also acts as delivery note` trên hóa đơn bán hàng và `Also acts as goods receipt` trên hóa đơn mua hàng, hoặc dùng phiếu giao hàng và phiếu biên nhận. Xem [Các loại số lượng Manager theo dõi](/inventory/quantities/).

**Giá vốn hàng bán bằng không.** Chạy `Inventory Cost Correction`. Xem [Tính giá hàng tồn kho](/inventory/costing/).

**Có số dư trong “Xóa hàng tồn kho âm”.** Xem [Các vấn đề về hàng tồn kho](/inventory/troubleshooting/).

**“SL tồn” và “SL hiện có” khác nhau thế nào?** “SL tồn” là số hàng thực tế đang ở chỗ bạn. “SL hiện có” là số hàng thuộc sở hữu của bạn. Xem [Các loại số lượng Manager theo dõi](/inventory/quantities/).

## Thuế

**Thuế đang bị cộng thêm trong khi giá của tôi đã bao gồm thuế.** Đánh dấu `Amounts are tax inclusive` trên hóa đơn. Xem [Thuế trên giao dịch](/tax/tax-on-transactions/).

**Làm sao để ghi nhận việc nộp tiền thuế?** Một phiếu chi vào `Tax payable`, không có mã thuế. Xem [Báo cáo thuế](/tax/tax-reports/).

**Thuế suất đã thay đổi.** Hãy tạo một mã thuế mới. Đừng sửa mã cũ. Xem [Mã thuế](/tax/tax-codes/).

**Một phần của khoản chi phí là chi tiêu cá nhân.** Tách nó thành hai dòng: phần của doanh nghiệp có mã thuế, phần cá nhân không có mã thuế và ghi vào tài khoản của chủ sở hữu. Xem [Thuế trên giao dịch](/tax/tax-on-transactions/).

**Tôi mua hàng từ nước ngoài và phải tự kê khai thuế.** Dùng một mã thuế có đánh dấu `Reverse charged`. Xem [Mã thuế](/tax/tax-codes/).

**Một khách hàng trả ít hơn vì họ đã khấu trừ thuế.** Ghi nhận khoản khấu trừ trên hóa đơn bán hàng, không phải trên phiếu thu. Xem [Thuế khấu trừ tại nguồn](/tax/withholding-tax/).

## Tiền lương

**“Tài khoản thanh toán nhân viên” cứ tăng mãi.** Có lẽ các khoản trả lương đang được ghi vào một tài khoản chi phí. Chúng phải được ghi vào `Employee clearing account` → nhân viên. Xem [Phiếu trả lương](/payroll/payslips/).

**Manager có tính thuế trên tiền lương không?** Không. Bạn tự nhập các số tiền. Xem [Phiếu trả lương](/payroll/payslips/).

## Tiền tệ

**Một số dư ngoại tệ hiện một khoản lãi hoặc lỗ khổng lồ.** Tỷ giá hối đoái bị thiếu hoặc bị nhập ngược. Xem [Lãi và lỗ chênh lệch tỷ giá](/currencies/gains-and-losses/).

**Làm sao để lập hóa đơn bằng một loại tiền tệ khác?** Đặt `Currency` của khách hàng. Xem [Thiết lập tiền tệ](/currencies/setup/).

## Dữ liệu

**Làm sao để sao lưu?** `Backup`, ở góc trên bên phải của doanh nghiệp. Xem [Sao lưu và khôi phục](/admin/backup/).

**Tôi đã lỡ tay xóa một thứ.** Hãy xem trong `History`. Xem [Lịch sử và cập nhật](/admin/history-and-updates/).

**Làm sao để gửi sổ sách cho kế toán của tôi?** Gửi một tệp sao lưu, hoặc thêm họ làm người dùng. Xem [Di chuyển doanh nghiệp](/admin/moving-data/).

**Tôi có thể nhập dữ liệu từ bảng tính không?** Có, bằng `Batch Create`. Xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).

**Tôi có thể xuất ra bảng tính không?** Có: `Copy to clipboard` trên bất kỳ danh sách hoặc báo cáo nào.

**Tôi có thể gõ một phép tính vào trường số tiền không?** Có. Gõ `1200/12` hoặc `(40+25)*2` và Manager sẽ dùng kết quả. Xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).

**Tìm kiếm không ra gì, nhưng tôi biết bản ghi có ở đó.** Tìm kiếm chỉ tìm trong các cột đang hiển thị. Hãy thêm cột bằng `Edit columns`. Xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).


**Manager báo rằng cần một phiên bản mới hơn.** Tệp đã được lưu bằng một phiên bản mới hơn. Hãy cập nhật. Xem [Lịch sử và cập nhật](/admin/history-and-updates/).

## Vẫn chưa giải quyết được?

Hãy tìm trong các bài hướng dẫn này bằng ô tìm kiếm ở đầu trang, hoặc hỏi trên [diễn đàn](https://forum.manager.io).
