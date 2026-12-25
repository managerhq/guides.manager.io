---
title: "Akaun bank dan tunai"
description: "Tambah akaun bank, laci tunai dan kad kredit anda, serta fahami baki yang dipaparkan oleh Manager bagi setiap satunya."
sourceHash: "cf1b30d7cb99"
---
Akaun bank atau tunai dalam Manager ialah mana-mana tempat perniagaan menyimpan wang: akaun semasa, akaun simpanan, laci tunai, tunai runcit, perkhidmatan pembayaran seperti PayPal, atau kad kredit. Manager melayan kesemuanya dengan cara yang sama.

Hidupkan tab `Bank and Cash Accounts` melalui `Customize` jika anda belum berbuat demikian.

## Tambah akaun

1. Buka `Bank and Cash Accounts` dan klik `New Bank or Cash Account`.
2. Isi borang dan klik `Create`.

| Medan | Apa yang perlu diisi |
|---|---|
| `Name` | Nama yang anda gunakan untuk akaun itu, contohnya “Akaun perniagaan ANZ” atau “Laci tunai kedai” |
| `Code` | Kod pendek, jika mahu |
| `Currency` | Hanya dipaparkan jika anda mempunyai mata wang asing. Biarkan kosong untuk mata wang asas anda |
| `Division` | Hanya dipaparkan jika anda menggunakan bahagian |
| `Control account` | Hanya dipaparkan jika anda telah mencipta akaun kawalan tersuai untuk akaun bank. Gunakannya untuk menunjukkan kad kredit sebagai liabiliti: lihat [Akaun kawalan](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Tandakan untuk merekodkan IBAN |
| `Can have pending transactions` | Tandakan bagi akaun yang bayarannya boleh direkodkan sebelum bank memprosesnya. Diterangkan di bawah |
| `Credit limit` | Tandakan untuk merekodkan had overdraf atau had kad |
| `Inactive` | Menyembunyikan akaun yang telah ditutup daripada senarai |

Akaun baharu mempunyai baki sifar. Untuk memasukkan wang yang sudah ada di dalamnya, pergi ke `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Lihat [Baki permulaan](/accountants/starting-balances/).

::: note Tambah hanya akaun milik perniagaan
Jangan tambah akaun bank peribadi atau kad peribadi yang hanya sekali-sekala digunakan untuk perniagaan. Sebaliknya, rekodkan apa yang dibeli dengannya sebagai [tuntutan perbelanjaan](/purchases/expense-claims/).
:::

Apabila anda menambah akaun yang pertama, dua akaun dicipta dalam carta akaun anda: `Cash & cash equivalents`, yang menjumlahkan semua akaun bank dan tunai anda dalam kunci kira-kira, dan `Inter Account Transfers`, yang diterangkan dalam [Pemindahan antara akaun](/banking/transfers/).

## Wang masuk, wang keluar

Tiga tab merekodkan pergerakan dalam akaun bank atau tunai:

| Tab | Apa yang direkodkan |
|---|---|
| `Receipts` | Wang yang diterima |
| `Payments` | Wang yang dibayar |
| `Inter Account Transfers` | Wang yang dipindahkan dari satu akaun anda ke akaun anda yang lain |

Lihat [Resit dan bayaran](/banking/receipts-and-payments/).

## Lajur-lajur

| Lajur | Maksud |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Transaksi yang diimport dan masih memerlukan akaun. Klik angkanya untuk menguruskannya |
| `Cleared balance` | Jumlah transaksi yang telah diproses oleh bank. Angka ini sepatutnya sama dengan penyata bank anda |
| `Pending deposits` | Wang yang telah anda rekodkan sebagai diterima tetapi belum diproses oleh bank |
| `Pending withdrawals` | Bayaran yang telah anda rekodkan tetapi belum diproses oleh bank |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Amaun yang akan ada dalam akaun setelah semuanya selesai diproses. Inilah baki dalam buku anda |
| `Last Bank Reconciliation` | Tarikh penyesuaian bank yang terkini bagi akaun itu |

Gunakan `Edit columns` untuk memilih lajur yang dipaparkan.

## Belum selesai dan dijelaskan

Sesetengah transaksi mengambil masa. Anda menulis cek pada 28 hari bulan dan pembekal memasukkannya ke bank pada 4 hari bulan. Anda menerima bayaran kad pada hari Jumaat dan wangnya sampai ke akaun anda pada hari Isnin.

Jika `Can have pending transactions` ditandakan pada akaun, setiap resit, bayaran dan pemindahan bagi akaun itu mempunyai medan `Cleared`:

| Pilihan | Maksud |
|---|---|
| `On the same date` | Bank memprosesnya pada tarikh transaksi |
| `On a later date` | Masukkan tarikh transaksi itu muncul dalam penyata bank. Biarkan tarikh kosong selagi anda masih menunggu: transaksi itu kemudiannya berstatus `Pending` |

Dalam buku anda, transaksi itu dikira dari tarikhnya sendiri. Untuk pemadanan dengan penyata bank, transaksi itu dikira dari tarikh penjelasannya. Perbezaan inilah yang membolehkan [penyesuaian bank](/banking/reconciliation/) berfungsi.

Bagi laci tunai, biarkan `Can have pending transactions` tidak bertanda. Wang tunai tidak pernah tertangguh. Anda juga boleh membiarkannya tidak bertanda bagi akaun bank yang hanya diisi dengan mengimport penyata: transaksi yang diimport sentiasa dijelaskan pada tarikhnya sendiri.

### Apabila transaksi yang belum selesai dijelaskan

Pada tab `Bank and Cash Accounts`, klik angka di bawah `Pending deposits` atau `Pending withdrawals` bagi akaun itu. Manager menyenaraikan transaksi yang masih menunggu. Klik `Edit` pada transaksi yang telah sampai ke bank dan masukkan tarikh daripada penyata.

## Akaun tunai

Cipta satu akaun tunai bagi setiap tempat anda menyimpan wang tunai fizikal: “Laci tunai kedai”, “Tunai runcit”. Rekodkan jualan tunai sebagai resit ke dalam laci tunai, dan rekodkan kutipan yang dimasukkan ke bank sebagai pemindahan antara akaun dari laci tunai ke akaun bank.

Kira wang tunai dengan kerap dan bandingkan dengan baki dalam Manager. Jika berbeza, rekodkan bayaran (tunai kurang) atau resit (tunai lebih) kepada akaun seperti “Lebihan dan kurangan tunai”.

## Kad kredit

Kad kredit milik perniagaan ialah akaun bank yang berbaki negatif. Belian ialah bayaran daripada kad, maka bakinya menurun. Bayaran balik dan pembayaran bil kad menaikkannya semula.

1. Tambah kad itu sebagai akaun bank. Tandakan `Credit limit` untuk merekodkan had kad.
2. Rekodkan setiap belian sebagai bayaran daripada kad.
3. Rekodkan pembayaran bil kad sebagai pemindahan antara akaun dari akaun bank anda ke kad.

Jika anda sudah berhutang pada kad itu semasa mula menggunakan Manager, masukkan baki permulaannya sebagai amaun negatif.

Anda boleh menunjukkan kad itu dalam kunci kira-kira dengan dua cara. Kedua-duanya betul.

| Tempat kad ditunjukkan | Caranya | Sesuai untuk |
|---|---|---|
| Di dalam `Cash & cash equivalents`, dengan mengurangkannya | Tidak perlu berbuat apa-apa. Ini tetapan lalai | Melihat sepintas lalu baki wang anda selepas kad dibayar |
| Sebagai liabiliti | Cipta akaun kawalan tersuai untuk akaun bank di bawah liabiliti, dengan nama seperti “Kad kredit”, dan pilih akaun itu dalam `Control account` pada kad. Lihat [Akaun kawalan](/accountants/control-accounts/) | Melihat apa yang anda miliki dan apa yang anda hutang secara berasingan. Lebih baik jika anda tidak melangsaikan kad setiap bulan |

Pada tab `Bank and Cash Accounts`, baki kad itu negatif dalam kedua-dua cara. Di bawah liabiliti pada tab `Summary`, baki yang sama ditunjukkan sebagai amaun positif yang terhutang.

## Import penyata tanpa perlu menaip

Jika bank anda membenarkan penyata dimuat turun, anda boleh mengimportnya dan mengkategorikan baris-barisnya, tanpa perlu memasukkan setiap resit dan bayaran secara manual. Lihat [Import penyata bank](/banking/import-bank-statements/).
