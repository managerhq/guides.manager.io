---
title: "Manager untuk akuntan"
description: "Apa yang berbeda pada Manager jika Anda sudah memahami pembukuan berpasangan. Buku besar, akun pengontrol, akhir tahun, dan hal-hal yang akan mengejutkan Anda."
sourceHash: "4dc3ee6ed1d7"
---
Jika Anda pernah menggunakan perangkat lunak akuntansi lain, sebagian besar Manager akan terasa akrab. Beberapa keputusan rancangannya cukup berbeda sehingga layak diketahui sebelum Anda mulai. Halaman ini mendaftar keputusan-keputusan itu dan menautkan ke rinciannya.

## Buku besar diturunkan, bukan disimpan

Manager menyimpan dokumen: penerimaan, pembayaran, faktur, slip gaji, entri jurnal. Manager tidak menyimpan posting buku besar. Buku besar dihasilkan dari dokumen-dokumen itu setiap kali sebuah angka dibutuhkan.

Konsekuensinya:

- **Tidak ada langkah posting, tidak ada batch, tidak ada status belum diposting.** Dokumen yang sudah disimpan sudah berada di buku besar.
- **Penyuntingan memposting ulang riwayat.** Mengubah faktur lama, akun di balik suatu item persediaan, akun pengontrol seorang pelanggan, atau tarif suatu kode pajak akan mengubah buku besar untuk setiap transaksi yang terpengaruh, pada tanggal aslinya.
- **Penghapusan tidak meninggalkan jurnal balik.** Jejak auditnya adalah layar `History`, yang merekam setiap pembuatan, pembaruan, dan penghapusan beserta nilai sebelum dan sesudahnya, bukan rangkaian jurnal balik.
- **Keutuhan periode adalah tanggung jawab Anda.** Gunakan [tanggal penguncian](/accountants/lock-date/) setelah suatu periode dilaporkan.

## Tidak ada penutupan akhir tahun

Akun laba rugi tidak pernah ditutup ke ekuitas. Setiap posting ke akun laba rugi, pada saat yang sama, ikut terhitung dalam `Retained earnings` di neraca. Karena itu, neraca pada tanggal berapa pun menampilkan laba ditahan termasuk hasil usaha sampai tanggal tersebut, dan selalu seimbang.

Laporan laba rugi cukup menjumlahkan akun pendapatan dan beban di antara dua tanggal. Tahun baru dimulai dari nol karena Anda memilih tanggal yang baru. Lihat [Akhir tahun](/accountants/year-end/).

## Buku besar pembantu adalah akun pengontrol, secara otomatis

Pelanggan, pemasok, rekening bank, pegawai, item persediaan, aset tetap, investasi, akun modal, dan akun spesial adalah buku besar pembantu. Masing-masing terangkum ke dalam akun pengontrol yang dibuat Manager ketika catatan pertamanya ditambahkan: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, dan seterusnya.

- Anda tidak dapat memposting ke akun pengontrol tanpa menyebutkan subakunnya. Baris ke `Accounts receivable` meminta pelanggannya. Jika subakunnya tidak diisi, jumlahnya masuk ke `Suspense`.
- Buku besar pembantu selalu cocok dengan akun pengontrolnya, karena keduanya adalah data yang sama.
- Anda dapat membuat akun pengontrol tambahan dan menetapkan pelanggan, rekening bank, atau aset tertentu ke akun itu, misalnya untuk menampilkan kartu kredit sebagai kewajiban. Lihat [Akun pengontrol](/accountants/control-accounts/).

## Bagan akun dimulai hampir kosong

Tidak ada templat bagan akun dan tidak ada kolom isian “jenis” akun. Sifat sebuah akun ditentukan oleh tempat Anda menaruhnya: di sisi neraca di bawah `Assets`, `Liabilities`, atau `Equity`, atau di sisi laba rugi di dalam kelompok pendapatan atau beban. Anda menyusun sendiri tata letak laba rugi dengan kelompok dan subtotal. Lihat [Bagan akun](/accountants/chart-of-accounts/).

Kode akun bersifat opsional.

## Akun Sementara sebagai pengganti pesan galat validasi

Manager lebih memilih menyimpan dokumen yang belum lengkap dan menandainya daripada menolak menyimpannya. Baris tanpa akun, entri jurnal yang tidak seimbang, atau impor bank yang belum dikategorikan memposting jumlah yang belum terjelaskan ke `Suspense`, yang muncul di tab `Summary` hanya ketika memiliki saldo. Lihat [Akun Sementara](/accountants/suspense/).

## Pembukuan akrual, basis kas sesuai permintaan

