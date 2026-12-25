---
title: "Aset tetap dan susut nilai"
description: "Rekodkan peralatan, kenderaan dan bangunan, agihkan kosnya sepanjang tahun-tahun anda menggunakannya, dan uruskan penjualan atau pelupusannya."
sourceHash: "60f9b8881bfa"
---
Aset tetap ialah sesuatu yang dibeli oleh perniagaan untuk digunakan selama beberapa tahun: kenderaan, mesin, komputer, perabot, bangunan. Kosnya bukan perbelanjaan bagi tahun anda membelinya. Kos itu diagihkan sepanjang hayat bergunanya. Bahagian yang dicaj setiap tahun dipanggil **susut nilai**.

::: owner
Anda membeli sebuah van dengan harga 20,000 dan menjangka akan menggunakannya selama lima tahun. Jika keseluruhan 20,000 itu ditolak daripada keuntungan tahun ini, tahun ini akan kelihatan teruk dan empat tahun berikutnya kelihatan terlalu baik, sedangkan van itu bekerja sama kuat setiap tahun. Susut nilai mengecaj satu bahagian kepada setiap tahun.
:::

## Tiga akaun

| Akaun | Jenis | Mengandungi |
|---|---|---|
| `Fixed assets, at cost` | Aset | Jumlah yang anda bayar untuk aset |
| `Fixed assets, accumulated depreciation` | Aset (negatif) | Semua susut nilai yang dicaj setakat ini |
| `Fixed assets - depreciation` | Perbelanjaan | Susut nilai yang dicaj dalam tempoh itu |

**Nilai buku** = kos − susut nilai terkumpul. Inilah nilai aset itu dibawa pada kunci kira-kira.

## 1. Cipta aset

Hidupkan `Fixed Assets` melalui `Customize`. Klik `New Fixed Asset`.

| Medan | Apa yang perlu diisi |
|---|---|
| `Item code` | Pilihan: nombor aset |
| `Item name` | Contohnya “Van penghantaran, ABC-123” |
| `Description` | Pilihan: nombor siri, lokasi |
| `Depreciation rate` | Peratus setahun. Digunakan oleh helaian kerja susut nilai |
| `Division` | Jika anda menggunakan bahagian |
| Akaun kawalan | Jika anda telah mencipta akaun kawalan tersuai, untuk kos dan untuk susut nilai terkumpul |
| `Custom depreciation expense account` | Untuk mengecaj susut nilai aset ini ke akaun perbelanjaan yang lain |

Tiada medan kos. Kos datang daripada transaksi yang anda gunakan untuk membelinya.

## 2. Rekodkan belian

Pada bayaran atau invois belian untuk aset itu:

1. Pada baris, pilih akaun `Fixed assets, at cost`.
2. Pilih aset itu dalam medan `Fixed asset` yang muncul.
3. Masukkan amaun.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Aset tetap, mengikut kos (Van penghantaran) | 20,000.00 | |
| Baki & baki setara | | 20,000.00 |

`Acquisition cost` aset itu kini dipaparkan pada tab `Fixed Assets`.

Mencipta aset tidak merekodkan apa-apa dalam akaun anda. Sehingga anda memasukkan belian itu, aset tersebut berada pada tab `Fixed Assets` tanpa kos. Dokumen yang anda gunakan bergantung pada cara anda membayar:

| Cara anda membelinya | Rekodkan |
|---|---|
| Dibayar serta-merta daripada akaun bank atau tunai | Bayaran |
| Secara kredit daripada pembekal | [Invois belian](/purchases/purchase-invoices/) |
| Seseorang membayar dengan wangnya sendiri | [Tuntutan perbelanjaan](/purchases/expense-claims/) |
| Dengan pinjaman yang dibayar terus kepada penjual | [Catatan jurnal](/accountants/journal-entries/): debitkan `Fixed assets, at cost` → aset itu, kreditkan akaun pinjaman |

::: note Bayaran balik pinjaman bukan sebahagian daripada aset
Apabila pinjaman membiayai sesuatu aset, cipta akaun liabiliti untuk pinjaman itu dahulu. Bayaran balik direkodkan ke akaun pinjaman itu, dan faedahnya ke akaun perbelanjaan. Bayaran itu tidak mengubah kos, susut nilai atau nilai buku aset.
:::

Kos kemudian yang menambah baik aset, seperti enjin baharu, ditambah dengan cara yang sama. Kerja baik pulih dan servis ialah perbelanjaan biasa.

