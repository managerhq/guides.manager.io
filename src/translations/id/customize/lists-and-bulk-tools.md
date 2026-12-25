---
title: "Daftar dan alat massal"
description: "Pilih kolom, tetapkan nilai default untuk catatan baru, ekspor ke spreadsheet, serta buat, ubah, atau hapus banyak catatan sekaligus."
sourceHash: "38eaa623057d"
---
Empat tombol kecil di kanan bawah setiap daftar melakukan banyak pekerjaan: `Edit columns`, `Form Defaults`, `Batch Operations`, dan `Copy to clipboard`.

## Sunting kolom

Setiap daftar dapat menampilkan jauh lebih banyak kolom daripada yang terlihat pada awalnya.

1. Klik `Edit columns`.
2. Centang kolom yang ingin ditampilkan. Seret untuk mengubah urutannya.
3. Klik `Update`.

Kolom kustom ditawarkan sebagai kolom. Begitu pula kolom `Timestamp`, yang menunjukkan kapan setiap catatan terakhir diubah.

Pilihan ini disimpan untuk tab tersebut.

## Mencari

Kotak `Search` menyembunyikan baris yang tidak memuat apa yang Anda ketik. Pencarian dilakukan pada teks di setiap kolom yang ditampilkan: nama, referensi, deskripsi, jumlah. Sebuah baris di bawah daftar memberi tahu berapa baris yang disembunyikan, disertai tautan untuk menghapus pencarian.

Cara pencocokannya:

- Ketik beberapa kata untuk mempersempit hasil. Sebuah baris harus memuat semua kata itu, dalam urutan apa pun: “bob ware” dan “ware bob” sama-sama menemukan “Bob's Hardware”.
- Bagian kata ikut cocok, dan huruf besar atau kecil tidak berpengaruh.
- Angka dan tanggal dicocokkan sebagai teks. “55” menemukan faktur 55, dan juga saldo 1,550.00.
- Tanda petik tidak punya arti khusus. Tidak perlu dipakai.
- Yang dicari adalah seluruh daftar, bukan hanya halaman yang sedang Anda buka.
- Hanya kolom yang ditampilkan yang dicari. Untuk mencari berdasarkan hal lain, tambahkan dulu kolomnya dengan `Edit columns`.
- Total kolom di bagian bawah berubah menjadi total baris yang ditemukan.

::: example
Seorang pelanggan menanyakan sesuatu yang dibelinya pada awal 2015. Pada `Sales Invoices`, cari namanya bersama “2015” untuk melihat faktur-faktur itu saja.
:::

## Mengurutkan

Klik judul kolom untuk mengurutkan daftar menurut kolom tersebut. Klik sekali lagi untuk membalik urutannya.

Pengurutan dan pencarian bekerja bersama: urutkan dulu lalu cari, atau sebaliknya, dan keduanya tetap berlaku. `Copy to clipboard` dan operasi sekaligus memakai daftar sebagaimana telah Anda persempit.

## Berpindah dari satu catatan ke catatan berikutnya

Saat Anda membuka sebuah catatan dengan `View` dari suatu daftar, panah di kanan atas layar tampilan membawa Anda ke catatan pertama, sebelumnya, berikutnya, dan terakhir dalam daftar itu, tanpa perlu kembali ke daftar. Di antara panah-panah itu Anda melihat posisi Anda, misalnya 5 / 51.

Panah mengikuti daftar sebagaimana keadaannya saat Anda tinggalkan, termasuk pencarian dan urutan Anda. Cari seorang pelanggan pada `Sales Invoices`, buka faktur pertama, lalu telusuri faktur pelanggan itu saja satu per satu.

Untuk penyaring yang lebih tepat, gunakan [pencarian lanjutan](/reports/custom-reports/).

## Formulir Default

`Form Defaults` menetapkan isi awal catatan baru pada tab tersebut. Klik tombol itu, isi formulir sebagaimana seharusnya tampilan catatan baru, lalu klik `Update`. `Reset` menghapus nilai default.

