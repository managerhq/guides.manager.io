---
title: "Pelaburan"
description: "Rekodkan saham dan sekuriti lain yang dipegang oleh perniagaan, dan paparkannya pada nilai pasaran."
sourceHash: "7a347889c95d"
---
Tab `Investments` adalah untuk sekuriti yang dimiliki oleh perniagaan: saham, unit dalam dana, bon. Manager menjejak kuantiti setiap satunya dan memaparkannya pada kunci kira-kira mengikut nilai pasaran.

Tab ini bukan untuk simpanan tetap atau akaun simpanan, yang merupakan [akaun bank](/banking/bank-accounts/), atau untuk peralatan perniagaan itu sendiri, yang merupakan [aset tetap](/assets/fixed-assets/).

## Persediaan

1. Hidupkan `Investments` melalui `Customize`.
2. Klik `New Investment`. Masukkan `Name` dan, jika mahu, `Code`, seperti simbol saham.

Dua akaun muncul: `Investments` (aset) dan `Investment gains (losses)` (pendapatan).

## Beli

Rekodkan bayaran.

1. Hidupkan lajur kuantiti: tandakan `Column` → `Qty`.
2. Pada baris, pilih akaun `Investments` kemudian pelaburan itu.
3. Masukkan `Qty` yang dibeli dan harganya.

## Jual

Rekodkan resit dengan cara yang sama: akaun `Investments`, pelaburan itu, `Qty` yang dijual dan harganya. Masukkan kuantiti sebagai nombor positif. Bayaran menambah unit kepada pegangan anda dan resit mengeluarkannya.

## Yuran broker dan yuran lain

Yuran atas jualan mengurangkan wang yang anda terima. Tambahkannya pada resit sebagai baris kedua, ke akaun perbelanjaan seperti “Yuran broker”, dengan amaun **negatif**.

::: example
Anda menjual 10 saham pada harga 75.00 dan broker mengambil 15.00. Resit itu mempunyai satu baris 10 saham pada harga 75.00 ke `Investments`, dan satu baris −15.00 ke “Yuran broker”. Jumlahnya, 735.00, ialah wang yang masuk ke akaun bank anda.
:::

Yuran atas belian ialah baris kedua yang positif pada bayaran. Sama ada yuran itu pergi ke akaun perbelanjaan atau ditambah kepada kos pelaburan, dengan mencatatnya ke `Investments` → pelaburan itu, bergantung pada peraturan cukai dan perakaunan anda. Tanya akauntan anda.

## Harga pasaran

Pergi ke `Settings` → `Investment Market Prices` dan klik `New Investment Market Price`. Masukkan `Date`, `Investment` dan harga seunit. Jika harga itu disebut dalam mata wang asing, pilih mata wang tersebut.

Tambah harga setiap kali anda mahu penilaian itu dikemas kini: pada setiap akhir bulan atau akhir tahun, misalnya.

## Cara pelaburan dinilai

Kunci kira-kira menunjukkan setiap pelaburan pada **kuantiti × harga pasaran terkini** pada atau sebelum tarikh laporan.

Perbezaan antara nilai itu dengan jumlah yang anda bayar pergi ke `Investment gains (losses)` pada penyata untung rugi. Seperti mata wang asing, Manager mengiranya setiap kali laporan dijana. Anda tidak perlu mencatat penilaian semula.

Tab `Investments` menunjukkan `Qty`, `Market price` dan `Market value` bagi setiap pelaburan.

::: example
Anda membeli 100 saham pada harga 20.00: kos 2,000. Pada akhir tahun, harga pasaran ialah 23.00.

- Kunci kira-kira: `Investments` 2,300.
- Untung rugi: `Investment gains (losses)` 300.

Tahun berikutnya anda menjual kesemua 100 pada harga 22.00 dan menerima 2,200. Tahun itu menunjukkan kerugian 100. Sepanjang dua tahun itu keuntungannya 200, iaitu jumlah yang benar-benar anda peroleh.
:::

`Reports` → `Realized investment gains (losses)` menunjukkan bahagian keuntungan yang datang daripada jualan sebenar.

Selagi belum ada harga pasaran bertarikh pada atau sebelum tarikh laporan bagi sesuatu pelaburan, pelaburan itu dibawa pada jumlah yang anda bayar untuknya.

## Dividen dan faedah

Rekodkan resit ke akaun pendapatan seperti “Pendapatan dividen”. Resit itu tidak mengubah kuantiti atau nilai pelaburan.
