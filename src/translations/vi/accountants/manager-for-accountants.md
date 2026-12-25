---
title: "Manager dành cho kế toán viên"
description: "Manager khác gì nếu bạn đã quen với kế toán kép. Sổ cái, tài khoản kiểm soát, cuối năm tài chính và những điều sẽ khiến bạn bất ngờ."
sourceHash: "4dc3ee6ed1d7"
---
Nếu bạn đã dùng các phần mềm kế toán khác, phần lớn Manager sẽ quen thuộc với bạn. Một vài lựa chọn thiết kế khác biệt đủ nhiều để bạn nên biết trước khi bắt đầu. Trang này liệt kê những điểm đó và dẫn đến phần chi tiết.

## Sổ cái được suy ra, không được lưu trữ

Manager lưu chứng từ: phiếu thu, phiếu chi, hóa đơn, phiếu trả lương, bút toán nhật ký. Manager không lưu các bút toán sổ cái. Sổ cái được tạo ra từ chứng từ mỗi khi cần đến một con số.

Hệ quả:

- **Không có bước ghi sổ, không có lô, không có trạng thái chưa ghi sổ.** Chứng từ đã lưu là đã nằm trong sổ cái.
- **Sửa chứng từ là ghi sổ lại quá khứ.** Thay đổi một hóa đơn cũ, tài khoản gắn với một mặt hàng tồn kho, tài khoản kiểm soát của một khách hàng hay thuế suất của một mã thuế sẽ làm thay đổi sổ cái đối với mọi giao dịch bị ảnh hưởng, theo đúng ngày ban đầu.
- **Xóa không để lại bút toán đảo.** Dấu vết kiểm toán là màn hình `History`, nơi ghi lại mọi lần tạo, cập nhật và xóa cùng giá trị trước và sau, chứ không phải một chuỗi bút toán đảo.
- **Giữ nguyên vẹn số liệu của kỳ là việc của bạn.** Hãy dùng [ngày khóa sổ](/accountants/lock-date/) khi một kỳ đã được báo cáo.

## Không có bút toán kết chuyển cuối năm

Các tài khoản thu nhập và chi phí không bao giờ được kết chuyển sang vốn chủ sở hữu. Mọi khoản ghi vào tài khoản thu nhập hoặc chi phí đều đồng thời được tính vào `Retained earnings` trên bảng cân đối kế toán. Vì vậy, bảng cân đối kế toán tại bất kỳ ngày nào cũng thể hiện lợi nhuận giữ lại đã gồm kết quả kinh doanh đến ngày đó, và luôn cân đối.

Báo cáo thu nhập chỉ đơn giản cộng các tài khoản thu nhập và chi phí giữa hai ngày. Năm mới bắt đầu từ số không vì bạn chọn khoảng ngày mới. Xem [Cuối năm tài chính](/accountants/year-end/).

## Sổ chi tiết tự động là tài khoản kiểm soát

Khách hàng, nhà cung cấp, tài khoản ngân hàng, nhân viên, mặt hàng tồn kho, tài sản cố định, khoản đầu tư, tài khoản vốn và tài khoản đặc biệt đều là sổ chi tiết. Mỗi loại được tổng hợp vào một tài khoản kiểm soát mà Manager tạo ra khi bản ghi đầu tiên được thêm vào: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, v.v.

- Bạn không thể ghi vào tài khoản kiểm soát mà không chỉ rõ tài khoản chi tiết. Một dòng ghi vào `Accounts receivable` sẽ yêu cầu chọn khách hàng. Nếu thiếu tài khoản chi tiết, số tiền được đưa vào `Suspense`.
- Sổ chi tiết luôn khớp với tài khoản kiểm soát của nó, vì cả hai là cùng một dữ liệu.
- Bạn có thể tạo thêm tài khoản kiểm soát và gán từng khách hàng, tài khoản ngân hàng hoặc tài sản vào đó, ví dụ để trình bày thẻ tín dụng là một khoản nợ phải trả. Xem [Tài khoản kiểm soát](/accountants/control-accounts/).

## Sơ đồ tài khoản ban đầu gần như trống

Không có sơ đồ tài khoản mẫu và không có trường “loại” tài khoản. Bản chất của một tài khoản được quyết định bởi nơi bạn đặt nó: ở phía bảng cân đối kế toán, dưới `Assets`, `Liabilities` hoặc `Equity`, hoặc ở phía báo cáo thu nhập, trong một nhóm thu nhập hay nhóm chi phí. Bạn tự xây dựng bố cục báo cáo thu nhập bằng các nhóm và dòng tổng phụ. Xem [Sơ đồ tài khoản](/accountants/chart-of-accounts/).

Mã tài khoản là tùy chọn.

## Tài khoản “Đang đợi” thay cho báo lỗi kiểm tra dữ liệu

Manager ưu tiên lưu một chứng từ chưa hoàn chỉnh rồi đánh dấu nó, thay vì từ chối lưu. Một dòng không có tài khoản, một bút toán nhật ký không cân, hay một giao dịch ngân hàng nhập vào mà chưa phân loại sẽ ghi số tiền chưa được giải thích vào `Suspense` (tài khoản tạm treo). Tài khoản này chỉ hiện trên thẻ `Summary` khi có số dư. Xem [Tài khoản “Đang đợi”](/accountants/suspense/).

