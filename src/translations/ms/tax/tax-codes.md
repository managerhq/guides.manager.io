---
title: "Kod cukai"
description: "Sediakan cukai jualan, VAT atau GST. Kadar, cukai gabungan, caj berbalik, dan akaun tempat cukai terkumpul."
sourceHash: "c373a0837853"
---
Jika anda mengenakan cukai jualan, VAT atau GST, atau boleh menuntut balik cukai atas belian anda, anda memberitahu Manager tentangnya melalui kod cukai. Kod cukai ialah kadar bernama yang anda letakkan pada baris sesuatu transaksi. Manager kemudian mengira cukainya dan menyimpan jumlah terkini yang anda terhutang kepada pihak berkuasa cukai.

Jika anda tidak berdaftar untuk mana-mana cukai seperti itu, langkau bahagian ini. Tanpa kod cukai, medan cukai tidak dipaparkan.

::: tip Semak dahulu sama ada terdapat persediaan siap pakai
Buka `Extensions` pada bar atas. Banyak negara mempunyai pakej yang mencipta kod cukai yang betul, dan kadangkala laporan penyata cukai, untuk anda. Lihat [Sambungan](/customize/extensions/).
:::

## Cara cukai berfungsi dalam buku anda

Cukai yang anda kenakan kepada pelanggan bukan pendapatan anda. Anda mengutipnya bagi pihak kerajaan. Cukai yang anda bayar kepada pembekal, jika boleh dituntut, bukan perbelanjaan anda. Kedua-duanya masuk ke satu akaun kunci kira-kira, `Tax payable`:

- Cukai atas jualan menambah jumlah yang anda terhutang.
- Cukai atas belian mengurangkannya.
- Bakinya ialah jumlah yang mesti anda bayar kepada pihak berkuasa cukai, atau yang mesti dipulangkan kepada anda.

## Cipta kod cukai

