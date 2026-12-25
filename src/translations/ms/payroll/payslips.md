---
title: "Penyata gaji"
description: "Sediakan butiran penyata gaji, cipta penyata gaji, bayar pekerja, dan serahkan apa yang telah anda potong. Disertai contoh lengkap."
sourceHash: "594e5123bd7a"
---
Penyata gaji menyatakan apa yang diperoleh seorang pekerja dalam sesuatu tempoh gaji, apa yang dipotong, dan apa yang diterimanya. Dalam buku akaun anda, penyata gaji merekodkan kos gaji dan apa yang anda berhutang kepada pekerja, pihak berkuasa cukai dan pihak lain.

Penyata gaji tidak menggerakkan wang. Membayar pekerja ialah langkah yang berasingan.

::: note Manager tidak mengira cukai
Manager tidak mengetahui jadual cukai pendapatan atau kadar keselamatan sosial negara anda. Anda yang mengira potongan, atau menggunakan kalkulator daripada pihak berkuasa cukai anda, dan memasukkan amaunnya. Semak `Extensions` pada bar atas: sesetengah negara mempunyai tambahan untuk gaji.
:::

## 1. Sediakan butiran penyata gaji

Butiran penyata gaji ialah blok binaannya: jenis-jenis pendapatan, potongan dan caruman yang muncul pada penyata gaji anda. Sediakannya sekali sahaja di `Settings` → `Payslip Items`.

| Jenis | Apakah ia | Contoh | Anda memilih |
|---|---|---|---|
| Pendapatan | Apa yang diperoleh pekerja | Gaji, upah mengikut jam, kerja lebih masa, bonus, komisen | Akaun perbelanjaan, seperti “Gaji” |
| Potongan | Dipotong daripada gaji pekerja | Cukai pendapatan yang dipotong, caruman pencen pekerja, bayaran balik pinjaman | Biasanya akaun liabiliti, seperti “Cukai gaji belum bayar” |
| Caruman | Dibayar oleh anda sebagai tambahan kepada gaji pekerja | Caruman pencen majikan, keselamatan sosial majikan | Satu akaun perbelanjaan dan satu akaun liabiliti |

Cipta akaun itu dahulu dalam [carta akaun](/accountants/chart-of-accounts/) anda. Akaun yang lazim:

- Perbelanjaan: “Upah dan gaji”, “Caruman pencen majikan”
- Liabiliti: “Cukai gaji belum bayar”, “Pencen belum bayar”

Butiran tanpa akaun menghantar amaunnya ke `Suspense`.

Beberapa perkara yang membantu apabila anda menentukan butiran dan akaun:

