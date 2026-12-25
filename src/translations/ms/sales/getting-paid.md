---
title: "Menerima bayaran"
description: "Rekodkan bayaran pelanggan terhadap invois. Bayaran sebahagian, satu bayaran untuk beberapa invois, deposit, dan cara Manager memadankan bayaran dengan sendirinya."
sourceHash: "1d26f8855b38"
---
Apabila pelanggan membayar invois, anda merekodkan resit. Resit itu masuk ke `Accounts receivable`, bukan ke akaun jualan: jualan itu sudah dikira semasa anda mengeluarkan invois. Merekodkannya sebagai jualan sekali lagi akan mengiranya dua kali.

## Cara cepat

1. Buka invois itu dengan `View`.
2. Klik `Copy to` → `New Receipt`.
3. Manager mengisi pelanggan, akaun, invois dan baki tertunggak. Tetapkan `Date`, pilih akaun dalam `Received in`, dan ubah amaun jika itu bayaran sebahagian.
4. Klik `Create`.

## Cara panjang

Pada resit baharu:

1. `Paid by`: `Customer`, kemudian pilih pelanggan itu.
2. Pada baris, `Account`: `Accounts receivable`.
3. Dua medan lagi muncul. `Customer`: pilih pelanggan itu. `Invoice`: pilih invois, atau biarkan medan itu menunjukkan `Automatic`.
4. Masukkan amaun.

## Kesannya pada akaun anda

| Akaun | Debit | Kredit |
|---|--:|--:|
| Baki & baki setara (akaun bank) | 1,100.00 | |
| Akaun belum terima (pelanggan itu) | | 1,100.00 |

Untung tidak terjejas.

## Bayaran sebahagian

Masukkan amaun yang benar-benar diterima. Invois itu kekal `Coming due` atau `Overdue` dengan `Balance due` yang lebih kecil. Rekodkan bayaran seterusnya dengan cara yang sama.

## Satu bayaran untuk beberapa invois

Sama ada:

- tambah satu baris bagi setiap invois, setiap satu dengan `Accounts receivable`, pelanggan, invois dan amaun untuk invois itu; atau
- gunakan satu baris, biarkan `Invoice` pada `Automatic`, dan biarkan Manager mengagihkan wang itu.

Daripada laporan `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` mencipta resit dengan satu baris bagi setiap invois yang belum dibayar.

## Pemadanan automatik

Apabila wang dikreditkan kepada pelanggan tanpa menamakan invois, Manager menggunakannya untuk anda:

1. Manager mengambil invois pelanggan yang belum dibayar mengikut urutan **tarikh akhir bayaran**, yang paling awal dahulu. Invois dengan tarikh akhir bayaran yang sama diambil mengikut urutan rujukan.
2. Manager melangsaikan invois pertama, kemudian membawa bakinya ke invois seterusnya.
3. Apa-apa yang berbaki setelah semua invois dibayar kekal dalam akaun pelanggan sebagai kredit, dan digunakan oleh invois pelanggan yang seterusnya.

Menamakan invois pada baris mengatasi peraturan ini bagi amaun tersebut.

Cubalah. Pelanggan di bawah mempunyai tiga invois yang belum dibayar. Masukkan amaun yang diterima dan lihat ke mana wang itu pergi. Kemudian gunakan butang “+ Tambah” di bahagian atas untuk menamakan invois pada baris resit.

<div data-widget="allocation"></div>

Pemadanan yang sama digunakan untuk nota kredit yang tiada invois dipilih, dan di bahagian belian untuk bayaran yang anda buat kepada pembekal.

::: tip Bila perlu menamakan invois
Biarkan automatik apabila pelanggan sekadar membayar hutangnya, yang paling lama dahulu. Namakan invois apabila pelanggan memberitahu anda invois mana yang dibayarnya, terutamanya jika pelanggan mempertikaikan invois yang lebih lama.
:::

## Deposit dan bayaran pendahuluan

Pelanggan membayar sebelum anda mengeluarkan invois.

1. Rekodkan resit ke `Accounts receivable` → pelanggan itu. Tiada invois untuk dipilih.
2. `Status` pelanggan menjadi `Overpaid` dan bakinya negatif: anda berhutang barang kepadanya atau perlu memulangkan wangnya.
3. Apabila anda mengeluarkan invois, deposit itu digunakan padanya secara automatik.

