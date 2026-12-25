---
title: "Akaun modal"
description: "Jejaki berapa yang dimasukkan oleh setiap pemilik ke dalam perniagaan, berapa yang dikeluarkan, dan berapa yang diperoleh."
sourceHash: "7187821dab87"
---
Akaun modal merekodkan kepentingan seorang pemilik dalam perniagaan. Gunakannya untuk pemilik tunggal, rakan kongsi, dan ahli perniagaan seumpamanya yang diuruskan oleh pemilik sendiri.

::: owner
Perniagaan dan pemiliknya berasingan dalam buku, walaupun undang-undang menganggap kedua-duanya satu. Apabila anda memindahkan wang anda sendiri ke akaun bank perniagaan, perniagaan tidak memperoleh wang itu: perniagaan berhutang kepada anda. Apabila anda mengeluarkan wang untuk diri sendiri, perniagaan tidak membelanjakannya: perniagaan memulangkan sebahagian daripada kepentingan anda. Akaun modal ialah tempat kedua-duanya direkodkan.
:::

## Persediaan

1. Hidupkan `Capital Accounts` melalui `Customize`.
2. Klik `New Capital Account` dan masukkan nama pemilik. Tambah satu untuk setiap pemilik.

Semua akaun modal dijumlahkan menjadi baris `Capital Accounts` di bawah ekuiti pada kunci kira-kira. Baki setiap akaun terdapat pada tab `Capital Accounts`.

Bilangan yang anda perlukan bergantung pada perniagaan: satu untuk pemilik tunggal, satu untuk setiap rakan kongsi dalam perkongsian, satu untuk setiap benefisiari amanah, satu untuk setiap ahli dana.

Anda boleh menamakan semula baris kunci kira-kira itu, contohnya kepada “Ekuiti pemilik” untuk pemilik tunggal. Sunting akaun itu di bawah `Settings` → `Chart of Accounts`.

Apabila seorang pemilik keluar, akaun modalnya tidak boleh dipadam kerana ada transaksi yang merujuk kepadanya. Sunting akaun itu dan tandakan `Inactive`.

## Rekodkan transaksi pemilik

| Apa yang berlaku | Rekodkan | Baris |
|---|---|---|
| Pemilik memasukkan wang ke dalam perniagaan | Resit | `Capital Accounts` → pemilik itu |
| Pemilik mengeluarkan wang | Bayaran | `Capital Accounts` → pemilik itu |
| Perniagaan membayar bil peribadi pemilik | Bayaran | `Capital Accounts` → pemilik itu |
| Pemilik membayar kos perniagaan dengan wang sendiri | [Tuntutan perbelanjaan](/purchases/expense-claims/) dengan pemilik sebagai `Paid by` | Akaun perbelanjaan |
| Pemilik mengambil stok untuk diri sendiri | [Hapus kira inventori](/inventory/locations-and-write-offs/) | Akaun: `Capital Accounts` → pemilik itu |
| Sesuatu bayaran sebahagiannya peribadi, seperti bil telefon | Bayaran dengan dua baris | Akaun perbelanjaan untuk bahagian perniagaan, `Capital Accounts` → pemilik itu untuk selebihnya |

Tiada satu pun daripada ini merupakan pendapatan atau perbelanjaan, jadi tiada yang mengubah keuntungan.

## Subakaun: melihat apa yang membentuk baki

Baki akaun modal ialah satu angka sahaja. Untuk melihat apa yang membentuknya, gunakan subakaun. Pergi ke `Settings` → `Capital subaccounts` dan cipta, contohnya:

- Dana yang disumbangkan
- Pengeluaran
- Agihan keuntungan

Subakaun yang sama terpakai untuk setiap akaun modal. Apabila anda mencatat ke `Capital Accounts`, anda kemudian memilih pemilik dan subakaun.

`Reports` → `Capital Accounts Summary` menunjukkan baki awal setiap pemilik, pergerakan mengikut subakaun dan baki penutup.

## Keuntungan

Keuntungan tidak ditambah ke akaun modal secara automatik. Keuntungan terkumpul dalam `Retained earnings`.

- **Pemilik tunggal:** anda boleh membiarkannya di situ. Ekuiti ialah `Capital Accounts` ditambah `Retained earnings`, dan kedua-duanya milik anda.
- **Perkongsian:** pada akhir tahun, agihkan keuntungan antara rakan kongsi dengan catatan jurnal. Ini menghalang keuntungan daripada bertimbun dalam `Retained earnings` tahun demi tahun, dan menunjukkan berapa banyak daripadanya kini menjadi milik setiap rakan kongsi.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Perdapatan terkumpul | 60,000.00 | |
| Akaun modal → Rakan kongsi A → Agihan keuntungan | | 36,000.00 |
| Akaun modal → Rakan kongsi B → Agihan keuntungan | | 24,000.00 |

Lihat [Akhir tahun](/accountants/year-end/).

## Gaji pemilik

Di banyak negara, pemilik tunggal atau rakan kongsi tidak boleh menjadi pekerja perniagaannya sendiri, dan wang yang diambilnya ialah ambilan (pengeluaran pemilik), bukan gaji. Rekodkannya ke akaun modalnya. Pengarah syarikat yang berada dalam senarai gaji ialah [pekerja](/payroll/employees/). Tanya akauntan anda yang mana satu terpakai.

## Syarikat

Ekuiti syarikat biasanya terdiri daripada modal saham dan perolehan tertahan (Manager memaparkannya sebagai “Perdapatan terkumpul”), bukan akaun modal. Cipta akaun “Modal saham” di bawah `Equity` dalam carta akaun. Untuk akaun pinjaman pengarah atau pemegang saham, gunakan [akaun khas](/assets/special-accounts/) atau akaun liabiliti.