Nilai default yang paling berguna:

| Tab | Default |
|---|---|
| `Sales Invoices` | `Automatic reference` dicentang; ketentuan `Due date` yang biasa Anda pakai; catatan kaki berisi rincian pembayaran; `Also acts as delivery note` jika Anda tidak memakai surat jalan |
| `Purchase Invoices` | `Also acts as goods receipt` jika Anda tidak memakai penerimaan barang |
| `Sales Quotes` | `Automatic reference`; jumlah hari `Valid for` |
| `Receipts`, `Payments` | Rekening bank utama Anda |
| Dokumen apa pun | Sebuah `Custom theme`; nilai untuk kolom kustom |

Nilai default hanya memengaruhi catatan baru. Untuk mengubah catatan yang sudah ada, gunakan `Batch Update`.

Yang perlu diketahui:

- `Form Defaults` tersedia pada daftar catatan maupun dokumen: `Customers`, `Suppliers`, `Inventory Items`, dan seterusnya.
- Tanggal tidak dapat dijadikan nilai default. Catatan baru dimulai dengan tanggal hari ini.
- `Clone` dan `Copy to` membawa isi dokumen asal, yang kemudian menggantikan nilai default.

### Nomor referensi

Kolom isian `Reference` pada dokumen menerima teks apa pun: nomor Anda sendiri, nomor cek, nomor faktur pemasok. Sebagai gantinya, centang `Automatic reference` dan Manager akan mengisi nomornya saat Anda mengklik `Create`.

Nomor otomatis adalah satu angka di atas nomor tertinggi yang sudah dipakai pada jenis dokumen itu. Untuk menemukan nomor tertinggi, Manager hanya melihat angka dalam setiap referensi yang ada dan mengabaikan huruf serta tanda baca.

::: warning Awalan dan nomor otomatis tidak cocok digabungkan
Jika faktur terakhir Anda diketik sebagai “INV2018-45”, Manager membacanya sebagai 201845, dan nomor otomatis berikutnya adalah 201846. Gunakan angka polos pada setiap jenis dokumen yang Anda nomori secara otomatis.
:::

Setiap jenis dokumen memiliki urutannya sendiri. Anda dapat menomori faktur penjualan secara otomatis dan tetap mengetik nomor milik pemasok pada faktur pembelian.

Untuk memulai urutan dari nomor tertentu, ketik nomor itu pada dokumen pertama dan centang `Automatic reference` mulai dari dokumen kedua.

## Menyalin ke clipboard

`Copy to clipboard` menyalin daftar sebagaimana ditampilkan, dengan kolom, pencarian, dan pengurutan Anda, sehingga Anda dapat menempelkannya ke spreadsheet. Beginilah cara mengekspor dari Manager. Cara ini berfungsi pada setiap daftar dan setiap laporan.

## Operasi sekaligus

Daftar pilihan `Batch Operations` menawarkan:

| Operasi | Fungsinya |
|---|---|
| `Batch Create` | Membuat banyak catatan dari baris-baris spreadsheet |
| `Batch Update` | Mengubah banyak catatan yang sudah ada dari baris-baris spreadsheet |
| `Batch Recode` | Mengubah satu kolom isian menjadi nilai yang sama pada banyak catatan. Untuk memindahkan baris penerimaan dan pembayaran ke akun lain, lihat `Find & recode` di [Penerimaan dan pembayaran](/banking/receipts-and-payments/) |
| `Batch Delete` | Menghapus catatan yang Anda centang |
| `Batch View` | Menampilkan banyak dokumen dalam satu halaman, untuk dicetak |

::: warning Buat cadangan dulu
Operasi sekaligus mengubah banyak hal dalam satu langkah dan tidak ada satu perintah untuk membatalkannya. Buat [cadangan](/admin/backup/) sebelum menjalankan operasi sekaligus yang besar.
:::

