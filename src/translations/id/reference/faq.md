---
title: "Pertanyaan dan masalah umum"
navTitle: "Pertanyaan umum"
description: "Jawaban singkat atas pertanyaan yang paling sering diajukan, masing-masing dengan tautan ke panduan lengkapnya."
sourceHash: "2faf14128f93"
---
## Memulai

**Apakah edisi desktop benar-benar gratis?** Ya. Semua fitur tersedia, tanpa batas waktu dan tanpa pendaftaran. Lihat [Apa itu Manager?](/start/what-is-manager/).

**Di mana data saya?** Dalam satu file untuk setiap bisnis, di folder `Manager.io` di dalam folder Dokumen Anda. Lihat [Memindahkan bisnis](/admin/moving-data/).

**Di mana tombol Simpan?** Tidak ada tombol simpan untuk bisnis. Setiap formulir tersimpan ketika Anda mengeklik `Create` atau `Update`.

**Saya hanya melihat empat tab.** Klik `Customize` di bawah daftar tab lalu centang yang Anda perlukan. Lihat [Memilih tab](/start/tabs/).

**Saya tidak menemukan kolom isian yang disebut dalam panduan.** Kolom isian muncul ketika dapat dipakai. `Tax Code` memerlukan adanya kode pajak; `Currency` memerlukan valuta asing; `Division` memerlukan divisi; `Control account` memerlukan akun pengontrol kustom. Kolom isian lainnya tersembunyi di balik kotak centang pada formulir.

**Bisakah dua orang memakai edisi desktop sekaligus?** Tidak. Gunakan edisi server atau cloud. Lihat [Pengguna dan izin](/admin/users-and-permissions/).

## Tab Ringkasan

**Ada akun bernama Akun Sementara.** Ada sesuatu yang belum lengkap. Klik saldonya dan perbaiki setiap transaksi. Lihat [Akun Sementara](/accountants/suspense/).

**Laba terlihat terlalu tinggi.** Periksa secara berurutan: periode Ringkasan mencakup lebih dari satu tahun ([Tab Ringkasan](/reports/summary/)); pinjaman atau uang pemilik dicatat sebagai pendapatan ([Bukan pendapatan, bukan beban](/concepts/not-income-not-expense/)); pembayaran pelanggan dicatat sebagai penjualan padahal fakturnya sudah ada ([Menerima pembayaran](/sales/getting-paid/)); item persediaan tanpa biaya satuan ([Penetapan biaya persediaan](/inventory/costing/)).

**Laba terlihat terlalu rendah.** Peralatan atau stok dicatat sebagai beban; pembayaran kepada pemasok dicatat sebagai beban padahal faktur pembeliannya sudah ada; pembayaran gaji dicatat sebagai beban padahal slip gajinya sudah ada.

**Saldo bank saya benar, tetapi laba tidak sama dengan uang saya di bank.** Keduanya memang hal yang berbeda. Lihat [Laba bukan kas](/concepts/profit-vs-cash/).

**Bagaimana cara memulai tahun buku baru?** Ubah tanggal `From` di tab `Summary`. Tidak ada hal lain yang perlu dilakukan. Lihat [Akhir tahun](/accountants/year-end/).

**Laba ditahan berubah setiap hari.** Akun itu mencakup laba sampai hari ini. Memang begitulah cara kerja Manager. Lihat [Akhir tahun](/accountants/year-end/).

**Ada saldo di Transfer Antar Akun.** Salah satu sisi transfer belum dicatat. Lihat [Transfer antar akun](/banking/transfers/).

## Bank

**Saldo di Manager tidak cocok dengan bank saya.** Bandingkan `Cleared balance`, bukan `Actual balance`, dengan rekening koran, lalu lakukan rekonsiliasi. Lihat [Rekonsiliasi bank](/banking/reconciliation/).

