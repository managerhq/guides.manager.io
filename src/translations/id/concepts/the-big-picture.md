---
title: "Akuntansi dalam sepuluh menit"
navTitle: "Akuntansi dalam sepuluh menit"
description: "Seluruh gagasan pembukuan dalam satu halaman, bagi yang belum pernah mempelajarinya. Dilengkapi toko roti kecil yang dapat Anda jalankan sendiri."
sourceHash: "d15c51860822"
---
Anda tidak perlu menjadi akuntan untuk memakai Manager. Namun Anda perlu gambaran kasar tentang arti angka-angka di layar, karena Manager menampilkannya sejak hari pertama. Halaman ini memberi Anda gambaran itu.

## Pertanyaan yang dijawab pembukuan

Pembukuan menjawab dua pertanyaan:

1. **Bagaimana posisi bisnis saat ini?** Apa yang dimilikinya, dan siapa yang berhak atasnya?
2. **Bagaimana kinerjanya selama suatu periode?** Apakah yang dihasilkannya lebih besar daripada yang dihabiskannya?

Setiap pertanyaan mempunyai laporannya sendiri. Yang pertama adalah **neraca**. Yang kedua adalah **laporan laba rugi**. Di Manager keduanya ada di layar pertama yang Anda lihat, yaitu tab `Summary`, berdampingan.

## Lima jenis akun

Semua yang Anda catat dipilah ke dalam **akun**. Akun hanyalah tumpukan yang diberi nama, seperti “uang di bank” atau “sewa”. Setiap akun termasuk dalam salah satu dari lima jenis:

| Jenis | Isinya | Contoh | Laporan |
|---|---|---|---|
| **Aset** | Apa yang dimiliki bisnis | Uang di bank, uang yang masih harus dibayar pelanggan kepada Anda, stok, peralatan | Neraca |
| **Kewajiban** | Apa yang menjadi utang bisnis kepada pihak lain | Tagihan pemasok yang belum dibayar, pinjaman, pajak yang dipungut untuk negara | Neraca |
| **Ekuitas** | Apa yang tersisa bagi pemilik | Uang yang disetor pemilik, ditambah laba yang ditahan di dalam bisnis | Neraca |
| **Pendapatan** | Apa yang dihasilkan bisnis | Penjualan, bunga yang diterima | Laba rugi |
| **Beban** | Apa yang dihabiskan bisnis untuk menghasilkannya | Sewa, gaji, biaya pokok barang yang dijualnya | Laba rugi |

## Satu-satunya aturan

Semua yang dimiliki bisnis pasti berasal dari suatu tempat. Entah dipinjamkan oleh seseorang, disediakan oleh pemilik, atau dihasilkan oleh bisnis itu sendiri. Maka pernyataan ini selalu benar:

**Aset = Kewajiban + Ekuitas**

Kalimat itu disebut persamaan akuntansi. Itulah sebabnya neraca “seimbang”. Persamaan ini bukan sesuatu yang harus Anda usahakan agar benar: jika setiap kejadian dicatat dengan semestinya, persamaan ini tidak mungkin salah.

Laba adalah milik pemilik, jadi **laba merupakan bagian dari ekuitas**. Saat bisnis menghasilkan 100, asetnya bertambah 100 dan ekuitasnya juga. Itulah penghubung antara kedua laporan tersebut.

## Setiap kejadian menyentuh dua akun

Karena persamaan itu harus tetap benar, tidak ada yang dapat berubah di satu tempat saja. Jika uang masuk ke bank, selalu ada sebabnya: pelanggan membayar, pinjaman cair, pemilik menambah dana. Mencatat kedua sisi dari setiap kejadian disebut **pembukuan berpasangan**.

Kedua sisi itu mempunyai nama yang janggal, **debit** dan **kredit**. Untuk sementara, anggap saja “sisi kiri” dan “sisi kanan”. Panduan berikutnya, [Debit dan kredit](/concepts/debits-and-credits/), menjelaskannya dengan semestinya.

## Coba sendiri: jalankan toko roti

