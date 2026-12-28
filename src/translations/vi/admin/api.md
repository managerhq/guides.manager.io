---
title: "API và token truy cập"
navTitle: "API"
description: "Cho phép phần mềm khác đọc và ghi dữ liệu Manager của bạn. API làm được gì, cách một chương trình đăng nhập và tài liệu tham chiếu nằm ở đâu."
sourceHash: "71ce3c43e84a"
---
Manager có một giao diện lập trình, gọi là API, cho phép phần mềm khác làm việc với dữ liệu của bạn: một cửa hàng trực tuyến tạo hóa đơn, một đoạn script nhập giao dịch, một công cụ báo cáo đọc số dư.

Bạn chỉ cần đến API khi bạn, hoặc một lập trình viên làm việc cho bạn, muốn kết nối Manager với một hệ thống khác. API hữu ích nhất trên phiên bản máy chủ và phiên bản đám mây, vì phần mềm khác có thể truy cập hai phiên bản này qua mạng.

## API làm được gì

Gần như mọi việc mà các biểu mẫu làm được:

- **Đọc** danh sách và từng bản ghi riêng lẻ: khách hàng, hóa đơn, phiếu thu, mặt hàng tồn kho, cài đặt.
- **Tạo, cập nhật và xóa** các bản ghi đó.
- **Đọc báo cáo** và các màn hình xem.
- **Tải lên tệp đính kèm.**

Một chương trình đăng nhập với tư cách người dùng có thể làm những gì người dùng đó được phép làm: người dùng không xóa được phiếu thu trên màn hình thì cũng không xóa được qua API.

Ngày khóa sổ thì khác. Ngày này do các biểu mẫu trên màn hình kiểm tra, không phải API, nên một chương trình vẫn có thể ghi vào kỳ đã khóa. Hãy đưa bước kiểm tra đó vào chương trình của bạn nếu điều này quan trọng với bạn.

## Yêu cầu trông như thế nào

Yêu cầu là các yêu cầu HTTPS thông thường, gửi và nhận JSON. Mỗi bản ghi được nhận diện bằng một khóa, và các trường tham chiếu đến bản ghi khác, chẳng hạn khách hàng trên hóa đơn, chứa khóa của bản ghi đó.

Về đại thể:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Đăng nhập.** Trên phiên bản máy chủ và phiên bản đám mây, hãy gửi kèm mỗi yêu cầu tên đăng nhập và mật khẩu của một người dùng Manager, bằng phương thức xác thực HTTP Basic. Hãy tạo một người dùng cho chương trình và chỉ cấp quyền truy cập mà nó cần. Phiên bản máy tính để bàn không có người dùng và không cần đăng nhập.
- **Chọn doanh nghiệp.** Ghi tên doanh nghiệp trong tham số truy vấn ``business`` hoặc trong header ``Manager-Business``. ``GET /api4/businesses`` liệt kê các doanh nghiệp và không cần tên doanh nghiệp.

Nếu bạn gửi yêu cầu nhanh hơn mức máy chủ chấp nhận, máy chủ trả về mã trạng thái 429 và yêu cầu bạn thử lại sau một giây.

## Tài liệu tham chiếu

Mỗi thao tác có bản đặc tả riêng, liệt kê các trường của từng loại bản ghi, theo định dạng OpenAPI mà hầu hết công cụ dành cho lập trình viên đều đọc được. Các bản đặc tả được công bố trên [www.manager.io](https://www.manager.io/extend/).

Chính bản cài đặt của bạn cũng cung cấp các bản đặc tả đó cho phiên bản bạn đang dùng, tại ``/openapi/<operation>.json``. Hãy dùng chúng để biết chính xác đường dẫn và tên trường: chúng được sinh ra từ chính phần mềm nên luôn cập nhật.

## Token truy cập

Token truy cập là cách đăng nhập cũ hơn dành cho chương trình: một mã bí mật thuộc về một doanh nghiệp và thay cho tên đăng nhập và mật khẩu. API hiện tại, tại ``/api4``, không chấp nhận token truy cập. Hãy dùng tên đăng nhập và mật khẩu cho công việc mới.

Nếu bạn có một chương trình đang dùng token:

1. Mở doanh nghiệp rồi vào `Settings` → `Access Tokens`.
2. Bấm `New Access Token` và đặt cho token một cái tên cho biết nó dùng để làm gì, chẳng hạn “Cửa hàng web”.
3. Mở token. Màn hình hiển thị địa chỉ để gửi yêu cầu đến và mã bí mật. Mã bí mật chỉ được hiển thị một lần duy nhất: hãy sao chép ngay và cất giữ ở nơi an toàn.

Hãy cấp cho mỗi chương trình một token riêng, để bạn có thể thu hồi một token mà không ảnh hưởng đến các token khác. Muốn thu hồi quyền truy cập, hãy xóa token.

::: warning Hãy giữ token như giữ mật khẩu
Bất kỳ ai có mã bí mật đều có thể đọc và thay đổi sổ sách của bạn. Đừng gửi nó qua email, đừng đặt nó vào trang web và đừng commit nó vào kho mã nguồn. Điều này cũng áp dụng cho mật khẩu của người dùng mà bạn đã tạo cho một chương trình.
:::

## Mẹo cho lập trình viên

- **Phát triển trên một bản sao.** Nhập một bản sao lưu thành doanh nghiệp thứ hai và cho chương trình của bạn làm việc với doanh nghiệp đó trong lúc phát triển.
- **Xem một bản ghi thật trước.** Tạo một bản ghi trên màn hình, đọc nó qua API, rồi dùng kết quả làm mẫu cho dữ liệu bạn gửi đi.
- **Tên và mã.** Hãy điền `Code` cho khách hàng, mặt hàng và tài khoản nếu bạn cần một mã định danh ổn định của riêng mình để tra cứu chúng.
- **Đừng ghi bút toán trực tiếp vào sổ cái.** Hãy tạo chứng từ: một hóa đơn bán hàng, một phiếu thu. Manager tự suy ra phần hạch toán từ chứng từ, hệt như với chứng từ nhập bằng tay. Xem [Mỗi giao dịch hạch toán những gì](/reference/postings/).
- **Nhập hàng loạt không cần viết mã.** Nếu chỉ cần nhập dữ liệu một lần, có thể chức năng `Batch Create` từ bảng tính là đủ: xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).

## Phần mở rộng dùng cùng API này

[Phần mở rộng](/customize/extensions/) là một trang web hiển thị bên trong Manager và gọi API ``/api4`` với tư cách người dùng đang đăng nhập. Nếu thứ bạn muốn là một công cụ cho người dùng Manager, chứ không phải kết nối với một hệ thống khác, hãy viết một phần mở rộng.

## Các hướng dẫn này cũng dành cho tác nhân AI

Mọi hướng dẫn trên trang này cũng được công bố dưới dạng Markdown thuần, với mục lục tại [/llms.txt](/llms.txt) và toàn bộ nội dung trong một tệp tại [/llms-full.txt](/llms-full.txt). Một trợ lý AI đang giúp bạn dùng Manager, hoặc đang viết phần tích hợp, có thể đọc các tệp đó.
