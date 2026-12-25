---
title: "Akaun kawalan"
description: "Baris kunci kira-kira yang menjumlahkan pelanggan, pembekal, akaun bank dan lejar subsidiari anda yang lain, serta cara memecahkannya."
sourceHash: "9ddcd3f29660"
---
Akaun kawalan ialah satu baris pada kunci kira-kira yang mewakili banyak baki individu.

::: owner
`Accounts receivable` pada kunci kira-kira anda menyatakan bahawa pelanggan berhutang kepada anda sebanyak 12,400 kesemuanya. Baris itu tidak menyatakan siapa. Tab `Customers` yang menyatakannya: setiap pelanggan mempunyai baki sendiri, dan baki-baki itu berjumlah 12,400. Baris pada kunci kira-kira itu ialah akaun kawalan. Senarai pelanggan di sebaliknya dipanggil lejar subsidiari.
:::

## Akaun kawalan yang dicipta oleh Manager

| Lejar subsidiari (tab) | Akaun kawalan lalai | Kedudukannya |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Aset |
| `Customers` | `Accounts receivable` | Aset |
| `Suppliers` | `Accounts payable` | Liabiliti |
| `Inventory Items` | `Inventory on hand` | Aset |
| `Fixed Assets` | `Fixed assets, at cost` dan `Fixed assets, accumulated depreciation` | Aset |
| `Intangible Assets` | `Intangible assets, at cost` dan `Intangible assets, accumulated amortization` | Aset |
| `Investments` | `Investments` | Aset |
| `Employees` | `Employee clearing account` | Liabiliti |
| `Capital Accounts` | `Capital Accounts` | Ekuiti |
| `Special Accounts` | `Special Accounts` | Aset |

Setiap satunya muncul apabila anda menambah rekod pertama pada tabnya.

## Menggunakan akaun kawalan dalam transaksi

Apabila anda memilih akaun kawalan pada sesuatu baris, Manager bertanya subakaun mana yang anda maksudkan:

- `Accounts receivable` meminta `Customer`, dan `Invoice` sebagai pilihan.
- `Accounts payable` meminta `Supplier`, dan `Invoice` sebagai pilihan.
- `Fixed assets, at cost` meminta `Fixed asset`.
- `Capital Accounts` meminta akaun modal.
- `Employee clearing account` meminta `Employee`.

Jika anda membiarkan subakaun kosong, Manager tidak tahu baki siapa yang perlu diubah lalu mengepos amaun itu ke `Suspense`.

## Mengapa anda mungkin memerlukan lebih daripada satu

Tetapan lalai memberi anda satu baris bagi setiap lejar subsidiari. Kadangkala itu tidak mencukupi:

| Situasi | Akaun kawalan tersuai yang perlu dicipta |
|---|---|
| Kad kredit ialah hutang, bukan aset | Akaun kawalan liabiliti “Kad kredit” bagi akaun bank |
| Anda mahu setiap bank ditunjukkan pada barisnya sendiri | Satu akaun kawalan bagi setiap bank |
| Pinjaman kepada dan daripada pihak berkaitan, disimpan sebagai akaun khas | “Pinjaman belum terima” di bawah aset dan “Pinjaman belum bayar” di bawah liabiliti |
| Kenderaan dan jentera ditunjukkan berasingan | “Kenderaan, mengikut kos”, “Jentera, mengikut kos”, dan akaun susut nilai terkumpul yang sepadan |
| Bahan mentah dan barang siap ditunjukkan berasingan | Dua akaun kawalan inventori |
| Akaun belum terima perdagangan dan bukan perdagangan | Dua akaun kawalan pelanggan |
| Gaji belum bayar dan pinjaman kakitangan | Dua akaun kawalan pekerja |

## Cipta akaun kawalan tersuai

1. Pergi ke `Settings` → `Control Accounts`.
2. Pilih jenis lejar subsidiari yang berkenaan.
3. Klik `New Control Account`.
4. Masukkan `Name`, `Code` jika mahu, dan pilih `Group` pada kunci kira-kira tempat akaun itu patut berada. Klik `Create`.

## Tetapkan rekod kepadanya

Sebaik sahaja sekurang-kurangnya satu akaun kawalan tersuai wujud bagi sesuatu lejar subsidiari, setiap rekod dalam lejar subsidiari itu mempunyai medan `Control account` pada borangnya.

1. Buka rekod itu dengan `Edit`: akaun bank, pelanggan, aset tetap dan sebagainya.
2. Pilih akaun kawalan dalam `Control account`.
3. Klik `Update`.

Jika medan itu dibiarkan kosong, rekod itu kekal pada akaun kawalan lalai. Aset tetap mempunyai dua medan, satu untuk kos dan satu untuk susut nilai terkumpul.

Semua transaksi rekod itu, yang lalu dan yang akan datang, berpindah ke akaun kawalan baharu serta-merta. Jika tiada lagi rekod yang menggunakan akaun kawalan lalai, akaun itu hilang daripada carta akaun. Akaun itu masih menjadi akaun lalai: rekod baharu dengan medan `Control account` yang kosong akan mengembalikannya.

::: example Aset tetap mengikut kategori
Sebuah perniagaan mahu tanah dan bangunan, kenderaan bermotor serta perabot berada pada baris berasingan, masing-masing dengan susut nilai terkumpulnya sendiri.

1. Di bawah `Settings` → `Control Accounts`, cipta tiga akaun kawalan bagi aset tetap mengikut kos: “Tanah dan bangunan”, “Kenderaan bermotor” dan “Perabot”.
2. Cipta tiga lagi bagi susut nilai terkumpul: “Tanah dan bangunan, susut nilai terkumpul” dan begitu juga bagi dua yang lain.
3. Letakkan keenam-enamnya dalam kumpulan kunci kira-kira yang sama, supaya setiap baris kos berada bersama baris susut nilainya.
4. Sunting setiap aset pada tab `Fixed Assets` dan pilih dua akaun kawalannya.
:::

::: example Kad kredit
1. `Settings` → `Control Accounts`, jenis akaun bank, `New Control Account`, nama “Kad kredit”, kumpulan `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nama “Visa Syarikat”, `Control account` “Kad kredit”.
3. Rekodkan belian dengan kad sebagai bayaran daripada “Visa Syarikat”. Rekodkan pelunasan baki kad sebagai pemindahan antara akaun daripada akaun bank anda ke “Visa Syarikat”.

Baki kad itu kini muncul di bawah liabiliti.
:::

## Apabila anda tidak lagi memerlukannya

Buka akaun kawalan itu dengan `Edit` dan tandakan `Inactive`. Akaun itu disembunyikan daripada senarai pilihan dan sejarahnya dikekalkan. Hanya akaun kawalan yang anda cipta boleh dijadikan tidak aktif, bukan akaun terbina dalam.
