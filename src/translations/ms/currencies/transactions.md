---
title: "Transaksi mata wang asing"
description: "Invois, resit, bayaran dan pemindahan yang melibatkan mata wang asing, termasuk membayar invois asing daripada akaun bank dalam mata wang asas."
sourceHash: "0b6732fe6993"
---
Memasukkan transaksi mata wang asing sama seperti memasukkan transaksi lain, dengan satu atau dua medan tambahan. Medan yang muncul bergantung pada mata wang pihak-pihak yang terlibat.

## Mata wang yang sama di kedua-dua pihak

Pelanggan euro membayar ke dalam akaun bank euro anda. Pembekal euro dibayar daripada akaun itu.

Dokumen itu dalam euro. Medan `Exchange rate` muncul di bahagian atas.

- Biarkan kosong dan Manager mengisi kadar paling terkini daripada jadual `Exchange Rates` anda pada atau sebelum tarikh dokumen.
- Atau taip kadar yang sebenar.

Kadar itu disimpan pada dokumen dan kekal bersamanya. Mengubah jadual kemudian tidak mengubah dokumen yang telah disimpan.

Hal yang sama terpakai pada invois: invois jualan kepada pelanggan euro adalah dalam euro dan mempunyai `Exchange rate`.

## Mata wang yang berbeza: medan amaun mata wang

Sering kali kedua-dua pihak menggunakan mata wang yang berbeza. Pelanggan euro membayar, dan wang itu masuk ke akaun bank dolar anda sebagai dolar.

Apabila akaun pada sesuatu baris dimiliki oleh pihak yang mata wangnya berbeza daripada mata wang dokumen, satu medan tambahan muncul pada baris itu, berlabel kod mata wang yang satu lagi. Kita namakannya **amaun mata wang**.

Anda kemudian memasukkan kedua-dua amaun, iaitu maklumat yang sama seperti dalam penyata bank dan invois anda:

| Medan | Masukkan |
|---|---|
| Amaun baris | Amaun yang bergerak dalam akaun bank, dalam mata wang akaun bank |
| Amaun mata wang | Amaun yang diselesaikan olehnya, dalam mata wang pelanggan atau pembekal |

Kadar tukaran tersirat dalam dua amaun itu. Anda tidak perlu mengiranya.

Medan ini muncul pada baris ke `Accounts receivable`, `Accounts payable`, `Employee clearing account`, akaun khas dan akaun bank.

### Contoh: invois euro dibayar ke dalam akaun dolar

Anda menginvois pelanggan euro sebanyak 1,000 EUR. Bank anda mengkreditkan 1,150 USD.

Pada resit:

- `Received in`: akaun bank USD.
- Baris: `Accounts receivable` → pelanggan itu → invois itu.
- Jumlah: 1,150.00.
- Amaun mata wang (EUR): 1,000.00.

Invois itu dibayar sepenuhnya, dalam euro. Akaun bank anda bertambah 1,150 dolar.

### Contoh: membayar pembekal euro daripada akaun dolar

Invois pembekal berjumlah 2,000 EUR. Bank anda mendebitkan 2,240 USD.

Pada bayaran:

- `Paid from`: akaun bank USD.
- Baris: `Accounts payable` → pembekal itu → invois itu.
- Jumlah: 2,240.00.
- Amaun mata wang (EUR): 2,000.00.

### Contoh: pelanggan mata wang asas membayar ke dalam akaun asing

Pelanggan dolar membayar 500 USD daripada invoisnya ke dalam akaun euro anda, yang dikreditkan 455 EUR.

- `Received in`: akaun bank EUR. Jumlah: 455.00.
- Amaun mata wang (USD): 500.00.

### Jika anda membiarkan amaun mata wang kosong

Manager menukarnya menggunakan jadual `Exchange Rates` pada tarikh dokumen. Hasilnya jarang sekali sama tepat dengan invois, lalu meninggalkan baki kecil padanya. Masukkan amaun mata wang setiap kali anda mengetahuinya.

## Pemindahan antara akaun anda sendiri

Pada [pemindahan antara akaun](/banking/transfers/) yang melibatkan akaun dalam mata wang berbeza, satu lagi medan `Amount` muncul di sebelah `Received in`. Masukkan amaun yang keluar dari satu akaun dan amaun yang sampai ke akaun yang satu lagi.

| Akaun | Anda masukkan |
|---|---|
| Mata wang asas ↔ mata wang asing | Kedua-dua amaun. Kadarnya tersirat |
| Mata wang asing ↔ mata wang asing yang lain | Kedua-dua amaun, serta `Exchange rate` bagi mata wang akaun yang membayar, supaya pemindahan itu dapat dinilai dalam mata wang asas |

## Caj bank dan margin bank

Kadar bank anda biasanya kurang baik daripada kadar pasaran, dan bank mungkin mengenakan caj. Rekodkan apa yang sebenarnya berlaku: amaun yang benar-benar sampai ke akaun anda atau keluar daripadanya. Margin bank akhirnya masuk ke `Foreign exchange gains (losses)` tanpa apa-apa kerja tambahan. Caj berasingan yang ditunjukkan dalam penyata ialah bayaran yang berasingan, atau baris kedua pada bayaran yang sama, ke akaun caj bank.

## Catatan jurnal dan tuntutan perbelanjaan

Kedua-duanya mempunyai medan `Currency` sendiri. Pilih mata wang asing dan semua amaun pada dokumen itu adalah dalam mata wang tersebut, ditukar pada `Exchange rate` dokumen itu.

## Inventori dan aset tetap yang dibeli dalam mata wang asing

Inventori dan aset tetap sentiasa dibawa dalam mata wang asas. Invois belian asing ditukar pada kadar tukarannya sendiri, dan nilai asas itu menjadi kos item tersebut. Kos itu tidak dinilai semula kemudian. Pastikan kadar tukaran pada invois sebegini betul, kerana kadar itulah yang menentukan kos anda.

## Mencetak invois asing dengan jumlah dalam mata wang asas

Pada invois jualan kepada pelanggan asing, tandakan `Total amount in base currency` untuk turut mencetak jumlah keseluruhan dalam mata wang anda sendiri. Sesetengah pihak berkuasa cukai mewajibkannya.