Jika anda sudah memiliki aset itu sebelum mula menggunakan Manager, masukkan kos dan susut nilainya setakat ini di bawah `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Rekodkan susut nilai

Manager tidak mengira susut nilai secara automatik. Anda yang memasukkan susut nilai, lazimnya sekali setahun atau sekali sebulan.

Hidupkan `Depreciation Entries`. Klik `New Depreciation Entry`.

| Medan | Apa yang perlu diisi |
|---|---|
| `Date` | Hari terakhir tempoh itu |
| `Reference`, `Description` | Pilihan |
| Baris | `Fixed asset` dan `Amount` bagi setiap aset |

| Akaun | Debit | Kredit |
|---|--:|--:|
| Aset tetap - susut nilai | 4,000.00 | |
| Aset tetap, susut nilai terkumpul (Van penghantaran) | | 4,000.00 |

Manager menjumlahkan apa yang anda masukkan. Pada tab `Fixed Assets`, klik angka `Depreciation` sesuatu aset untuk melihat setiap catatan yang dibuat untuknya.

::: example Garis lurus, bulanan
Sebuah mesin pembungkusan berharga 10,500 dan dijangka tahan 10 tahun, iaitu 120 bulan. Setiap bulan anda memasukkan 10,500 ÷ 120 = 87.50.
:::

### Biar Manager mengiranya

`Reports` → `Depreciation Calculation Worksheet` mengira amaun itu untuk anda.

1. Klik `New Report` dan masukkan tempohnya.
2. Bagi setiap aset, laporan itu menunjukkan susut nilai yang dikiranya, susut nilai yang sudah anda masukkan untuk tempoh itu, dan perbezaannya.
3. Klik `New Depreciation Entry` pada laporan itu. Manager mengisi catatan susut nilai dengan perbezaan tersebut, bertarikh hari terakhir tempoh itu. Semak angkanya, ubah mana-mana yang perlu, dan klik `Create`.

Helaian kerja itu menggunakan kaedah **baki berkurangan**: pada setiap tempoh, `Depreciation rate` aset dikenakan pada nilai buku di awal tempoh, berkadar dengan bilangan hari. Aset yang dibeli dalam tempoh itu disusutnilaikan dari hari anda membelinya.

Dua perkara yang perlu diketahui:

- **Bekerja mengikut urutan tarikh.** Helaian kerja itu bermula daripada nilai buku setiap aset pada hari pertama tempoh. Jika susut nilai bagi tempoh yang lebih awal belum dimasukkan, nilai buku itu terlalu tinggi, begitu juga hasilnya. Masukkan tempoh yang lebih awal dahulu.
- **Kadar itu adalah bagi setiap 365 hari.** Susut nilai sehari ialah kadar tahunan ÷ 365, jadi tahun lompat menghasilkan angka yang lebih tinggi sedikit daripada tahun biasa.

### Perbandingan dua kaedah

| Kaedah | Caj setiap tahun | Corak |
|---|---|---|
| Garis lurus | Kos × kadar | Sama setiap tahun, sehingga sifar |
| Baki berkurangan | Nilai buku × kadar | Lebih besar pada mulanya, lebih kecil kemudian, tidak pernah betul-betul sifar |

<div data-widget="depreciation"></div>

Jika anda menggunakan kaedah garis lurus, atau apa-apa kaedah yang ditetapkan oleh peraturan cukai anda, kira sendiri amaun itu dan taipkannya ke dalam catatan susut nilai. Helaian kerja itu satu kemudahan, bukan satu kemestian.

## Membaca tab Aset Tetap

| Lajur | Maksud |
|---|---|
| `Acquisition cost` | Jumlah keseluruhan yang anda bayar |
| `Depreciation` | Susut nilai terkumpul |
| `Book value` | Kos tolak susut nilai |
| `Status` | `Active` atau `Disposed` |

`Reports` → `Fixed Asset Summary` menunjukkan kos, susut nilai dan nilai buku bagi sesuatu tempoh: sebuah daftar aset tetap.

## 4. Jual atau lupuskan aset

Apabila sesuatu aset dijual, dilupuskan sebagai sekerap, hilang atau diberikan kepada orang lain, keluarkannya daripada kunci kira-kira. Jika tidak, kos dan susut nilai terkumpul terus membesar dengan aset yang tidak lagi anda miliki.

Lakukannya mengikut urutan ini:

1. **Caj susut nilai** sehingga tarikh pelupusan, jika itu dasar anda.
2. **Jika anda menjualnya, rekodkan jualan itu dahulu.** Masukkan resit (atau invois jualan, jika pembeli membayar kemudian) bertarikh pada atau sebelum tarikh pelupusan. Pada baris, pilih akaun `Fixed assets, at cost` kemudian aset itu, dan masukkan harga jualan. Ini mengurangkan nilai aset itu dalam buku anda.
3. **Tandakannya sebagai dilupuskan.** Sunting aset itu, tandakan `Disposed fixed asset`, masukkan `Date of disposal` dan klik `Update`.

Pada tarikh pelupusan, Manager mengeluarkan apa-apa yang masih tinggal bagi aset itu dalam `Fixed assets, at cost` dan dalam `Fixed assets, accumulated depreciation`, dan memasukkan perbezaannya ke akaun perbelanjaan `Fixed assets - loss on disposal`. Untuk menggunakan akaun lain, pilih akaun itu dalam medan `Account` yang muncul di sebelah tarikh.

Oleh sebab harga jualan sudah ditolak daripada aset itu, amaun yang sampai ke `Fixed assets - loss on disposal` ialah nilai buku tolak harga jualan: kerugian anda atas jualan itu. Jika anda menjual dengan harga melebihi nilai buku, amaun itu menjadi perbelanjaan negatif, iaitu keuntungan. Jika anda melupuskan aset itu dan tidak mendapat apa-apa, amaun itu ialah keseluruhan nilai buku.

::: example
Van itu berharga 20,000 dan mempunyai susut nilai terkumpul 12,000, jadi nilai bukunya 8,000. Anda menjualnya dengan harga 9,500.

Resitnya:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Baki & baki setara | 9,500.00 | |
| Aset tetap, mengikut kos (Van penghantaran) | | 9,500.00 |

Pelupusan, yang dibuat oleh Manager:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Aset tetap, susut nilai terkumpul (Van penghantaran) | 12,000.00 | |
| Aset tetap, mengikut kos (Van penghantaran) | | 10,500.00 |
| Aset tetap - kerugian atas pelupusan | | 1,500.00 |

Kredit 1,500 dalam akaun perbelanjaan: keuntungan 1,500 atas jualan itu.
:::

::: warning Rekodkan jualan sebelum anda menandakan kotak itu
Aset yang sudah dilupuskan tidak lagi boleh dipilih pada transaksi baharu, dan hanya amaun bertarikh pada atau sebelum tarikh pelupusan yang dimasukkan dalam pelupusan. Jika anda sudah melupuskan aset itu, sama ada buang tanda pada kotak itu, masukkan jualan dan tandakannya semula, atau rekodkan resit itu terus ke `Fixed assets - loss on disposal`. Angka keuntungannya sama bagi kedua-dua cara.
:::

`Reports` → `Fixed Asset Summary` menunjukkan gambaran penuh bagi sesuatu tempoh. Bagi setiap aset, belian muncul di bawah `Acquisition cost`, jualan yang direkodkan seperti di atas di bawah `Consideration received`, dan amaun yang dikeluarkan semasa pelupusan di bawah `Profit (loss)`. Jualan yang direkodkan terus ke `Fixed assets - loss on disposal` tidak muncul dalam laporan ini, kerana jualan itu tidak dicatat ke aset tersebut.

Aset yang dilupuskan kekal pada tab `Fixed Assets` dengan status `Disposed`, dan sejarahnya disimpan.

## Menghapus kira keseluruhan kos pada tahun pertama

Sesetengah peraturan cukai membenarkan anda menolak kos penuh sesuatu aset pada tahun anda membelinya. Cipta juga aset itu dan rekodkan belian seperti di atas. Kemudian masukkan catatan susut nilai untuk keseluruhan kos. Aset itu kekal dalam daftar anda dengan nilai buku sifar, dan itulah yang anda mahu: anda masih memilikinya, dan jika anda menjualnya kemudian, harga jualan itu ialah keuntungan.

Jika peraturan sedemikian menghendaki aset itu terus digunakan selama beberapa tahun, jejakinya dengan [ruangan khas](/customize/custom-fields/) pada aset tetap, contohnya tarikh aset itu mula digunakan, kaedah yang dipakai dan tarikh tempoh itu berakhir. Apabila dipaparkan sebagai lajur, ruangan itu menjadikan tab `Fixed Assets` sebuah daftar yang boleh anda semak sebelum melupuskan apa-apa.

## Barang bernilai rendah

Kebanyakan perniagaan menetapkan satu had, dan belian di bawah had itu dianggap perbelanjaan sahaja walaupun barangnya tahan bertahun-tahun: pengokot, kerusi. Peraturan cukai anda mungkin sudah menetapkan had ini untuk anda.
