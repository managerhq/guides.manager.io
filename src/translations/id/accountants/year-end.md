---
title: "Akhir tahun dan laba ditahan"
description: "Manager tidak memiliki jurnal penutup. Cara kerja laba ditahan, apa yang perlu dilakukan pada akhir tahun buku, dan sebuah daftar periksa."
navTitle: "Akhir tahun"
sourceHash: "44fa56712d7b"
---
Di banyak sistem akuntansi, Anda “menutup tahun”: sebuah proses memindahkan laba tahun itu ke laba ditahan dan mengembalikan akun pendapatan dan beban ke nol. Manager tidak memiliki proses seperti itu, karena tidak memerlukannya.

## Cara kerjanya

Setiap jumlah yang diposting ke akun pendapatan atau beban, pada saat yang sama, juga terhitung dalam `Retained earnings` di neraca.

Jadi:

- **Neraca selalu mencakup laba sampai saat ini.** Pada tanggal berapa pun, `Retained earnings` adalah seluruh laba dan rugi yang pernah dicatat sampai tanggal itu, ditambah apa pun yang diposting langsung ke `Retained earnings`.
- **Laporan laba rugi hanya menjumlahkan suatu rentang tanggal.** Untuk 1 Januari sampai 31 Desember, laporan itu menampilkan tahun tersebut. Tahun baru dimulai dari nol karena Anda meminta tanggal yang berbeda.

::: owner
Bayangkan sebuah mobil. Odometer menunjukkan setiap kilometer yang pernah ditempuh: itulah laba ditahan. Trip meter menunjukkan kilometer sejak terakhir kali Anda memilih untuk mulai menghitung: itulah laporan laba rugi. Memulai tahun baru sama dengan menekan tombol trip meter. Odometernya tidak berubah sama sekali.
:::

Di tab `Summary`, `Net profit (loss)` di sebelah kanan sudah termasuk di dalam `Retained earnings` di sebelah kiri.

## Arti “berganti tahun” di Manager

Hanya satu hal: ubah tanggal yang Anda lihat.

1. Di tab `Summary`, klik `Edit`.
2. Centang `Show balances for specified period`.
3. Atur `From` ke hari pertama tahun buku yang baru.
4. Klik `Update`.

Untuk laporan, buat laporan baru, atau duplikasi laporan tahun lalu dan ubah tanggalnya.

## Melihat laba tahun ini secara terpisah dari tahun-tahun sebelumnya

Neraca menampilkan satu angka `Retained earnings`. Untuk melihat susunannya, gunakan `Reports` → `Statement of Changes in Equity`. Untuk laba ditahan, laporan ini menampilkan saldo pada awal periode, laba atau rugi periode itu, mutasi lainnya, dan saldo pada akhir periode.

## Memindahkan laba kepada pemilik

Apa yang terjadi dengan laba bergantung pada bentuk usahanya. Tidak ada satu pun yang berlangsung otomatis.

| Bentuk usaha | Yang biasanya terjadi | Caranya |
|---|---|---|
| Usaha perseorangan | Laba menjadi milik pemilik. Banyak yang membiarkannya di `Retained earnings`; sebagian memindahkannya ke akun modal pemilik | Entri jurnal: debit `Retained earnings`, kredit `Capital Accounts` → pemilik |
| Persekutuan | Laba dibagi di antara para sekutu sesuai perjanjian | Entri jurnal: debit `Retained earnings`, kredit akun modal setiap sekutu |
| Perseroan | Laba tetap berada di `Retained earnings` sampai dividen diumumkan | Entri jurnal: debit `Retained earnings`, kredit akun “Utang dividen” |

Contoh penerapannya ada di [Entri jurnal](/accountants/journal-entries/).

## Pengaturan yang lebih sederhana untuk usaha perseorangan

Jika Anda satu-satunya pemilik, seluruh laba adalah milik Anda, begitu pula semua yang ada di `Retained earnings`. Dengan demikian, Anda dapat bekerja sama sekali tanpa akun modal dan tanpa pemindahan akhir tahun.

1. Buka `Settings` → `Chart of Accounts`, klik `Edit` di samping `Retained earnings`, dan ganti namanya, misalnya menjadi “Ekuitas pemilik”.
2. Ketika Anda memasukkan uang ke dalam bisnis, catat penerimaannya ke akun itu. Ketika Anda mengambil uang, catat pembayarannya ke akun itu.
3. Beri baris-baris itu deskripsi yang konsisten, seperti “Pengambilan dana” dan “Setoran modal”.

Neraca kemudian hanya memiliki satu baris ekuitas. Untuk melihat berapa banyak yang sudah Anda ambil tahun ini, buat `Statement of Changes in Equity` untuk tahun itu: mutasi pada akun itu dijumlahkan menurut deskripsi, sehingga semua baris yang berdeskripsi “Pengambilan dana” tampil sebagai satu angka di samping laba tahun itu.

Cara ini hanya cocok untuk bisnis dengan satu pemilik. Jika ada sekutu atau pemegang saham, Anda perlu mengetahui bagian setiap orang, dan untuk itulah [akun modal](/assets/capital-accounts/) disediakan.

## Daftar periksa akhir tahun

| Langkah | Panduan |
|---|---|
| Rekonsiliasikan setiap rekening bank dengan rekening korannya per tanggal akhir tahun | [Rekonsiliasi bank](/banking/reconciliation/) |
| Kosongkan `Suspense` dan transaksi bank yang belum dikategorikan | [Akun Sementara](/accountants/suspense/) |
| Tinjau `Aged Receivables`. Hapus piutang yang tidak akan dibayar | [Pelanggan](/sales/customers/) |
| Tinjau `Aged Payables`. Periksa apakah ada faktur pemasok yang belum dimasukkan | [Pemasok](/purchases/suppliers/) |
| Hitung stok. Hapus kekurangannya. Jalankan `Inventory Cost Correction` | [Penetapan biaya persediaan](/inventory/costing/) |
| Masukkan penyusutan tahun itu | [Aset tetap dan penyusutan](/assets/fixed-assets/) |
| Masukkan akrual dan pembayaran di muka | [Entri jurnal](/accountants/journal-entries/) |
| Masukkan kurs untuk tanggal akhir tahun, jika Anda memiliki mata uang asing | [Mengatur mata uang](/currencies/setup/) |
| Cocokkan `Tax payable` dengan SPT Anda | [Laporan pajak](/tax/tax-reports/) |
| Buat laporan laba rugi, neraca, dan neraca saldo | [Laporan keuangan](/reports/financial-statements/) |
| Buat cadangan dan simpan | [Mencadangkan dan memulihkan](/admin/backup/) |
| Atur tanggal penguncian ke tanggal akhir tahun | [Tanggal penguncian](/accountants/lock-date/) |
| Pindahkan periode `Summary` ke tahun yang baru | Di atas |