Pergi ke `Settings` → `Tax Codes` dan klik `New Tax Code`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Name` | Nama yang anda lihat semasa memilihnya, contohnya “GST 10%” atau “VAT 20% standard” |
| `Label` | Pilihan. Teks yang dicetak pada dokumen sebagai ganti nama |
| Kadar cukai | `Zero (0%)`, `Pass-through (100%)` atau `Custom %` |
| `Rate` | Untuk `Custom %`: peratusannya |
| `Account` | Tempat cukai itu dicatat. Biarkan sebagai `Tax payable` melainkan anda memerlukan akaun berasingan |
| `Reverse charged` | Lihat di bawah |
| `Custom sales invoice title`, `Custom credit note title` | Jika invois yang menggunakan kod ini mesti bertajuk “Invois Cukai”, sebagai contoh |
| `Inactive` | Menyembunyikan kod yang tidak lagi anda gunakan |

### Kod mana yang saya perlukan?

Cipta satu kod bagi setiap layanan cukai yang perlu dilaporkan secara berasingan dalam penyata cukai anda. Set yang biasa:

| Kod | Kadar | Untuk |
|---|---|---|
| Kadar standard | Kadar negara anda | Kebanyakan jualan dan belian |
| Kadar dikurangkan | Kadar yang lebih rendah | Barang dan perkhidmatan yang dicukai pada kadar dikurangkan |
| Berkadar sifar | `Zero (0%)` | Bercukai pada 0%, seperti eksport. Masih dilaporkan |
| Dikecualikan | `Zero (0%)` | Pembekalan dikecualikan, jika penyata cukai anda meminta jumlahnya |

Kod berkadar sifar tidak mengira apa-apa cukai, tetapi transaksinya dipaparkan dalam laporan cukai. Baris yang langsung tiada kod cukai tidak dimasukkan ke dalam laporan cukai. Itulah perbezaan antara “bercukai pada 0%” dengan “tiada kaitan dengan cukai”.

## Berbilang kadar dalam satu kod

Sesetengah tempat mengenakan dua cukai atas jualan yang sama, seperti cukai persekutuan dan cukai negeri. Pilih `Custom %`, kemudian `Multiple rates`, dan tambah satu baris bagi setiap komponen dengan `Name`, `Rate` dan `Account` masing-masing. Kadar-kadar itu dijumlahkan, dan laporan menunjukkan setiap komponen.

Setiap komponen dikira atas amaun baris secara berasingan. Jika satu cukai dikenakan di atas cukai yang lain, masukkan kadar efektif bagi komponen itu.

Jika komponen-komponen itu dibayar kepada pihak berkuasa yang berlainan, atau pada tarikh yang berlainan, berikan setiap komponen akaun liabilitinya sendiri. `Summary` kemudian menunjukkan jumlah yang anda terhutang kepada setiap pihak berkuasa, dan anda membayar setiap satunya dengan bayaran ke akaunnya sendiri.

::: example Cukai negeri, daerah dan transit
Satu jualan dicukai 4% oleh negeri, 1.5% oleh daerah dan 0.75% oleh kawasan transit. Satu kod, “Cukai jualan 6.25%”, mempunyai tiga komponen, yang dicatat ke “Cukai jualan negeri belum bayar”, “Cukai jualan daerah belum bayar” dan “Cukai transit belum bayar”.

Jualan yang dihantar ke luar daerah tidak dikenakan cukai daerah. Untuk jualan itu, cipta kod kedua, “Cukai jualan 4.75%”, dengan komponen negeri dan transit sahaja, yang dicatat ke dua akaun yang sama.
:::

Cipta satu kod bagi setiap gabungan komponen yang mungkin terpakai. Apabila kadar satu komponen berubah, cipta kod baharu dengan kadar baharu dan kekalkan akaun yang sama.

## Laluan (100%)

Dengan `Pass-through (100%)`, keseluruhan amaun baris ialah cukai. Gunakannya apabila anda membayar cukai sahaja tanpa amaun bersih, seperti VAT import yang dibayar kepada kastam atau kepada ejen penghantaran.

## Caj berbalik

Di bawah caj berbalik, anda membeli sesuatu tanpa dikenakan cukai dan mesti mengakaunkan cukai itu sendiri, seolah-olah anda penjual dan juga pembeli. Ini biasa bagi perkhidmatan yang dibeli dari luar negara.

Tandakan `Reverse charged` pada kod `Custom %`. Manager kemudian mengira cukainya dan mencatatnya dua kali, sekali sebagai cukai yang terhutang dan sekali sebagai cukai yang boleh dituntut. Kedua-duanya saling menghapus dalam `Tax payable`, amaun yang anda bayar kepada pembekal tidak berubah, dan kedua-dua angka dipaparkan dalam laporan cukai anda.

::: example Perisian dibeli dari luar negara pada harga 1,000, dengan caj berbalik 5%
| Akaun | Debit | Kredit |
|---|--:|--:|
| Perbelanjaan komputer | 1,000.00 | |
| Cukai berbayar | 50.00 | |
| Cukai berbayar | | 50.00 |
| Akaun belum bayar | | 1,000.00 |

Anda membayar pembekal 1,000. Amaun 50 itu dilaporkan sebagai cukai atas jualan dan juga sebagai cukai atas belian bagi kod ini.
:::

Kod berkadar sifar akan meninggalkan baki yang sama, tetapi penyata cukai biasanya meminta kedua-dua angka itu. Itulah gunanya kod caj berbalik.

## Skim kadar rata

Di bawah skim kadar rata, anda mengenakan kadar standard kepada pelanggan tetapi membayar peratusan yang lebih rendah kepada pihak berkuasa cukai, dan anda tidak menuntut cukai atas belian. Bezanya menjadi milik anda sebagai pendapatan.

Sediakan ini sebagai kod `Multiple rates` dengan dua komponen:

| Komponen | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Cukai yang dilihat oleh pelanggan | Contohnya “GST” | 10 | Akaun cukai anda |
| Bahagian yang anda simpan | Biarkan kosong | -3 | Akaun cukai yang sama |

Pelanggan dikenakan 10%. Hanya 7% kekal dalam akaun cukai. Baki 3% ditambah ke akaun pendapatan pada baris itu.

::: example Jualan 100 di bawah kod ini
| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum terima | 110.00 | |
| Jualan | | 103.00 |
| Cukai berbayar | | 7.00 |
:::

Kedua-dua komponen dikira atas amaun sebelum cukai. Jika skim anda menyatakan peratusannya sebagai bahagian daripada jumlah termasuk cukai, tukarkannya dahulu. Di bawah skim seperti itu, jangan gunakan kod cukai pada belian: masukkan belian dengan cukai dimasukkan ke dalam kos.

## Akaun cukai berasingan

Secara lalai, setiap kod dicatat ke `Tax payable`. Jika anda memerlukan baki berasingan, contohnya untuk dua cukai berlainan yang dibayar kepada dua pihak berkuasa, cipta akaun liabiliti dalam [carta akaun](/accountants/chart-of-accounts/) anda dan pilih akaun itu dalam `Account` pada kod cukai.

## Biar kod cukai terisi sendiri

Anda jarang mahu memilih kod cukai secara manual pada setiap baris.

| Tetapkan nilai lalai pada | Di mana | Kesan |
|---|---|---|
| Akaun | `Settings` → `Chart of Accounts` → akaun itu → `Autofill` → `Tax Code` | Memilih akaun itu pada baris akan mengisi kodnya |
| Item inventori atau item bukan inventori | Item itu → `Autofill` → `Tax Code` | Memilih item itu akan mengisi kodnya |

## Mengubah kadar

Apabila kerajaan mengubah sesuatu kadar, **cipta kod cukai baharu** untuk kadar baharu dan tandakan kod lama sebagai `Inactive`. Jangan sunting kadar pada kod sedia ada: itu akan mengira semula cukai pada setiap transaksi lama yang menggunakannya.

Kod yang tidak aktif tidak lagi ditawarkan apabila anda memilih kod cukai pada baris. Transaksi lama mengekalkannya, dan anda boleh membuang tanda pada `Inactive` jika kod itu digunakan semula. Kod yang pernah digunakan tidak boleh dipadam. Menamakan semula kod lama, contohnya kepada “GST 10% (hingga 2025)”, menjadikan laporan lama lebih mudah dibaca.

## Seterusnya

- [Cukai pada transaksi](/tax/tax-on-transactions/): amaun termasuk cukai dan tidak termasuk cukai.
- [Laporan cukai](/tax/tax-reports/): angka untuk penyata cukai anda, dan pembayaran cukai.