### Buat Sekaligus

Gunakan untuk mengimpor pelanggan, pemasok, item persediaan, faktur saldo awal, atau apa pun yang Anda miliki dalam spreadsheet.

1. Pada tab yang bersangkutan, pilih `Batch Operations` → `Batch Create`.
2. Klik `Copy to clipboard`. Ini menyalin **judul kolom** yang diharapkan Manager.
3. Tempelkan ke spreadsheet. Anda mendapatkan satu judul untuk setiap kolom isian.
4. Isi satu baris untuk setiap catatan. Biarkan kosong kolom yang tidak Anda perlukan.
5. Pilih judul-judul dan baris-baris Anda, salin, lalu tempelkan ke kotak di Manager.
6. Klik `Next`. Manager menampilkan apa yang dipahaminya.
7. Periksa, lalu klik `Batch Create`.

Kiat:

- Jika sebuah kolom merujuk ke catatan lain, misalnya pelanggan pada faktur, Anda dapat mengetik **nama atau kode** catatan tersebut.
- Tidak yakin apa yang diharapkan sebuah kolom? Buat satu catatan secara manual dengan semua kolom isian terisi, lalu buka `Batch Update` dan salin catatan itu keluar. Baris itulah contoh Anda.
- Pertahankan baris judul persis seperti yang diberikan Manager.
- Coba dulu dengan tiga baris.
- Tanggal dan angka harus dalam format yang ditetapkan di `Settings` → `Date & Number Format`.

### Perbaharui Sekaligus

Perjalanan pulang-pergi yang sama, tetapi berangkat dari catatan yang sudah ada.

1. Pilih `Batch Update`. Persempit dulu daftarnya dengan `Search` atau pencarian lanjutan jika Anda hanya menginginkan sebagian catatan.
2. `Copy to clipboard` menyalin catatan beserta semua kolom isiannya, termasuk kolom kunci yang mengidentifikasi setiap catatan.
3. Tempelkan ke spreadsheet dan ubah yang Anda perlukan. **Jangan mengubah atau menghapus kolom kunci**, dan pertahankan semua kolom lain, termasuk yang tidak Anda ubah. Anda boleh menghapus baris yang tidak ingin Anda ubah.
4. Salin semuanya kembali, `Next`, tinjau, `Batch Update`.

Penggunaan yang umum: harga jual baru untuk semua item; akun pengontrol untuk banyak pelanggan; mencentang `Also acts as delivery note` pada semua faktur lama.

`Batch Update` tidak dapat menambahkan catatan, karena baris baru tidak memiliki kunci. Gunakan `Batch Create` untuk itu.

### Pengodean Ulang Sekaligus

Mengisi satu kolom isian dengan satu nilai pada setiap catatan yang Anda pilih. Penggunaan yang umum: memindahkan transaksi dari satu akun ke akun lain saat Anda menggabungkan dua akun.

### Hapus Sekaligus

Centang catatan yang dimaksud lalu konfirmasi. Catatan yang dilindungi oleh [tanggal penguncian](/accountants/lock-date/), dan catatan yang menjadi acuan catatan lain, tidak dapat dihapus.

Penggunaan yang umum: menghapus rekening koran yang terimpor dua kali atau ke rekening yang salah, dan membersihkan data contoh. Gunakan `Search` terlebih dahulu agar hanya baris yang memang ingin Anda hapus yang tercantum.

### Tampilan Sekaligus

Menampilkan dokumen-dokumen yang dipilih secara berurutan dalam satu halaman. Cetak halaman itu untuk mencetak semuanya: faktur sebulan, slip gaji satu periode penggajian, surat jalan hari itu. Untuk mendapatkan satu PDF berisi semuanya, cetak dan pilih printer “Simpan sebagai PDF” di komputer Anda.

