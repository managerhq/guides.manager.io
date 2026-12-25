---
title: "Laporan cukai dan pembayaran cukai"
navTitle: "Laporan cukai"
description: "Dapatkan angka untuk penyata cukai anda, semak angka itu, dan rekodkan bayaran kepada pihak berkuasa cukai."
sourceHash: "b35b156167b0"
---
Pada akhir setiap tempoh cukai anda memerlukan dua perkara: angka untuk dimasukkan ke dalam penyata cukai, dan rekod bayaran atau bayaran balik.

## Laporan

Laporan ini terdapat pada tab `Reports` di bawah tajuk `Tax Codes`, setelah anda mempunyai kod cukai.

| Laporan | Menunjukkan | Gunakan untuk |
|---|---|---|
| `Tax Summary` | Bagi setiap kod cukai: cukai yang dikutip atas jualan, cukai yang dibayar atas belian, dan amaun bersih | Angka utama untuk penyata cukai |
| `Tax Audit` | Bagi setiap kod cukai: jualan dan belian bersih serta cukainya, dengan perincian hingga ke setiap transaksi | Menyemak angka dan menjawab soalan mengenainya |
| `Tax Totals` | Bagi setiap kod cukai dan komponen: jumlah sebelum cukai, cukai, jumlah termasuk cukai | Penyata cukai yang meminta jumlah perolehan bercukai |
| `Tax Transactions` | Setiap baris bercukai dalam tempoh itu | Senarai penuh, untuk semakan atau eksport |
| `Tax Reconciliation` | Akaun cukai: baki awal, cukai yang timbul daripada kod cukai, bayaran dan bayaran balik, baki penutup | Membuktikan bahawa kunci kira-kira sepadan dengan penyata cukai anda |
| `Taxable Sales per Customer` | Jualan bercukai dikumpulkan mengikut pelanggan | Penyata cukai yang menyenaraikan pelanggan |
| `Taxable Purchases per Supplier` | Belian bercukai dikumpulkan mengikut pembekal | Penyata cukai yang menyenaraikan pembekal |

## Cipta laporan

1. Klik nama laporan, kemudian `New Report`.
2. Masukkan tempoh dalam `From` dan `To`.
3. Pilih `Accounting method`:
   - `Accrual basis`: cukai dikira pada tarikh invois.
   - `Cash basis`: cukai dikira apabila invois dibayar, berkadaran dengan jumlah yang dibayar.
4. Klik `Create`.

Laporan disimpan. Pada tempoh seterusnya, buka laporan tempoh lepas, klik `Clone` dan ubah tarikhnya.

## Semak sebelum anda memfailkan

1. **Kosongkan akaun `Suspense`** dan kategorikan semua transaksi bank yang diimport. Apa-apa yang belum dikategorikan tiada kod cukai.
2. **Buka `Tax Audit`** dan imbas transaksi setiap kod. Cari belian yang menggunakan kod jenis jualan, dan amaun yang besar atau yang tidak dikenali.
3. **Cari kod yang tertinggal.** Klik baki sesuatu akaun pendapatan pada `Summary` dan semak bahawa setiap baris yang patut dikenakan cukai memang mempunyai kod cukai.
4. **Buat penyesuaian.** Dalam `Tax Reconciliation`, baki penutup `Tax payable` sepatutnya sama dengan amaun yang akan anda bayar, ditambah apa-apa yang belum dibayar daripada tempoh terdahulu.

## Rekodkan bayaran

Apabila anda membayar pihak berkuasa cukai:

1. `Payments` → `New Payment`.
2. `Paid from`: akaun bank anda. `Payee`: `Other`, iaitu pihak berkuasa cukai.
3. Baris: `Account` `Tax payable`. Jumlah: amaun yang anda bayar. **Tiada kod cukai.**

| Akaun | Debit | Kredit |
|---|--:|--:|
| Cukai berbayar | 1,850.00 | |
| Baki & baki setara | | 1,850.00 |

Bayaran balik daripada pihak berkuasa cukai ialah resit ke `Tax payable` dengan cara yang sama.

Selepas bayaran itu, `Tax payable` sepatutnya hanya menunjukkan cukai yang timbul sejak akhir tempoh yang telah anda bayar.

## Pembundaran dan pelarasan

Penyata cukai sering dibundarkan kepada unit bulat. Jika anda membayar 1,850 dan buku anda menunjukkan 1,850.37, baki 0.37 itu kekal dalam `Tax payable`. Hapuskannya dengan catatan jurnal kecil ke akaun perbelanjaan atau akaun pendapatan.

Penalti dan faedah yang dikenakan oleh pihak berkuasa cukai bukan cukai: rekodkannya ke akaun perbelanjaan, bukan ke `Tax payable`.

## Kunci tempoh

Selepas memfailkan, tetapkan [tarikh kunci](/accountants/lock-date/) kepada hari terakhir tempoh itu, supaya angka yang telah anda laporkan tidak boleh berubah.

## Penyata cukai khusus negara

Penyata cukai sesetengah negara mempunyai petak yang tidak sepadan satu dengan satu dengan kod cukai. Semak `Extensions` pada bar atas untuk negara anda: beberapa sambungan menyediakan lembaran kerja atau penyata cukai dalam susun atur rasmi. Lihat [Sambungan](/customize/extensions/).