**Saya mengimpor rekening koran dua kali.** Baris yang tanggal dan jumlahnya sama dengan transaksi yang sudah dikliring akan dilewati, jadi biasanya tidak ada yang tercatat ganda. Lihat [Mengimpor rekening koran](/banking/import-bank-statements/).

**Bagaimana cara mencatat kartu kredit?** Sebagai akun bank pada akun pengontrol kewajiban. Lihat [Akun bank dan kas](/banking/bank-accounts/).

**Bagaimana cara mencatat pinjaman?** Uang yang diterima masuk ke akun kewajiban, bukan ke pendapatan. Lihat [Akun spesial](/assets/special-accounts/).

## Penjualan dan pembelian

**Faktur masih tampil belum dibayar setelah saya mencatat pembayarannya.** Penerimaannya kemungkinan dicatat ke akun pendapatan. Seharusnya ke `Accounts receivable` → pelanggan tersebut. Lihat [Menerima pembayaran](/sales/getting-paid/).

**Pelanggan membayar di muka.** Catat penerimaan ke `Accounts receivable` → pelanggan tersebut. Jumlah itu akan diperhitungkan dengan faktur berikutnya. Lihat [Menerima pembayaran](/sales/getting-paid/).

**Bagaimana cara mengembalikan uang pelanggan?** Untuk penjualan yang difakturkan: nota kredit, lalu pembayaran ke `Accounts receivable`. Untuk penjualan tunai yang dicatat sebagai penerimaan: penerimaan negatif. Lihat [Nota kredit dan pengembalian dana](/sales/credit-notes/).

**Bagaimana cara mendapatkan nomor faktur otomatis?** Centang `Automatic reference`, dan atur di `Form Defaults` agar selalu aktif. Lihat [Faktur penjualan](/sales/sales-invoices/).

**Nomor faktur otomatis melompat ke angka yang sangat besar.** Ada faktur sebelumnya yang referensinya memuat huruf atau tanda baca, misalnya “INV2018-45”. Manager hanya membaca angkanya, sehingga referensi itu dihitung sebagai 201845. Ubah referensi tersebut menjadi angka biasa. Lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).

**Bagaimana cara mencantumkan data rekening bank saya di faktur?** Dengan catatan kaki. Lihat [Tema dan catatan kaki](/customize/themes-and-footers/).

**Bisakah saya mengirim file lain bersama faktur yang dikirim lewat email?** Bisa. Lampirkan dahulu file itu pada faktur, lalu centang di layar email. Lihat [Email](/customize/email/).

**Bisakah saya melihat apakah pelanggan sudah membuka email saya?** Tidak. `Emails` menampilkan apa yang dikirim, kepada siapa, dan kapan.

**Bisakah saya memasukkan nama pelanggan ke dalam templat email?** Tidak. Satu-satunya variabel pengganti adalah `{{reference}}`, yaitu nomor dokumen. Lihat [Email](/customize/email/).

**Bagaimana cara menghapuskan piutang tak tertagih?** Lihat [Entri jurnal](/accountants/journal-entries/).

**Bagaimana cara mencatat diskon?** Pada faktur, aktifkan kolom diskon. Jika faktur sudah diterbitkan, terbitkan nota kredit.

## Persediaan

**Kuantitas yang tersedia tidak pernah berubah.** Centang `Also acts as delivery note` pada faktur penjualan dan `Also acts as goods receipt` pada faktur pembelian, atau gunakan surat jalan dan penerimaan barang. Lihat [Kuantitas yang dicatat Manager](/inventory/quantities/).

**Biaya pokok penjualan nol.** Jalankan `Inventory Cost Correction`. Lihat [Penetapan biaya persediaan](/inventory/costing/).

**Ada saldo di Penyelesaian persediaan negatif.** Lihat [Masalah persediaan](/inventory/troubleshooting/).

