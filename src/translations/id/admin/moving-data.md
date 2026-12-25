---
title: "Memindahkan bisnis, dan di mana data Anda berada"
navTitle: "Memindahkan bisnis"
description: "Di mana Manager menyimpan data Anda, cara memindahkan bisnis ke komputer lain atau edisi lain, dan cara membagikannya kepada akuntan Anda."
---
## Di mana data Anda berada

Setiap bisnis adalah satu berkas berekstensi `.manager`, yang dinamai sesuai nama bisnisnya. Semua edisi memakai format yang sama.

Pada edisi desktop dan edisi server, berkas-berkas itu berada di sebuah **folder data**. Secara default, folder itu bernama `Manager.io` dan terletak di dalam folder Dokumen Anda.

| Di dalam folder data | Isinya |
|---|---|
| ``Businesses`` | Satu berkas `.manager` untuk setiap bisnis |
| ``Blobs``, ``Packs`` | Isi lampiran |
| ``Trash`` | Bisnis yang Anda hapus |
| ``Users`` | Akun pengguna (edisi server) |

Layar `Businesses` mencantumkan berkas `.manager` yang ditemukannya di folder ``Businesses`` setiap kali layar itu dibuka. Tidak ada bagian pembukuan Anda yang disimpan di dalam programnya sendiri.

Instalasi dari versi terdahulu mungkin menyimpan datanya di folder data aplikasi sistem Anda. Manager tetap memakai folder itu jika menemukan bisnis Anda di sana.

### Mengubah folder data (desktop)

Gunakan menu: `File` → `Change Data Folder...`. Pilih foldernya dan mulai ulang Manager. `File` → `Reset Data Folder` mengembalikannya ke folder default.

Mengubah folder tidak memindahkan berkas Anda. Salin sendiri isi folder lama ke folder baru, saat Manager tertutup.

Alasan untuk mengubahnya: menaruh data Anda di drive lain, atau di dalam folder yang disinkronkan oleh layanan penyimpanan cloud.

::: warning Satu komputer pada satu waktu
Menyinkronkan folder data memberi Anda salinan di tempat lain. Itu tidak menjadikan Manager multi-pengguna. Jangan pernah membuka bisnis yang sama di dua komputer sekaligus: Anda akan mendapatkan salinan yang saling bertentangan. Jika beberapa orang perlu bekerja pada waktu yang sama, gunakan edisi server atau edisi cloud.
:::

## Memindahkan bisnis ke komputer lain

1. Di komputer lama: buka bisnis, klik `Backup`, centang `Attachments` jika Anda menggunakannya, lalu simpan berkasnya.
2. Bawa berkas itu ke komputer baru.
3. Di komputer baru: pasang Manager, lalu klik `Add Business` → `Import Business`, dan pilih berkasnya.

Cara ini berlaku antara Windows, macOS, dan Linux.

Manager di komputer baru harus berversi sama atau lebih baru. Jika ragu, pasang dahulu versi terbaru di sana.

## Berpindah antaredisi

Dua langkah yang sama memindahkan bisnis antara edisi desktop, server, dan cloud ke arah mana pun:

1. `Backup` di tempat bisnis itu berada sekarang.
2. `Add Business` → `Import Business` di tempat tujuannya.

| Dari → ke | Catatan |
|---|---|
| Desktop → Cloud atau Server | Setelah itu, tambahkan pengguna untuk tim Anda. Berhentilah memakai salinan desktop, atau hapus salinan itu, agar tidak ada yang memasukkan data di tempat yang salah |
| Cloud atau Server → Desktop | Akun pengguna bukan bagian dari berkas bisnis, dan edisi desktop tidak mengenal login |
| Server → Cloud, atau satu server → server lain | Akun pengguna tidak ikut berpindah: buat lagi. Izin yang ditetapkan untuk setiap nama pengguna tersimpan di dalam bisnis, sehingga berlaku kembali begitu pengguna dengan nama pengguna yang sama diberi bisnis itu |

## Bekerja dengan akuntan Anda

| Pengaturan | Caranya |
|---|---|
| Anda berdua memakai edisi desktop | Kirim cadangan. Akuntan Anda mengimpornya, bekerja, lalu mengirim kembali cadangan, yang kemudian Anda impor. **Hanya salah satu dari Anda yang boleh memasukkan data selama waktu itu**, karena kedua salinan tidak dapat digabungkan |
| Anda memakai cloud atau server | Tambahkan akuntan Anda sebagai pengguna. Anda berdua bekerja di bisnis yang sama, pada waktu yang sama jika mau |
| Akuntan Anda hanya perlu melihat | Kirim cadangan. Akuntan mengimpornya untuk ditinjau, lalu mengirimi Anda daftar perubahan yang perlu dibuat |

Untuk mencari akuntan yang menguasai Manager, lihat direktori di [www.manager.io](https://www.manager.io/accountants/).

## Menyalin bisnis

Untuk mencoba sesuatu yang berisiko, atau untuk memulai bisnis baru dengan penyiapan yang sama seperti bisnis yang sudah ada:

1. Buat cadangan.
2. Impor cadangan itu. Hasilnya masuk sebagai bisnis kedua dengan angka di belakang namanya.
3. Ubah namanya: buka bisnis itu dan klik `Rename` di samping nama di bagian atas.

Di bawah `Extensions` juga ada alat untuk menyalin penyiapan, tanpa transaksi, dari satu bisnis ke bisnis lain.

## Mengubah nama bisnis

Buka bisnis itu dan klik `Rename` di samping namanya. Berkas di disk ikut berganti nama.

Ini hanya mengubah nama dalam daftar `Businesses`. Nama yang tercetak pada faktur dan laporan adalah `Business Name` di bawah `Settings` → `Business Details`, dan di sanalah Anda mengubahnya. Kedua perubahan itu tidak menyentuh data akuntansi Anda maupun cadangan yang telah Anda buat sebelumnya.

## Berkas yang tidak mau terbuka

| Pesan | Artinya | Yang harus dilakukan |
|---|---|---|
| Diperlukan versi yang lebih baru | Berkas terakhir disimpan oleh Manager yang lebih baru daripada yang sedang Anda jalankan | Perbarui Manager |
| Basis data rusak | Berkas rusak, biasanya karena masalah disk atau sinkronisasi yang terputus | Pulihkan cadangan terakhir Anda. Pesan itu juga menjelaskan prosedur pemulihan bagi pengguna teknis |
