---
title: "Tab Ringkasan"
description: "Cara membaca layar pertama setiap bisnis, mengatur periode yang dicakupnya, dan memakainya untuk menemukan masalah."
sourceHash: "8e867a6b164a"
---
`Summary` adalah tab pertama setiap bisnis. Tab ini menampilkan dua laporan keuangan utama Anda secara berdampingan dan selalu mutakhir:

| Kiri: `Balance Sheet` | Kanan: `Profit and Loss Statement` |
|---|---|
| Apa yang dimiliki bisnis dan apa utangnya | Apa yang dihasilkan dan dibelanjakannya |
| `Assets`, `Liabilities`, `Equity` | Pendapatan, beban, `Net profit (loss)` |
| Posisi pada suatu tanggal | Total selama suatu periode |

Akun-akun dan urutannya berasal dari [bagan akun](/accountants/chart-of-accounts/) Anda.

## Cara membacanya

Mulailah dengan lima angka.

| Lihat | Yang ditunjukkannya |
|---|---|
| `Net profit (loss)` | Apakah bisnis untung atau rugi dalam periode itu |
| `Cash & cash equivalents` | Berapa banyak uang yang Anda miliki |
| `Accounts receivable` | Berapa yang masih harus dibayar pelanggan kepada Anda |
| `Accounts payable` | Berapa yang masih harus Anda bayar kepada pemasok |
| Total `Equity` | Yang akan tersisa bagi para pemilik seandainya semuanya dijual dan setiap utang dilunasi sebesar nilai buku |

Dua pemeriksaan bahwa pembukuan Anda beres:

- Aset = Kewajiban + Ekuitas. Di Manager, hal ini selalu benar.
- Tidak ada baris `Suspense`. Jika ada, berarti ada sesuatu yang belum selesai: lihat [Akun Sementara](/accountants/suspense/).

Jika istilah-istilah ini masih baru bagi Anda, baca [Akuntansi dalam sepuluh menit](/concepts/the-big-picture/).

## Setiap angka adalah tautan

Klik saldo mana pun untuk melihat apa saja pembentuknya.

- `Accounts receivable` → daftar pelanggan yang bersaldo → faktur dan pembayaran satu pelanggan → dokumennya.
- Sebuah akun beban → setiap transaksi yang diposting ke akun itu.
- `Retained earnings` → posting pendapatan dan beban di baliknya.

Tombol `Transactions` menampilkan daftar setiap posting di bisnis.

## Mengatur periode

Bisnis baru menampilkan semua yang pernah dimasukkan. Untuk tahun pertama, itu tidak masalah. Setelah itu, sisi laba rugi akan menampilkan jumlah semua tahun sekaligus, jadi Anda perlu mengatur periode.

1. Di tab `Summary`, klik `Edit` di samping judul.
2. Centang `Show balances for specified period`.
3. Isi `From`: hari pertama tahun buku Anda yang sedang berjalan.
4. Biarkan `To` pada hari ini, atau pilih suatu tanggal. Dengan hari ini, layar selalu mutakhir, dan transaksi bertanggal di masa depan tidak disertakan sampai harinya tiba.
5. Klik `Update`.

Neraca kemudian ditampilkan per tanggal `To`, dan laporan laba rugi mencakup `From` sampai `To`.

Pada awal setiap tahun buku, kembalilah ke sini dan majukan tanggal `From`. Hanya itulah yang diperlukan untuk memulai tahun baru di Manager: lihat [Akhir tahun](/accountants/year-end/).

::: tip Pindah dari sistem lain?
Jika Anda memasukkan faktur lama yang belum dibayar dengan tanggal sebelum tanggal mulai Anda, aturlah periode sekarang juga. Jika tidak, pendapatan dari faktur-faktur lama itu ikut terhitung dalam laba yang ditampilkan.
:::

## Opsi lain di formulir Sunting

| Opsi | Fungsinya |
|---|---|
| `Show balances on cash basis` | Mengabaikan faktur yang belum dibayar, sehingga pendapatan dan beban dihitung ketika dibayar. Hanya untuk tampilan. Lihat [Laba bukan kas](/concepts/profit-vs-cash/) |
| `Show account codes` | Menampilkan kode setiap akun di samping namanya |
| `Exclude zero balances` | Menyembunyikan akun yang kosong |
| `Groups to collapse` | Menampilkan kelompok yang dipilih masing-masing sebagai satu baris, agar layar lebih ringkas |

## Laba ditahan dan laba bersih

`Retained earnings` di sebelah kiri sudah mencakup `Net profit (loss)` yang ditampilkan di sebelah kanan. Laba adalah milik para pemilik, sehingga menjadi bagian dari ekuitas sejak saat dihasilkan. Di Manager tidak ada langkah yang “memindahkan” laba itu pada akhir tahun.

## Ringkasan bukan laporan untuk dikirim

Ringkasan adalah layar kerja. Untuk laporan yang akan dicetak, dikirim lewat email, atau diserahkan ke bank, gunakan tab `Reports`: lihat [Laporan keuangan](/reports/financial-statements/).

## Menyembunyikan angka

Dua ikon kecil di dekat bagian atas area kerja berguna ketika ada orang yang ikut melihat layar Anda dari belakang atau ketika Anda sedang membagikan layar: yang satu menciutkan daftar tab, yang lain menyamarkan angka-angka keuangan.