Sehingga itu, wang tersebut bukan pendapatan. Wang itu ada dalam akaun bank anda, tetapi anda berhutang kepada pelanggan untuknya.

Perkara yang perlu diperhatikan:

- **Jangan pilih `Item`** pada baris deposit, walaupun deposit itu untuk barang. Item akan merekodkan jualan. Jualan direkodkan kemudian, oleh invois.
- **Cukai.** Deposit biasanya tiada `Tax Code`, kerana belum ada apa-apa yang dibekalkan. Sesetengah pihak berkuasa cukai memang mengenakan cukai ke atas deposit semasa diterima. Semak peraturan di tempat anda.
- **Orang lain membayar deposit.** Tetapkan `Paid by` kepada `Other` dan taip nama pembayar. Pada baris `Accounts receivable` anda kemudiannya boleh memilih mana-mana pelanggan.
- **Deposit hanya digunakan oleh invois.** Jika kemudian anda merekodkan jualan itu sebagai resit biasa ke akaun pendapatan, deposit itu kekal dalam akaun pelanggan tanpa disentuh. Keluarkan invois untuk jualan itu, dan rekodkan resit terhadapnya bagi bahagian yang tidak diliputi oleh deposit.
- **Pelanggan mempunyai invois lama yang belum dibayar.** Deposit yang direkodkan dengan cara ini digunakan pada invois-invois itu dahulu, bermula dengan tarikh akhir bayaran yang paling lama, dan ini mungkin bukan yang anda persetujui. Untuk mengelakkannya, asingkan deposit itu daripada `Accounts receivable` seperti yang diterangkan seterusnya.

### Mengasingkan deposit

Jika deposit tidak boleh ditelan oleh invois lain, atau anda mahu deposit dipaparkan sebagai angka tersendiri pada kunci kira-kira, simpan deposit itu dalam [akaun khas](/assets/special-accounts/).

1. Cipta akaun khas untuk deposit pelanggan itu, dalam akaun kawalan di bawah liabiliti seperti “Deposit pelanggan dipegang”.
2. Rekodkan resit ke akaun khas itu, bukan ke `Accounts receivable`. Invois pelanggan kekal belum dibayar dan akaun khas itu menunjukkan jumlah yang anda pegang.
3. Apabila anda menginvoiskan kerja itu, tambah satu baris pada invois untuk akaun khas yang sama dengan deposit itu sebagai amaun negatif. Jumlah invois ialah apa yang masih perlu dibayar oleh pelanggan, dan akaun khas itu kembali kepada sifar.

::: example
Pelanggan dengan dua invois yang belum dibayar membayar 5,000 sebagai deposit untuk pesanan baharu. Jika direkodkan ke `Accounts receivable`, 5,000 itu akan melangsaikan dua invois lama tersebut. Jika direkodkan ke akaun khas, invois lama itu kekal tertunggak. Pesanan itu kemudiannya diinvoiskan pada 12,000 dengan baris kedua sebanyak −5,000 ke akaun khas, jadi invois itu meminta 7,000.
:::

Ini pilihan sahaja. Bagi kebanyakan perniagaan, cara mudah di atas sudah memadai.

## Lebihan bayaran

Jika pelanggan membayar lebih daripada hutangnya, rekodkan apa yang anda terima. Lebihannya kekal sebagai kredit dalam akaunnya. Sama ada biarkan untuk invois seterusnya atau [pulangkan wang itu](/sales/credit-notes/).

## Apabila pemadanan mengejutkan anda

### Invois baharu sudah dibayar sebahagiannya

Anda mencipta invois dan `Balance due` invois itu terus lebih rendah daripada jumlahnya. Pelanggan mempunyai kredit dalam akaunnya, dan Manager menggunakannya. Biasanya itu betul: anda tidak sepatutnya meminta pelanggan membayar wang yang sudah anda pegang.

Jika anda tidak menjangkakan kredit itu, cari dari mana datangnya:

1. Klik `Balance due` invois itu. Senarai itu menunjukkan resit atau nota kredit mana yang digunakan.
2. Untuk gambaran penuh, klik angka `Accounts receivable` pelanggan pada tab `Customers`, atau cipta laporan `Customer Statements (Transactions)` untuk pelanggan itu.

Punca yang biasa:

