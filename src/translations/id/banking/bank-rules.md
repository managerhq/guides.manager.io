---
title: "Aturan bank"
description: "Ajari Manager mengategorikan transaksi bank hasil impor untuk Anda, dengan mencocokkan kata-kata di dalam keterangannya."
sourceHash: "aab639849be3"
---
Aturan bank berbunyi: “jika transaksi hasil impor tampak seperti ini, kategorikan seperti itu”. Setelah beberapa bulan menyusun aturan, sebagian besar isi setiap impor akan terkategori dengan sendirinya.

Aturan hanya berlaku untuk transaksi hasil impor yang belum terkategori. Aturan tidak pernah mengubah transaksi yang Anda masukkan sendiri atau yang sudah Anda kategorikan.

## Membuat aturan

Cara termudah adalah dari daftar transaksi tak terkategori: di samping transaksi yang belum memiliki aturan yang cocok, gunakan tombol untuk membuat aturan. Manager mengisikan keterangannya untuk Anda.

Anda juga dapat membuka `Settings` → `Bank Rules`. Ada dua daftar: `Receipt Rules` untuk uang masuk dan `Payment Rules` untuk uang keluar. Klik `New Receipt Rule` atau `New Payment Rule`.

### Syarat-syaratnya

Semua syarat harus terpenuhi agar aturan cocok.

| Syarat | Arti |
|---|---|
| `If bank account is:` | Aturan hanya berlaku untuk akun ini. Kosongkan agar berlaku untuk akun mana pun |
| `... and amount is` | `Any amount`, `Exactly`, `More than`, atau `Less than` suatu angka |
| `... and description contains` | Satu atau beberapa kata atau frasa. Keterangan transaksi harus memuat semuanya. Huruf besar dan kecil tidak dibedakan |

Aturan memerlukan sedikitnya satu kata keterangan. Aturan tanpa kata keterangan tidak akan pernah cocok.

### Hasilnya

| Kolom isian | Arti |
|---|---|
| `Paid by` atau `Payee` | Pelanggan, pemasok, atau nama lain yang dicantumkan pada transaksi |
| Baris | Satu atau beberapa baris, masing-masing dengan `Account` atau `Item`, dan secara opsional `Description`, `Tax Code`, dan `Division` |

Untuk memecah transaksi, tambahkan lebih dari satu baris. Setiap baris diisi dengan `Exact amount` atau `Percentage`. Persentase dihitung dari sisa setelah jumlah pasti dikurangkan.

## Contoh

**Sewa kepada pemilik gedung**

- Keterangan memuat: `ACME PROPERTY`
- Baris: akun `Rent`

**Biaya bank, yang selalu kecil**

- Keterangan memuat: `FEE`
- Jumlahnya: `Less than` 50
- Baris: akun `Bank charges`

**Tagihan telepon yang 30% untuk keperluan pribadi**

- Keterangan memuat: `TELCO MOBILE`
- Baris 1: akun `Telephone`, `Percentage` 70
- Baris 2: akun `Capital Accounts` → pemilik → pengambilan dana, `Percentage` 30

**Pelanggan tetap yang membayar lewat transfer**

- Keterangan memuat: `BLUE HARBOUR CAFE`
- Dibayar oleh: pelanggan Blue Harbour Café
- Baris: akun `Accounts receivable` → Blue Harbour Café

Manager kemudian mengalokasikan uang itu ke faktur tertua pelanggan tersebut yang belum dibayar. Lihat [Menerima pembayaran](/sales/getting-paid/).

## Jika lebih dari satu aturan cocok

Manager memakai aturan yang paling spesifik: aturan yang kata-kata keterangannya paling panjang secara keseluruhan. Jadi aturan untuk `FUEL STATION MAIN ST` mengalahkan aturan untuk `FUEL`.

## Menerapkan aturan

1. Di `Bank and Cash Accounts`, klik angka di bawah `Uncategorized Receipts` atau `Uncategorized Payments`.
2. Baris yang memiliki aturan yang cocok menampilkan akun yang disarankan.
3. Jika saran keliru karena aturannya keliru, klik `Edit Bank Rule` pada baris itu lalu perbaiki aturannya.
4. Centang baris yang Anda setujui, atau centang semuanya.
5. Klik `Batch Update`.

Transaksi yang Anda kategorikan sendiri dengan `Edit` langsung keluar dari daftar, sehingga yang Anda centang biasanya hanya transaksi yang cocok dengan aturan.

## Kiat menyusun aturan yang baik

- **Gunakan teks terpendek yang unik.** Keterangan dari bank sering memuat tanggal dan nomor referensi yang berubah-ubah. Cocokkan `NETFLIX`, bukan `NETFLIX.COM 0412 REF 88213`.
- **Gunakan syarat jumlah untuk membedakan** dua hal dari penerima yang sama, misalnya langganan bulanan dan langganan tahunan.
- **Cantumkan nama di dalam aturan.** Transaksi hasil impor datang tanpa pelanggan atau pemasok. Aturan adalah cara termudah untuk mengisi `Paid by` atau `Payee`.
- **Jangan buat aturan untuk transaksi sekali saja.** Transaksi yang tidak akan terulang lebih cepat dikategorikan dengan `Edit` daripada dengan aturan yang tidak akan pernah Anda pakai dua kali.
- **Periksa saran sebelum menerapkannya.** Aturan yang cocok dengan `SHELL` juga akan cocok dengan “SHELLEY CONSULTING”.
- **Rapikan.** Tandai aturan untuk pemasok yang tidak lagi Anda pakai sebagai nonaktif.
