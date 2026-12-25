---
title: "Phần mở rộng"
description: "Các tiện ích bổ sung giúp thiết lập thuế của nước bạn, dựng sơ đồ tài khoản, cung cấp chủ đề cho chứng từ và nhiều việc khác."
sourceHash: "388f8d754fd8"
---
Phần mở rộng bổ sung cho Manager những thứ không được tích hợp sẵn cho mọi người: các thiết lập thuế và tờ khai thuế riêng của từng nước, sơ đồ tài khoản dựng sẵn, mẫu thiết kế chứng từ và công cụ cho những công việc cụ thể.

## Tìm và mở một phần mở rộng

Bấm `Extensions` trên thanh trên cùng. Danh mục liệt kê những gì hiện có, được nhóm theo khu vực và phù hợp với ngôn ngữ của bạn.

Bạn sẽ tìm thấy, chẳng hạn:

| Loại | Ví dụ |
|---|---|
| Công cụ thiết lập | Công cụ dựng sơ đồ tài khoản; công cụ sao chép thiết lập từ doanh nghiệp này sang doanh nghiệp khác |
| Giao diện | Chủ đề cho chứng từ |
| Gói theo quốc gia | Mã thuế, tờ khai thuế và công cụ hỗ trợ tính lương cho từng nước, trong đó có Úc, Vương quốc Anh, Ireland, New Zealand, Hà Lan, Nam Phi, Các Tiểu vương quốc Ả Rập Thống nhất, Ả Rập Xê Út, Bahrain, Oman và Ghana |
| Cộng đồng | Phần mở rộng do người dùng khác viết |

Bấm vào một phần mở rộng để mở nó. Nó mở ra trong một khung bên cạnh phần bạn đang làm việc.

::: tip Hãy bắt đầu từ đây khi thiết lập
Nếu có gói dành cho nước bạn, hãy chạy gói đó trước khi tự tay tạo mã thuế. Việc này tiết kiệm thời gian và bảo đảm các hạng mục báo cáo được đặt đúng.
:::

## Phần mở rộng làm được gì

Phần mở rộng là một trang web nhỏ làm việc với dữ liệu của doanh nghiệp bạn thông qua giao diện lập trình của Manager. Nó hành động với tư cách là **bạn**: nó chỉ xem và thay đổi được những gì người dùng của chính bạn được phép. Nó không thể tự cấp thêm quyền cho mình.

Điều đó cũng có nghĩa là phần mở rộng có thể thay đổi dữ liệu của bạn. Trước khi chạy một phần mở rộng có thực hiện thay đổi, hãy tạo một [bản sao lưu](/admin/backup/).

## Nút tùy chỉnh

Nút tùy chỉnh đặt một phần mở rộng lên một màn hình cụ thể, để bạn chỉ cần một cú bấm ở đúng nơi bạn cần đến nó.

Vào `Settings` → `Custom Buttons` rồi bấm `New Custom Button`.

| Trường | Nhập gì |
|---|---|
| `Name` | Nhãn trên nút |
| Nguồn | Một địa chỉ web bên ngoài bắt đầu bằng https, hoặc chính mã HTML của trang |
| `Placement` | Màn hình mà nút xuất hiện, ví dụ màn hình xem hóa đơn bán hàng |

## Tự viết phần mở rộng

Nếu bạn viết được một trang web thì bạn viết được phần mở rộng. Nó trao đổi với Manager qua chính giao diện được mô tả trong [API](/admin/api/). Tài liệu dành cho nhà phát triển có trên [www.manager.io](https://www.manager.io/extend/).

## Phần mở rộng dạng script kiểu cũ

Những doanh nghiệp từng dùng loại phần mở rộng trước đây sẽ thấy chúng trong `Settings` → `Obsolete Features`. Chúng được giữ lại để các tệp cũ tiếp tục hoạt động, và không nên dùng cho bất cứ việc gì mới.
