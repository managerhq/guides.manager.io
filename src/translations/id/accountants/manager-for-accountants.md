---
title: "Manager untuk akuntan"
description: "Apa yang berbeda pada Manager jika Anda sudah memahami pembukuan berpasangan, dan mengapa dirancang demikian. Buku besar, akun pengontrol, akhir tahun, dan lainnya."
sourceHash: "aa8c8382c328"
---
Jika Anda pernah menggunakan perangkat lunak akuntansi lain, sebagian besar Manager akan terasa akrab. Beberapa hal bekerja dengan cara berbeda, masing-masing dengan alasannya. Halaman ini menjelaskan apa saja hal itu dan apa yang Anda peroleh darinya, mengatakan terus terang di mana rancangan ini menyerahkan pekerjaan kepada Anda, dan menautkan ke rinciannya.

## Buku besar diturunkan, bukan disimpan

Manager menyimpan dokumen: penerimaan, pembayaran, faktur, slip gaji, entri jurnal. Manager tidak menyimpan posting buku besar. Buku besar dihasilkan dari dokumen-dokumen itu setiap kali sebuah angka dibutuhkan, sehingga buku besar dan dokumen tidak akan pernah berbeda.

Yang Anda peroleh:

- **Dokumen yang sudah disimpan berada di buku besar.** Tidak ada langkah posting, tidak ada batch, dan tidak ada status belum diposting yang harus dikejar.
- **Anda memperbaiki kesalahan di tempat kesalahan itu dibuat.** Perbaiki faktur lama, akun di balik suatu item persediaan, akun pengontrol seorang pelanggan, atau tarif suatu kode pajak, dan setiap transaksi yang terpengaruh menjadi benar pada tanggal aslinya. Tidak ada jurnal balik dan entri ulang yang harus dijelaskan di kemudian hari.
- **Jejak audit lengkap tanpa jurnal balik.** Layar `History` merekam setiap pembuatan, pembaruan, dan penghapusan beserta nilai sebelum dan sesudahnya.
- **Anda yang menentukan kapan suatu periode bersifat final.** Tetapkan [tanggal penguncian](/accountants/lock-date/) setelah suatu periode dilaporkan, dan tidak ada apa pun pada atau sebelum tanggal itu yang dapat berubah.

## Akhir tahun tidak memerlukan jurnal penutup

Akun laba rugi tidak pernah ditutup ke ekuitas, karena memang tidak perlu. Setiap posting ke akun laba rugi, pada saat yang sama, ikut terhitung dalam `Retained earnings` di neraca. Karena itu, neraca pada tanggal berapa pun menampilkan laba ditahan termasuk hasil usaha sampai tanggal tersebut, dan selalu seimbang.

Laporan laba rugi menjumlahkan akun pendapatan dan beban di antara dua tanggal mana pun, sehingga tahun baru dimulai dari nol karena Anda memilih tanggal yang baru. Tidak ada proses penutupan yang harus dijalankan dan tidak ada yang harus dibuka kembali jika angka tahun sebelumnya perlu dikoreksi. Periode apa pun dapat dilaporkan dengan cara yang sama: tahun buku, tahun kalender, atau dua belas bulan terakhir. Lihat [Akhir tahun](/accountants/year-end/).

## Buku besar pembantu adalah akun pengontrol, secara otomatis

Pelanggan, pemasok, rekening bank, pegawai, item persediaan, aset tetap, investasi, akun modal, dan akun spesial adalah buku besar pembantu. Masing-masing terangkum ke dalam akun pengontrol yang dibuat Manager ketika catatan pertamanya ditambahkan: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, dan seterusnya.

- Anda tidak dapat memposting ke akun pengontrol tanpa menyebutkan subakunnya. Baris ke `Accounts receivable` meminta pelanggannya. Jika subakunnya tidak diisi, jumlahnya masuk ke `Suspense`.
- Buku besar pembantu selalu cocok dengan akun pengontrolnya, karena keduanya adalah data yang sama.
- Anda dapat membuat akun pengontrol tambahan dan menetapkan pelanggan, rekening bank, atau aset tertentu ke akun itu, misalnya untuk menampilkan kartu kredit sebagai kewajiban. Lihat [Akun pengontrol](/accountants/control-accounts/).

## Bagan akun Anda rancang sendiri

