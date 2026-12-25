---
title: "Divisi dan proyek"
description: "Dua cara melihat laba untuk sebagian dari bisnis. Divisi untuk bagian yang permanen seperti cabang, proyek untuk pekerjaan yang memiliki awal dan akhir."
sourceHash: "bb71ad9292a0"
---
Satu pembukuan tetap dapat menjawab pertanyaan “bagaimana kinerja cabang Sydney?” atau “apakah kita untung dari renovasi Smith?”. Manager memiliki dua alat untuk itu.

| | Divisi | Proyek |
|---|---|---|
| Untuk | Bagian bisnis yang permanen: cabang, departemen, dana, lini produk | Pekerjaan yang memiliki awal dan akhir: kontrak pembangunan, acara, penugasan dari klien |
| Yang dilacak | Pendapatan, beban, serta aset dan kewajiban | Hanya pendapatan dan beban |
| Diatur di | `Settings` → `Divisions` | Tab `Projects` |
| Hasilnya | Laporan laba rugi dan neraca per divisi, berdampingan | Angka laba per proyek |

Anda dapat menggunakan keduanya sekaligus.

## Divisi

### Membuat divisi

`Settings` → `Divisions` → `New Division`. Isi `Name` dan, secara opsional, `Code`.

Ketika sebuah divisi ditutup, sunting divisi itu dan centang `Inactive`. Divisi itu tidak lagi ditawarkan pada transaksi baru dan tetap ada di laporan untuk periode sebelumnya.

### Menandai transaksi

Setelah sebuah divisi dibuat, kolom isian `Division` muncul di dua macam tempat.

**Di baris transaksi**, apabila akun di baris itu adalah akun pendapatan atau beban, akun neraca buatan Anda, atau `Retained earnings`. Anda memilih divisi untuk baris tersebut.

**Di catatan**, untuk hal-hal yang seluruhnya menjadi milik satu divisi. Anda menetapkan divisi satu kali di catatan tersebut dan setiap transaksinya mengikuti:

- rekening bank dan akun kas
- pelanggan dan pemasok
- pegawai
- aset tetap dan aset tak berwujud
- item persediaan
- akun modal dan akun spesial
- pembayar klaim pengeluaran

Catatan tanpa divisi menjadi milik bisnis secara keseluruhan. Saldonya muncul di laporan untuk seluruh bisnis dan tidak muncul di kolom divisi mana pun.

Untuk membagi satu biaya ke beberapa divisi, masukkan biaya itu dalam beberapa baris, satu baris per divisi, masing-masing dengan bagian jumlahnya.

::: tip Menambahkan divisi ke bisnis yang sudah berjalan
Anda tidak perlu memulai dari awal. Buat divisi-divisinya, lalu sunting setiap rekening bank, pelanggan, pemasok, aset, dan catatan lainnya dan pilih divisinya. Transaksi-transaksi sebelumnya akan mengikuti.
:::

### Ketika divisi bertransaksi satu sama lain

Jika rekening bank suatu divisi membayar beban divisi lain, divisi pertama telah meminjamkan uang kepada divisi kedua. Manager menjaga setiap divisi tetap seimbang dengan mencatat selisihnya ke akun bernama `Interdivisional loan`. Akun itu tampil di neraca divisi dan bernilai nol jika dijumlahkan untuk seluruh bisnis.

### Laporan per divisi

Pada `Profit and Loss Statement`, `Balance Sheet`, dan `Trial Balance`, setiap kolom dapat diatur untuk satu divisi. Tambahkan satu kolom per divisi untuk membandingkannya secara berdampingan, dan biarkan `Division` kosong di satu kolom lagi untuk menampilkan seluruh bisnis. Lihat [Laporan keuangan](/reports/financial-statements/).

Kolom sebuah divisi hanya berisi apa yang ditandai dengan divisi itu. Pendapatan dan beban yang tidak ditandai hanya muncul di kolom seluruh bisnis, sehingga jumlah kolom-kolom divisi bisa saja tidak sama dengan kolom tersebut.

`Reports` → `Division Exception Report` menemukan apa yang lupa Anda tandai. Untuk suatu periode, laporan ini mencantumkan akun pendapatan dan beban yang memiliki jumlah tanpa divisi. Klik sebuah jumlah untuk melihat transaksinya, lalu buka setiap transaksi dengan `Edit` untuk menambahkan divisinya. Laporan ini hanya dapat memberi tahu bahwa divisinya belum diisi, bukan bahwa divisi yang dipilih sudah benar.

## Proyek

### Membuat proyek

Aktifkan tab `Projects` melalui `Customize`. Klik `New Project` dan isi `Name`.

### Menandai transaksi

Kolom isian `Project` muncul di baris penerimaan, pembayaran, faktur penjualan dan pembelian, nota kredit dan debit, entri jurnal, klaim pengeluaran, slip gaji, penghapusan persediaan, dan pesanan pembelian. Kolom isian ini ditawarkan apabila baris tersebut berupa pendapatan atau beban. Baris yang hanya memindahkan uang antarakun neraca, seperti pelunasan faktur, tidak ditandai. Pendapatan atau bebannya sudah ditandai pada faktur, dan menandai pembayarannya juga akan membuatnya terhitung dua kali.

Jangan menambahkan akun ke bagan akun Anda untuk sebuah proyek. Proyek akan berakhir, sedangkan akun tetap ada di laporan Anda selamanya.

### Membaca tab Proyek

| Kolom | Arti |
|---|---|
| `Income` | Pendapatan yang ditandai untuk proyek ini |
| `Expenses` | Beban yang ditandai untuk proyek ini |
| `Profit` | Pendapatan dikurangi beban. Klik angkanya untuk melihat laporan laba proyek ini |
| `Purchase Orders` | Pesanan pembelian untuk proyek ini yang belum difakturkan: biaya yang sudah Anda sanggupi |
| `Revised profit` | Laba dikurangi komitmen tersebut |

Ketika sebuah proyek selesai, centang `Inactive` pada proyek itu. Proyek itu menghilang dari daftar dan riwayatnya tetap tersimpan.

## Mana yang sebaiknya saya gunakan?

- Jika suatu saat Anda menginginkan **neraca** untuknya, atau jika bagian itu akan ada selama bisnis berdiri: divisi.
- Jika bagian itu akan berakhir dan Anda hanya ingin tahu apakah hasilnya untung: proyek.
- Jika Anda hanya ingin memberi label, misalnya tenaga penjual mana yang menghasilkan suatu penjualan, gunakan [kolom kustom](/customize/custom-fields/).
