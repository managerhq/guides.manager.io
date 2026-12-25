---
title: "Klaim pengeluaran"
description: "Catat biaya usaha yang dibayar seseorang dengan uang pribadinya, lalu ganti uang tersebut."
---
Seorang pegawai membeli kertas printer dengan kartunya sendiri. Pemilik membayar makan siang bisnis secara tunai dari dompetnya. Bukan perusahaan yang membayar, jadi tidak ada pembayaran yang perlu dicatat. Namun ada beban, dan perusahaan sekarang berutang kepada orang tersebut.

Klaim pengeluaran mencatat keduanya.

Gunakan juga klaim pengeluaran untuk biaya usaha yang dibebankan ke kartu kredit pribadi. Jangan mendaftarkan kartu pribadi itu sebagai rekening bank.

Klaim pengeluaran juga cocok untuk tunjangan: tarif per kilometer atas pemakaian mobil pribadi, atau uang makan harian. Tidak ada toko yang dibayar, tetapi perusahaan menanggung biaya dan berutang kepada orang tersebut. Jelaskan tunjangannya di `Payee` atau `Description`, misalnya "Tunjangan jarak tempuh", lalu masukkan kuantitas dan tarifnya pada baris.

Aktifkan `Expense Claims` melalui `Customize`.

## Siapa yang dapat menjadi pembayar

| Pembayar | Didaftarkan di | Perusahaan kemudian berutang kepadanya melalui |
|---|---|---|
| Pegawai | Tabulasi `Employees` | `Employee clearing account` |
| Pemilik | Tabulasi `Capital Accounts` | Akun modalnya |
| Orang lain | `Settings` → `Expense Claim Payers` | `Expense claims` |

Satu orang dapat didaftarkan di lebih dari satu tempat tersebut. Seorang sekutu, misalnya, dapat ditambahkan juga sebagai pembayar klaim pengeluaran agar klaim sehari-hari tidak masuk ke akun modalnya. Orang itu lalu muncul dua kali di daftar `Paid by`, jadi beri kedua catatan itu nama yang mudah Anda bedakan.

## Memasukkan klaim

Buka `Expense Claims` dan klik `New Expense Claim`.

| Kolom | Yang diisi |
|---|---|
| `Date` | Tanggal pada struk |
| `Reference` | Opsional |
| `Paid by` | Orang yang membayar |
| `Payee` | Toko atau pemasok yang menerima uangnya |
| `Description` | Opsional |
| Baris | `Account` (akun beban), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Centang jika jumlah pada struk sudah termasuk pajak, seperti yang biasanya terjadi |

Lampirkan foto struk setelah menyimpan.

Jika biaya itu akan ditagihkan lagi kepada pelanggan, pilih `Billable expenses` sebagai akun, lalu pilih pelanggannya. Lihat [Waktu dan beban yang dapat ditagihkan](/sales/billable-time/).

## Pengaruhnya

Klaim seorang pegawai sebesar 66.00 untuk alat tulis kantor, termasuk pajak 10%:

| Akun | Debit | Kredit |
|---|--:|--:|
| Alat tulis kantor | 60.00 | |
| Utang Pajak | 6.00 | |
| Ayat Silang - Gaji (pegawai) | | 66.00 |

## Mengganti uang orang tersebut

Catat pembayaran ke akun yang sama dengan akun yang dikredit oleh klaim:

| Pembayarnya adalah | Baris pembayaran |
|---|---|
| Pegawai | `Employee clearing account` → pegawai. Atau tambahkan jumlahnya ke pembayaran gaji berikutnya: klaim itu sudah termasuk dalam saldo pegawai |
| Pemilik | Sering kali tidak perlu apa-apa. Klaim itu menambah utang perusahaan kepada pemilik, seperti setoran modal. Jika Anda memang membayarkannya: `Capital Accounts` → pemilik |
| Pembayar klaim pengeluaran | `Expense claims` → pembayar |

Direktur atau pengusaha perorangan yang didaftarkan sebagai pembayar klaim pengeluaran mungkin tidak ingin uangnya dikembalikan. Kalau begitu, selesaikan klaim dengan [penjurnalan](/accountants/journal-entries/): debit `Expense claims` → pembayar, kredit akun pinjaman direktur atau akun ekuitas pemilik.

## Klaim pengeluaran atau pembayaran?

| Siapa yang membayar | Gunakan |
|---|---|
| Perusahaan, dari rekening bank, kartu, atau kasnya | Pembayaran |
| Seseorang, dari uang pribadinya | Klaim pengeluaran |
| Pemasok, secara kredit | Faktur pembelian |

`Reports` → `Expense Claims Summary` menampilkan klaim, penggantian, dan saldo yang masih terutang untuk setiap pembayar klaim pengeluaran. Laporan ini tidak mencakup klaim pegawai, yang ada dalam saldo tiap pegawai di tabulasi `Employees`, maupun klaim pemilik, yang ada di akun modal mereka. Jika Anda ingin klaim semua orang ada dalam satu laporan, daftarkan semua orang sebagai pembayar klaim pengeluaran.