Bagan akun hampir tidak memiliki struktur yang tetap. Anda menyusun sendiri tata letak laba rugi dengan kelompok, kelompok bersarang, dan subtotal, sehingga laporan bertahap dengan laba kotor, laba operasi, dan subtotal lain apa pun yang Anda laporkan hanyalah soal penataan. Tidak ada kolom isian “jenis” akun: sifat sebuah akun ditentukan oleh tempat Anda menaruhnya, di sisi neraca di bawah `Assets`, `Liabilities`, atau `Equity`, atau di sisi laba rugi di dalam kelompok pendapatan atau beban. Karena itu, jenis sebuah akun dan tempatnya di laporan tidak mungkin berbeda.

Dengan alasan yang sama, tidak ada templat bagan akun. Usaha baru dimulai dengan beberapa akun saja, dan akun pengontrol muncul seiring fitur digunakan, sehingga bagan akun berisi apa yang dibutuhkan usaha itu, bukan daftar bawaan yang harus dipangkas. Harganya, penyiapan awal adalah pekerjaan yang Anda lakukan secara manual. Lihat [Bagan akun](/accountants/chart-of-accounts/).

Kode akun bersifat opsional.

## Entri yang belum lengkap disimpan dan ditandai, bukan ditolak

Manager menyimpan dokumen yang belum lengkap dan menandainya, alih-alih menolak menyimpannya. Baris tanpa akun, entri jurnal yang tidak seimbang, atau impor bank yang belum dikategorikan memposting jumlah yang belum terjelaskan ke `Suspense`. Pekerjaan tidak pernah hilang hanya karena satu rincian belum ada, pembukuan tetap seimbang, dan semua yang perlu ditangani berada di satu tempat. `Suspense` muncul di tab `Summary` hanya ketika memiliki saldo, sehingga pembukuan yang bersih tidak menampilkannya. Lihat [Akun Sementara](/accountants/suspense/).

## Pembukuan akrual, basis kas sesuai permintaan

Pembukuan selalu diselenggarakan dengan basis akrual. Basis kas adalah opsi pelaporan (`Accounting method`) pada laporan keuangan dan laporan pajak, yang dihitung seketika dengan mengakui setiap faktur secara proporsional terhadap jumlah yang sudah dibayar. Satu pembukuan memberikan kedua sudut pandang. Lihat [Laba bukan kas](/concepts/profit-vs-cash/).

## Pembayaran dialokasikan secara otomatis kecuali Anda menentukan lain

Penerimaan yang diposting ke `Accounts receivable` untuk seorang pelanggan, tanpa faktur yang dipilih, diterapkan ke faktur-faktur pelanggan itu mulai dari yang tanggal jatuh temponya paling awal. Hal yang sama berlaku untuk pemasok. Pilih sebuah faktur di baris itu untuk mengesampingkannya. Lihat [Menerima pembayaran](/sales/getting-paid/).

## Mata uang asing dinilai kembali di laporan, tidak pernah lewat jurnal

Saldo dalam mata uang asing (rekening bank, pelanggan, pemasok, pegawai, akun spesial) disajikan kembali dengan kurs terakhir pada atau sebelum tanggal laporan setiap kali sebuah laporan dijalankan. Selisihnya masuk ke `Foreign exchange gains (losses)`. Karena itu, neraca pada tanggal berapa pun sudah dinilai kembali: tidak ada jurnal revaluasi akhir bulan yang harus diposting dan tidak ada yang harus dibalik pada bulan berikutnya.

Laporan laba rugi menampilkan satu angka untuk selisih kurs, yang terealisasi dan yang belum terealisasi digabung. Totalnya cepat dihitung. Pemisahannya tidak, karena harus menelusuri setiap transaksi mata uang asing dalam periode itu, sehingga pemisahan itu hanya dihitung ketika Anda memintanya, dalam laporan tersendiri. Dengan begitu laporan keuangan tetap cepat, dan pemisahan itu tetap merupakan analisis atas totalnya, bukan posting dalam pembukuan Anda. Lihat [Keuntungan dan kerugian selisih kurs](/currencies/gains-and-losses/).

## Persediaan: perpetual, dan biaya berubah hanya ketika Anda menghendakinya

