---
title: "Transaksi valuta asing"
description: "Faktur, penerimaan, pembayaran, dan transfer yang melibatkan mata uang asing, termasuk membayar faktur valuta asing dari rekening bank bermata uang dasar."
sourceHash: "0b6732fe6993"
---
Memasukkan transaksi valuta asing sama saja dengan memasukkan transaksi lain, dengan tambahan satu atau dua kolom isian. Kolom isian mana yang muncul bergantung pada mata uang pihak-pihak yang terlibat.

## Mata uang yang sama di kedua sisi

Pelanggan euro membayar ke rekening bank euro Anda. Pemasok euro dibayar dari rekening itu.

Dokumennya dalam euro. Kolom isian `Exchange rate` muncul di bagian atas.

- Kosongkan, dan Manager mengisinya dengan kurs terbaru dari tabel `Exchange Rates` Anda pada atau sebelum tanggal dokumen.
- Atau ketik kurs yang sebenarnya.

Kurs itu disimpan pada dokumen dan tetap melekat padanya. Mengubah tabel di kemudian hari tidak mengubah dokumen yang sudah disimpan.

Hal yang sama berlaku untuk faktur: faktur penjualan kepada pelanggan euro adalah dalam euro dan memiliki `Exchange rate`.

## Mata uang berbeda: kolom isian jumlah mata uang

Sering kali kedua sisi bermata uang berbeda. Pelanggan euro membayar, dan uangnya masuk ke rekening bank dolar Anda sebagai dolar.

Ketika akun pada suatu baris adalah milik pihak yang mata uangnya berbeda dari mata uang dokumen, sebuah kolom isian tambahan muncul di baris itu, berlabel kode mata uang yang lain tersebut. Sebut saja **jumlah mata uang**.

Anda lalu memasukkan kedua jumlah, yang tepat merupakan informasi di rekening koran dan di faktur:

| Kolom isian | Yang diisi |
|---|---|
| Jumlah baris | Yang bergerak di rekening bank, dalam mata uang rekening bank itu |
| Jumlah mata uang | Yang dilunasi oleh jumlah itu, dalam mata uang pelanggan atau pemasok |

Kursnya tersirat dari kedua jumlah itu. Anda tidak pernah perlu menghitungnya.

Kolom isian ini muncul pada baris ke `Accounts receivable`, `Accounts payable`, `Employee clearing account`, akun spesial, dan rekening bank.

### Contoh: faktur euro yang dibayar ke rekening dolar

Anda menagih pelanggan euro 1,000 EUR. Bank Anda mengkredit 1,150 USD.

Pada penerimaan:

- `Received in`: rekening bank USD.
- Baris: `Accounts receivable` → pelanggannya → fakturnya.
- Jumlah: 1,150.00.
- Jumlah mata uang (EUR): 1,000.00.

Faktur itu lunas, dalam euro. Rekening bank Anda bertambah 1,150 dolar.

### Contoh: membayar pemasok euro dari rekening dolar

Faktur pemasok sebesar 2,000 EUR. Bank Anda mendebit 2,240 USD.

Pada pembayaran:

- `Paid from`: rekening bank USD.
- Baris: `Accounts payable` → pemasoknya → fakturnya.
- Jumlah: 2,240.00.
- Jumlah mata uang (EUR): 2,000.00.

### Contoh: pelanggan bermata uang dasar membayar ke rekening valuta asing

Pelanggan dolar membayar 500 USD dari fakturnya ke rekening euro Anda, yang dikredit 455 EUR.

- `Received in`: rekening bank EUR. Jumlah: 455.00.
- Jumlah mata uang (USD): 500.00.

### Jika Anda mengosongkan jumlah mata uang

Manager mengonversi dengan tabel `Exchange Rates` pada tanggal dokumen. Hasilnya jarang sama persis dengan faktur, sehingga menyisakan saldo kecil pada faktur itu. Masukkan jumlah mata uang setiap kali Anda mengetahuinya.

## Transfer antar akun Anda sendiri

Pada [transfer antar akun](/banking/transfers/) antara akun-akun yang berbeda mata uang, `Amount` kedua muncul di samping `Received in`. Masukkan jumlah yang keluar dari satu akun dan jumlah yang masuk ke akun lainnya.

| Akun | Yang Anda masukkan |
|---|---|
| Mata uang dasar ↔ mata uang asing | Kedua jumlah. Kursnya tersirat |
| Mata uang asing ↔ mata uang asing yang berbeda | Kedua jumlah, ditambah `Exchange rate` untuk mata uang akun asal, agar transfer dapat dinilai dalam mata uang dasar |

## Biaya bank dan margin bank

Kurs bank Anda biasanya lebih buruk daripada kurs pasar, dan bank mungkin mengenakan biaya. Catat apa yang benar-benar terjadi: jumlah yang sungguh-sungguh masuk ke atau keluar dari rekening Anda. Margin bank berakhir di `Foreign exchange gains (losses)` tanpa pekerjaan tambahan apa pun. Biaya terpisah yang tertera di rekening koran adalah pembayaran tersendiri, atau baris kedua pada pembayaran yang sama, ke akun biaya bank.

## Entri jurnal dan klaim pengeluaran

Kedua dokumen ini memiliki kolom isian `Currency` sendiri. Pilih mata uang asing, dan semua jumlah pada dokumen itu dinyatakan dalam mata uang tersebut, dikonversi dengan `Exchange rate` dokumen.

## Persediaan dan aset tetap yang dibeli dalam valuta asing

Persediaan dan aset tetap selalu dicatat dalam mata uang dasar. Faktur pembelian valuta asing dikonversi dengan kursnya sendiri, dan nilai dalam mata uang dasar itu menjadi harga perolehan barang. Nilai itu tidak direvaluasi di kemudian hari. Pastikan kurs pada faktur semacam itu benar, karena kurs itulah yang menentukan harga perolehan Anda.

## Mencetak faktur valuta asing dengan total dalam mata uang dasar

Pada faktur penjualan kepada pelanggan asing, centang `Total amount in base currency` untuk mencetak totalnya juga dalam mata uang Anda sendiri. Sebagian otoritas pajak mewajibkannya.
