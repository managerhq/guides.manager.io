---
title: "Akaun khas"
description: "Tempat yang fleksibel untuk pinjaman, deposit, wang tahanan dan apa-apa lagi yang memerlukan banyak baki berasingan."
sourceHash: "d98f10bb54f2"
---
Kadangkala anda memerlukan banyak akaun daripada jenis yang sama, masing-masing dengan bakinya sendiri, yang bukan pelanggan, pembekal, pekerja mahupun akaun bank. Mencipta akaun berasingan dalam carta akaun untuk setiap satunya akan menyemakkan kunci kira-kira anda. Akaun khas menyelesaikan masalah ini.

Akaun khas berfungsi seperti pelanggan atau pembekal: akaun itu mempunyai bakinya sendiri, dan semua akaun khas daripada satu jenis dijumlahkan menjadi satu baris pada kunci kira-kira.

## Kegunaannya

| Kegunaan | Setiap akaun khas ialah | Akaun kawalan di bawah |
|---|---|---|
| Pinjaman yang anda ambil | Satu pinjaman | Liabiliti |
| Pinjaman yang anda berikan | Seorang peminjam | Aset |
| Deposit cagaran yang anda pegang daripada pelanggan atau penyewa | Seorang pelanggan atau penyewa | Liabiliti |
| Deposit yang telah anda bayar | Seorang tuan rumah atau pembekal | Aset |
| Wang tahanan yang dipegang atas kontrak | Satu kontrak | Aset atau liabiliti |
| Wang yang dipegang secara amanah untuk klien | Seorang klien | Liabiliti |
| Akaun pinjaman pengarah atau pemegang saham | Seorang individu | Liabiliti atau aset |
| Kad hadiah dan kredit kedai | Satu kad atau seorang pelanggan | Liabiliti |

Akaun khas ialah akaun kunci kira-kira sahaja. Akaun ini tidak boleh digunakan untuk pendapatan atau perbelanjaan.

## Persediaan

1. Hidupkan `Special Accounts` melalui `Customize`.
2. Tentukan tempatnya pada kunci kira-kira. Secara lalai, setiap akaun khas dijumlahkan ke dalam satu baris bernama `Special Accounts` di bawah aset. Untuk liabiliti, atau untuk mengasingkan jenis yang berlainan, cipta akaun kawalan tersuai: `Settings` → `Control Accounts`, untuk akaun khas, `New Control Account`, dengan nama seperti “Pinjaman belum bayar” dan kumpulan kunci kira-kira yang betul. Lihat [Akaun kawalan](/accountants/control-accounts/).
3. Klik `New Special Account`.

| Medan | Apa yang perlu diisi |
|---|---|
| `Name` | Contohnya “Pinjaman peralatan, First Bank” |
| `Code` | Pilihan |
| `Currency` | Jika baki itu disimpan dalam mata wang asing |
| `Tax Code` | Kod cukai lalai untuk transaksi pada akaun itu, jika ada |
| `Division` | Jika anda menggunakan bahagian |
| `Control account` | Akaun kawalan tempat akaun itu dijumlahkan |

## Menggunakannya

Pada mana-mana baris resit, bayaran, invois atau catatan jurnal, pilih akaun kawalan (contohnya “Pinjaman belum bayar”) kemudian akaun khas itu.

::: example Pinjaman
1. Akaun kawalan “Pinjaman belum bayar” di bawah liabiliti. Akaun khas “Pinjaman peralatan, First Bank” di dalamnya.
2. Wang pinjaman masuk: resit 30,000 ke “Pinjaman belum bayar” → “Pinjaman peralatan, First Bank”.
3. Setiap bulan anda membayar balik 900, dan 200 daripadanya ialah faedah: bayaran dengan dua baris, 700 ke akaun khas dan 200 ke akaun “Perbelanjaan faedah”.

Tab `Special Accounts` menunjukkan baki yang masih terhutang.
:::

::: example Deposit cagaran pelanggan
1. Akaun kawalan “Deposit pelanggan yang dipegang” di bawah liabiliti. Satu akaun khas bagi setiap pelanggan.
2. Deposit diterima: resit ke akaun khas itu.
3. Deposit dipulangkan: bayaran ke akaun khas itu.
:::

::: example Wang yang dipegang secara amanah
Seorang pengurus hartanah mengutip sewa bagi pihak pemilik bangunan yang diuruskannya. Dia mencipta akaun kawalan “Dana amanah belum bayar” di bawah liabiliti dan satu akaun khas bagi setiap hartanah. Sewa yang diterima pergi ke akaun khas hartanah itu. Wang yang dibayar kepada pemilik, atau dibelanjakan untuk hartanah itu, keluar daripadanya. Kunci kira-kira menunjukkan satu baris sahaja tidak kira berapa banyak hartanah yang diuruskannya, dan tab `Special Accounts` menunjukkan jumlah yang dipegang untuk setiap satunya.
:::

::: example Kredit kedai
1. Akaun kawalan “Kredit kedai” di bawah liabiliti. Satu akaun khas bagi setiap kad hadiah atau pelanggan.
2. Sekeping kad hadiah dijual dengan harga 400: resit ke akaun khas itu.
3. Pelanggan membeli sesuatu berharga 500 dan menggunakan kad itu: resit dengan dua baris, 500 ke akaun jualan anda dan −400 ke akaun khas itu. Pelanggan membayar baki 100.

Akaun khas itu kembali sifar, jadi kredit yang sama tidak boleh digunakan dua kali. Anda boleh menyemak baki pelanggan pada tab `Special Accounts` walaupun mereka terlupa membawa kad.
:::

Apabila sesuatu akaun khas sudah selesai digunakan, seperti pinjaman yang telah dibayar balik sepenuhnya, sunting akaun itu dan tandakan `Inactive`. Akaun itu tidak boleh dipadam selagi ada transaksi yang merujuk kepadanya.

## Akaun khas atau yang lain?

| Anda memerlukan | Gunakan |
|---|---|
| Satu atau dua pinjaman | Akaun liabiliti biasa dalam carta akaun sudah memadai |
| Banyak baki daripada jenis yang sama | Akaun khas |
| Satu baki bagi setiap pemilik | [Akaun modal](/assets/capital-accounts/) |
| Satu baki bagi setiap pelanggan untuk barang dan perkhidmatan | [Pelanggan](/sales/customers/) |
| Bayaran pendahuluan daripada pelanggan untuk sesuatu invois | Akaun pelanggan itu sendiri: lihat [Menerima bayaran](/sales/getting-paid/) |
