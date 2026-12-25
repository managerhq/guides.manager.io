---
title: "Perakaunan dalam sepuluh minit"
navTitle: "Perakaunan dalam sepuluh minit"
description: "Keseluruhan idea simpan kira pada satu halaman, untuk orang yang tidak pernah mempelajarinya. Dengan sebuah kedai roti kecil yang boleh anda jalankan sendiri."
sourceHash: "d15c51860822"
---
Anda tidak perlu menjadi akauntan untuk menggunakan Manager. Namun anda perlu mempunyai gambaran kasar tentang maksud angka-angka pada skrin, kerana Manager menunjukkannya kepada anda sejak hari pertama. Halaman ini memberi anda gambaran itu.

## Soalan yang dijawab oleh simpan kira

Menyimpan buku akaun menjawab dua soalan:

1. **Di manakah kedudukan perniagaan sekarang?** Apa yang dimilikinya, dan siapa yang mempunyai tuntutan ke atasnya?
2. **Bagaimanakah prestasinya sepanjang sesuatu tempoh?** Adakah perolehannya melebihi apa yang telah digunakannya?

Setiap soalan mempunyai laporannya sendiri. Yang pertama ialah **kunci kira-kira**. Yang kedua ialah **penyata untung rugi**. Dalam Manager, kedua-duanya terdapat pada skrin pertama yang anda lihat, iaitu tab `Summary`, bersebelahan.

## Lima jenis akaun

Semua yang anda rekodkan diisih ke dalam **akaun**. Akaun hanyalah satu longgokan yang diberi nama, seperti “wang di bank” atau “sewa”. Setiap akaun tergolong dalam salah satu daripada lima jenis:

| Jenis | Kandungannya | Contoh | Laporan |
|---|---|---|---|
| **Aset** | Apa yang dimiliki oleh perniagaan | Wang di bank, hutang pelanggan kepada anda, stok, peralatan | Kunci kira-kira |
| **Liabiliti** | Apa yang perniagaan berhutang kepada pihak lain | Bil pembekal yang belum dibayar, pinjaman, cukai yang dikutip untuk kerajaan | Kunci kira-kira |
| **Ekuiti** | Apa yang tinggal untuk pemilik | Wang yang dimasukkan oleh pemilik, ditambah untung yang disimpan dalam perniagaan | Kunci kira-kira |
| **Pendapatan** | Apa yang diperoleh oleh perniagaan | Jualan, faedah diterima | Untung rugi |
| **Perbelanjaan** | Apa yang digunakan oleh perniagaan untuk memperoleh pendapatan itu | Sewa, gaji, kos barang yang dijualnya | Untung rugi |

## Satu-satunya peraturan

Semua yang dimiliki oleh perniagaan datang dari suatu tempat. Sama ada seseorang meminjamkannya, atau pemilik menyediakannya, atau perniagaan memperolehnya sendiri. Maka pernyataan ini sentiasa benar:

**Aset = Liabiliti + Ekuiti**

Ayat itu dipanggil persamaan perakaunan. Itulah sebabnya kunci kira-kira “seimbang”. Anda tidak perlu berusaha menjadikannya benar: jika setiap peristiwa direkodkan dengan betul, persamaan itu tidak mungkin salah.

Untung ialah milik pemilik, maka **untung ialah sebahagian daripada ekuiti**. Apabila perniagaan memperoleh 100, asetnya bertambah 100 dan begitu juga ekuiti. Itulah hubungan antara kedua-dua laporan tersebut.

## Setiap peristiwa menyentuh dua akaun

Oleh sebab persamaan itu mesti kekal benar, tiada apa-apa yang boleh berubah di satu tempat sahaja. Jika wang masuk ke bank, pasti ada sebabnya: pelanggan membayar, pinjaman diterima, pemilik menambah dana. Merekodkan kedua-dua belah bagi setiap peristiwa dipanggil **simpan kira catatan bergu**.

Kedua-dua belah itu mempunyai nama yang pelik, iaitu **debit** dan **kredit**. Buat masa ini, anggaplah kedua-duanya sebagai “sebelah kiri” dan “sebelah kanan”. Panduan seterusnya, [Debit dan kredit](/concepts/debits-and-credits/), menerangkannya dengan lebih terperinci.

