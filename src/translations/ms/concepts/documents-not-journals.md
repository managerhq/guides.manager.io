---
title: "Cara Manager menyimpan kira untuk anda"
navTitle: "Cara Manager menyimpan kira"
description: "Anda merekodkan apa yang berlaku sebagai resit, bayaran atau invois. Manager menukarnya kepada catatan bergu. Beginilah kedua-duanya berkait."
sourceHash: "1e9c951303ec"
---
Sistem perakaunan lama, dan kebanyakan buku teks, bermula dengan jurnal: anda menulis catatan, kemudian mengeposnya ke lejar. Manager bekerja dengan cara yang sebaliknya. Anda merekodkan **apa yang berlaku**, menggunakan jenis dokumen yang memang sudah ada dalam perniagaan, dan Manager menerbitkan catatannya.

## Anda merekodkan dokumen

| Apa yang berlaku | Apa yang anda masukkan dalam Manager | Tab |
|---|---|---|
| Wang masuk ke akaun bank atau tunai | Resit | `Receipts` |
| Wang keluar dari akaun bank atau tunai | Bayaran | `Payments` |
| Anda memindahkan wang antara akaun anda sendiri | Pemindahan antara akaun | `Inter Account Transfers` |
| Anda mengebil pelanggan yang akan membayar kemudian | Invois jualan | `Sales Invoices` |
| Pembekal mengebil anda dan anda akan membayar kemudian | Invois belian | `Purchase Invoices` |
| Anda memberi pelanggan bayaran balik atau mengurangkan hutangnya | Nota kredit | `Credit Notes` |
| Pembekal mengurangkan hutang anda | Nota debit | `Debit Notes` |
| Seseorang membayar kos perniagaan dengan wang sendiri | Tuntutan perbelanjaan | `Expense Claims` |
| Anda mengira gaji seorang pekerja | Penyata gaji | `Payslips` |
| Apa-apa yang tidak sesuai di tempat lain | Catatan jurnal | `Journal Entries` |

Setiap tab dihidupkan hanya apabila anda memerlukannya. Perniagaan yang menjual secara tunai dan tidak mempunyai stok mungkin hanya menggunakan `Bank and Cash Accounts`, `Receipts` dan `Payments`, dan tiada yang lain. Lihat [Pilih tab anda](/start/tabs/).

## Manager membuat catatannya

Setiap dokumen mempunyai corak yang tetap. Beberapa contoh, setiap satunya untuk amaun 100 tanpa cukai:

**Bayaran sewa daripada akaun bank**

| Akaun | Debit | Kredit |
|---|--:|--:|
| Sewa | 100.00 | |
| Baki & baki setara | | 100.00 |

**Invois jualan untuk perundingan**

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum terima | 100.00 | |
| Pendapatan perundingan | | 100.00 |

**Resit daripada pelanggan itu, yang membayar invois tersebut**

| Akaun | Debit | Kredit |
|---|--:|--:|
| Baki & baki setara | 100.00 | |
| Akaun belum terima | | 100.00 |

Pada dokumen itu, anda hanya memilih “akaun bank yang mana”, “pelanggan yang mana” dan “akaun pendapatan atau perbelanjaan yang mana”. Sebelah yang satu lagi sudah tersirat dalam jenis dokumen itu.

Senarai penuhnya terdapat dalam [Apa yang dipos oleh setiap transaksi](/reference/postings/).

## Lejar sentiasa terkini

Manager tidak menyimpan catatan lejar. Manager mengiranya daripada dokumen anda setiap kali ia memaparkan sesuatu angka. Tiga perkara berguna terhasil daripada ini:

- **Tiada langkah “pos”.** Sesuatu dokumen memberi kesan kepada laporan sebaik sahaja anda menyimpannya.
- **Menyunting membetulkan segala-galanya.** Jika anda mengubah amaun, tarikh atau akaun pada invois lama, setiap laporan mencerminkan perubahan itu. Tiada apa-apa yang perlu dibalikkan dan dimasukkan semula.
- **Memadam benar-benar membuangnya.** Dokumen yang dipadam tidak meninggalkan sebarang kesan dalam akaun.

Kebebasan itulah sebabnya Manager juga mempunyai [tarikh kunci](/accountants/lock-date/): setelah sesuatu tempoh dimuktamadkan, anda menguncinya supaya tiada sesiapa mengubahnya secara tidak sengaja.

## Lihat catatan di sebalik mana-mana angka

Pada tab `Summary`, setiap baki ialah pautan. Klik angka di sebelah `Accounts receivable` dan Manager menunjukkan siapa yang berhutang wang itu. Klik baki seseorang pelanggan dan Manager menyenaraikan invois dan resit yang membentuknya. Klik angka di sebelah sesuatu akaun perbelanjaan dan anda melihat setiap transaksi di dalamnya, dengan lajur `Debit` dan `Credit`.

Apabila sesuatu angka kelihatan salah, beginilah cara mencari sebabnya: klik angka itu, dan teruskan mengklik sehingga anda sampai kepada dokumennya.

## Akaun yang tidak perlu anda cipta

Sesetengah akaun muncul dengan sendirinya apabila anda mula menggunakan sesuatu ciri:

| Apabila anda menambah | Manager menambah akaun |
|---|---|
| Akaun bank atau tunai | `Cash & cash equivalents` |
| Pelanggan | `Accounts receivable` |
| Pembekal | `Accounts payable` |
| Item inventori | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Pekerja | `Employee clearing account` |
| Aset tetap | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Kod cukai | `Tax payable` |

Setiap satunya ialah satu baris pada kunci kira-kira yang menjumlahkan banyak baki yang lebih kecil. `Accounts receivable` ialah jumlah hutang semua pelanggan; amaun bagi setiap pelanggan terdapat pada tab `Customers`. Akauntan memanggil akaun seperti ini **akaun kawalan**. Anda boleh menamakannya semula, dan anda boleh memecahkannya, tetapi anda tidak boleh memadamnya selagi ciri itu digunakan. Maklumat lanjut dalam [Akaun kawalan](/accountants/control-accounts/).

Akaun pendapatan dan perbelanjaan pula terpulang kepada anda untuk mereka bentuknya. Lihat [Carta akaun](/accountants/chart-of-accounts/).

## Apabila Manager tidak tahu di mana hendak meletakkan sesuatu

Jika anda menyimpan sesuatu baris tanpa memilih akaun, amaun itu masuk ke akaun bernama `Suspense`. Akaun ini muncul pada tab `Summary` hanya apabila ada sesuatu di dalamnya. Anggaplah akaun ini sebagai senarai tugasan: klik bakinya, buka setiap transaksi dan pilih akaun yang betul. Set buku akaun yang sudah lengkap tidak mempunyai baki `Suspense`. Lihat [Akaun Tergantung](/accountants/suspense/).
