---
title: "Tài sản cố định và khấu hao"
description: "Ghi nhận thiết bị, xe cộ và nhà cửa, phân bổ giá mua của chúng cho những năm bạn sử dụng, và xử lý khi bán hoặc thải bỏ."
sourceHash: "60f9b8881bfa"
---
Tài sản cố định là thứ doanh nghiệp mua để dùng trong nhiều năm: một chiếc xe, một cỗ máy, một máy tính, đồ nội thất, một tòa nhà. Giá mua của nó không phải là chi phí của năm bạn mua. Nó được phân bổ suốt thời gian sử dụng hữu ích. Phần được tính vào mỗi năm gọi là **khấu hao**.

::: owner
Bạn mua một chiếc xe tải nhỏ giá 20,000 và dự định dùng trong năm năm. Nếu cả 20,000 trừ hết vào lợi nhuận năm nay thì năm nay trông sẽ rất tệ còn bốn năm sau lại trông quá đẹp, dù năm nào chiếc xe cũng làm việc vất vả như nhau. Khấu hao tính cho mỗi năm một phần.
:::

## Ba tài khoản

| Tài khoản | Loại | Chứa gì |
|---|---|---|
| `Fixed assets, at cost` | Tài sản | Số tiền bạn đã trả để mua các tài sản |
| `Fixed assets, accumulated depreciation` | Tài sản (số âm) | Toàn bộ khấu hao đã tính đến nay |
| `Fixed assets - depreciation` | Chi phí | Khấu hao được tính trong kỳ |

**Giá trị ghi sổ** = nguyên giá − khấu hao lũy kế. Đây là giá trị của tài sản được trình bày trên bảng cân đối kế toán.

## 1. Tạo tài sản

Bật `Fixed Assets` bằng `Customize`. Bấm `New Fixed Asset`.

| Trường | Nhập gì |
|---|---|
| `Item code` | Không bắt buộc: một số hiệu tài sản |
| `Item name` | Ví dụ “Xe tải giao hàng, ABC-123” |
| `Description` | Không bắt buộc: số sê-ri, nơi đặt |
| `Depreciation rate` | Phần trăm mỗi năm. Được bảng tính khấu hao sử dụng |
| `Division` | Nếu bạn có dùng bộ phận |
| Tài khoản kiểm soát | Nếu bạn đã tạo các tài khoản tùy chỉnh, cho nguyên giá và cho khấu hao lũy kế |
| `Custom depreciation expense account` | Để tính khấu hao của tài sản này vào một tài khoản chi phí khác |

Không có trường nguyên giá. Nguyên giá đến từ giao dịch bạn dùng để mua tài sản.

## 2. Ghi nhận việc mua

Trên phiếu chi hoặc hóa đơn mua hàng của tài sản:

1. Trên dòng, chọn tài khoản `Fixed assets, at cost`.
2. Chọn tài sản trong trường `Fixed asset` vừa hiện ra.
3. Nhập số tiền.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài sản cố định, theo nguyên giá (Xe tải giao hàng) | 20,000.00 | |
| Tiền mặt và các khoản tương đương tiền | | 20,000.00 |

`Acquisition cost` của tài sản giờ hiện trên thẻ `Fixed Assets`.

Việc tạo tài sản không ghi gì vào các tài khoản của bạn. Cho đến khi bạn nhập giao dịch mua, tài sản nằm trên thẻ `Fixed Assets` mà không có nguyên giá. Dùng chứng từ nào là tùy vào cách bạn trả tiền:

| Bạn mua bằng cách nào | Ghi bằng |
|---|---|
| Trả ngay từ tài khoản ngân hàng hoặc tài khoản tiền mặt | Phiếu chi |
| Mua chịu của nhà cung cấp | [Hóa đơn mua hàng](/purchases/purchase-invoices/) |
| Ai đó tự bỏ tiền túi ra trả | [Chi phí xin thanh toán](/purchases/expense-claims/) |
| Bằng một khoản vay được trả thẳng cho người bán | [Bút toán nhật ký](/accountants/journal-entries/): ghi Nợ `Fixed assets, at cost` → tài sản, ghi Có tài khoản khoản vay |

::: note Các khoản trả nợ vay không thuộc về tài sản
Khi một khoản vay được dùng để mua tài sản, trước tiên hãy tạo một tài khoản nợ phải trả cho khoản vay. Các khoản trả nợ được ghi vào tài khoản khoản vay đó, còn tiền lãi ghi vào một tài khoản chi phí. Chúng không làm thay đổi nguyên giá, khấu hao hay giá trị ghi sổ của tài sản.
:::

Các chi phí về sau giúp nâng cấp tài sản, chẳng hạn một động cơ mới, được cộng thêm theo cùng cách đó. Sửa chữa và bảo dưỡng là chi phí thông thường.

