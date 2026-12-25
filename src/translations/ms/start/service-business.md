---
title: "Sediakan perniagaan perkhidmatan seorang diri"
navTitle: "Perniagaan perkhidmatan seorang diri"
description: "Persediaan untuk pekerja bebas, perunding, tukang dan orang lain yang bekerja sendiri dan menjual masa mereka. Tab mana yang perlu dihidupkan, akaun mana yang perlu dicipta, dan apa yang boleh ditinggalkan."
sourceHash: "dbb04d141310"
---
Persediaan ini sesuai jika anda bekerja sendiri dan menjual perkhidmatan: akauntan, peguam, perunding, tukang paip, tukang kayu, juruteknik pembaikan, pereka, pembangun perisian. Anda tidak menyimpan stok, tidak mempunyai pekerja, biasanya membayar terus semasa membeli, dan tidak mempunyai rakan kongsi.

Anda mahu memberi sebut harga, mengeluarkan invois, merekodkan masa dan kos bagi setiap kerja, mengenakan cukai jika perlu, dan melihat berapa pendapatan anda. Semua langkah di bawah mengambil masa kira-kira setengah jam.

## 1. Cipta perniagaan

Cipta perniagaan itu dan masukkan butiran serta logo anda: lihat [Pasang dan cipta perniagaan](/start/install/).

## 2. Hidupkan tab

Klik `Customize` dan tandakan tab berikut.

| Tab | Sebab |
|---|---|
| `Bank and Cash Accounts` | Setiap perniagaan memerlukan sekurang-kurangnya satu tempat simpanan wang, walaupun hanya poket anda sendiri |
| `Receipts`, `Payments` | Wang masuk dan wang keluar |
| `Customers`, `Sales Invoices` | Untuk mengebil klien dan melihat siapa yang masih berhutang dengan anda |
| `Capital Accounts` | Untuk merekodkan wang yang anda masukkan ke dalam perniagaan dan yang anda keluarkan daripadanya |

Tambah yang berikut hanya jika berkaitan.