## Sổ sách theo cơ sở dồn tích, cơ sở tiền mặt khi cần

Sổ sách luôn được ghi theo cơ sở dồn tích. Cơ sở tiền mặt là một tùy chọn báo cáo (`Accounting method`) trên các báo cáo tài chính và báo cáo thuế, được tính ngay khi lập báo cáo bằng cách ghi nhận mỗi hóa đơn theo tỷ lệ số tiền đã thanh toán. Một bộ sổ cho cả hai góc nhìn. Xem [Lợi nhuận không phải là tiền](/concepts/profit-vs-cash/).

## Thanh toán được phân bổ tự động, trừ khi bạn chỉ định khác

Một phiếu thu ghi vào `Accounts receivable` cho một khách hàng mà không chọn hóa đơn sẽ được áp vào các hóa đơn của khách hàng đó, bắt đầu từ hóa đơn có ngày đến hạn sớm nhất. Nhà cung cấp cũng vậy. Hãy chọn một hóa đơn trên dòng để thay đổi cách phân bổ này. Xem [Thu tiền](/sales/getting-paid/).

## Ngoại tệ được đánh giá lại trong báo cáo, không bao giờ bằng bút toán

Số dư ngoại tệ (tài khoản ngân hàng, khách hàng, nhà cung cấp, nhân viên, tài khoản đặc biệt) được quy đổi lại theo tỷ giá mới nhất vào hoặc trước ngày báo cáo, mỗi lần báo cáo được lập. Chênh lệch được đưa vào `Foreign exchange gains (losses)`. Bạn không bao giờ ghi bút toán đánh giá lại. Báo cáo thu nhập không tách phần đã thực hiện và phần chưa thực hiện; một báo cáo riêng cho biết phần đã thực hiện. Xem [Lãi và lỗ chênh lệch tỷ giá](/currencies/gains-and-losses/).

## Hàng tồn kho: kê khai thường xuyên, với một bước tính giá do bạn chạy

Hàng tồn kho được theo dõi theo phương pháp kê khai thường xuyên. Mua hàng ghi Nợ `Inventory on hand`. Bán hàng ghi nhận giá vốn hàng bán vào ngày hóa đơn theo một chi phí đơn vị có ngày hiệu lực. Các chi phí đơn vị đó không được duy trì tự động: bạn chạy `Inventory Cost Correction`, chức năng này tính giá bình quân gia quyền di động từ lịch sử giao dịch và cập nhật chúng. Cho đến khi bạn làm việc đó, việc bán một mặt hàng chưa có chi phí đơn vị sẽ ghi nhận giá vốn bằng không. Xem [Tính giá hàng tồn kho](/inventory/costing/).

Số lượng được theo dõi theo hai chiều, quyền sở hữu và vị trí thực tế, nhờ đó bạn thấy được hàng đã xuất hóa đơn nhưng chưa giao. Xem [Các loại số lượng Manager theo dõi](/inventory/quantities/).

## Khấu hao được nhập vào, không được lên lịch

Không có chức năng chạy khấu hao tự động. Một báo cáo dạng bảng tính sẽ tính số khấu hao theo phương pháp số dư giảm dần và có thể tạo bút toán cho bạn; các trường hợp khác bạn nhập theo số tiền. Xem [Tài sản cố định và khấu hao](/assets/fixed-assets/).

## Số dư đầu kỳ không có ngày

Số dư đầu kỳ được nhập trong `Settings` → `Starting Balances`. Chúng nằm trước mọi giao dịch có ngày và mỗi số dư đều được đối ứng với `Retained earnings`, nên không có bút toán mở sổ nào phải làm cho cân. Các khoản phải thu và phải trả được đưa vào dưới dạng từng hóa đơn chưa thanh toán. Xem [Số dư đầu kỳ](/accountants/starting-balances/).

## Làm việc với khách hàng của bạn

- Khách hàng dùng phiên bản dành cho máy tính để bàn có thể gửi cho bạn một tệp sao lưu. Bạn nhập tệp đó, làm việc, rồi gửi lại một bản sao lưu. Mỗi lúc chỉ nên có một người nhập dữ liệu.
- Với phiên bản máy chủ hoặc phiên bản đám mây, khách hàng thêm bạn làm người dùng. Xem [Người dùng và phân quyền](/admin/users-and-permissions/).
- Thay đổi hàng loạt được thực hiện bằng cách sao chép một danh sách sang bảng tính, chỉnh sửa rồi dán trở lại. Xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).

## Tra cứu nhanh

| Bạn muốn | Đi đến |
|---|---|
| Xem bảng cân đối số phát sinh | `Reports` → `Trial Balance` |
| Xem sổ cái của một tài khoản | Bấm vào số dư của nó trên `Summary`, hoặc `Reports` → `General Ledger Transactions` |
| Ghi một bút toán điều chỉnh | `Journal Entries` |
| Xem một chứng từ ghi sổ những gì | [Mỗi giao dịch hạch toán những gì](/reference/postings/) |
| Khóa một kỳ | `Settings` → `Lock Date` |
| Xem ai đã thay đổi gì | `History`, góc trên bên phải, bên trong doanh nghiệp |
