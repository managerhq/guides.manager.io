---
title: "Cài đặt Manager và tạo một doanh nghiệp"
navTitle: "Cài đặt và tạo doanh nghiệp"
description: "Tải phiên bản dành cho máy tính để bàn, cài đặt, tạo doanh nghiệp đầu tiên và nhập thông tin của doanh nghiệp."
sourceHash: "33e4dbfb909d"
---
Bài hướng dẫn này dùng phiên bản dành cho máy tính để bàn, vốn miễn phí. Nếu bạn dùng phiên bản đám mây hoặc phiên bản máy chủ, hãy chuyển thẳng đến [Tạo một doanh nghiệp](#create-a-business): từ đó trở đi mọi thứ đều giống nhau.

## Tải về và cài đặt

1. Truy cập [www.manager.io/download](https://www.manager.io/download/).
2. Tải tệp dành cho máy tính của bạn và mở tệp đó.

| Hệ điều hành | Yêu cầu | Tệp |
|---|---|---|
| Windows | Windows 10 (64-bit) trở lên | `Manager-x64.appx` |
| macOS | macOS 12 trở lên | `Manager-arm64.dmg` cho Apple Silicon, `Manager-x64.dmg` cho Intel |
| Linux | Ubuntu 20.04, Fedora 38 trở lên (64-bit) | `Manager-x86_64.AppImage` |

Bạn không cần tài khoản, khóa bản quyền hay kết nối internet để sử dụng.

## Tạo một doanh nghiệp

Khi Manager mở ra, bạn thấy màn hình `Businesses`. Màn hình này liệt kê mọi doanh nghiệp bạn quản lý trong Manager. Lần đầu tiên, danh sách còn trống.

1. Bấm `Add Business`, rồi `Create New Business`.
2. Gõ tên vào ô `Business Name`.
3. Bấm `Create New Business`.

Manager mở doanh nghiệp mới. Doanh nghiệp có bốn thẻ xếp dọc bên trái: `Summary`, `Journal Entries`, `Reports` và `Settings`.

::: tip Một doanh nghiệp hay nhiều doanh nghiệp?
Một “doanh nghiệp” trong Manager là một bộ sổ sách kế toán. Nếu bạn điều hành hai pháp nhân riêng biệt, hãy tạo hai doanh nghiệp. Nếu bạn điều hành một pháp nhân có nhiều chi nhánh hoặc nhiều hoạt động, hãy tạo một doanh nghiệp và dùng [bộ phận](/accountants/divisions-and-projects/).
:::

## Nhập thông tin doanh nghiệp

1. Vào thẻ `Settings`.
2. Bấm `Business Details`.
3. Nhập tên và địa chỉ. Chúng được in ở đầu hóa đơn và các chứng từ khác của bạn.
4. Để thêm logo, dùng trường `Image`.
5. Bấm `Update`.

`Address` là một ô duy nhất, được in ra đúng như bạn gõ. Hãy ghi vào đó mọi thông tin khách hàng cần biết về bạn: địa chỉ bưu chính, số điện thoại, địa chỉ email. Mã số thuế của doanh nghiệp hoặc số đăng ký kinh doanh cũng có thể ghi ở đó, hoặc ghi trong một [trường tùy chỉnh](/customize/custom-fields/) đặt trên `Business Details`.

::: note Hai tên
Một doanh nghiệp có hai tên. Tên bạn gõ khi tạo doanh nghiệp là tên tệp của nó và là tên hiển thị trên màn hình `Businesses`. `Business Name` trong `Business Details` là tên được in trên hóa đơn và báo cáo. Hai tên này có thể khác nhau: một tên ngắn trong danh sách, tên giao dịch đầy đủ trên chứng từ. Nếu bạn để trống `Business Name`, chứng từ sẽ hiển thị tên thứ nhất.
:::

## Đặt đơn vị tiền tệ và định dạng

Vẫn trong `Settings`:

- `Currencies` → `Base Currency`: nhập mã (ví dụ USD), tên và ký hiệu. Loại tiền tệ mặc định là đồng tiền dùng trong các báo cáo của bạn. Hãy đặt nó trước khi nhập giao dịch.
- `Date & Number Format`: chọn cách hiển thị ngày, giờ và số, và tuần bắt đầu từ thứ mấy trên tờ lịch bạn dùng để chọn ngày. Các định dạng này thuộc về riêng doanh nghiệp này. Doanh nghiệp khác có thể dùng định dạng khác.

Nếu bạn giao dịch bằng nhiều loại tiền tệ, sau này hãy đọc [Đa tiền tệ](/currencies/how-it-works/). Bây giờ bạn chưa cần đến.

## Dữ liệu được lưu ngay trong lúc bạn làm việc

Không có nút Lưu cho cả doanh nghiệp. Mỗi lần bạn bấm `Create` hoặc `Update` trên một biểu mẫu, thay đổi được ghi ngay xuống đĩa.

Mỗi doanh nghiệp là một tệp, đặt theo tên doanh nghiệp với phần mở rộng `.manager`. Trong phiên bản dành cho máy tính để bàn, các tệp này nằm trong thư mục tên là `Manager.io` bên trong thư mục Documents của bạn. Để giữ chúng an toàn, hãy tạo bản sao lưu: xem [Sao lưu và khôi phục](/admin/backup/).

## Tiếp theo

- [Làm quen với giao diện](/start/tour/)
- [Chọn các thẻ của bạn](/start/tabs/)
- [Những giao dịch đầu tiên của bạn](/start/first-transactions/)
- [Thực hành trong một doanh nghiệp thử](/start/practice-business/)