| Tab atau tetapan | Tambah jika |
|---|---|
| `Sales Quotes` | Klien menjangkakan sebut harga, anggaran atau cadangan sebelum anda memulakan kerja |
| `Billable Time` | Anda mengenakan caj mengikut jam. Lihat [Masa dan perbelanjaan boleh dibil](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Anda membayar bahan atau kos lain bagi pihak klien dan mengenakan caj itu semula kepada mereka |
| `Expense Claims` | Anda kerap membayar kos perniagaan dengan wang peribadi. Lihat [Tuntutan perbelanjaan](/purchases/expense-claims/) |
| `Inter Account Transfers` | Anda mempunyai lebih daripada satu akaun bank atau tunai dan memindahkan wang antara akaun itu |
| `Fixed Assets` | Anda memiliki peralatan, perkakas atau kenderaan yang anda susut nilaikan. Lihat [Aset tetap](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Anda membeli secara kredit dan membayar invois pembekal kemudian |

Jika anda tidak pasti tentang sesuatu tab, biarkan tab itu dimatikan. Anda boleh menambahnya pada hari anda memerlukannya.

## 3. Tambah akaun bank anda

Tambah setiap akaun yang digunakan oleh perniagaan: lihat [Akaun bank dan tunai](/banking/bank-accounts/). Kad kredit perniagaan dan tabung wang runcit ditambah dengan cara yang sama.

## 4. Cipta akaun anda

Pergi ke `Settings` → `Chart of Accounts` dan cipta akaun pendapatan dan perbelanjaan yang anda perlukan. Pastikan senarai itu pendek.

| Jenis | Contoh |
|---|---|
| Pendapatan | “Yuran”, atau “Kerja mengikut jam” dan “Kerja harga tetap” jika anda mahu melihatnya secara berasingan. “Pendapatan lain” untuk perkara yang sekali-sekala |
| Perbelanjaan | “Sewa”, “Telefon dan internet”, “Perjalanan”, “Perkakas dan peralatan”, “Insurans”, “Yuran profesional”, “Caj bank” |

::: tip Padankan dengan borang nyata cukai anda
Lihat kategori perbelanjaan pada borang nyata cukai yang anda failkan sebagai orang yang bekerja sendiri, dan namakan akaun perbelanjaan anda mengikut kategori itu. Pada akhir tahun, angka-angkanya boleh terus dimasukkan.
:::

Akaun yang diperlukan oleh tab ditambah oleh Manager apabila anda mula-mula menggunakan tab itu: `Accounts receivable` dengan invois pertama anda, `Billable time` dengan catatan masa pertama anda. Anda boleh menamakannya semula, tetapi tidak boleh memadamnya selagi akaun itu digunakan. Bagi pemilik tunggal, `Retained earnings` hanya bermaksud untung yang anda tinggalkan dalam perniagaan. Anda boleh menamakannya semula kepada sesuatu seperti “Ekuiti pemilik”. Lihat [Carta akaun](/accountants/chart-of-accounts/).

## 5. Tambah diri anda sebagai pemilik

Buka `Capital Accounts` dan tambah satu akaun modal atas nama anda sendiri. Wang yang anda masukkan ialah resit ke akaun itu. Wang yang anda ambil untuk diri sendiri ialah bayaran kepada akaun itu. Kedua-duanya bukan pendapatan dan bukan perbelanjaan. Lihat [Akaun modal](/assets/capital-accounts/).

## 6. Cukai, jika anda mengenakannya

Jika anda mesti mengenakan cukai jualan, VAT atau GST ke atas perkhidmatan anda, cipta kod cukai di bawah `Settings` → `Tax Codes` sebelum invois pertama anda: lihat [Kod cukai](/tax/tax-codes/). Semak `Extensions` pada bar atas terlebih dahulu, kalau-kalau sudah ada persediaan untuk negara anda. Jika perkhidmatan anda tidak dikenakan cukai, langkau langkah ini dan medan cukai tidak akan mengganggu anda.

## 7. Jadikan invois kelihatan kemas

- Tetapkan nombor invois automatik dan terma bayaran biasa anda dengan `Form Defaults` pada tab `Sales Invoices`.
- Letakkan butiran bank dan arahan bayaran anda dalam pengaki: lihat [Tema dan pengaki](/customize/themes-and-footers/).
- Sediakan [e-mel](/customize/email/) supaya anda boleh menghantar invois dari Manager.

## Urusan harian

| Apa yang berlaku | Apa yang anda rekodkan |
|---|---|
| Klien meminta harga | Sebut harga jualan. Apabila mereka bersetuju, gunakan `Copy to` untuk membuat invois |
| Anda bekerja mengikut jam | Masa boleh dibil, sambil anda bekerja. Masukkan ke dalam invois apabila anda mengebil klien |
| Anda menyiapkan sesuatu kerja | Invois jualan |
| Klien membayar | Resit terhadap invois itu. Lihat [Menerima bayaran](/sales/getting-paid/) |
| Anda membeli sesuatu untuk perniagaan daripada akaun perniagaan | Bayaran, ke akaun perbelanjaan |
| Anda membeli sesuatu untuk perniagaan dengan wang sendiri | Tuntutan perbelanjaan dengan diri anda sebagai `Paid by` |
| Anda membeli bahan untuk kerja seorang klien | Bayaran ke `Billable expenses`, dengan klien itu dipilih |
| Anda mengambil wang untuk diri sendiri | Bayaran ke akaun modal anda |

## Kekalkan agar mudah

- Jika setiap klien membayar serta-merta dan tiada sesiapa memerlukan invois, anda boleh meninggalkan `Customers` dan `Sales Invoices` dan merekodkan setiap jualan sebagai resit.
- Jika anda bermula di pertengahan tahun, atau berpindah daripada perisian lain, masukkan kedudukan pembukaan anda: lihat [Persediaan sebenar](/start/setup-checklist/).
- Tidak pasti bagaimana sesuatu akan berfungsi? Cuba dahulu dalam [perniagaan ujian](/start/practice-business/).
