---
title: "Bahagian dan projek"
description: "Dua cara untuk melihat untung bagi sebahagian daripada perniagaan. Bahagian untuk unit yang kekal seperti cawangan, projek untuk kerja yang ada permulaan dan penghujung."
sourceHash: "bb71ad9292a0"
---
Satu set buku masih dapat menjawab “bagaimana prestasi cawangan Sydney?” atau “adakah kita mendapat untung daripada kerja pengubahsuaian Smith?”. Manager mempunyai dua alat untuk tujuan ini.

| | Bahagian | Projek |
|---|---|---|
| Untuk | Unit perniagaan yang kekal: cawangan, jabatan, dana, rangkaian produk | Kerja yang ada permulaan dan penghujung: kontrak pembinaan, acara, tugasan klien |
| Menjejaki | Pendapatan, perbelanjaan, dan juga aset serta liabiliti | Pendapatan dan perbelanjaan sahaja |
| Disediakan di | `Settings` → `Divisions` | Tab `Projects` |
| Memberi anda | Penyata untung rugi dan kunci kira-kira bagi setiap bahagian, bersebelahan | Angka untung bagi setiap projek |

Anda boleh menggunakan kedua-duanya serentak.

## Bahagian

### Cipta bahagian

`Settings` → `Divisions` → `New Division`. Masukkan `Name` dan, jika mahu, `Code`.

Apabila sesuatu bahagian ditutup, sunting bahagian itu dan tandakan `Inactive`. Bahagian itu tidak lagi ditawarkan pada transaksi baharu dan kekal dalam laporan bagi tempoh terdahulu.

### Tandakan transaksi

Sebaik sahaja satu bahagian wujud, medan `Division` muncul di dua jenis tempat.

**Pada baris transaksi**, apabila akaun pada baris itu ialah akaun pendapatan atau perbelanjaan, akaun kunci kira-kira yang anda cipta, atau `Retained earnings`. Anda memilih bahagian bagi baris itu.

**Pada rekod**, bagi perkara yang dimiliki sepenuhnya oleh satu bahagian. Anda menetapkan bahagian sekali sahaja pada rekod itu dan setiap transaksinya akan mengikut:

- akaun bank dan tunai
- pelanggan dan pembekal
- pekerja
- aset tetap dan aset tak ketara
- item inventori
- akaun modal dan akaun khas
- pembayar tuntutan perbelanjaan

Rekod tanpa bahagian dimiliki oleh perniagaan secara keseluruhan. Bakinya muncul pada penyata bagi keseluruhan perniagaan dan tidak muncul dalam lajur mana-mana bahagian.

Untuk membahagikan satu kos antara beberapa bahagian, masukkannya pada beberapa baris, satu bagi setiap bahagian, masing-masing dengan sebahagian daripada amaun itu.

::: tip Menambah bahagian pada perniagaan sedia ada
Anda tidak perlu bermula semula. Cipta bahagian, kemudian sunting setiap akaun bank, pelanggan, pembekal, aset dan rekod lain lalu pilih bahagiannya. Transaksi terdahulunya akan mengikut.
:::

### Apabila bahagian berurusan sesama sendiri

Jika akaun bank satu bahagian membayar perbelanjaan bahagian lain, bahagian pertama telah meminjamkan wang kepada bahagian kedua. Manager memastikan setiap bahagian seimbang dengan mengepos perbezaannya ke akaun yang dipanggil `Interdivisional loan`. Akaun ini dipaparkan pada kunci kira-kira sesuatu bahagian dan bersih menjadi sifar bagi keseluruhan perniagaan.

### Laporan mengikut bahagian

Pada `Profit and Loss Statement`, `Balance Sheet` dan `Trial Balance`, setiap lajur boleh ditetapkan kepada satu bahagian. Tambah satu lajur bagi setiap bahagian untuk membandingkannya secara bersebelahan, dan biarkan `Division` kosong dalam satu lajur lagi untuk menunjukkan keseluruhan perniagaan. Lihat [Penyata kewangan](/reports/financial-statements/).

Lajur sesuatu bahagian hanya mengandungi apa yang ditandakan dengan bahagian itu. Pendapatan dan perbelanjaan yang tidak ditandakan hanya muncul dalam lajur keseluruhan perniagaan, jadi jumlah lajur-lajur bahagian mungkin tidak sama dengannya.

`Reports` → `Division Exception Report` mencari apa yang anda terlupa tandakan. Bagi sesuatu tempoh, laporan ini menyenaraikan akaun pendapatan dan perbelanjaan yang mempunyai amaun tanpa bahagian. Klik sesuatu amaun untuk melihat transaksinya, dan buka setiap satunya dengan `Edit` untuk menambah bahagian. Laporan ini hanya dapat memberitahu anda bahawa bahagian tiada, bukan bahawa bahagian yang dipilih itu betul.

## Projek

### Cipta projek

Hidupkan tab `Projects` dengan `Customize`. Klik `New Project` dan masukkan `Name`.

### Tandakan transaksi

Medan `Project` muncul pada baris resit, bayaran, invois jualan dan belian, nota kredit dan debit, catatan jurnal, tuntutan perbelanjaan, penyata gaji, hapus kira inventori dan pesanan belian. Medan ini ditawarkan apabila baris itu ialah pendapatan atau perbelanjaan. Baris yang hanya memindahkan wang antara akaun kunci kira-kira, seperti membayar invois, tidak ditandakan. Pendapatan atau perbelanjaan itu sudah ditandakan pada invois, dan menandakan bayarannya juga akan mengiranya dua kali.

Jangan tambah akaun pada carta akaun anda untuk sesuatu projek. Projek berakhir, tetapi akaun kekal pada penyata anda selama-lamanya.

### Membaca tab Projek

| Lajur | Maksud |
|---|---|
| `Income` | Pendapatan yang ditandakan kepada projek |
| `Expenses` | Perbelanjaan yang ditandakan kepada projek |
| `Profit` | Pendapatan tolak perbelanjaan. Klik untuk melihat penyata untung bagi projek itu |
| `Purchase Orders` | Pesanan belian bagi projek yang belum diinvoiskan: kos yang sudah menjadi komitmen anda |
| `Revised profit` | Untung tolak komitmen tersebut |

Apabila sesuatu projek selesai, tandakan `Inactive` padanya. Projek itu hilang daripada senarai dan sejarahnya dikekalkan.

## Yang mana patut saya gunakan?

- Jika anda mungkin mahukan **kunci kira-kira** baginya, atau unit itu akan wujud selagi perniagaan wujud: bahagian.
- Jika kerja itu berakhir, dan anda hanya mahu tahu sama ada kerja itu menguntungkan: projek.
- Jika anda hanya mahu melabel sesuatu, contohnya jurujual mana yang membuat sesuatu jualan, gunakan [ruangan khas](/customize/custom-fields/).