## Cuba sendiri: jalankan kedai roti

Klik peristiwa di bawah dalam apa-apa urutan. Perhatikan dua perkara: catatan yang direkodkan, dan dua bar yang sentiasa sama panjang.

Contoh ini bermula secara ringkas, dengan lima peristiwa. Setelah anda memahaminya, gunakan butang “+ Tambah” di bahagian atasnya untuk memasukkan dua laporan itu, kemudian jualan secara kredit dan pinjaman, kemudian stok.

<div data-widget="ledger"></div>

Perkara yang patut dicuba:

Dalam versi ringkas:

- Klik `Owner puts in 10,000`. Tunai ialah 10,000 dan tiada apa-apa yang diperoleh. **Wang yang masuk tidak sama dengan pendapatan.**
- Klik `Buy an oven for 3,000`. Panjang bar tidak berubah. **Membeli sesuatu yang tahan lama bukan perbelanjaan.** Pembelian itu menukar satu aset dengan aset yang lain.
- Klik `Sell 400 of bread for cash`, kemudian `Pay 600 rent`. Pendapatan membuat bahagian pemilik bertambah, perbelanjaan membuatnya berkurang.

Selepas menambah dua laporan itu, ulangi klik tersebut dan perhatikan pada laporan mana setiap peristiwa itu muncul.

Selepas menambah kredit dan pinjaman:

- Klik `Borrow 5,000 from the bank`. Tunai bertambah dan untung tidak. Meminjam juga bukan pendapatan.
- Klik `Invoice a café 1,200 for cakes`. Untung meningkat walaupun belum ada wang yang masuk. **Anda memperoleh pendapatan apabila anda membuat jualan, bukan apabila anda dibayar.**
- Klik `The café pays 1,200`. Tunai bertambah. Untung tidak berubah.
- Klik `Owner takes out 500`. Tunai berkurang. Untung tidak berubah. **Wang yang diambil oleh pemilik bukan perbelanjaan.**

Selepas menambah stok:

- Klik `Buy 800 of flour on credit`. Belum ada perbelanjaan: tepung itu ialah aset di rak anda.
- Klik `Invoice a café 1,200 for cakes`. Kali ini jualan itu juga memindahkan bahan bernilai 500 dari rak ke perbelanjaan, maka untung meningkat sebanyak 700, bukan 1,200.

::: manager Bagaimana rupanya dalam Manager
Anda tidak pernah menaip catatan seperti di atas. Anda mengisi resit, bayaran, invois jualan atau invois belian, dan Manager membuat catatannya. `Cash & cash equivalents`, `Accounts receivable` dan `Accounts payable` kedai roti itu ialah akaun yang dicipta oleh Manager untuk anda. Lihat [Cara Manager menyimpan kira untuk anda](/concepts/documents-not-journals/).
:::

## Contoh yang sama dalam jadual

Jika anda lebih suka membaca daripada mengklik, berikut ialah satu laluan sepanjang sebulan kedai roti itu.

| Peristiwa | Aset | Liabiliti | Ekuiti | Untung setakat ini |
|---|--:|--:|--:|--:|
| Pemilik memasukkan 10,000 | 10,000 | 0 | 10,000 | 0 |
| Meminjam 5,000 daripada bank | 15,000 | 5,000 | 10,000 | 0 |
| Membeli ketuhar berharga 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Membeli tepung bernilai 800 secara kredit | 15,800 | 5,800 | 10,000 | 0 |
| Invois 1,200 kepada sebuah kafe (kos kek 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kafe itu membayar 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Membayar sewa 600 | 15,900 | 5,800 | 10,100 | 100 |

Dalam setiap baris, aset sama dengan liabiliti ditambah ekuiti.

## Apa yang perlu diingat

- **Kunci kira-kira** ialah gambar foto pada satu tarikh. **Penyata untung rugi** ialah filem bagi satu tempoh.
- Aset = Liabiliti + Ekuiti, sentiasa.
- Untung ialah pertumbuhan ekuiti yang diperoleh oleh perniagaan itu sendiri.
- Tunai dan untung ialah dua perkara yang berbeza. [Untung bukan tunai](/concepts/profit-vs-cash/) menerangkan sebabnya.