Pembukuan selalu diselenggarakan dengan basis akrual. Basis kas adalah opsi pelaporan (`Accounting method`) pada laporan keuangan dan laporan pajak, yang dihitung seketika dengan mengakui setiap faktur secara proporsional terhadap jumlah yang sudah dibayar. Satu pembukuan memberikan kedua sudut pandang. Lihat [Laba bukan kas](/concepts/profit-vs-cash/).

## Pembayaran dialokasikan secara otomatis kecuali Anda menentukan lain

Penerimaan yang diposting ke `Accounts receivable` untuk seorang pelanggan, tanpa faktur yang dipilih, diterapkan ke faktur-faktur pelanggan itu mulai dari yang tanggal jatuh temponya paling awal. Hal yang sama berlaku untuk pemasok. Pilih sebuah faktur di baris itu untuk mengesampingkannya. Lihat [Menerima pembayaran](/sales/getting-paid/).

## Mata uang asing dinilai kembali di laporan, tidak pernah lewat jurnal

Saldo dalam mata uang asing (rekening bank, pelanggan, pemasok, pegawai, akun spesial) disajikan kembali dengan kurs terakhir pada atau sebelum tanggal laporan setiap kali sebuah laporan dijalankan. Selisihnya masuk ke `Foreign exchange gains (losses)`. Anda tidak pernah memposting jurnal revaluasi. Jumlah yang terealisasi dan yang belum terealisasi tidak dipisahkan di laporan laba rugi; laporan tersendiri menyajikan bagian yang terealisasi. Lihat [Keuntungan dan kerugian selisih kurs](/currencies/gains-and-losses/).

## Persediaan: perpetual, dengan langkah penghitungan biaya yang Anda jalankan sendiri

Persediaan dicatat secara perpetual. Pembelian mendebit `Inventory on hand`. Penjualan memposting biaya pokok penjualan pada tanggal faktur dengan menggunakan biaya per unit yang bertanggal. Biaya per unit itu tidak dipelihara secara otomatis: Anda menjalankan `Inventory Cost Correction`, yang menghitung rata-rata tertimbang bergerak dari riwayat transaksi dan memperbaruinya. Sebelum Anda melakukannya, penjualan barang yang tidak memiliki biaya per unit memposting biaya pokok nol. Lihat [Penetapan biaya persediaan](/inventory/costing/).

Kuantitas dilacak dalam dua dimensi, kepemilikan dan lokasi fisik, sehingga barang yang sudah difakturkan tetapi belum diserahkan dapat terlihat. Lihat [Kuantitas yang dicatat Manager](/inventory/quantities/).

## Penyusutan dimasukkan, bukan dijadwalkan

Tidak ada proses penyusutan otomatis. Sebuah laporan kertas kerja menghitung jumlahnya dengan metode saldo menurun dan dapat membuatkan entrinya untuk Anda; selain itu, Anda memasukkannya berdasarkan jumlah. Lihat [Aset tetap dan penyusutan](/assets/fixed-assets/).

## Saldo awal tidak memiliki tanggal

Saldo awal dimasukkan di `Settings` → `Starting Balances`. Saldo awal berada sebelum setiap transaksi yang bertanggal dan masing-masing diimbangi ke `Retained earnings`, sehingga tidak ada jurnal pembuka yang harus dibuat seimbang. Piutang dan utang dimasukkan sebagai faktur-faktur yang belum lunas satu per satu. Lihat [Saldo awal](/accountants/starting-balances/).

## Bekerja dengan klien

- Klien yang menggunakan edisi desktop dapat mengirimi Anda file cadangan. Anda mengimpornya, mengerjakannya, lalu mengirim kembali sebuah cadangan. Hanya salah satu dari Anda yang boleh memasukkan data pada satu waktu.
- Pada edisi server atau cloud, klien menambahkan Anda sebagai pengguna. Lihat [Pengguna dan izin](/admin/users-and-permissions/).
- Perubahan massal dilakukan dengan menyalin sebuah daftar ke spreadsheet, menyuntingnya, lalu menempelkannya kembali. Lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).

## Rujukan cepat

| Anda ingin | Buka |
|---|---|
| Melihat neraca saldo | `Reports` → `Trial Balance` |
| Melihat buku besar untuk satu akun | Klik saldonya di `Summary`, atau `Reports` → `General Ledger Transactions` |
| Memposting penyesuaian | `Journal Entries` |
| Melihat apa yang diposting sebuah dokumen | [Apa yang diposting setiap transaksi](/reference/postings/) |
| Mengunci suatu periode | `Settings` → `Lock Date` |
| Melihat siapa mengubah apa | `History`, di kanan atas di dalam bisnis |