Nếu bạn đã sở hữu tài sản từ trước khi bắt đầu dùng Manager, hãy nhập nguyên giá và khấu hao đến thời điểm đó của nó trong `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Ghi nhận khấu hao

Manager không tự động khấu hao. Bạn tự nhập khấu hao, thường là mỗi năm một lần hoặc mỗi tháng một lần.

Bật `Depreciation Entries`. Bấm `New Depreciation Entry`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày cuối cùng của kỳ |
| `Reference`, `Description` | Không bắt buộc |
| Các dòng | `Fixed asset` và `Amount` cho từng tài sản |

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài sản cố định - khấu hao | 4,000.00 | |
| Tài sản cố định, khấu hao lũy kế (Xe tải giao hàng) | | 4,000.00 |

Manager cộng dồn những gì bạn nhập. Trên thẻ `Fixed Assets`, hãy bấm vào con số `Depreciation` của một tài sản để xem mọi bút toán khấu hao đã lập cho nó.

::: example Đường thẳng, hằng tháng
Một máy đóng gói có giá 10,500 và dự kiến dùng được 10 năm, tức 120 tháng. Mỗi tháng bạn nhập 10,500 ÷ 120 = 87.50.
:::

### Để Manager tính giúp

`Reports` → `Depreciation Calculation Worksheet` tính sẵn các số tiền cho bạn.

1. Bấm `New Report` và nhập kỳ.
2. Với mỗi tài sản, báo cáo cho thấy số khấu hao nó tính ra, số khấu hao bạn đã nhập cho kỳ đó và phần chênh lệch.
3. Bấm `New Depreciation Entry` trên báo cáo. Manager điền sẵn một bút toán khấu hao với các khoản chênh lệch, ghi ngày cuối cùng của kỳ. Hãy kiểm tra các con số, sửa những số cần sửa rồi bấm `Create`.

Bảng tính này dùng phương pháp **số dư giảm dần**: mỗi kỳ, nó áp `Depreciation rate` của tài sản lên giá trị ghi sổ đầu kỳ, theo tỷ lệ với số ngày. Tài sản mua trong kỳ được khấu hao từ ngày bạn mua.

Hai điều cần biết:

- **Làm theo thứ tự ngày.** Bảng tính bắt đầu từ giá trị ghi sổ của từng tài sản vào ngày đầu tiên của kỳ. Nếu khấu hao của một kỳ trước đó chưa được nhập thì giá trị ghi sổ ấy quá cao, và kết quả cũng vậy. Hãy nhập các kỳ trước trước.
- **Tỷ lệ tính trên 365 ngày.** Khấu hao một ngày bằng tỷ lệ năm ÷ 365, nên năm nhuận sẽ ra cao hơn năm thường một chút xíu.

### So sánh hai phương pháp

| Phương pháp | Mức khấu hao mỗi năm | Diễn biến |
|---|---|---|
| Đường thẳng | Nguyên giá × tỷ lệ | Năm nào cũng như nhau, cho đến khi về không |
| Số dư giảm dần | Giá trị ghi sổ × tỷ lệ | Lúc đầu lớn hơn, về sau nhỏ dần, không bao giờ về hẳn không |

<div data-widget="depreciation"></div>

Nếu bạn dùng phương pháp đường thẳng, hoặc bất kỳ phương pháp nào quy định thuế của bạn yêu cầu, hãy tự tính các số tiền rồi gõ vào bút toán khấu hao. Bảng tính là một tiện ích, không phải điều bắt buộc.

## Đọc thẻ Tài sản cố định

| Cột | Ý nghĩa |
|---|---|
| `Acquisition cost` | Tổng số tiền bạn đã trả |
| `Depreciation` | Khấu hao lũy kế |
| `Book value` | Nguyên giá trừ khấu hao |
| `Status` | `Active` hoặc `Disposed` |

`Reports` → `Fixed Asset Summary` cho thấy nguyên giá, khấu hao và giá trị ghi sổ trong một kỳ: một sổ đăng ký tài sản cố định.

## 4. Bán hoặc thải bỏ tài sản

Khi một tài sản được bán, thải bỏ, bị mất hoặc đem cho, hãy đưa nó ra khỏi bảng cân đối kế toán. Nếu không, nguyên giá và khấu hao lũy kế cứ phình ra với những tài sản bạn không còn nữa.

Hãy làm theo thứ tự sau:

1. **Tính khấu hao** đến ngày thanh lý, nếu chính sách của bạn là như vậy.
2. **Nếu bạn bán tài sản, hãy ghi nhận việc bán trước.** Nhập một phiếu thu (hoặc một hóa đơn bán hàng, nếu người mua trả tiền sau) ghi ngày trùng hoặc trước ngày thanh lý. Trên dòng, chọn tài khoản `Fixed assets, at cost` rồi chọn tài sản, và nhập giá bán. Việc này làm giảm giá trị của tài sản đang ghi trên sổ sách của bạn.
3. **Đánh dấu là đã thanh lý.** Sửa tài sản, đánh dấu `Disposed fixed asset`, nhập `Date of disposal` và bấm `Update`.

Vào ngày thanh lý, Manager xóa mọi số còn lại của tài sản trong `Fixed assets, at cost` và trong `Fixed assets, accumulated depreciation`, rồi đưa phần chênh lệch vào tài khoản chi phí `Fixed assets - loss on disposal`. Để dùng tài khoản khác, hãy chọn nó trong trường `Account` hiện ra bên cạnh ngày.

Vì giá bán đã được trừ khỏi tài sản từ trước, số tiền đi vào `Fixed assets - loss on disposal` là giá trị ghi sổ trừ giá bán: khoản lỗ của bạn khi bán. Nếu bạn bán cao hơn giá trị ghi sổ thì đó là một khoản chi phí âm, tức là một khoản lãi. Nếu bạn thải bỏ tài sản và không thu được gì thì đó là toàn bộ giá trị ghi sổ.

::: example
Chiếc xe tải có nguyên giá 20,000 và khấu hao lũy kế 12,000, nên giá trị ghi sổ là 8,000. Bạn bán nó với giá 9,500.

Phiếu thu:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tiền mặt và các khoản tương đương tiền | 9,500.00 | |
| Tài sản cố định, theo nguyên giá (Xe tải giao hàng) | | 9,500.00 |

Bút toán thanh lý, do Manager lập:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài sản cố định, khấu hao lũy kế (Xe tải giao hàng) | 12,000.00 | |
| Tài sản cố định, theo nguyên giá (Xe tải giao hàng) | | 10,500.00 |
| Tài sản cố định - thanh lý | | 1,500.00 |

Một khoản ghi Có 1,500 trên tài khoản chi phí: một khoản lãi 1,500 từ việc bán.
:::

::: warning Ghi nhận việc bán trước khi đánh dấu ô
Một tài sản đã thanh lý không còn chọn được trên các giao dịch mới, và chỉ những số tiền ghi ngày trùng hoặc trước ngày thanh lý mới được tính vào việc thanh lý. Nếu bạn đã lỡ thanh lý tài sản rồi, bạn có thể bỏ đánh dấu ô, nhập việc bán rồi đánh dấu lại, hoặc ghi phiếu thu thẳng vào `Fixed assets - loss on disposal`. Con số lợi nhuận theo cách nào cũng như nhau.
:::

`Reports` → `Fixed Asset Summary` cho thấy toàn bộ diễn biến trong một kỳ. Với mỗi tài sản, các lần mua xuất hiện dưới `Acquisition cost`, một lần bán được ghi như trên xuất hiện dưới `Consideration received`, và các số tiền bị xóa khi thanh lý xuất hiện dưới `Profit (loss)`. Một lần bán ghi thẳng vào `Fixed assets - loss on disposal` không xuất hiện trên báo cáo này, vì nó không được ghi vào tài sản.

Một tài sản đã thanh lý vẫn nằm trên thẻ `Fixed Assets` với tình trạng `Disposed`, và lịch sử của nó được giữ lại.

## Ghi giảm toàn bộ nguyên giá ngay trong năm đầu

Một số quy định thuế cho phép bạn khấu trừ toàn bộ giá mua của tài sản ngay trong năm mua. Bạn vẫn tạo tài sản và ghi nhận việc mua như trên. Sau đó nhập một bút toán khấu hao cho toàn bộ nguyên giá. Tài sản vẫn nằm trong sổ đăng ký của bạn với giá trị ghi sổ bằng không, và đó chính là điều bạn cần: bạn vẫn sở hữu nó, và nếu sau này bạn bán thì giá bán là một khoản lãi.

Nếu các quy định đó yêu cầu tài sản phải được tiếp tục sử dụng trong một số năm, hãy theo dõi bằng [trường tùy chỉnh](/customize/custom-fields/) trên tài sản cố định, ví dụ ngày đưa vào sử dụng, phương pháp đã áp dụng và ngày kết thúc thời hạn. Khi được hiển thị thành cột, chúng biến thẻ `Fixed Assets` thành một sổ đăng ký mà bạn có thể kiểm tra trước khi thanh lý bất cứ thứ gì.

## Vật dụng giá trị thấp

Hầu hết doanh nghiệp đặt ra một ngưỡng mà dưới mức đó một khoản mua chỉ đơn giản là chi phí, dù dùng được nhiều năm: một cái dập ghim, một chiếc ghế. Quy định thuế của bạn có thể đã ấn định sẵn ngưỡng này.