Persediaan dicatat secara perpetual. Pembelian mendebit `Inventory on hand`. Penjualan memposting biaya pokok penjualan pada tanggal faktur dengan menggunakan biaya per unit yang bertanggal. Biaya per unit diperbarui ketika Anda menjalankan `Inventory Cost Correction`, yang menghitung rata-rata tertimbang bergerak dari riwayat transaksi dan menunjukkan kepada Anda apa yang diusulkannya untuk diubah sebelum ada yang disimpan.

Ini langkah yang disengaja. Jika biaya dihitung ulang secara otomatis, pembelian bertanggal mundur akan diam-diam mengubah biaya pokok penjualan pada bulan-bulan berikutnya, mungkin pada periode yang sudah Anda laporkan. Banyak sistem menghindarinya dengan tidak pernah menghitung ulang biaya setelah ada entri bertanggal mundur, sehingga Anda tidak punya cara untuk membetulkan kesalahan yang nyata. Manager memungkinkan Anda mengoreksi secara retroaktif, tetapi hanya ketika Anda memilih melakukannya dan setelah Anda melihat perubahannya. Karena biaya per unit adalah angka yang disimpan, pembukuan Anda juga tidak bergeser hanya karena versi baru Manager menghitung biaya dengan cara berbeda.

Yang diminta dari Anda: jalankan secara teratur, dan sebelum membuat laporan. Sebelum Anda melakukannya, penjualan barang yang tidak memiliki biaya per unit memposting biaya pokok nol. Lihat [Penetapan biaya persediaan](/inventory/costing/).

Kuantitas dilacak dalam dua dimensi, kepemilikan dan lokasi fisik, sehingga barang yang sudah difakturkan tetapi belum diserahkan dapat terlihat, begitu pula barang yang sudah diserahkan tetapi belum difakturkan.

Kepemilikan mengikuti faktur, bukan perpindahan barang. Faktur penjualan memposting penjualan dan biaya pokok penjualan. Surat jalan tidak memposting apa pun. Karena itu, barang yang sudah Anda serahkan tetapi belum difakturkan tetap berada di `Inventory on hand` dan belum ada pendapatan yang dicatat untuknya. Di sisi pembelian, barang yang sudah Anda terima tetapi belum difakturkan kepada Anda tidak termasuk dalam `Inventory on hand` dan tidak ada utang yang dicatat.

Ini penyederhanaan yang disengaja. Satu dokumen menentukan setiap posting, sehingga surat jalan atau penerimaan barang dapat dimasukkan, diubah, atau ditiadakan tanpa menggeser saldo akun, dan bisnis yang tidak pernah memakainya tetap memiliki pembukuan yang benar.

Yang diminta dari Anda: jika penjualan harus diakui ketika barang keluar, beri faktur tanggal hari itu. `Qty to invoice` dan `Qty awaiting invoice` menunjukkan apa yang sudah berpindah tanpa faktur, sehingga Anda dapat memeriksanya sebelum membuat laporan. Lihat [Kuantitas yang dicatat Manager](/inventory/quantities/).

## Penyusutan dimasukkan, bukan dijadwalkan

Manager tidak menyimpan jadwal penyusutan untuk setiap aset dan tidak memposting penyusutan dengan sendirinya. Anda memasukkan penyusutan setiap periode, sehingga tidak ada yang masuk ke pembukuan tanpa Anda lihat. Sebuah laporan kertas kerja menghitung jumlahnya dengan metode saldo menurun dan dapat membuatkan entrinya untuk Anda; untuk metode lain apa pun, Anda menghitung sendiri jumlahnya lalu memasukkannya. Dengan banyak aset, ini lebih banyak pekerjaan daripada proses terjadwal. Lihat [Aset tetap dan penyusutan](/assets/fixed-assets/).

## Saldo awal tidak memiliki tanggal

Saldo awal dimasukkan di `Settings` → `Starting Balances`. Saldo awal berada sebelum setiap transaksi yang bertanggal dan masing-masing diimbangi ke `Retained earnings`, sehingga tidak ada jurnal pembuka yang harus dibuat seimbang dan Anda dapat memasukkannya satu bagian demi satu bagian, dalam urutan apa pun. Piutang dan utang dimasukkan sebagai faktur-faktur yang belum lunas satu per satu. Lihat [Saldo awal](/accountants/starting-balances/).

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
