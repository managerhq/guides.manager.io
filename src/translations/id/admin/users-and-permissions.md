---
title: "Pengguna dan izin"
description: "Pada edisi server dan edisi cloud, beri setiap orang login sendiri dan tentukan apa yang dapat mereka lihat dan lakukan."
---
Edisi desktop memiliki satu pengguna, yang dapat melakukan segalanya, dan tidak ada login. Tabulasi `Users` di sana hanya memberi tahu Anda bahwa akses multi-pengguna memerlukan edisi server atau edisi cloud.

Pada **edisi server dan edisi cloud**, setiap orang memiliki nama pengguna dan kata sandi sendiri, dan Anda menentukan apa yang boleh dilihat masing-masing.

## Dua peran

| Peran | Dapat |
|---|---|
| `Administrator` | Melihat setiap bisnis. Menambah dan menghapus bisnis. Menambah, mengubah, dan menghapus pengguna |
| `Restricted user` | Hanya melihat bisnis yang Anda tetapkan, dan di dalam tiap bisnis hanya apa yang Anda izinkan |

Jaga agar jumlah administrator tetap sedikit.

Pengguna dengan nama pengguna “administrator” adalah bawaan. Pengguna ini selalu ada dan selalu menjadi administrator. Administrator lain, yang Anda tambahkan sendiri, memiliki wewenang yang sama.

::: warning Administrator melihat setiap bisnis
Jika Anda mengelola pembukuan beberapa klien yang tidak saling berhubungan pada satu server atau akun cloud, jangan jadikan staf klien sebagai administrator: mereka akan melihat klien Anda yang lain. Jadikan penanggung jawab suatu bisnis sebagai `Restricted user`, tetapkan hanya bisnis itu, dan berikan `Full access` ke bisnis tersebut.
:::

## Menambah pengguna

1. Klik `Users` pada bilah atas.
2. Klik `New User`.

| Kolom | Yang diisikan |
|---|---|
| `Name` | Nama orang tersebut |
| `Email address` | Diperlukan untuk pengaturan ulang kata sandi melalui email |
| `Username` | Yang mereka ketik untuk masuk. Disimpan dalam huruf kecil |
| `Password` | Kata sandi pertama mereka. Mereka dapat mengubahnya |
| `Role` | `Administrator` atau `Restricted user` |
| `Businesses` | Untuk pengguna terbatas: bisnis mana saja yang dapat mereka buka |
| `Enforce multi-factor authentication` | Mewajibkan kode dari aplikasi autentikator saat masuk |

3. Klik `Create`.

Pengguna terbatas yang telah diberi sebuah bisnis dapat membukanya, tetapi tidak melihat apa pun di dalamnya sampai Anda mengatur izinnya.

Satu pengguna tidak harus satu orang. Tim yang berbagi tugas dapat berbagi satu login, tetapi `History` kemudian tidak dapat memberi tahu Anda siapa di antara mereka yang membuat suatu perubahan.

## Mengatur izin

Di layar `Users`, klik sebuah bisnis di bawah nama pengguna. Atau, di dalam bisnis, buka `Settings` → `User Permissions`.

Pilih `Access type`:

| Tipe akses | Memberikan |
|---|---|
| `Full access` | Segala sesuatu dalam bisnis itu, termasuk `Backup`, `History`, `Rename`, dan `Customize` |
| `Custom access` | Hanya yang Anda centang |

Dengan `Custom access`, Anda mencentang **tabulasi**, **laporan**, dan **pengaturan** satu per satu. Untuk setiap tabulasi Anda memilih tingkatnya:

| Tingkat | Pengguna dapat |
|---|---|
| `View` | Melihat |
| `View, Create` | Melihat dan menambah |
| `View, Create, Update` | Melihat, menambah, dan mengubah |
| `View, Create, Update, Delete` | Segala sesuatu pada tabulasi itu |

Jika Anda memberikan akses ke `Bank and Cash Accounts`, Anda juga dapat membatasi pengguna pada akun tertentu saja.

### Siapa yang dapat mengatur izin

Administrator, dan setiap pengguna terbatas yang memiliki `Full access` ke bisnis tersebut. Pengguna seperti itu mengelola bisnis sepenuhnya, termasuk izin pengguna lainnya, di bawah `Settings` → `User Permissions`: klik `New User Permissions` dan ketik `Username` orang tersebut dengan tepat. Yang tidak dapat mereka lakukan adalah membuat pengguna atau menetapkan bisnis kepada pengguna. Hanya administrator yang dapat melakukannya.

Izin disimpan di dalam bisnis, berdasarkan nama pengguna. Anda dapat menyiapkannya sebelum pengguna diberi bisnis itu. Izin mulai berlaku ketika administrator menetapkan bisnisnya.

