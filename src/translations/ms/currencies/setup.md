---
title: "Sediakan mata wang"
description: "Tetapkan mata wang asas, tambah mata wang asing dan masukkan kadar tukaran."
sourceHash: "679d68fe80f9"
---
Tetapan mata wang terdapat di `Settings` → `Currencies`. Ada tiga bahagian: `Base Currency`, `Foreign Currencies` dan `Exchange Rates`.

## Mata wang asas

Mata wang yang digunakan dalam buku dan laporan anda. Biasanya mata wang negara tempat anda beroperasi dan membayar cukai.

Buka `Base Currency` dan isi:

| Medan | Contoh |
|---|---|
| `Code` | USD |
| `Name` | Dolar AS |
| Simbol sebelum amaun | $ |
| Simbol selepas amaun | (kosong) |
| Tempat perpuluhan | 2 |

::: warning Tetapkan sekali sahaja
Pilih mata wang asas sebelum anda memasukkan transaksi dan jangan ubah selepas itu. Menukar kod atau tempat perpuluhan kemudian tidak menukar nilai apa-apa amaun.
:::

## Mata wang asing

Buka `Foreign Currencies` dan klik `New Foreign Currency` bagi setiap mata wang yang anda gunakan dalam urusan. Medannya sama seperti mata wang asas.

Tandakan sesuatu mata wang sebagai `Inactive` apabila anda berhenti menggunakannya.

Apabila mata wang asing yang pertama ditambah, akaun `Foreign exchange gains (losses)` dicipta dan medan mata wang muncul pada akaun bank, pelanggan, pembekal, pekerja dan akaun khas.

## Kadar tukaran

Buka `Exchange Rates` dan klik `New Exchange Rate`.

| Medan | Apa yang perlu diisi |
|---|---|
| `Date` | Tarikh kadar itu mula berkuat kuasa |
| `Currency` | Mata wang asing itu |
| `Exchange rate` | Berapa unit mata wang asas yang senilai dengan satu unit mata wang asing itu |

Borang itu berbunyi, contohnya, `1 EUR = [ ] USD`. Jika kadar yang anda ada adalah dalam arah yang bertentangan, gunakan butang di sebelah medan untuk menterbalikkannya, supaya ia berbunyi `1 USD = [ ] EUR`.

### Cara kadar digunakan

- Sesuatu kadar berkuat kuasa **dari tarikhnya sehingga kadar seterusnya** yang anda masukkan bagi mata wang itu. Anda tidak memerlukan kadar untuk setiap hari.
- Apabila sesuatu dokumen memerlukan kadar, Manager mengambil kadar yang paling terkini pada atau sebelum tarikh dokumen.
- Apabila sesuatu laporan menilai baki asing, laporan itu mengambil kadar yang paling terkini pada atau sebelum tarikh laporan.

### Berapa kerap kadar perlu dimasukkan

| Situasi anda | Masukkan kadar |
|---|---|
| Beberapa transaksi asing sahaja setahun | Pada tarikh setiap transaksi, dan pada akhir tahun |
| Perdagangan asing yang tetap | Sekurang-kurangnya sebulan sekali, pada akhir bulan |
| Baki bank asing yang penting kepada keputusan kewangan anda | Setiap kali anda menghasilkan laporan |

Sentiasa masukkan kadar bagi **tarikh akhir tahun** anda, supaya kunci kira-kira menilai baki asing pada kadar penutup.

::: warning Kadar yang tiada bermaksud 1
Jika Manager tidak menemui sebarang kadar bagi sesuatu mata wang, Manager menggunakan 1: satu euro dikira sebagai satu dolar. Tiada amaran diberikan. Jika sesuatu baki asing kelihatan sangat tidak munasabah, semak sama ada mata wang itu mempunyai kadar tukaran.
:::

### Mendapatkan kadar secara automatik

Pergi ke `Settings` → `Web Services` dan hidupkan perkhidmatan kadar tukaran. Butang muat semula kemudiannya muncul di sebelah medan kadar tukaran, dan butang itu mendapatkan kadar bagi tarikh tersebut.

### Menyemak kadar pada dokumen

Setiap dokumen menyimpan kadar yang digunakan semasa dokumen itu disimpan. Senarai `Exchange Rates` mempunyai lajur `Transactions` yang menunjukkan bilangan transaksi dalam tempoh setiap kadar. Klik lajur itu untuk membandingkan kadar setiap transaksi dengan kadar dalam jadual, dan untuk mengemas kini kesemuanya sekali gus jika anda lewat memasukkan kadar.

## Tandakan siapa dan apa yang menggunakan mata wang asing

Pada setiap yang berikut, pilih mata wang dalam medan `Currency`:

- [Akaun bank dan tunai](/banking/bank-accounts/)
- [Pelanggan](/sales/customers/)
- [Pembekal](/purchases/suppliers/)
- [Pekerja](/payroll/employees/)
- [Akaun khas](/assets/special-accounts/)

Biarkan kosong untuk mata wang asas.

::: warning Pilih mata wang sebelum transaksi pertama
Tetapkan mata wang pelanggan, pembekal atau akaun bank semasa anda menciptanya. Jika mata wang itu ditukar kemudian, setiap amaun sedia ada bagi rekod itu ditafsirkan semula sebagai amaun dalam mata wang yang baharu.
:::

Pelanggan yang diinvois dalam dua mata wang memerlukan dua rekod pelanggan, satu bagi setiap mata wang.

## Baki permulaan

Jika anda bermula dengan baki asing, masukkan kadar bagi setiap mata wang di bawah `Settings` → `Starting Balances` → `Exchange Rates`. Kadar itu menukar baki permulaan asing dan digunakan sehingga anda memasukkan kadar yang bertarikh. Lihat [Baki permulaan](/accountants/starting-balances/).