::: example
Seorang pelanggan berhenti membayar. Pada `Sales Invoices`, cari namanya, pilih `Batch View`, centang faktur yang sudah lewat jatuh tempo, lalu cetak satu set salinan untuk dikirim bersama surat pengingat Anda.
:::

## Duplikasi dan Salin ke

Pada layar tampilan dokumen:

- `Clone` memulai dokumen baru berjenis sama dengan isi yang sama.
- `Copy to` memulai dokumen berjenis lain dari dokumen itu: penawaran menjadi pesanan, pesanan menjadi faktur, faktur menjadi nota kredit, faktur menjadi penerimaan, dokumen apa pun menjadi transaksi berulang.

Keduanya tidak menyimpan apa pun sampai Anda mengklik `Create`, sehingga Anda dapat mengubah dokumen baru itu terlebih dahulu.

Duplikat menyalin semuanya kecuali referensi. Referensinya dimulai kosong, atau sebagai `Automatic reference` jika itu nilai default formulir Anda, sehingga duplikat tidak pernah mengulang nomor dokumen asal. Periksa tanggalnya sebelum menyimpan.

`Copy to` hanya mencantumkan jenis dokumen yang tabnya diaktifkan. Saat item disalin dari dokumen penjualan ke dokumen pembelian, atau sebaliknya, periksa harga dan akun pada dokumen baru.

Laporan juga memiliki `Clone`. Yang disalin adalah pengaturan laporan, bukan angkanya: duplikasi laporan periode lalu dan ubah tanggalnya.

## Perhitungan dalam kolom isian angka

Kolom isian angka pada formulir, seperti `Qty`, `Unit price`, dan `Amount`, menerima perhitungan sebagai pengganti angka. Ketik `3*12.5`, `1200/12`, atau `(40+25)*2` dan Manager memakai hasilnya. Gunakan `+`, `-`, `*`, `/`, dan tanda kurung, tanpa tanda sama dengan.

Total pada formulir diperbarui selagi Anda mengetik. Jika perhitungannya belum lengkap atau tidak valid, kolom isian itu ditandai sebagai kesalahan sampai Anda memperbaikinya. Hanya hasilnya yang disimpan: saat menyunting catatan itu di kemudian hari, Anda melihat angkanya, bukan perhitungannya.

## Lampiran

Pada layar tampilan dokumen, dan layar tampilan catatan seperti pelanggan, pemasok, dan item persediaan, Anda dapat melampirkan file: tagihan hasil pindaian, kontrak bertanda tangan, foto kuitansi.

- Untuk menambahkannya, klik `New Attachment` di bagian bawah layar tampilan dan pilih file, atau seret file ke area tersebut.
- Klik nama lampiran untuk membukanya. Menghapusnya dari catatan tidak menyentuh file asli di komputer Anda.
- `Attachments` di kanan atas bisnis mencantumkan setiap file terlampir beserta catatan pemiliknya. Gunakan `Edit` di sana untuk mengganti nama file.
- Saat Anda [mengirim dokumen lewat email](/customize/email/), lampirannya dapat ikut dikirim.

File terlampir disimpan terpisah dari data bisnis Anda yang lain. Centang `Attachments` saat membuat [cadangan](/admin/backup/); jika tidak, lampiran tidak ikut dicadangkan.

## Folder

Sebagian file tidak termasuk dalam satu transaksi tertentu: SPT tahun itu, perjanjian sewa, polis asuransi. Folder adalah tempat untuk melampirkannya.

Aktifkan tab `Folders` dengan `Customize`, klik `New Folder`, dan beri `Description`, misalnya “Dokumen pajak 2025”. Lalu buka folder itu dengan `View` dan lampirkan file seperti pada catatan lainnya.

Folder tidak berpengaruh pada akun Anda. Untuk mencatat lebih banyak hal tentang setiap folder, tambahkan [kolom kustom](/customize/custom-fields/) yang ditempatkan pada folder dan tampilkan sebagai kolom.