- **Butiran ialah apa yang dilihat oleh pekerja. Akaun ialah apa yang anda lihat.** Beberapa butiran boleh berkongsi satu akaun. “Gaji biasa”, “Gaji cuti” dan “Kerja lebih masa” semuanya boleh pergi ke “Upah dan gaji”, atau masing-masing ke akaun sendiri jika anda mahu melihatnya secara berasingan dalam penyata untung rugi. Semak sama ada pihak berkuasa cukai anda meminta sesetengah jenis bayaran dilaporkan secara berasingan.
- **Pilih akaun sesuatu potongan dengan bertanya siapa yang mendapat wang itu.** Cukai pergi kepada pihak berkuasa cukai dan yuran kesatuan kepada kesatuan sekerja, jadi akaunnya ialah akaun liabiliti. Potongan yang disimpan oleh perniagaan itu sendiri, seperti bayaran balik pinjaman kakitangan, pergi ke akaun aset yang menyimpan pinjaman itu. Lihat [Pendahuluan dan pinjaman kepada kakitangan](/payroll/employees/#advances-and-loans-to-staff).
- **Caruman ialah kos dan juga hutang.** Anda membayarnya sebagai tambahan kepada gaji pekerja, jadi ia satu perbelanjaan. Anda belum lagi menyerahkannya, jadi ia juga satu liabiliti. Sebab itulah butiran caruman mempunyai dua akaun. Caruman pencen majikan dan pekerja boleh berkongsi satu akaun liabiliti, kerana kedua-duanya pergi ke kumpulan wang yang sama.
- **Butiran lama.** Tandakan `Inactive` pada butiran yang tidak lagi anda gunakan. Butiran itu kekal pada penyata gaji yang lepas.

## 2. Cipta penyata gaji

Hidupkan `Payslips` melalui `Customize`. Klik `New Payslip`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Date` | Tarikh gaji, atau hari terakhir tempoh gaji |
| `Reference` | Pilihan |
| `Employee` | Untuk siapa penyata itu |
| `Description` | Contohnya “Gaji bulan Mac” |
| Baris `Earnings` | `Item`, `Description` (pilihan), `Units` dan kadar (contohnya jam × kadar sejam; bagi gaji bulanan, 1 × amaunnya). Baris ini ialah baris pendapatan |
| Baris `Deductions` | `Item`, `Amount` |
| Baris `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Mencetak jumlah tahun hingga kini pada penyata gaji. Masukkan tarikh mula jumlah itu dikira |

Klik `Create`. Penyata gaji itu menunjukkan `Gross pay`, `Deduction`, `Net pay` dan `Contribution`.

- **Gaji kasar** (pada skrin: “Bayaran kasar”) = jumlah pendapatan
- **Gaji bersih** (pada skrin: “Jumlah Bayaran”) = gaji kasar − potongan. Inilah yang diterima oleh pekerja.
- **Caruman** tidak mengubah gaji bersih.

## 3. Contoh lengkap

Maria memperoleh 3,000 sebulan. Anda memotong 450 untuk cukai pendapatan dan 150 untuk pencennya. Anda mencarum 240 lagi ke dalam pencennya.

| | Amaun |
|---|--:|
| Pendapatan: Gaji | 3,000.00 |
| Potongan: Cukai pendapatan | 450.00 |
| Potongan: Pencen (pekerja) | 150.00 |
| **Gaji bersih** | **2,400.00** |
| Caruman: Pencen (majikan) | 240.00 |

Kesan penyata gaji itu pada akaun anda:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Upah dan gaji | 3,000.00 | |
| Caruman pencen majikan | 240.00 | |
| Cukai gaji belum bayar | | 450.00 |
| Pencen belum bayar | | 390.00 |
| Akaun penjelasan kakitangan (Maria) | | 2,400.00 |

Kos gaji anda bagi bulan itu ialah 3,240. Anda berhutang 2,400 kepada Maria, 450 kepada pihak berkuasa cukai dan 390 kepada kumpulan wang pencen.

## 4. Bayar pekerja

Terdapat tiga cara untuk memulakan bayaran. Kesemuanya berakhir dengan catatan yang sama.

| Situasi | Lakukan ini |
|---|---|
| Satu penyata gaji bagi seorang pekerja | Buka penyata gaji itu dan klik `Copy to` → `New Payment`. Baris itu diisi dengan `Employee clearing account`, pekerja itu dan gaji bersihnya. Pilih akaun bank dalam `Paid from` |
| Semua orang sekali gus, pada hari gaji | Pada tab `Employees`, buka `Amount to pay` dan klik `New Payment`. Bayaran itu mempunyai satu baris bagi setiap pekerja yang anda berhutang kepadanya, dengan amaun yang terhutang. Dalam `Payee`, masukkan sesuatu seperti “Gaji” |
| Secara manual | `Payments` → `New Payment`. `Paid from`: akaun bank anda. Baris: `Account` `Employee clearing account`, kemudian pekerja itu. Amaun: apa yang anda bayar |

Jika anda berhutang kepada seorang pekerja bagi lebih daripada satu penyata gaji, atau bagi tuntutan perbelanjaan juga, bayar keseluruhan bakinya dalam satu baris. Klik baki itu pada tab `Employees` untuk melihat butir-butirnya.

Merekodkan bayaran tidak menghantar apa-apa wang. Anda masih perlu membuat pindahan bank, menulis cek atau mengisi sampul gaji.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun penjelasan kakitangan (Maria) | 2,400.00 | |
| Baki & baki setara | | 2,400.00 |

Baki Maria kembali kepada sifar.

::: warning Jangan rekodkan gaji yang dibayar sebagai perbelanjaan
Perbelanjaan itu telah direkodkan oleh penyata gaji. Jika bayaran itu turut pergi ke “Gaji”, kos gaji anda menjadi dua kali ganda dan `Employee clearing account` terus bertambah. Bayaran kepada kakitangan pergi ke `Employee clearing account`.
:::

## 5. Serahkan potongan

Apabila anda membayar pihak berkuasa cukai, rekodkan bayaran ke “Cukai gaji belum bayar”. Apabila anda membayar kumpulan wang pencen, rekodkan bayaran ke “Pencen belum bayar”. Akaun-akaun itu sepatutnya kembali kepada sifar selepas setiap bayaran.

## Penyata gaji yang berulang

Bagi kakitangan bergaji tetap yang penyata gajinya sama setiap bulan, sediakan penyata gaji berulang di `Settings` → `Recurring Transactions`. Lihat [Transaksi berulang](/customize/recurring-transactions/).

## Menghantar penyata gaji

Dari skrin paparan sesuatu penyata gaji, gunakan `Print`, `PDF` atau `Email`. Untuk mencetak keseluruhan pusingan bayaran gaji sekali gus, gunakan `Batch View` pada tab `Payslips`.

## Projek dan bahagian

Baris pendapatan boleh membawa `Project` dan `Division`, supaya kos gaji boleh dicaj kepada sesuatu kerja atau jabatan.

## Soalan lazim

**Seorang pekerja dibayar amaun yang salah.** Sunting penyata gaji itu. Bakinya menunjukkan bezanya, yang anda selesaikan dengan bayaran yang berikutnya.

**Gaji cuti, gaji cuti sakit, elaun.** Cipta butiran pendapatan bagi setiap jenis yang ingin anda lihat secara berasingan pada penyata gaji dan dalam `Payslip Summary`.

**Manfaat yang dikenakan cukai tetapi tidak dibayar secara tunai.** Tambahkannya sebagai butiran pendapatan dan tolak amaun yang sama dengan butiran potongan, supaya gaji bersih tidak berubah manakala jumlah untuk cukai adalah betul.

**Kontraktor.** Kontraktor yang menginvoiskan anda ialah pembekal, bukan pekerja.
