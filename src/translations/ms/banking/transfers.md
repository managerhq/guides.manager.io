---
title: "Pemindahan antara akaun"
description: "Pindahkan wang antara akaun bank dan tunai anda sendiri tanpa ia kelihatan seperti pendapatan atau perbelanjaan."
sourceHash: "5e8de1d3eefe"
---
Memindahkan wang dari satu akaun anda ke akaun anda yang lain tidak menjadikan perniagaan lebih kaya atau lebih miskin. Pemindahan itu tidak boleh muncul sebagai pendapatan dalam satu akaun dan perbelanjaan dalam akaun yang satu lagi. Manager mempunyai dokumen untuknya: pemindahan antara akaun.

Pemindahan yang lazim:

- Memasukkan wang tunai dari laci tunai ke bank
- Menambah tunai runcit
- Memindahkan wang ke akaun simpanan
- Menjelaskan baki kad kredit
- Memindahkan dana antara akaun mata wang asing dan akaun utama anda

## Rekodkan pemindahan

Hidupkan `Inter Account Transfers` melalui `Customize`. Buka tab itu dan klik `New Inter Account Transfer`.

| Medan | Apa yang perlu diisi |
|---|---|
| `Date` | Hari wang itu dipindahkan |
| `Reference` | Pilihan |
| `Description` | Pilihan |
| `Paid from` | Akaun asal wang itu |
| `Amount` | Berapa banyak |
| `Received in` | Akaun yang menerima wang itu |

Jika salah satu akaun boleh mempunyai transaksi yang belum selesai, setiap pihak mempunyai medan `Cleared` sendiri, kerana wang itu mungkin keluar dari satu bank pada hari Isnin dan sampai ke bank yang satu lagi pada hari Rabu.

Klik `Create`. Satu akaun berkurang dan yang satu lagi bertambah dengan amaun yang sama.

Pemindahan tidak muncul pada tab `Receipts` atau `Payments`. Anda melihatnya pada tab `Inter Account Transfers` dan dalam transaksi setiap satu daripada dua akaun itu.

Merekodkan pemindahan tidak menggerakkan apa-apa wang. Anda masih perlu membuat pemindahan itu di bank, atau membawa wang tunai itu sendiri.

## Pemindahan antara mata wang

Jika kedua-dua akaun menggunakan mata wang yang berbeza, satu lagi medan `Amount` muncul di sebelah `Received in`. Masukkan amaun yang keluar dari akaun pertama dan amaun yang sampai ke akaun kedua. Kadar tukaran yang diberikan oleh bank kepada anda tersirat dalam dua amaun itu.

Jika kedua-dua akaun menggunakan mata wang asing yang berlainan antara satu sama lain, medan `Exchange rate` juga muncul supaya Manager dapat menilai pemindahan itu dalam mata wang asas anda. Lihat [Transaksi mata wang asing](/currencies/transactions/).

## Pemindahan dan penyata bank yang diimport

Apabila anda mengimport penyata bagi kedua-dua akaun, sesuatu pemindahan muncul dua kali: sebagai bayaran dalam penyata satu akaun dan sebagai resit dalam penyata akaun yang satu lagi. Jika anda mengkategorikan satu sebagai perbelanjaan dan satu lagi sebagai pendapatan, kedua-duanya salah.

Kategorikan kedua-duanya ke akaun `Inter Account Transfers` dan, pada setiap satunya, pilih akaun bank yang satu lagi:

| Baris yang diimport | Akaun | Kemudian pilih |
|---|---|---|
| Bayaran 2,000 keluar dari akaun utama | `Inter Account Transfers` | Akaun simpanan |
| Resit 2,000 masuk ke akaun simpanan | `Inter Account Transfers` | Akaun utama |

Kedua-duanya saling membatalkan. `Inter Account Transfers` ialah akaun penjelasan: wang hanya melaluinya dan bakinya sepatutnya berakhir dengan sifar.

Jika anda hanya mengimport penyata bagi salah satu daripada dua akaun itu, rekodkan pemindahan itu secara manual sebagai pemindahan antara akaun dan langkau baris yang diimport, jika tidak akaun yang satu lagi tidak akan menerima bahagiannya.

::: warning Baki pada Pemindahan Antara Akaun
Jika `Inter Account Transfers` menunjukkan baki pada tab `Summary`, satu pihak pemindahan tertinggal: bayaran telah dikategorikan ke situ tetapi resit yang sepadan tidak, atau amaunnya berbeza. Klik baki itu untuk melihat transaksinya dan cari transaksi yang tiada pasangan.
:::

[Peraturan bank](/banking/bank-rules/) boleh melakukannya untuk anda. Contohnya: keterangan mengandungi `TRANSFER TO SAVINGS`, akaun `Inter Account Transfers`.