Pengguna dengan `Custom access` tidak dapat membuka `User Permissions`. Jika pengguna dengan akses penuh mengubah aksesnya sendiri menjadi `Custom access`, ia tidak dapat mengubahnya kembali. Administrator yang harus melakukannya.

### Contoh

| Orang | Izin |
|---|---|
| Staf penjualan yang membuat faktur | `Customers`: Tampilkan, Buat, Perbarui. `Sales Invoices` dan `Sales Quotes`: Tampilkan, Buat, Perbarui. Tidak ada yang lain |
| Petugas gudang | `Inventory Items`: Tampilkan. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Tampilkan, Buat |
| Manajer produksi | `Inventory Items`: Tampilkan. `Production Orders`: Tampilkan, Buat |
| Petugas penagihan yang mengejar pembayaran | `Customers` dan `Sales Invoices`: Tampilkan. `Receipts`: Tampilkan, Buat. `Credit Notes` dan `Late Payment Fees`: Tampilkan, Buat, Perbarui. Laporan umur piutang. Tanpa `Summary` |
| Orang yang mengurus data kepegawaian | Hanya `Employees` |
| Staf pembukuan | Sebagian besar tabulasi dengan Tampilkan, Buat, Perbarui, Hapus. Laporan. Tanpa `Settings` → `Lock Date` |
| Akuntan Anda | `Full access` |
| Pemilik yang hanya ingin melihat | `Summary` dan laporan: Tampilkan |

`View, Create` tanpa `Update` cocok untuk catatan yang tidak boleh diubah setelah dimasukkan, seperti penerimaan: orang itu dapat menambahkannya, tetapi harus meminta orang lain untuk mengoreksinya. Tabulasi yang sensitif, seperti `Capital Accounts` dan `Payslips`, dapat diserahkan kepada para pemilik saja.

Orang yang tidak memiliki akses ke suatu tabulasi tidak melihat tabulasi itu. Orang yang tidak memiliki akses ke `Summary` dan laporan tidak dapat melihat laba Anda.

## Memeriksa apa yang dilihat pengguna

Di layar `Users`, `Impersonate` memasukkan Anda sebagai pengguna tersebut, sehingga Anda dapat melihat persis apa yang mereka lihat. Keluar untuk kembali ke akun Anda sendiri.

## Masuk

Pengguna membuka alamat server atau akun cloud Anda, memasukkan nama pengguna, mengeklik `Next`, lalu memasukkan kata sandi dan mengeklik `Login`.

### Autentikasi multi-faktor

Jika `Enforce multi-factor authentication` dicentang, pengguna diperlihatkan kode QR saat masuk berikutnya. Mereka memindainya dengan aplikasi autentikator di ponsel. Sejak saat itu, untuk masuk juga diperlukan kode enam digit dari aplikasi tersebut.

Aktifkan setidaknya untuk para administrator.

### Kata sandi

- Pengguna mengubah kata sandinya sendiri dengan mengeklik namanya pada bilah atas.
- Administrator dapat menetapkan kata sandi baru untuk siapa pun di layar `Users`.
- Pada edisi server, tautan `Forgot password?` muncul di layar masuk jika server telah disiapkan untuk mengirim email. Lihat [Edisi server](/admin/server-edition/).

## Ketika seseorang keluar dari tim

Hapus penggunanya di layar `Users`, atau ubah kata sandinya. Apa yang telah mereka masukkan tetap ada, dan `History` tetap menampilkan nama mereka pada entri tersebut.

## Siapa melakukan apa

`History`, di kanan atas setiap bisnis, mencatat setiap pembuatan, perubahan, dan penghapusan beserta nama pengguna dan waktunya. Lihat [Riwayat, pembaruan, dan pemeliharaan](/admin/history-and-updates/).

## Logo Anda di layar masuk

Di layar `Users`, tombol gambar di samping `New User` memungkinkan Anda mengunggah logo yang ditampilkan di halaman masuk. Berkasnya harus berupa PNG yang lebih kecil dari 1 MB.

Hanya ada satu logo masuk untuk seluruh instalasi. Setiap pengguna dari setiap bisnis melihatnya, sehingga kantor akuntan yang meng-hosting kliennya dapat menampilkan logonya sendiri di sana. Logo ini tidak ada hubungannya dengan logo yang tercetak pada dokumen sebuah bisnis, yang diatur di bawah `Settings` → `Business Details`.

## Pelanggan yang melihat faktur mereka sendiri

Itu fitur yang berbeda: portal pelanggan. Lihat [Pelanggan](/sales/customers/).
