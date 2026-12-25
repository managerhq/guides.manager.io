---
title: "Penyata kewangan"
description: "Cipta penyata untung rugi, kunci kira-kira, penyata aliran tunai dan penyata perubahan dalam ekuiti, dengan lajur perbandingan."
sourceHash: "3a6493047119"
---
Penyata kewangan ialah laporan yang anda berikan kepada pemilik, bank dan pihak berkuasa cukai. Semuanya terdapat pada tab `Reports` di bawah `Financial Statements`.

## Cara laporan berfungsi dalam Manager

Laporan disimpan, sama seperti dokumen.

1. Klik nama laporan. Anda akan melihat laporan jenis itu yang pernah anda cipta.
2. Klik `New Report`.
3. Isi borang dan klik `Create`.

Laporan dikira semula setiap kali anda membukanya, jadi ia sentiasa mencerminkan data semasa anda. Untuk membuat versi tahun ini, buka versi tahun lepas, klik `Clone` dan ubah tarikhnya.

Apa yang disimpan oleh Manager ialah takrif laporan: tarikh, tajuk, lajur dan pilihannya. Angkanya tidak disimpan. Dua perkara terhasil daripada ini:

- Memadam laporan yang disimpan tidak menghilangkan apa-apa. Anda boleh menciptanya semula dan mendapat angka yang sama, kerana transaksinya tidak terusik.
- Anda boleh menyediakan laporan bagi seluruh tahun pada hari pertama tahun itu. Setiap kali dibuka, laporan itu menunjukkan tahun tersebut setakat ini.

Setiap angka dalam laporan boleh diklik untuk melihat transaksi di sebaliknya. Daripada laporan, anda boleh memilih `Print`, membuat `PDF`, memilih `Email` untuk menghantarnya, atau `Copy to clipboard` untuk menampalnya ke dalam hamparan.

## Pilihan yang dikongsi oleh kebanyakan laporan

| Pilihan | Fungsinya |
|---|---|
| `Title`, `Description` | Tajuk pada laporan |
| Lajur | Satu tempoh atau lebih. Lihat di bawah |
| `Accounting method` | `Accrual basis` atau `Cash basis`. Lihat [Untung bukan tunai](/concepts/profit-vs-cash/) |
| `Rounding` | Membundarkan angka, contohnya kepada unit penuh atau ribu |
| `Groups to collapse` | Memaparkan satu kumpulan akaun sebagai satu baris sahaja |
| `Show account codes` | Memaparkan kod di sebelah nama akaun |
| `Exclude zero balances` | Meninggalkan akaun yang kosong |
| `Footer` | Teks di bahagian bawah |

## Lajur perbandingan

Sesuatu laporan boleh mempunyai beberapa lajur. Setiap lajur mempunyai tarikhnya sendiri dan, pada sesetengah laporan, bahagiannya sendiri.

Klik `Add comparative column` untuk menambah satu lajur. Kegunaannya:

| Anda mahu | Lajur |
|---|---|
| Tahun ini berbanding tahun lepas | Dua lajur dengan tarikh setiap tahun |
| Bulan demi bulan | Dua belas lajur, satu bagi setiap bulan |
| Cawangan demi cawangan | Satu lajur bagi setiap [bahagian](/accountants/divisions-and-projects/), tarikh yang sama |
| Semasa dan kumulatif | Satu lajur untuk bulan itu, satu untuk tahun setakat ini |

## Penyata Untung Rugi

Pendapatan tolak perbelanjaan bagi sesuatu tempoh. Setiap lajur mempunyai tarikh `From` dan `To`, nama pilihan dan bahagian pilihan.

Susun aturnya, termasuk jumlah kecil seperti untung kasar, datang daripada bahagian untung rugi [carta akaun](/accountants/chart-of-accounts/) anda.

Cara membacanya:

