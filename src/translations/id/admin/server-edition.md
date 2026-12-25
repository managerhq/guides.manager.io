---
title: "Edisi server"
description: "Jalankan Manager di komputer Anda sendiri agar seluruh tim dapat memakainya dari peramban masing-masing. Pemasangan, opsi, dan perawatan."
sourceHash: "6dc7d03bb100"
---
Edisi server adalah Manager dalam bentuk situs web pribadi di komputer yang Anda kendalikan. Setiap anggota tim membukanya di peramban web dan bekerja di bisnis yang sama pada waktu yang sama.

Jika Anda lebih suka tidak menjalankan server sendiri, [edisi cloud](https://www.manager.cloud) adalah hal yang sama, yang di-hosting untuk Anda.

## Yang Anda perlukan

- Komputer yang tetap menyala selama orang memerlukan akses: Windows, macOS, atau Linux.
- Peramban web di perangkat setiap orang.

Tidak diperlukan basis data atau perangkat lunak lain.

## Memasang dan menjalankan

1. Unduh edisi server untuk sistem Anda dari [www.manager.io](https://www.manager.io/server-edition/) dan ekstrak.
2. Jalankan:
   - Windows: klik dua kali `ManagerServer.exe`.
   - macOS atau Linux: jalankan `./ManagerServer` di terminal.
3. Sebuah jendela menunjukkan bahwa server sedang berjalan. Biarkan terbuka. Menutupnya akan menghentikan server.
4. Di komputer yang sama, buka peramban dan kunjungi `http://localhost:5000`.

Pada kali pertama, nama pengguna `administrator` sudah terisi dan Anda menentukan kata sandinya.

## Mengizinkan orang lain terhubung

Orang lain di jaringan Anda membuka `http://` diikuti nama atau alamat komputer server dan `:5000`, misalnya `http://office-pc:5000`.

- Izinkan koneksi masuk ke port tersebut pada firewall komputer server.
- Buat satu pengguna untuk setiap orang: lihat [Pengguna dan izin](/admin/users-and-permissions/).

## Opsi

Jalankan server dengan opsi untuk mengubah cara kerjanya.

| Opsi | Fungsinya | Contoh |
|---|---|---|
| `--urls` | Menetapkan alamat dan port yang didengarkan | `--urls http://*:8080` |
| `--path` | Menetapkan folder data | `--path /srv/manager-data` |
| `--smtp` | Memungkinkan pengguna mengatur ulang kata sandi yang terlupa melalui email | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Tersedia image kontainer.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Datanya berada di `/data` di dalam kontainer: simpan di sebuah volume, seperti di atas, agar tetap ada setelah pembaruan. Di dalam kontainer, server mendengarkan di port 8080.

## Akses dari luar kantor Anda

Manager tidak mengenkripsi koneksinya sendiri. Sebelum membuatnya dapat dijangkau dari internet, tempatkan di belakang reverse proxy yang menyediakan HTTPS, atau jangkau melalui VPN. Jika kalimat itu tidak berarti apa-apa bagi Anda, gunakan saja edisi cloud: kekeliruan di sini membuat pembukuan Anda terbuka bagi orang lain.

Aktifkan juga autentikasi multi-faktor untuk setiap pengguna.

## Di mana datanya berada

Di folder data, yang lokasinya ditampilkan server saat mulai berjalan. Secara default, folder itu adalah `Manager.io` di dalam folder Dokumen milik akun yang menjalankan server. Lihat [Memindahkan bisnis](/admin/moving-data/) untuk mengetahui isinya.

## Mencadangkan

Cadangkan **seluruh folder data** secara teratur: bisnis, lampiran, dan pengguna. Salin ke mesin lain atau ke penyimpanan cloud. Tiap bisnis juga dapat dicadangkan dari peramban dengan `Backup`. Lihat [Mencadangkan dan memulihkan](/admin/backup/).

## Memperbarui

1. Cadangkan folder data.
2. Hentikan server.
3. Ganti file program dengan versi baru. Dengan Docker, tarik image baru dan buat ulang kontainernya.
4. Jalankan server.

Folder data Anda terpisah dari program dan tidak tersentuh. Bisnis dimutakhirkan saat pertama kali dibuka. Setelah itu Anda tidak dapat kembali ke versi yang lebih lama, dan itulah sebabnya Anda mencadangkan terlebih dahulu.

## Lupa kata sandi administrator

1. Hentikan server.
2. Di folder data, buka folder ``Users`` dan hapus file bernama `administrator`.
3. Jalankan server. Anda diminta membuat kata sandi administrator yang baru.

Server menampilkan prosedur ini setiap kali mulai berjalan.

## Berpindah dari desktop ke server

Untuk setiap bisnis: `Backup` di desktop, lalu `Add Business` → `Import Business` di server. Lihat [Memindahkan bisnis](/admin/moving-data/).
