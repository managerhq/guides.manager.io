---
title: "Báo cáo thuế và nộp thuế"
navTitle: "Báo cáo thuế"
description: "Lấy số liệu cho tờ khai thuế, kiểm tra chúng, và ghi nhận khoản nộp cho cơ quan thuế."
sourceHash: "b35b156167b0"
---
Cuối mỗi kỳ tính thuế, bạn cần hai thứ: số liệu để điền vào tờ khai, và bản ghi về khoản nộp thuế hoặc khoản hoàn thuế.

## Các báo cáo

Chúng nằm trên thẻ `Reports`, dưới đề mục `Tax Codes`, khi bạn đã có một mã thuế.

| Báo cáo | Thể hiện | Dùng để |
|---|---|---|
| `Tax Summary` | Với từng mã thuế: thuế thu trên doanh số bán, thuế trả trên hàng mua, và số thuần | Các số liệu chính cho tờ khai |
| `Tax Audit` | Với từng mã thuế: doanh số bán và hàng mua chưa thuế cùng số thuế, xem chi tiết được đến từng giao dịch | Kiểm tra số liệu và giải đáp thắc mắc về chúng |
| `Tax Totals` | Với từng mã thuế và từng thành phần: tổng trước thuế, thuế, tổng đã bao gồm thuế | Những tờ khai yêu cầu doanh thu chịu thuế |
| `Tax Transactions` | Mọi dòng có thuế trong kỳ | Một bảng kê đầy đủ, để rà soát hoặc xuất ra |
| `Tax Reconciliation` | Các tài khoản thuế: số dư đầu kỳ, thuế phát sinh từ các mã thuế, các khoản nộp và hoàn thuế, số dư cuối kỳ | Chứng minh rằng bảng cân đối kế toán khớp với các tờ khai của bạn |
| `Taxable Sales per Customer` | Doanh số bán chịu thuế, nhóm theo khách hàng | Những tờ khai liệt kê khách hàng |
| `Taxable Purchases per Supplier` | Hàng mua chịu thuế, nhóm theo nhà cung cấp | Những tờ khai liệt kê nhà cung cấp |

## Tạo báo cáo

1. Bấm vào tên báo cáo, rồi `New Report`.
2. Nhập kỳ báo cáo vào `From` và `To`.
3. Chọn `Accounting method`:
   - `Accrual basis`: thuế được tính vào ngày hóa đơn.
   - `Cash basis`: thuế được tính khi hóa đơn được thanh toán, theo tỷ lệ với số tiền đã thanh toán.
4. Bấm `Create`.

Báo cáo được lưu lại. Kỳ sau, hãy mở báo cáo của kỳ trước, bấm `Clone` rồi đổi ngày.

## Kiểm tra trước khi nộp tờ khai

1. **Xử lý hết số dư tài khoản `Suspense`** và phân loại mọi giao dịch ngân hàng đã nhập. Những gì chưa phân loại thì không có mã thuế.
2. **Mở `Tax Audit`** và rà qua các giao dịch của từng mã. Hãy tìm những khoản mua mang mã thuộc loại bán hàng, và những số tiền lớn hoặc lạ.
3. **Tìm những mã bị thiếu.** Bấm vào số dư của một tài khoản thu nhập trên `Summary` và kiểm tra rằng mọi dòng lẽ ra phải có thuế đều đã có.
4. **Đối chiếu.** Trong `Tax Reconciliation`, số dư cuối kỳ của `Tax payable` phải bằng số bạn sắp nộp, cộng với những khoản chưa nộp từ các kỳ trước.

## Ghi nhận khoản nộp thuế

Khi bạn nộp tiền cho cơ quan thuế:

1. `Payments` → `New Payment`.
2. `Paid from`: tài khoản ngân hàng của bạn. `Payee`: `Other`, cơ quan thuế.
3. Dòng: `Account` `Tax payable`. Số tiền: số bạn đã nộp. **Không có mã thuế.**

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Thuế phải nộp | 1,850.00 | |
| Tiền mặt và các khoản tương đương tiền | | 1,850.00 |

Khoản hoàn thuế từ cơ quan thuế là một phiếu thu vào `Tax payable`, theo cùng cách đó.

Sau khi nộp, `Tax payable` chỉ còn thể hiện số thuế phát sinh kể từ cuối kỳ mà bạn vừa nộp.

## Làm tròn và điều chỉnh

Tờ khai thường được làm tròn đến đơn vị nguyên. Nếu bạn nộp 1,850 mà sổ sách ghi 1,850.37 thì 0.37 nằm lại trong `Tax payable`. Hãy xóa khoản đó bằng một bút toán nhật ký nhỏ vào một tài khoản chi phí hoặc thu nhập.

Tiền phạt và tiền lãi do cơ quan thuế tính không phải là thuế: hãy ghi chúng vào một tài khoản chi phí, không ghi vào `Tax payable`.

## Khóa kỳ

Sau khi nộp tờ khai, hãy đặt [ngày khóa sổ](/accountants/lock-date/) là ngày cuối cùng của kỳ, để số liệu bạn đã kê khai không thể thay đổi.

## Tờ khai riêng của từng nước

Tờ khai của một số nước có những ô không tương ứng một-một với mã thuế. Hãy xem `Extensions` trên thanh trên cùng có gì cho nước bạn: một số phần mở rộng cung cấp bảng tính hoặc tờ khai theo mẫu chính thức. Xem [Phần mở rộng](/customize/extensions/).
