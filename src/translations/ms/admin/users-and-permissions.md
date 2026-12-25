---
title: "Pengguna dan kebenaran"
description: "Pada edisi pelayan dan edisi awan, beri setiap orang log masuk sendiri dan tentukan apa yang boleh mereka lihat dan lakukan."
sourceHash: "51271923cc98"
---
Edisi desktop mempunyai seorang pengguna, yang boleh melakukan semuanya, dan tiada log masuk. Tab `Users` di situ hanya memberitahu anda bahawa akses berbilang pengguna memerlukan edisi pelayan atau edisi awan.

Pada **edisi pelayan dan edisi awan**, setiap orang mempunyai nama pengguna dan kata laluan sendiri, dan anda menentukan apa yang boleh dilihat oleh setiap orang.

## Dua peranan

| Peranan | Boleh |
|---|---|
| `Administrator` | Melihat setiap perniagaan. Menambah dan membuang perniagaan. Menambah, mengubah dan membuang pengguna |
| `Restricted user` | Melihat hanya perniagaan yang anda tugaskan, dan di dalam setiap satu hanya apa yang anda benarkan |

Pastikan bilangan pentadbir kecil.

Pengguna dengan nama pengguna “administrator” ialah pengguna terbina dalam. Pengguna ini sentiasa wujud dan sentiasa menjadi pentadbir. Pentadbir lain, yang anda tambah sendiri, mempunyai kuasa yang sama.

::: warning Pentadbir melihat setiap perniagaan
Jika anda menyimpan buku akaun beberapa klien yang tidak berkaitan pada satu pelayan atau satu akaun awan, jangan jadikan kakitangan klien sebagai pentadbir: mereka akan melihat klien anda yang lain. Jadikan orang yang bertanggungjawab atas sesebuah perniagaan sebagai `Restricted user`, tugaskan perniagaan itu sahaja, dan beri `Full access` kepadanya.
:::

## Tambah pengguna

