---
title: "Untung bukan tunai"
description: "Mengapa perniagaan yang menguntungkan boleh kehabisan wang, apa maksud asas akruan dan asas tunai, dan cara Manager membolehkan anda melihat kedua-duanya."
sourceHash: "eaab2c916b02"
---
Pemilik perniagaan baharu sering melihat baki bank untuk menilai prestasi perniagaan. Itu angka yang salah untuk tujuan tersebut. Sesebuah perniagaan boleh menguntungkan tetapi kekurangan tunai, atau mengalami kerugian dengan baki bank yang sihat.

## Mengapa kedua-duanya berbeza

Empat perkara menggerakkan tunai tanpa menyentuh untung, atau menggerakkan untung tanpa menyentuh tunai:

| Peristiwa | Tunai | Untung |
|---|---|---|
| Anda mengeluarkan invois kepada pelanggan yang membayar pada bulan hadapan | Belum berubah | Bertambah sekarang |
| Pembekal mengebil anda dan anda membayar pada bulan hadapan | Belum berubah | Berkurang sekarang |
| Anda membeli peralatan atau stok | Berkurang sekarang | Belum berubah (ia menjadi perbelanjaan kemudian, sebagai susut nilai atau apabila stok itu dijual) |
| Anda mengambil pinjaman, membayar balik pinjaman, atau pemilik memasukkan atau mengambil wang | Berubah | Tidak pernah berubah |

## Dua cara mengira

**Asas akruan** mengira pendapatan apabila anda memperolehnya (tarikh invois) dan perbelanjaan apabila anda menanggungnya (tarikh bil). Beginilah cara akauntan mengukur prestasi, dan beginilah cara Manager menyimpan buku akaun anda.

**Asas tunai** mengira pendapatan apabila wang masuk dan perbelanjaan apabila wang keluar. Sesetengah pihak berkuasa cukai membenarkan perniagaan kecil membuat laporan dengan cara ini.

Contoh di bawah ialah perniagaan yang sama, dikira dengan kedua-dua cara. Contoh ini bermula dengan satu invois: ubah bulan invois itu dikeluarkan dan bulan invois itu dibayar. Kemudian gunakan butang “+ Tambah” di bahagian atas untuk menambah bayaran sebahagian, dan selepas itu bil pembekal dan sewa.

<div data-widget="cash-accrual"></div>

## Contoh yang sama dalam jadual

Seorang pelanggan diinvoiskan 4,000 pada bulan Januari, membayar separuh pada bulan Februari dan bakinya pada bulan Mac. Bil pembekal sebanyak 1,500 bertarikh Januari dan dibayar pada bulan Februari. Sewa ialah 500 sebulan.

| Bulan | Akruan: pendapatan | Akruan: perbelanjaan | Akruan: untung | Tunai: pendapatan | Tunai: perbelanjaan | Tunai: untung |
|---|--:|--:|--:|--:|--:|--:|
| Januari | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februari | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Mac | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Jumlah** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Jumlahnya sama. Hanya masanya yang berbeza.

## Dalam Manager, anda memilih bagi setiap laporan

Anda tidak pernah memberitahu Manager bahawa “perniagaan ini menggunakan asas tunai”. Anda sentiasa memasukkan invois pada tarikh invois itu dikeluarkan dan resit pada tarikh wang itu diterima. Kemudian, pada setiap laporan, anda memilih `Accounting method`: `Accrual basis` atau `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` dan laporan cukai semuanya mempunyai pilihan ini.
- Tab `Summary` mempunyai kotak semak, `Show balances on cash basis`, dalam borang `Edit`.

Di bawah asas tunai, Manager mengira setiap invois mengikut kadar bahagian yang telah dibayar. Invois yang separuh dibayar menunjukkan separuh daripada pendapatannya dan separuh daripada cukainya. Invois yang belum dibayar terkeluar daripada `Accounts receivable` dan `Accounts payable`.

::: tip Yang mana patut saya gunakan?
Gunakan asas akruan untuk menjalankan perniagaan: asas ini memberitahu anda sama ada anda benar-benar membuat untung. Gunakan asas tunai hanya apabila peraturan cukai anda memintanya. Jika anda tidak pasti yang mana terpakai kepada anda, tanya akauntan atau pihak berkuasa cukai anda.
:::

## Memantau tunai

Untuk melihat ke mana tunai pergi, gunakan yang berikut:

- Tab `Bank and Cash Accounts` menunjukkan baki setiap akaun.
- Laporan `Cash Flow Statement` menerangkan perubahan tunai sepanjang sesuatu tempoh, dipecahkan kepada aktiviti operasi, pelaburan dan pembiayaan.
- Laporan `Aged Receivables` menunjukkan siapa yang berhutang dengan anda dan sudah berapa lama. Invois yang belum dibayar ialah untung yang belum boleh anda belanjakan.

Maklumat lanjut dalam [Penyata kewangan](/reports/financial-statements/).
