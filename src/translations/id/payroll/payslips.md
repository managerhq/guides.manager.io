---
title: "Slip gaji"
description: "Siapkan komponen slip gaji, buat slip gaji, bayar pegawai, dan setorkan apa yang Anda potong. Dilengkapi contoh lengkap."
sourceHash: "594e5123bd7a"
---
Slip gaji menyatakan berapa penghasilan seorang pegawai dalam satu periode penggajian, berapa yang dipotong, dan berapa yang ia terima. Dalam pembukuan Anda, slip gaji mencatat beban gaji serta jumlah yang Anda utang kepada pegawai, otoritas pajak, dan pihak lain.

Slip gaji tidak memindahkan uang. Membayar pegawai adalah langkah tersendiri.

::: note Manager tidak menghitung pajak
Manager tidak mengetahui tabel pajak penghasilan atau tarif jaminan sosial negara Anda. Anda yang menghitung potongannya, atau memakai kalkulator dari otoritas pajak Anda, lalu memasukkan jumlahnya. Periksa `Extensions` di bilah atas: beberapa negara memiliki pengaya penggajian.
:::

## 1. Menyiapkan komponen slip gaji

Komponen slip gaji adalah unsur penyusunnya: jenis-jenis pendapatan, potongan, dan kontribusi yang muncul pada slip gaji Anda. Siapkan sekali saja di `Settings` → `Payslip Items`.

| Jenis | Apa itu | Contoh | Yang Anda pilih |
|---|---|---|---|
| Pendapatan | Yang diperoleh pegawai | Gaji, upah per jam, lembur, bonus, komisi | Akun beban, misalnya “Gaji” |
| Potongan | Diambil dari gaji pegawai | Pajak penghasilan yang dipotong, iuran pensiun pegawai, cicilan pinjaman | Biasanya akun kewajiban, misalnya “Utang pajak gaji” |
| Kontribusi | Dibayar oleh Anda di luar gaji pegawai | Iuran pensiun pemberi kerja, jaminan sosial pemberi kerja | Akun beban dan akun kewajiban |

Buat dulu akun-akunnya di [bagan akun](/accountants/chart-of-accounts/) Anda. Yang lazim:

- Beban: “Gaji dan Upah”, “Iuran pensiun pemberi kerja”
- Kewajiban: “Utang pajak gaji”, “Utang iuran pensiun”

Komponen tanpa akun mengirim jumlahnya ke `Suspense`.

Beberapa hal yang membantu saat Anda menentukan komponen dan akun:

- **Komponen adalah yang dilihat pegawai. Akun adalah yang Anda lihat.** Beberapa komponen dapat memakai satu akun yang sama. “Upah reguler”, “Upah cuti”, dan “Lembur” semuanya dapat masuk ke “Gaji dan Upah”, atau masing-masing ke akunnya sendiri jika Anda ingin memisahkannya di laporan laba rugi. Periksa apakah otoritas pajak Anda meminta jenis bayaran tertentu dilaporkan secara terpisah.
- **Pilih akun sebuah potongan dengan bertanya siapa yang menerima uangnya.** Pajak masuk ke otoritas pajak dan iuran serikat ke serikat pekerja, jadi keduanya memakai akun kewajiban. Potongan yang disimpan oleh bisnis itu sendiri, seperti cicilan pinjaman pegawai, masuk ke akun aset yang menampung pinjaman tersebut. Lihat [Uang muka dan pinjaman kepada pegawai](/payroll/employees/#advances-and-loans-to-staff).
- **Kontribusi adalah biaya sekaligus utang.** Anda membayarnya di luar gaji pegawai, jadi kontribusi adalah beban. Anda belum menyetorkannya, jadi kontribusi juga merupakan kewajiban. Itulah sebabnya komponen kontribusi memiliki dua akun. Iuran pensiun pemberi kerja dan iuran pensiun pegawai dapat memakai satu akun kewajiban yang sama, karena keduanya masuk ke dana yang sama.
- **Komponen lama.** Centang `Inactive` pada komponen yang tidak lagi Anda gunakan. Komponen itu tetap ada pada slip gaji yang lalu.

## 2. Membuat slip gaji

Aktifkan `Payslips` melalui `Customize`. Klik `New Payslip`.

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Tanggal gajian, atau hari terakhir periode penggajian |
| `Reference` | Opsional |
| `Employee` | Untuk siapa slip gaji itu |
| `Description` | Misalnya “Gaji bulan Maret” |
| Baris `Earnings` | `Item`, `Description` yang opsional, `Units` dan tarif (misalnya jam × tarif per jam; untuk gaji bulanan, 1 × jumlahnya) |
| Baris `Deductions` | `Item`, `Amount` |
| Baris `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Mencetak total sejak awal tahun pada slip gaji. Masukkan tanggal awal penghitungan total itu |

Klik `Create`. Slip gaji menampilkan `Gross pay`, `Deduction`, `Net pay`, dan `Contribution`.

- **Penghasilan bruto** = total pendapatan
- **Penghasilan neto** = penghasilan bruto − potongan. Inilah yang diterima pegawai.
- **Kontribusi** tidak mengubah penghasilan neto.

## 3. Contoh lengkap

Maria berpenghasilan 3,000 sebulan. Anda memotong 450 untuk pajak penghasilan dan 150 untuk pensiunnya. Di luar itu, Anda menyumbang 240 untuk pensiunnya.

| | Jumlah |
|---|--:|
| Pendapatan: Gaji | 3,000.00 |
| Potongan: Pajak penghasilan | 450.00 |
| Potongan: Pensiun (pegawai) | 150.00 |
| **Penghasilan neto** | **2,400.00** |
| Kontribusi: Pensiun (pemberi kerja) | 240.00 |

Pengaruh slip gaji itu pada akun Anda:

| Akun | Debit | Kredit |
|---|--:|--:|
| Gaji dan Upah | 3,000.00 | |
| Iuran pensiun pemberi kerja | 240.00 | |
| Utang pajak gaji | | 450.00 |
| Utang iuran pensiun | | 390.00 |
| Ayat Silang - Gaji (Maria) | | 2,400.00 |

Beban gaji Anda untuk bulan itu adalah 3,240. Anda berutang 2,400 kepada Maria, 450 kepada otoritas pajak, dan 390 kepada dana pensiun.

## 4. Membayar pegawai

Ada tiga cara untuk memulai pembayaran. Semuanya berakhir pada pembukuan yang sama.

| Situasi | Lakukan ini |
|---|---|
| Satu slip gaji untuk satu pegawai | Buka slip gaji itu dan klik `Copy to` → `New Payment`. Barisnya sudah terisi dengan `Employee clearing account`, pegawainya, dan penghasilan neto. Pilih rekening bank di `Paid from` |
| Semua pegawai sekaligus, pada hari gajian | Pada tab `Employees`, buka `Amount to pay` dan klik `New Payment`. Pembayaran itu memiliki satu baris untuk setiap pegawai yang masih harus Anda bayar, beserta jumlah yang terutang. Di `Payee`, isikan misalnya “Penggajian” |
| Secara manual | `Payments` → `New Payment`. `Paid from`: rekening bank Anda. Baris: `Account` `Employee clearing account`, lalu pegawainya. Jumlah: yang Anda bayarkan |

Jika Anda berutang kepada seorang pegawai untuk lebih dari satu slip gaji, atau juga untuk klaim pengeluaran, bayar seluruh saldonya dalam satu baris. Klik saldo pada tab `Employees` untuk melihat rinciannya.

Mencatat pembayaran tidak mengirim uang apa pun. Lakukan juga transfer banknya, tulis ceknya, atau isi amplop gajinya.

| Akun | Debit | Kredit |
|---|--:|--:|
| Ayat Silang - Gaji (Maria) | 2,400.00 | |
| Kas & Setara Kas | | 2,400.00 |

Saldo Maria kembali nol.

::: warning Jangan catat upah yang dibayarkan sebagai beban
Bebannya sudah dicatat oleh slip gaji. Jika pembayarannya juga masuk ke “Gaji”, beban gaji Anda menjadi dua kali lipat dan `Employee clearing account` terus membesar. Pembayaran kepada pegawai masuk ke `Employee clearing account`.
:::

## 5. Menyetorkan potongan

Saat Anda membayar otoritas pajak, catat pembayaran ke “Utang pajak gaji”. Saat Anda membayar dana pensiun, catat pembayaran ke “Utang iuran pensiun”. Akun-akun itu semestinya kembali nol setelah setiap pembayaran.

## Slip gaji yang berulang

Untuk pegawai bergaji tetap yang slip gajinya sama setiap bulan, siapkan slip gaji berulang di `Settings` → `Recurring Transactions`. Lihat [Transaksi berulang](/customize/recurring-transactions/).

## Mengirim slip gaji

Dari layar tampilan slip gaji, gunakan `Print`, `PDF`, atau `Email`. Untuk mencetak seluruh slip gaji satu periode sekaligus, gunakan `Batch View` pada tab `Payslips`.

## Proyek dan divisi

Baris pendapatan dapat memuat `Project` dan `Division`, sehingga beban gaji dapat dibebankan ke suatu pekerjaan atau departemen.

## Pertanyaan umum

**Seorang pegawai dibayar dengan jumlah yang salah.** Sunting slip gajinya. Saldonya menampilkan selisihnya, yang Anda selesaikan pada pembayaran berikutnya.

**Upah cuti, upah selama sakit, tunjangan.** Buat komponen pendapatan untuk setiap jenis yang ingin Anda lihat secara terpisah pada slip gaji dan di `Payslip Summary`.

**Imbalan yang dikenai pajak tetapi tidak dibayarkan tunai.** Tambahkan sebagai komponen pendapatan dan kurangkan jumlah yang sama dengan komponen potongan, sehingga penghasilan neto tidak berubah sementara total untuk pajak tetap benar.

**Kontraktor.** Kontraktor yang menagih Anda dengan faktur adalah pemasok, bukan pegawai.