Klik kejadian-kejadian di bawah ini dalam urutan apa pun. Perhatikan dua hal: entri yang dicatat, dan dua batang yang panjangnya selalu sama.

Contoh ini dimulai dari yang kecil, dengan lima kejadian. Setelah itu Anda pahami, gunakan tombol “+ Tambah” di bagian atasnya untuk memunculkan kedua laporan, lalu penjualan kredit dan pinjaman, lalu stok.

<div data-widget="ledger"></div>

Hal-hal yang patut dicoba:

Pada versi sederhana:

- Klik `Owner puts in 10,000`. Kas menjadi 10,000 dan tidak ada yang dihasilkan. **Uang yang masuk tidak sama dengan pendapatan.**
- Klik `Buy an oven for 3,000`. Panjang batang tidak berubah. **Membeli sesuatu yang tahan lama bukan beban.** Pembelian itu menukar satu aset dengan aset lain.
- Klik `Sell 400 of bread for cash`, lalu `Pay 600 rent`. Pendapatan membuat sisi pemilik bertambah, beban membuatnya menyusut.

Setelah menambahkan kedua laporan, ulangi klik-klik tadi dan perhatikan di laporan mana setiap kejadian tercatat.

Setelah menambahkan kredit dan pinjaman:

- Klik `Borrow 5,000 from the bank`. Kas naik dan laba tidak. Meminjam juga bukan pendapatan.
- Klik `Invoice a café 1,200 for cakes`. Laba naik walaupun belum ada uang yang masuk. **Anda memperoleh pendapatan saat melakukan penjualan, bukan saat dibayar.**
- Klik `The café pays 1,200`. Kas naik. Laba tidak berubah.
- Klik `Owner takes out 500`. Kas turun. Laba tidak berubah. **Uang yang diambil pemilik bukan beban.**

Setelah menambahkan stok:

- Klik `Buy 800 of flour on credit`. Belum ada beban: tepung itu adalah aset di rak Anda.
- Klik `Invoice a café 1,200 for cakes`. Kali ini penjualan juga memindahkan bahan senilai 500 dari rak menjadi beban, sehingga laba naik 700, bukan 1,200.

::: manager Seperti apa tampilannya di Manager
Anda tidak pernah mengetik entri seperti di atas. Anda mengisi penerimaan, pembayaran, faktur penjualan atau faktur pembelian, dan Manager yang membuat entrinya. `Cash & cash equivalents`, `Accounts receivable` dan `Accounts payable` milik toko roti itu adalah akun yang dibuat Manager untuk Anda. Lihat [Cara Manager mengerjakan pembukuan untuk Anda](/concepts/documents-not-journals/).
:::

## Contoh yang sama dalam bentuk tabel

Jika Anda lebih suka membaca daripada mengklik, berikut satu alur perjalanan toko roti itu selama sebulan.

| Kejadian | Aset | Kewajiban | Ekuitas | Laba sejauh ini |
|---|--:|--:|--:|--:|
| Pemilik menyetor 10,000 | 10,000 | 0 | 10,000 | 0 |
| Meminjam 5,000 dari bank | 15,000 | 5,000 | 10,000 | 0 |
| Membeli oven seharga 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Membeli tepung 800 secara kredit | 15,800 | 5,800 | 10,000 | 0 |
| Menagih kafe 1,200 lewat faktur (biaya pokok kue 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kafe membayar 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Membayar sewa 600 | 15,900 | 5,800 | 10,100 | 100 |

Di setiap baris, aset sama dengan kewajiban ditambah ekuitas.

## Yang perlu diingat

- **Neraca** adalah potret pada satu tanggal. **Laporan laba rugi** adalah film tentang suatu periode.
- Aset = Kewajiban + Ekuitas, selalu.
- Laba adalah pertumbuhan ekuitas yang dihasilkan bisnis itu sendiri.
- Kas dan laba adalah dua hal yang berbeda. [Laba bukan kas](/concepts/profit-vs-cash/) menjelaskan alasannya.
