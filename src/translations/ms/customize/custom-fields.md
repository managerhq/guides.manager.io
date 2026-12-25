---
title: "Ruangan khas"
description: "Tambah medan anda sendiri pada borang: nombor pesanan belian pada invois, nombor pengenalan cukai pada pelanggan, nombor siri pada baris item."
sourceHash: "5227818c96b7"
---
Borang Manager mengandungi medan yang diperlukan oleh setiap perniagaan. Ruangan khas membolehkan anda menambah medan yang hanya diperlukan oleh perniagaan anda.

Contoh:

- “Nombor PO” pada invois jualan
- “Nombor pengenalan cukai” pada pelanggan dan pembekal
- Senarai juntai bawah “Jurujual” pada invois jualan, untuk melaporkan jualan mengikut jurujual
- “Nombor siri” pada setiap baris invois
- Tarikh “Tamat waranti” pada aset tetap
- Gambar produk pada item inventori

## Cipta ruangan khas

Pergi ke `Settings` → `Custom Fields`. Medan disusun mengikut jenis:

| Jenis | Kandungan | Contoh |
|---|---|---|
| `Text Custom Fields` | Satu baris, satu perenggan, atau satu pilihan daripada senarai juntai bawah | Nombor PO, nota, jurujual |
| `Number Custom Fields` | Nombor | Berat, jam |
| `Date Custom Fields` | Tarikh | Tamat waranti |
| `Checkbox Custom Fields` | Ya atau tidak | “Kontrak bertandatangan telah diterima” |
| `Multiple Value Custom Fields` | Beberapa pilihan daripada satu senarai | Tag |
| `Image Custom Fields` | Gambar | Gambar produk, tandatangan |

Buka jenis yang anda mahu dan klik `New Custom Field`.

| Tetapan | Fungsinya |
|---|---|
| `Name` | Label pada borang |
| `Placement` | Borang yang memaparkan medan ini. Satu medan boleh diletakkan pada beberapa borang: medan “Nombor pengenalan cukai” pada pelanggan dan juga pembekal |
| `Position` | Nombor. Medan dengan nombor yang lebih kecil dipaparkan dahulu |
| `Description` | Teks bantuan yang dipaparkan di bawah medan |
| `Show custom field on printed documents` | Mencetak medan pada dokumen |
| `Show at the top of printed documents` | Mencetaknya berhampiran bahagian atas, bukan di bahagian bawah |
| `Exclude from copying or cloning` | Nilainya tidak dibawa bersama apabila dokumen diklon atau disalin kepada jenis dokumen lain |
| `Inactive` | Menyembunyikan medan tanpa menghilangkan nilai yang sudah dimasukkan |

Medan teks juga membolehkan anda memilih jenisnya (satu baris, perenggan, senarai juntai bawah) dan, bagi senarai juntai bawah, pilihan-pilihannya, satu pilihan setiap baris.

## Tempat medan boleh diletakkan

Pada maklumat perniagaan; pada akaun bank, pelanggan, pembekal, pekerja, item inventori (pada skrin: “Butiran Inventori”), item bukan inventori, aset tetap dan aset tak ketara, akaun modal dan akaun khas, kod cukai dan folder; dan pada hampir setiap jenis dokumen.

Bagi sebut harga jualan, pesanan, invois, nota kredit, nota serahan, nota debit, resit barangan dan pemindahan inventori, anda boleh meletakkan medan sama ada pada dokumen secara keseluruhan atau pada **setiap baris**.

## Apa yang boleh anda lakukan dengan ruangan khas

| Kegunaan | Caranya |
|---|---|
| Memaparkannya sebagai lajur dalam senarai | `Edit columns` pada tab |
| Mencari mengikut medan itu | Kotak `Search` turut mencari di dalamnya |
| Menapis dan menjumlahkan mengikut medan itu | [Pertanyaan lanjutan](/reports/custom-reports/) |
| Mencetaknya pada dokumen | `Show custom field on printed documents`, atau letakkannya dalam [pengaki atau tema](/customize/themes-and-footers/) |
| Memberinya nilai lalai | `Form Defaults` pada tab |
| Melaporkan jualan mengikut medan itu | `Reports` → `Sales Invoice Totals by Custom Field` |
| Mengisinya untuk banyak rekod sekali gus | `Batch Update`: lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/) |

## Ruangan khas pada pelanggan dibawa ke dokumen mereka

Medan pada pelanggan, seperti nombor pengenalan cukai mereka, boleh dicetak pada invois mereka melalui pengaki atau tema, jadi anda hanya perlu memasukkannya sekali.

## Medan nombor pada baris

Ruangan khas nombor yang diletakkan pada baris memaparkan jumlah di bahagian bawah lajur pada dokumen bercetak. Tandakan `Hide total amount` pada medan itu jika jumlah tidak membawa apa-apa makna, seperti bagi medan “Lebar”.

## Ruangan khas, projek, bahagian atau akaun?

| Anda mahu | Gunakan |
|---|---|
| Merekodkan maklumat tambahan, dan mungkin menapis mengikutnya | Ruangan khas |
| Melihat keuntungan bagi sesuatu kerja | [Projek](/accountants/divisions-and-projects/) |
| Melihat penyata untung rugi dan kunci kira-kira bagi sesebuah cawangan | [Bahagian](/accountants/divisions-and-projects/) |
| Melihat jumlah pada penyata kewangan | Akaun |

## Perniagaan lama

Perniagaan yang dicipta lama dahulu mungkin mempunyai medannya di bawah `Settings` → `Obsolete Features` → `Classic Custom Fields`. Medan baharu hendaklah dicipta di bawah `Custom Fields`.