| Punca | Penyelesaian |
|---|---|
| Pelanggan memang terlebih bayar atau membayar pendahuluan | Tiada. Ini betul |
| Resit direkodkan pada pelanggan yang salah | Sunting resit itu dan pilih pelanggan yang betul |
| Resit atau nota kredit yang dimaksudkan untuk satu invois dibiarkan pada `Automatic`, dan invois itu bukan yang paling lama | Sunting dan pilih invois itu |

### Invois menunjukkan `Overpaid`

Jumlah yang digunakan pada invois itu melebihi jumlah invois, jadi `Balance due` invois itu negatif. Klik `Balance due` untuk melihat semua yang digunakan padanya, kemudian sunting transaksi yang salah.

| Punca | Penyelesaian |
|---|---|
| Pelanggan membayar lebih daripada jumlah invois | Sunting resit itu dan pecahkan kepada dua baris: amaun invois dengan invois itu dipilih, dan bakinya dengan `Invoice` dibiarkan pada `Automatic`. Baki itu pergi ke invois lain pelanggan yang belum dibayar atau kekal sebagai kredit |
| Resit menamakan invois yang salah | Sunting resit itu dan pilih invois yang betul |
| Nota kredit menamakan invois yang sudah dibayar | Tiada yang salah dengan baki pelanggan. Supaya kredit itu boleh berpindah ke invois lain, sunting nota kredit itu dan kosongkan `Sales Invoice` |
| Anda menamakan satu invois pada resit sedangkan pelanggan memaksudkan invois lain | Lihat contoh |

::: example Menamakan invois yang salah
Seorang pelanggan mempunyai dua invois yang belum dibayar: yang lebih lama sebanyak 5,000 dan yang lebih baharu sebanyak 150.

1. Pelanggan membayar 150 tanpa menyatakan untuk apa. Anda merekodkannya terhadap invois yang lebih lama, yang kini menunjukkan 4,850 tertunggak.
2. Pelanggan membayar 5,000 dan menyatakan bayaran itu untuk invois yang lebih lama. Anda merekodkannya begitu.

Invois yang lebih lama kini `Overpaid` sebanyak 150 dan invois yang lebih baharu masih menunjukkan 150 tertunggak, walaupun pelanggan tidak berhutang apa-apa. Resit pertama itulah kesilapannya. Sunting resit itu dan kosongkan medan `Invoice`. Manager memindahkan 150 itu ke invois yang masih memerlukannya, dan kedua-duanya menunjukkan `Paid in full`.
:::

Invois yang `Overpaid` tidak bermaksud jumlah keseluruhan pelanggan itu salah. `Accounts receivable` pelanggan tetap sama dalam kedua-dua keadaan. Maksudnya, wang itu diletakkan pada dokumen yang salah. Bereskan perkara ini sebelum anda menghantar penyata.

## Bayaran dengan sesuatu selain wang

| Situasi | Cara merekodkannya |
|---|---|
| Pelanggan memulangkan barang atau anda bersetuju memberi pengurangan | [Nota kredit](/sales/credit-notes/) |
| Pelanggan memegang cukai daripada bayaran | [Cukai pegangan](/tax/withholding-tax/) |
| Anda berhutang dengan pihak yang sama sebagai pembekal dan bersetuju untuk mengimbanginya | Catatan jurnal: debit `Accounts payable` → pembekal, kredit `Accounts receivable` → pelanggan |
| Hutang itu tidak akan dibayar sampai bila-bila | Hapus kira hutang itu: lihat [Catatan jurnal](/accountants/journal-entries/) |
| Bank menolak yuran daripada bayaran itu | Dua baris pada resit: `Accounts receivable` untuk amaun penuh invois, dan satu baris negatif ke akaun perbelanjaan caj bank untuk yuran itu |

## Bayaran yang tiba melalui import bank

Apabila anda mengimport penyata bank, bayaran pelanggan tiba sebagai resit yang belum dikategorikan. Kategorikannya ke `Accounts receivable` → pelanggan itu. [Peraturan bank](/banking/bank-rules/) boleh melakukannya untuk pelanggan yang membayar secara tetap.

## Semak siapa yang sudah membayar

- Tab `Sales Invoices`: isih mengikut `Status` atau `Days overdue`.
- Tab `Customers`: lajur `Accounts receivable`.
- `Reports` → `Aged Receivables`.
