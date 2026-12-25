---
title: "Peraturan bank"
description: "Ajar Manager mengkategorikan transaksi bank yang diimport untuk anda, dengan memadankan perkataan dalam keterangannya."
sourceHash: "aab639849be3"
---
Peraturan bank menyatakan: “apabila transaksi yang diimport kelihatan begini, kategorikannya begitu”. Selepas beberapa bulan membina peraturan, sebahagian besar setiap import akan terkategori dengan sendirinya.

Peraturan hanya digunakan pada transaksi yang diimport dan belum berkategori. Peraturan tidak sekali-kali mengubah transaksi yang anda masukkan secara manual atau yang telah anda kategorikan.

## Cipta peraturan

Cara paling mudah ialah dari senarai transaksi tidak berkategori: di sebelah transaksi yang tiada peraturan sepadan, gunakan butang untuk mencipta peraturan. Manager mengisi keterangannya untuk anda.

Anda juga boleh pergi ke `Settings` → `Bank Rules`. Terdapat dua senarai: `Receipt Rules` untuk wang masuk dan `Payment Rules` untuk wang keluar. Klik `New Receipt Rule` atau `New Payment Rule`.

### Syarat

Semua syarat mesti dipenuhi supaya peraturan itu sepadan.

| Syarat | Maksud |
|---|---|
| `If bank account is:` | Peraturan digunakan untuk akaun ini sahaja. Biarkan kosong untuk mana-mana akaun |
| `... and amount is` | `Any amount`, `Exactly`, `More than` atau `Less than` suatu angka |
| `... and description contains` | Satu atau lebih perkataan atau frasa. Keterangan transaksi mesti mengandungi setiap satunya. Huruf besar dan huruf kecil tidak dibezakan |

Peraturan memerlukan sekurang-kurangnya satu perkataan keterangan. Peraturan tanpa perkataan keterangan tidak akan sepadan dengan apa-apa.

### Hasil

| Medan | Maksud |
|---|---|
| `Paid by` atau `Payee` | Pelanggan, pembekal atau nama lain yang diletakkan pada transaksi |
| Baris | Satu atau lebih baris, setiap satunya dengan `Account` atau `Item`, dan jika mahu, `Description`, `Tax Code` dan `Division` |

Untuk memecahkan transaksi, tambah lebih daripada satu baris. Setiap baris mengambil sama ada `Exact amount` atau `Percentage`. Peratusan dikira atas baki selepas amaun tepat ditolak.

## Contoh

**Sewa kepada tuan rumah**

- Keterangan mengandungi: `ACME PROPERTY`
- Baris: akaun `Rent`

**Caj bank, yang sentiasa kecil**

- Keterangan mengandungi: `FEE`
- Jumlah adalah: `Less than` 50
- Baris: akaun `Bank charges`

**Bil telefon yang 30% daripadanya untuk kegunaan peribadi**

- Keterangan mengandungi: `TELCO MOBILE`
- Baris 1: akaun `Telephone`, `Percentage` 70
- Baris 2: akaun `Capital Accounts` → pemilik → ambilan, `Percentage` 30

**Pelanggan tetap yang membayar melalui pindahan bank**

- Keterangan mengandungi: `BLUE HARBOUR CAFE`
- Dibayar oleh: pelanggan Blue Harbour Café
- Baris: akaun `Accounts receivable` → Blue Harbour Café

Manager kemudiannya menggunakan wang itu untuk invois belum dibayar yang paling lama bagi pelanggan tersebut. Lihat [Menerima bayaran](/sales/getting-paid/).

## Apabila lebih daripada satu peraturan sepadan

Manager menggunakan peraturan yang paling khusus: peraturan yang jumlah panjang perkataan keterangannya paling besar. Maka peraturan untuk `FUEL STATION MAIN ST` mengatasi peraturan untuk `FUEL`.

## Gunakan peraturan

1. Pada `Bank and Cash Accounts`, klik angka di bawah `Uncategorized Receipts` atau `Uncategorized Payments`.
2. Baris yang mempunyai peraturan sepadan menunjukkan akaun yang dicadangkan.
3. Jika cadangan itu salah kerana peraturannya salah, klik `Edit Bank Rule` pada baris itu dan betulkan peraturan tersebut.
4. Tandakan baris yang anda setujui, atau tandakan semuanya.
5. Klik `Batch Update`.

Transaksi yang anda kategorikan secara manual dengan `Edit` terus keluar daripada senarai, jadi yang anda tandakan biasanya hanyalah transaksi yang dipadankan oleh peraturan.

## Petua untuk peraturan yang baik

- **Gunakan teks terpendek yang unik.** Keterangan bank sering mengandungi tarikh dan nombor rujukan yang berubah-ubah. Padankan `NETFLIX`, bukan `NETFLIX.COM 0412 REF 88213`.
- **Gunakan syarat amaun untuk membezakan** dua perkara daripada penerima yang sama, seperti langganan bulanan dan langganan tahunan.
- **Letakkan nama dalam peraturan.** Transaksi yang diimport tiba tanpa pelanggan atau pembekal. Peraturan ialah cara paling mudah untuk mengisi `Paid by` atau `Payee`.
- **Jangan buat peraturan untuk transaksi sekali sahaja.** Transaksi yang tidak akan berulang lebih cepat dikategorikan dengan `Edit` daripada dengan peraturan yang tidak akan anda gunakan buat kali kedua.
- **Semak cadangan sebelum menggunakannya.** Peraturan yang sepadan dengan `SHELL` juga akan sepadan dengan “SHELLEY CONSULTING”.
- **Kemaskan senarai.** Tandakan peraturan bagi pembekal yang tidak lagi anda gunakan sebagai tidak aktif.