**Apa beda Kuantitas yang tersedia dan Kuantitas yang dimiliki?** Yang tersedia adalah barang yang secara fisik ada pada Anda. Yang dimiliki adalah barang yang menjadi hak milik Anda. Lihat [Kuantitas yang dicatat Manager](/inventory/quantities/).

## Pajak

**Pajak ditambahkan padahal harga saya sudah termasuk pajak.** Centang `Amounts are tax inclusive` pada faktur. Lihat [Pajak pada transaksi](/tax/tax-on-transactions/).

**Bagaimana cara mencatat pembayaran tagihan pajak saya?** Pembayaran ke `Tax payable`, tanpa kode pajak. Lihat [Laporan pajak](/tax/tax-reports/).

**Tarif pajak berubah.** Buat kode pajak baru. Jangan ubah yang lama. Lihat [Kode pajak](/tax/tax-codes/).

**Sebagian dari suatu beban bersifat pribadi.** Pecah menjadi dua baris: bagian usaha dengan kode pajak, bagian pribadi tanpa kode pajak dan diposting ke pemilik. Lihat [Pajak pada transaksi](/tax/tax-on-transactions/).

**Saya membeli dari luar negeri dan harus memperhitungkan sendiri pajaknya.** Gunakan kode pajak dengan `Reverse charged` dicentang. Lihat [Kode pajak](/tax/tax-codes/).

**Pelanggan membayar lebih sedikit karena memotong pajak.** Catat pemotongan itu pada faktur penjualan, bukan pada penerimaan. Lihat [Potongan pajak penghasilan](/tax/withholding-tax/).

## Penggajian

**Saldo Ayat Silang - Gaji terus bertambah.** Pembayaran gaji kemungkinan masuk ke akun beban. Seharusnya ke `Employee clearing account` → pegawai tersebut. Lihat [Slip gaji](/payroll/payslips/).

**Apakah Manager menghitung pajak atas gaji?** Tidak. Anda sendiri yang memasukkan jumlahnya. Lihat [Slip gaji](/payroll/payslips/).

## Mata uang

**Saldo valuta asing menampilkan laba atau rugi yang sangat besar.** Kursnya belum diisi atau terbalik. Lihat [Keuntungan dan kerugian selisih kurs](/currencies/gains-and-losses/).

**Bagaimana cara membuat faktur dalam mata uang lain?** Atur `Currency` pada pelanggan. Lihat [Mengatur mata uang](/currencies/setup/).

## Data

**Bagaimana cara mencadangkan data?** `Backup`, di kanan atas bisnis. Lihat [Mencadangkan dan memulihkan](/admin/backup/).

**Saya tidak sengaja menghapus sesuatu.** Lihat di `History`. Lihat [Riwayat dan pembaruan](/admin/history-and-updates/).

**Bagaimana cara mengirim pembukuan saya ke akuntan?** Kirim file cadangan, atau tambahkan akuntan Anda sebagai pengguna. Lihat [Memindahkan bisnis](/admin/moving-data/).

**Bisakah saya mengimpor data dari spreadsheet?** Bisa, dengan `Batch Create`. Lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).

**Bisakah saya mengekspor ke spreadsheet?** Bisa: `Copy to clipboard` pada daftar atau laporan apa pun.

**Bisakah saya mengetik hitungan di kolom isian jumlah?** Bisa. Ketik `1200/12` atau `(40+25)*2` dan Manager memakai hasilnya. Lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).

**Pencarian tidak menemukan apa pun, padahal saya tahu catatannya ada.** Pencarian hanya melihat kolom yang ditampilkan. Tambahkan kolomnya dengan `Edit columns`. Lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).


**Manager mengatakan diperlukan versi yang lebih baru.** File tersebut disimpan dengan versi yang lebih baru. Perbarui Manager. Lihat [Riwayat dan pembaruan](/admin/history-and-updates/).

## Masih buntu?

Cari di panduan ini dengan kotak pencarian di bagian atas halaman, atau tanyakan di [forum](https://forum.manager.io).
