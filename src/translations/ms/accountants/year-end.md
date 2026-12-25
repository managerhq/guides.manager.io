---
title: "Akhir tahun dan perdapatan terkumpul"
navTitle: "Akhir tahun"
description: "Manager tidak mempunyai catatan penutup. Cara perdapatan terkumpul berfungsi, apa yang perlu dilakukan pada akhir tahun kewangan, dan senarai semak."
sourceHash: "44fa56712d7b"
---
Dalam banyak sistem perakaunan, anda “menutup tahun”: satu proses memindahkan untung tahun itu ke perdapatan terkumpul (perolehan tertahan) dan menetapkan semula akaun pendapatan dan perbelanjaan kepada sifar. Manager tidak mempunyai proses sebegitu, kerana Manager tidak memerlukannya.

## Cara ia berfungsi

Setiap amaun yang dipos ke akaun pendapatan atau perbelanjaan juga dikira, pada saat yang sama, dalam `Retained earnings` pada kunci kira-kira.

Jadi:

- **Kunci kira-kira sentiasa merangkumi untung setakat ini.** Pada mana-mana tarikh, `Retained earnings` ialah semua untung dan rugi yang pernah direkodkan sehingga tarikh itu, ditambah apa-apa yang dipos terus ke `Retained earnings`.
- **Penyata untung rugi hanya menjumlahkan satu julat tarikh.** Bagi 1 Januari hingga 31 Disember, penyata itu menunjukkan tahun tersebut. Tahun baharu bermula pada sifar kerana anda meminta tarikh yang berbeza.

::: owner
Bayangkan sebuah kereta. Odometer menunjukkan setiap kilometer yang pernah dipandu: itulah perdapatan terkumpul. Meter perjalanan menunjukkan kilometer sejak kali terakhir anda memilih untuk mula mengira: itulah penyata untung rugi. Memulakan tahun baharu sama seperti menekan butang meter perjalanan. Tiada apa-apa berlaku pada odometer.
:::

Pada tab `Summary`, `Net profit (loss)` di sebelah kanan sudah terkandung dalam `Retained earnings` di sebelah kiri.

## Maksud “beralih ke tahun baharu” dalam Manager

Satu perkara sahaja: ubah tarikh yang anda lihat.

1. Pada tab `Summary` klik `Edit`.
2. Tandakan `Show balances for specified period`.
3. Tetapkan `From` kepada hari pertama tahun kewangan baharu.
4. Klik `Update`.

Bagi laporan, cipta laporan baharu, atau klon laporan tahun lepas dan ubah tarikhnya.

## Melihat untung tahun ini berasingan daripada tahun-tahun terdahulu

Kunci kira-kira menunjukkan satu angka `Retained earnings`. Untuk melihat komponennya, gunakan `Reports` → `Statement of Changes in Equity`. Bagi perdapatan terkumpul, laporan ini menunjukkan baki pada awal tempoh, untung atau rugi bagi tempoh itu, pergerakan lain, dan baki pada akhir tempoh.

## Memindahkan untung kepada pemilik

Apa yang berlaku kepada untung bergantung pada jenis perniagaan. Tiada satu pun daripadanya berlaku secara automatik.

| Perniagaan | Apa yang biasanya berlaku | Caranya |
|---|---|---|
| Pemilik tunggal | Untung menjadi milik pemilik. Ramai yang membiarkannya dalam `Retained earnings`; ada yang memindahkannya ke akaun modal pemilik | Catatan jurnal: debit `Retained earnings`, kredit `Capital Accounts` → pemilik |
| Perkongsian | Untung dibahagikan antara rakan kongsi mengikut perjanjian | Catatan jurnal: debit `Retained earnings`, kredit akaun modal setiap rakan kongsi |
| Syarikat | Untung kekal dalam `Retained earnings` sehingga dividen diisytiharkan | Catatan jurnal: debit `Retained earnings`, kredit akaun “Dividen belum bayar” |

Contoh berangka ada dalam [Catatan jurnal](/accountants/journal-entries/).

## Susunan yang lebih ringkas untuk pemilik tunggal

Jika anda satu-satunya pemilik, semua untung ialah milik anda dan begitu juga semua yang ada dalam `Retained earnings`. Maka anda boleh mengetepikan akaun modal dan pemindahan akhir tahun sama sekali.

1. Pergi ke `Settings` → `Chart of Accounts`, klik `Edit` di sebelah `Retained earnings` dan namakannya semula, contohnya kepada “Ekuiti pemilik”.
2. Apabila anda memasukkan wang ke dalam perniagaan, rekodkan resit itu pada akaun tersebut. Apabila anda mengeluarkan wang, rekodkan bayaran itu padanya.
3. Berikan baris-baris itu keterangan yang konsisten, seperti “Ambilan” dan “Modal dimasukkan”.

Kunci kira-kira kemudiannya mempunyai satu baris ekuiti sahaja. Untuk melihat berapa banyak yang telah anda ambil tahun ini, cipta `Statement of Changes in Equity` bagi tahun itu: pergerakan pada akaun itu dijumlahkan mengikut keterangan, jadi semua baris yang berketerangan “Ambilan” muncul sebagai satu angka di sebelah untung tahun itu.

Cara ini sesuai untuk perniagaan dengan seorang pemilik sahaja. Dengan rakan kongsi atau pemegang saham, anda perlu tahu bahagian setiap orang, dan untuk itulah [akaun modal](/assets/capital-accounts/) diwujudkan.

## Senarai semak akhir tahun

| Langkah | Panduan |
|---|---|
| Sesuaikan setiap akaun bank dengan penyatanya pada tarikh akhir tahun | [Penyesuaian bank](/banking/reconciliation/) |
| Kosongkan `Suspense` dan transaksi bank yang belum dikategorikan | [Akaun Tergantung](/accountants/suspense/) |
| Semak `Aged Receivables`. Hapus kira hutang yang tidak akan dibayar | [Pelanggan](/sales/customers/) |
| Semak `Aged Payables`. Periksa jika ada invois pembekal yang belum dimasukkan | [Pembekal](/purchases/suppliers/) |
| Kira stok. Hapus kira kekurangan. Jalankan `Inventory Cost Correction` | [Pengekosan inventori](/inventory/costing/) |
| Masukkan susut nilai bagi tahun itu | [Aset tetap dan susut nilai](/assets/fixed-assets/) |
| Masukkan akruan dan prabayar | [Catatan jurnal](/accountants/journal-entries/) |
| Masukkan kadar tukaran bagi tarikh akhir tahun, jika anda mempunyai mata wang asing | [Sediakan mata wang](/currencies/setup/) |
| Semak `Tax payable` dengan penyata cukai anda | [Laporan cukai](/tax/tax-reports/) |
| Hasilkan penyata untung rugi, kunci kira-kira dan imbangan duga | [Penyata kewangan](/reports/financial-statements/) |
| Buat sandaran dan simpan | [Sandaran dan pemulihan](/admin/backup/) |
| Tetapkan tarikh kunci kepada tarikh akhir tahun | [Tarikh kunci](/accountants/lock-date/) |
| Alihkan tempoh `Summary` ke tahun baharu | Di atas |
