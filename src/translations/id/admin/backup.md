---
title: "Mencadangkan dan memulihkan"
description: "Buat salinan bisnis yang dapat Anda pulihkan setelah terjadi kesalahan, komputer rusak, atau pencurian. Seberapa sering, di mana menyimpannya, dan cara mendapatkannya kembali."
sourceHash: "2274e2bbb696"
---
Cadangan adalah salinan satu bisnis dalam satu file. Dengan cadangan, Anda dapat memperoleh kembali pembukuan Anda setelah disk rusak, laptop dicuri, atau kesalahan yang tidak dapat dibatalkan. Tanpa cadangan, Anda bisa kehilangan semuanya.

Pada edisi desktop dan edisi server, **cadangan adalah tanggung jawab Anda**. Tidak ada yang membuatkannya untuk Anda.

## Membuat cadangan

1. Buka bisnis.
2. Klik `Backup` di kanan atas.
3. Pilih opsinya:

| Opsi | Fungsinya |
|---|---|
| `Timestamp` | Menambahkan tanggal hari ini ke nama file, misalnya `Northwind (2026-03-31).manager`. Centang opsi ini agar cadangan tidak saling menimpa |
| `Attachments` | Menyertakan file yang Anda lampirkan pada catatan. Cadangan kemudian berupa file `.tar` yang berisi bisnis beserta lampirannya |

4. Simpan filenya.

Satu cadangan memuat satu bisnis. Jika Anda mengelola beberapa bisnis, cadangkan masing-masing.

::: warning Lampiran terpisah
File `.manager` memuat seluruh data akuntansi Anda: transaksi, pengaturan, riwayat, dan log email terkirim. File itu **tidak** memuat file lampiran seperti tagihan hasil pindaian. Jika Anda menggunakan lampiran, centang `Attachments`, karena jika tidak, lampiran tidak ikut dalam cadangan Anda.
:::

## Di mana menyimpan cadangan

Cadangan yang berada di disk yang sama dengan aslinya melindungi Anda dari kesalahan, tetapi tidak dari kehilangan komputer. Simpan salinannya di tempat lain:

- drive eksternal yang Anda cabut setelahnya,
- layanan penyimpanan cloud,
- komputer lain.

Simpan lebih dari satu. Jika ada yang salah tiga minggu lalu dan Anda baru menyadarinya hari ini, cadangan kemarin mengandung masalah yang sama.

## Seberapa sering

Ukurannya sederhana: cadangkan cukup sering sehingga Anda bersedia, dan sanggup, memasukkan ulang semua yang dicatat sejak cadangan terakhir.

| Kegiatan | Cadangkan |
|---|---|
| Pemakaian sehari-hari | Setiap hari Anda memasukkan data, atau setidaknya seminggu sekali |
| Sebelum operasi massal atau impor bank | Setiap kali |
| Sebelum memperbarui Manager | Setiap kali |
| Setelah menyelesaikan satu bulan atau satu tahun | Simpan cadangan itu secara permanen |

Rutinitas sederhana: centang `Timestamp`, lalu cadangkan pada akhir setiap hari kerja ke folder yang disinkronkan oleh layanan penyimpanan cloud Anda.

## Memulihkan cadangan

Memulihkan berarti mengimpor cadangan sebagai sebuah bisnis.

1. Buka layar `Businesses`.
2. Klik `Add Business` → `Import Business`.
3. Pilih file cadangan: file `.manager`, atau file `.tar` jika cadangan itu menyertakan lampiran.
4. Klik `Import Business`.

Impor **tidak pernah menimpa** bisnis yang sudah ada. Jika sudah ada bisnis dengan nama yang sama, bisnis yang diimpor ditambahkan dengan angka di belakang namanya, misalnya “Northwind(1)”. Periksa bahwa itulah yang Anda inginkan, lalu hapus yang lama dan ubah nama yang baru.

Bisnis yang diimpor diberi nama sesuai nama filenya. Karena itu, cadangan yang dibuat dengan `Timestamp` masuk dengan tanggal pada namanya, misalnya “Northwind (2026-03-31)”, sehingga Anda tahu salinan mana yang sedang Anda lihat. Untuk membuang tanggalnya, ubah nama file sebelum Anda mengimpornya, atau gunakan `Rename` setelahnya. Nama yang tercetak pada dokumen Anda tidak terpengaruh: nama itu adalah `Business Name` di bawah `Settings` → `Business Details`.

Buka bisnis yang diimpor dan lihat `Summary` sebelum Anda mengandalkannya. Lalu pastikan hanya satu salinan yang dipakai. Dua bisnis dengan nama yang hampir sama mengundang pencatatan di tempat yang salah.

Berlatihlah memulihkan satu kali, sebelum Anda benar-benar membutuhkannya.

Cadangan yang dibuat oleh versi Manager yang lebih baru tidak dapat dibuka oleh versi yang lebih lama. Perbarui Manager terlebih dahulu.

## Membatalkan tanpa cadangan

Untuk satu kesalahan saja, Anda mungkin sama sekali tidak memerlukan cadangan:

- **Sunting atau hapus** transaksi yang salah. Laporan akan menyesuaikan dengan sendirinya.
- **Riwayat**, di kanan atas bisnis, mencantumkan setiap perubahan beserta siapa yang membuatnya dan kapan, serta menunjukkan seperti apa suatu catatan sebelumnya. Lihat [Riwayat, pembaruan, dan pemeliharaan](/admin/history-and-updates/).
- **Bisnis yang dihapus** tidak benar-benar terhapus. Bisnis itu masuk ke tempat sampah, dan dari sana Anda dapat memulihkannya.

## Menghapus bisnis

Di layar `Businesses`, klik `Remove Business`, pilih bisnisnya, lalu konfirmasikan. Bisnis itu pindah ke tempat sampah.

Klik ikon tempat sampah untuk melihat bisnis yang telah dihapus. Dari sana Anda dapat memilih `Restore Business`. Penghapusan permanen baru dapat dilakukan setelah sebuah bisnis berada di tempat sampah lebih dari 30 hari.

## Edisi cloud

Pada edisi cloud, layanan tersebut menyimpan cadangan untuk Anda. Anda tetap dapat mengunduh cadangan Anda sendiri dengan `Backup`, dan sebaiknya Anda melakukannya setiap akhir tahun.

## Desktop: salinan otomatis di luar lokasi

Edisi desktop menyimpan semua bisnis dalam satu folder data. Jika Anda memindahkan folder itu ke dalam folder yang disinkronkan oleh layanan penyimpanan cloud, setiap perubahan otomatis disalin ke luar komputer Anda: lihat [Memindahkan bisnis](/admin/moving-data/). Ini tambahan yang berguna, bukan pengganti cadangan bertanggal, karena kesalahan pun ikut tersinkron.