| Baris | Soalan yang dijawabnya |
|---|---|
| Jualan tolak kos jualan = untung kasar | Adakah anda menjual pada harga yang lebih tinggi daripada kos barang itu? |
| Untung kasar tolak perbelanjaan operasi | Adakah margin itu menampung kos menjalankan perniagaan? |
| `Net profit (loss)` | Apa yang tinggal |

`Profit and Loss Statement by Group` menunjukkan perincian satu kumpulan, berguna apabila kumpulan itu diruntuhkan dalam laporan utama.

## Kunci Kira-kira

Aset, liabiliti dan ekuiti pada sesuatu tarikh. Setiap lajur mempunyai satu `Date` sahaja.

`Layout` mengawal susunannya:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` merangkumi semua untung sehingga tarikh laporan. Tiada baris “pendapatan tahun semasa” yang berasingan: untuk pecahan itu, gunakan Penyata Perubahan dalam Ekuiti.

`Balance Sheet by Group` menunjukkan perincian satu kumpulan.

## Penyata Aliran Tunai

Menjelaskan sebab baki bank berubah sepanjang sesuatu tempoh, dalam tiga bahagian:

| Bahagian | Kandungan lazim |
|---|---|
| Aktiviti operasi | Wang daripada pelanggan, wang kepada pembekal dan kakitangan, cukai |
| Aktiviti pelaburan | Membeli dan menjual peralatan dan pelaburan |
| Aktiviti pembiayaan | Pinjaman yang diterima dan dibayar balik, sumbangan modal dan ambilan pemilik |

Penyata ini mempunyai dua bentuk: `Direct method`, yang menyenaraikan tunai yang diterima dan dibayar, dan `Indirect method`, yang bermula daripada untung dan melaraskannya bagi item bukan tunai.

Bahagian mana yang menerima pergerakan sesuatu akaun ditetapkan pada akaun itu, dalam medan `Cash Flow Statement`. Kumpulan untuk penyata ini dibuat di `Settings` → `Cash Flow Statement Groups`.

## Penyata Perubahan dalam Ekuiti

Bagi setiap akaun ekuiti sepanjang sesuatu tempoh: baki pada permulaan, pergerakan, baki pada penghujung. Bagi `Retained earnings`, penyata ini menunjukkan untung atau rugi bagi tempoh itu sebagai baris tersendiri. Di sinilah anda melihat untung tahun ini secara berasingan daripada untung tahun-tahun terdahulu.

## Imbangan Duga dan lejar am

Di bawah `General Ledger`:

| Laporan | Menunjukkan |
|---|---|
| `Trial Balance` | Setiap akaun dengan baki debit atau kreditnya. Jumlah debit sama dengan jumlah kredit |
| `General Ledger Summary` | Bagi setiap akaun: baki awal, debit, kredit, baki penutup |
| `General Ledger Transactions` | Setiap pengeposan, bagi semua akaun atau satu akaun |

Inilah yang akan diminta oleh akauntan atau juruaudit.

## Penyata daripada angka yang sudah anda ada

Kadangkala anda memerlukan penyata bagi tempoh yang tidak pernah dimasukkan ke dalam Manager: bank meminta penyata untung rugi tahun lepas, atau anda mahu tahun-tahun terdahulu sebagai lajur perbandingan. Jika anda tahu jumlahnya, contohnya daripada hamparan, anda tidak perlu memasukkan setiap transaksi.

1. Cipta satu catatan jurnal bertarikh hari terakhir tempoh itu.
2. Kreditkan setiap akaun pendapatan dengan jumlahnya bagi tempoh itu dan debitkan setiap akaun perbelanjaan dengan jumlahnya.
3. Imbangkan catatan itu terhadap `Retained earnings`: debit jika tempoh itu mencatat untung.
4. Cipta `Profit and Loss Statement` bagi tempoh itu. Ulang bagi setiap tempoh terdahulu dan tambahkannya sebagai lajur perbandingan.

Kunci kira-kira tidak terjejas, kerana untung memang sebahagian daripada `Retained earnings`. Lihat [Catatan jurnal](/accountants/journal-entries/).

## Belanjawan dan ramalan

Di bawah `Forecasts` pada tab `Reports` terdapat dua laporan. Kedua-duanya berfungsi secara berbeza.

### Belanjawan

Belanjawan ialah rancangan bagi satu tempoh yang anda bandingkan dengan apa yang benar-benar berlaku. Belanjawan ditaip terus ke dalam laporan itu sendiri.

1. Klik `Profit and Loss Statement (Actual vs Budget)`, kemudian `New Report`.
2. Masukkan `From` dan `To`, pilih `Accounting method`, dan pilih `Division` jika belanjawan itu untuk satu bahagian.
3. Tambah satu baris bagi setiap akaun pendapatan dan perbelanjaan yang anda belanjawankan, dengan `Amount` bagi tempoh itu. Masukkan pendapatan sebagai nombor positif dan perbelanjaan sebagai nombor negatif.
4. Jika mahu, tandakan `Exclude zero balances` dan `Round decimals`. Klik `Create`.

Laporan itu menunjukkan angka sebenar dan angka belanjawan bersebelahan bagi tempoh itu. Satu laporan memuatkan satu belanjawan. Untuk belanjawan setiap bulan, cipta yang pertama, kemudian gunakan `Clone` bagi setiap bulan berikutnya dan ubah tarikh serta amaunnya.

Bina [carta akaun](/accountants/chart-of-accounts/) anda dahulu: anda hanya boleh membuat belanjawan bagi akaun yang wujud.

### Ramalan

Ramalan mengunjurkan pendapatan dan perbelanjaan ke masa hadapan daripada amaun permulaan dan kadar pertumbuhan.

1. Pergi ke `Settings` → `Forecasts` dan klik `New Forecast`.
2. Masukkan `Date` bagi amaun ramalan yang pertama dan pilih kekerapan ulangannya dalam `Repeat`, daripada `Every day` hingga `Every year`, atau `Never` untuk satu amaun sahaja.
3. Jika ramalan itu berulang, masukkan `Growth`: peratusan lebihan setiap amaun berbanding amaun sebelumnya. Gunakan angka negatif untuk penurunan.
4. Tambah satu baris bagi setiap akaun dengan `Amount` permulaannya. Pendapatan positif, perbelanjaan negatif.
5. Pergi ke `Reports` → `Forecast Profit & Loss Statement` → `New Report` dan tambah satu lajur bagi setiap tempoh yang ingin anda lihat. Laporan ini muncul sebaik sahaja anda mempunyai ramalan.

::: example
Ramalan bertarikh 1 April, `Every month`, `Growth` 5%, dengan jualan 10,000, memberikan 10,000 pada bulan April, 10,500 pada bulan Mei dan 11,025 pada bulan Jun.
:::

Perkara yang perlu diketahui:

- **Setiap ramalan dikira dalam setiap laporan ramalan.** Anda tidak boleh memilih ramalan mana yang digunakan oleh sesuatu laporan. Tandakan `Inactive` pada ramalan untuk mengecualikannya.
- Anda boleh memanfaatkan hal ini. Buat satu ramalan untuk pendapatan yang meningkat 5% dan satu lagi untuk perbelanjaan yang meningkat 2%, dan laporan akan menggabungkan kedua-duanya.
- Padankan `Repeat` dengan lajur yang ingin anda laporkan. Bagi lajur bulanan, masukkan amaun bulanan yang berulang `Every month`.

Apabila anda berpuas hati dengan sesuatu ramalan, taip angkanya ke dalam laporan belanjawan untuk menjejaki keputusan sebenar berbanding ramalan itu.

## Berkongsi penyata

Beri laporan tajuk yang jelas dan sertakan tempohnya. Jika anda menghantar set laporan yang sama setiap bulan, simpan satu laporan bagi setiap jenis dan klonkannya setiap bulan.
