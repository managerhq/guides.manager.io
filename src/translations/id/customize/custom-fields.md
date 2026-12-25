---
title: "Kolom kustom"
description: "Tambahkan kolom isian Anda sendiri ke formulir: nomor pesanan pembelian pada faktur, nomor pajak pada pelanggan, nomor seri pada baris item."
sourceHash: "5227818c96b7"
---
Formulir Manager memuat kolom isian yang dibutuhkan setiap bisnis. Dengan kolom kustom, Anda dapat menambahkan kolom isian yang hanya dibutuhkan bisnis Anda.

Contoh:

- “Nomor PO” pada faktur penjualan
- “Nomor pajak” pada pelanggan dan pemasok
- Daftar pilihan “Tenaga penjual” pada faktur penjualan, untuk melaporkan penjualan per orang
- “Nomor seri” pada setiap baris faktur
- Tanggal “Garansi berakhir” pada aset tetap
- Foto produk pada item persediaan

## Membuat kolom kustom

Buka `Settings` → `Custom Fields`. Kolom kustom dikelompokkan menurut jenisnya:

| Jenis | Berisi | Contoh |
|---|---|---|
| `Text Custom Fields` | Satu baris teks, satu paragraf, atau satu pilihan dari daftar pilihan | Nomor PO, catatan, tenaga penjual |
| `Number Custom Fields` | Angka | Berat, jam |
| `Date Custom Fields` | Tanggal | Garansi berakhir |
| `Checkbox Custom Fields` | Ya atau tidak | “Kontrak bertanda tangan sudah diterima” |
| `Multiple Value Custom Fields` | Beberapa pilihan dari sebuah daftar | Label |
| `Image Custom Fields` | Gambar | Foto produk, tanda tangan |

Buka jenis yang Anda inginkan, lalu klik `New Custom Field`.

| Pengaturan | Fungsinya |
|---|---|
| `Name` | Label yang tampil pada formulir |
| `Placement` | Formulir tempat kolom kustom ini muncul. Satu kolom kustom dapat ditempatkan pada beberapa formulir: kolom “Nomor pajak” pada pelanggan sekaligus pemasok |
| `Position` | Sebuah angka. Kolom kustom dengan angka lebih kecil tampil lebih dulu |
| `Description` | Teks bantuan yang ditampilkan di bawah kolom kustom |
| `Show custom field on printed documents` | Mencetak kolom kustom pada dokumen |
| `Show at the top of printed documents` | Mencetaknya di dekat bagian atas, bukan di bagian bawah |
| `Exclude from copying or cloning` | Nilainya tidak ikut terbawa saat dokumen diduplikasi atau disalin ke jenis dokumen lain |
| `Inactive` | Menyembunyikan kolom kustom tanpa menghilangkan nilai yang sudah diisi |

Pada kolom kustom teks, Anda juga dapat memilih tipenya (satu baris, paragraf, daftar pilihan) dan, untuk daftar pilihan, opsi-opsinya, satu opsi per baris.

## Di mana kolom kustom dapat ditempatkan

Pada detail bisnis; pada rekening bank, pelanggan, pemasok, pegawai, item persediaan, item bukan persediaan, aset tetap dan aset tak berwujud, akun modal dan akun spesial, kode pajak, dan folder; serta pada hampir semua jenis dokumen.

Untuk penawaran penjualan, pesanan, faktur, nota kredit, surat jalan, nota debit, penerimaan barang, dan pemindahan persediaan, Anda dapat menempatkan kolom kustom pada dokumen secara keseluruhan atau pada **setiap baris**.

## Yang dapat Anda lakukan dengan kolom kustom

| Kegunaan | Caranya |
|---|---|
| Menampilkannya sebagai kolom dalam daftar | `Edit columns` pada tab yang bersangkutan |
| Mencari berdasarkan isinya | Kotak `Search` ikut mencari di dalamnya |
| Menyaring dan menjumlahkan berdasarkan isinya | [Pencarian lanjutan](/reports/custom-reports/) |
| Mencetaknya pada dokumen | `Show custom field on printed documents`, atau masukkan ke dalam [catatan kaki atau tema](/customize/themes-and-footers/) |
| Memberinya nilai default | `Form Defaults` pada tab yang bersangkutan |
| Melaporkan penjualan berdasarkan isinya | `Reports` → `Sales Invoice Totals by Custom Field` |
| Mengisinya untuk banyak catatan sekaligus | `Batch Update`: lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/) |

## Kolom kustom pada pelanggan terbawa ke dokumennya

Kolom kustom pada pelanggan, misalnya nomor pajaknya, dapat dicetak pada faktur pelanggan tersebut melalui catatan kaki atau tema, sehingga Anda cukup mengisinya satu kali.

## Kolom kustom angka pada baris

Kolom kustom angka yang ditempatkan pada baris menampilkan total di bagian bawah kolomnya pada dokumen yang dicetak. Centang `Hide total amount` pada kolom kustom tersebut jika total tidak ada artinya, misalnya untuk kolom “Lebar”.

## Kolom kustom, proyek, divisi, atau akun?

| Anda ingin | Gunakan |
|---|---|
| Mencatat informasi tambahan, dan mungkin menyaring berdasarkan informasi itu | Kolom kustom |
| Melihat laba sebuah pekerjaan | [Proyek](/accountants/divisions-and-projects/) |
| Melihat laporan laba rugi dan neraca sebuah cabang | [Divisi](/accountants/divisions-and-projects/) |
| Melihat total pada laporan keuangan | Akun |

## Bisnis lama

Bisnis yang dibuat sudah lama mungkin menyimpan kolom kustomnya di `Settings` → `Obsolete Features` → `Classic Custom Fields`. Kolom kustom baru sebaiknya dibuat di `Custom Fields`.