1. Klik `Users` pada bar atas.
2. Klik `New User`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Name` | Nama orang itu |
| `Email address` | Diperlukan untuk menetapkan semula kata laluan melalui e-mel |
| `Username` | Nama pengguna yang mereka taip untuk log masuk. Nama ini disimpan dalam huruf kecil |
| `Password` | Kata laluan pertama mereka. Mereka boleh menukarnya |
| `Role` | `Administrator` atau `Restricted user` |
| `Businesses` | Bagi pengguna terhad: perniagaan mana yang boleh mereka buka |
| `Enforce multi-factor authentication` | Mewajibkan kod daripada aplikasi pengesah semasa log masuk |

3. Klik `Create`.

Pengguna terhad yang telah ditugaskan sesebuah perniagaan boleh membukanya, tetapi tidak nampak apa-apa di dalamnya sehingga anda menetapkan kebenaran mereka.

Seorang pengguna tidak semestinya seorang manusia. Satu pasukan yang berkongsi tugas boleh berkongsi satu log masuk, tetapi `History` kemudiannya tidak dapat memberitahu anda siapa antara mereka yang membuat sesuatu perubahan.

## Tetapkan kebenaran

Pada skrin `Users`, klik sebuah perniagaan di bawah nama pengguna itu. Atau, di dalam perniagaan, pergi ke `Settings` → `User Permissions`.

Pilih `Access type`:

| Jenis akses | Memberi |
|---|---|
| `Full access` | Semua perkara dalam perniagaan itu, termasuk `Backup`, `History`, `Rename` dan `Customize` |
| `Custom access` | Hanya apa yang anda tandakan |

Dengan `Custom access`, anda menandakan **tab** satu per satu, **laporan** satu per satu dan **tetapan** satu per satu. Bagi setiap tab, anda memilih satu tahap:

| Tahap | Pengguna boleh |
|---|---|
| `View` | Melihat |
| `View, Create` | Melihat dan menambah |
| `View, Create, Update` | Melihat, menambah dan mengubah |
| `View, Create, Update, Delete` | Semua perkara pada tab itu |

Jika anda memberi akses kepada `Bank and Cash Accounts`, anda juga boleh mengehadkan pengguna kepada akaun tertentu.

### Siapa yang boleh menetapkan kebenaran

Pentadbir, dan mana-mana pengguna terhad yang mempunyai `Full access` kepada perniagaan itu. Pengguna sedemikian menguruskan perniagaan itu sepenuhnya, termasuk kebenaran pengguna lain bagi perniagaan itu, di bawah `Settings` → `User Permissions`: klik `New User Permissions` dan taip `Username` orang itu dengan tepat. Apa yang tidak boleh mereka lakukan ialah mencipta pengguna atau menugaskan perniagaan kepada pengguna. Hanya pentadbir yang boleh.

Kebenaran disimpan di dalam perniagaan, mengikut nama pengguna. Anda boleh menyediakannya sebelum pengguna itu diberi perniagaan tersebut. Kebenaran itu berkuat kuasa apabila pentadbir menugaskan perniagaan itu.

Pengguna dengan `Custom access` tidak boleh membuka `User Permissions`. Jika pengguna berakses penuh menukar akses mereka sendiri kepada `Custom access`, mereka tidak boleh menukarnya kembali. Pentadbir yang perlu melakukannya.

### Contoh

| Orang | Kebenaran |
|---|---|
| Pembantu jualan yang mengeluarkan invois | `Customers`: Papar, Cipta, Kemaskini. `Sales Invoices` dan `Sales Quotes`: Papar, Cipta, Kemaskini. Tiada yang lain |
| Pekerja gudang | `Inventory Items`: Papar. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Papar, Cipta |
| Pengurus pengeluaran | `Inventory Items`: Papar. `Production Orders`: Papar, Cipta |
| Pegawai kawalan kredit yang menuntut bayaran | `Customers` dan `Sales Invoices`: Papar. `Receipts`: Papar, Cipta. `Credit Notes` dan `Late Payment Fees`: Papar, Cipta, Kemaskini. Laporan Penghutang Lama. Tiada `Summary` |
| Seseorang yang menjaga rekod kakitangan | `Employees` sahaja |
| Penyimpan kira-kira | Kebanyakan tab dengan Papar, Cipta, Kemaskini, Hapus. Laporan. Tiada `Settings` → `Lock Date` |
| Akauntan anda | `Full access` |
| Pemilik yang hanya mahu melihat | `Summary` dan laporan: Papar |

`View, Create` tanpa `Update` sesuai untuk rekod yang tidak sepatutnya diubah setelah dimasukkan, seperti resit: orang itu boleh menambah resit tetapi perlu meminta orang lain membetulkannya. Tab yang sensitif, seperti `Capital Accounts` dan `Payslips`, boleh dibiarkan kepada pemilik sahaja.

Orang yang tiada akses kepada sesuatu tab tidak nampak tab itu. Orang yang tiada akses kepada `Summary` dan laporan tidak dapat melihat keuntungan anda.

## Semak apa yang dilihat oleh pengguna

Pada skrin `Users`, `Impersonate` melog masuk anda sebagai pengguna itu, supaya anda dapat melihat dengan tepat apa yang mereka lihat. Log keluar untuk kembali ke akaun anda sendiri.

## Log masuk

Pengguna pergi ke alamat pelayan atau akaun awan anda, memasukkan nama pengguna, klik `Next`, kemudian memasukkan kata laluan dan klik `Login`.

### Pengesahan multi-faktor

Apabila `Enforce multi-factor authentication` ditandakan, pengguna ditunjukkan kod QR pada log masuk mereka yang seterusnya. Mereka mengimbasnya dengan aplikasi pengesah pada telefon. Sejak itu, log masuk juga memerlukan kod enam digit daripada aplikasi tersebut.

Hidupkan ciri ini sekurang-kurangnya untuk pentadbir.

### Kata laluan

- Pengguna menukar kata laluan mereka sendiri dengan mengklik nama mereka pada bar atas.
- Pentadbir boleh menetapkan kata laluan baharu untuk sesiapa sahaja pada skrin `Users`.
- Pada edisi pelayan, pautan `Forgot password?` muncul pada skrin log masuk jika pelayan telah disediakan untuk menghantar e-mel. Lihat [Edisi pelayan](/admin/server-edition/).

## Apabila seseorang berhenti

Buang pengguna mereka pada skrin `Users`, atau tukar kata laluan mereka. Apa yang telah mereka masukkan tetap ada, dan `History` masih menunjukkan nama mereka padanya.

## Siapa buat apa

`History`, di bahagian atas sebelah kanan setiap perniagaan, merekodkan setiap penciptaan, perubahan dan pemadaman berserta nama pengguna dan masanya. Lihat [Sejarah, kemas kini dan penyelenggaraan](/admin/history-and-updates/).

## Logo anda pada skrin log masuk

Pada skrin `Users`, butang imej di sebelah `New User` membolehkan anda memuat naik logo yang ditunjukkan pada halaman log masuk. Fail itu mestilah PNG yang lebih kecil daripada 1 MB.

Hanya ada satu logo log masuk untuk seluruh pemasangan. Setiap pengguna bagi setiap perniagaan melihatnya, jadi firma perakaunan yang mengehos klien-kliennya boleh menunjukkan logonya sendiri di situ. Logo ini tiada kaitan dengan logo yang dicetak pada dokumen sesebuah perniagaan, yang ditetapkan di bawah `Settings` → `Business Details`.

## Pelanggan yang melihat invois mereka sendiri

Itu ciri yang berbeza: portal pelanggan. Lihat [Pelanggan](/sales/customers/).
