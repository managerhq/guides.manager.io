---
title: "Phiên bản máy chủ"
description: "Chạy Manager trên máy tính của chính bạn để cả nhóm có thể dùng nó từ trình duyệt. Cài đặt, tùy chọn và bảo trì."
sourceHash: "6dc7d03bb100"
---
Phiên bản máy chủ là Manager dưới dạng một trang web riêng trên một máy tính do bạn kiểm soát. Mọi người trong nhóm mở nó bằng trình duyệt web và làm việc trong cùng các doanh nghiệp, cùng một lúc.

Nếu bạn không muốn tự vận hành máy chủ, [phiên bản đám mây](https://www.manager.cloud) chính là thứ đó, được lưu trữ sẵn cho bạn.

## Bạn cần gì

- Một máy tính luôn bật trong lúc mọi người cần truy cập: Windows, macOS hoặc Linux.
- Một trình duyệt web trên thiết bị của mỗi người.

Không cần cơ sở dữ liệu hay phần mềm nào khác.

## Cài đặt và khởi động

1. Tải phiên bản máy chủ dành cho hệ thống của bạn từ [www.manager.io](https://www.manager.io/server-edition/) rồi giải nén.
2. Khởi động nó:
   - Windows: bấm đúp `ManagerServer.exe`.
   - macOS hoặc Linux: chạy `./ManagerServer` trong cửa sổ dòng lệnh.
3. Một cửa sổ cho biết máy chủ đang chạy. Hãy để nó mở. Đóng cửa sổ sẽ dừng máy chủ.
4. Trên chính máy tính đó, mở trình duyệt và vào `http://localhost:5000`.

Lần đầu tiên, tên đăng nhập `administrator` được điền sẵn và bạn chọn mật khẩu cho nó.

## Cho người khác kết nối

Những người khác trong mạng của bạn mở `http://`, tiếp theo là tên hoặc địa chỉ của máy tính chạy máy chủ và `:5000`, ví dụ `http://office-pc:5000`.

- Cho phép các kết nối đến cổng đó trong tường lửa của máy tính chạy máy chủ.
- Tạo một người dùng cho mỗi người: xem [Người dùng và phân quyền](/admin/users-and-permissions/).

## Tùy chọn

Khởi động máy chủ kèm các tùy chọn để thay đổi cách nó chạy.

| Tùy chọn | Tác dụng | Ví dụ |
|---|---|---|
| `--urls` | Đặt địa chỉ và cổng mà máy chủ lắng nghe | `--urls http://*:8080` |
| `--path` | Đặt thư mục dữ liệu | `--path /srv/manager-data` |
| `--smtp` | Cho phép người dùng đặt lại mật khẩu đã quên qua email | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Có sẵn một image container.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Dữ liệu nằm ở `/data` bên trong container: hãy đặt nó trên một volume, như ở trên, để nó còn nguyên sau các lần cập nhật. Bên trong container, máy chủ lắng nghe ở cổng 8080.

## Truy cập từ bên ngoài văn phòng

Manager không tự mã hóa kết nối. Trước khi cho phép truy cập nó từ internet, hãy đặt nó sau một reverse proxy cung cấp HTTPS, hoặc truy cập nó qua VPN. Nếu câu vừa rồi không có nghĩa gì với bạn, hãy dùng phiên bản đám mây: làm sai chỗ này sẽ phơi sổ sách kế toán của bạn ra ngoài.

Ngoài ra, hãy bật xác thực đa yếu tố cho mọi người dùng.

## Dữ liệu nằm ở đâu

Trong thư mục dữ liệu, được máy chủ in ra khi khởi động. Theo mặc định, đó là `Manager.io` bên trong thư mục Documents của tài khoản đang chạy máy chủ. Xem [Di chuyển doanh nghiệp](/admin/moving-data/) để biết bên trong có gì.

## Sao lưu

Hãy sao lưu **toàn bộ thư mục dữ liệu** đều đặn: doanh nghiệp, tệp đính kèm và người dùng. Sao chép nó sang một máy khác hoặc lên dịch vụ lưu trữ đám mây. Từng doanh nghiệp cũng có thể được sao lưu từ trình duyệt bằng `Backup`. Xem [Sao lưu và khôi phục](/admin/backup/).

## Cập nhật

1. Sao lưu thư mục dữ liệu.
2. Dừng máy chủ.
3. Thay các tệp chương trình bằng phiên bản mới. Với Docker, kéo image mới về và tạo lại container.
4. Khởi động máy chủ.

Thư mục dữ liệu của bạn tách biệt với chương trình và không bị đụng đến. Các doanh nghiệp được nâng cấp khi mở lần đầu. Sau đó bạn không thể quay lại phiên bản cũ hơn, và đó là lý do bạn sao lưu trước.

## Quên mật khẩu quản trị viên

1. Dừng máy chủ.
2. Trong thư mục dữ liệu, mở thư mục ``Users`` và xóa tệp có tên `administrator`.
3. Khởi động máy chủ. Bạn được yêu cầu tạo mật khẩu quản trị viên mới.

Máy chủ in ra quy trình này mỗi lần khởi động.

## Chuyển từ máy tính để bàn sang máy chủ

Với từng doanh nghiệp: `Backup` trên máy tính để bàn, rồi `Add Business` → `Import Business` trên máy chủ. Xem [Di chuyển doanh nghiệp](/admin/moving-data/).
