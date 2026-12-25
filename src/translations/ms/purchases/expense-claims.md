---
title: "Tuntutan perbelanjaan"
description: "Rekodkan kos perniagaan yang dibayar oleh seseorang dengan wangnya sendiri, dan bayar balik kepadanya."
sourceHash: "c3de8b983313"
---
Seorang pekerja membeli kertas pencetak dengan kadnya sendiri. Pemilik membayar makan tengah hari urusan perniagaan dengan wang tunai dari dompetnya. Perniagaan tidak membayar apa-apa, jadi tiada bayaran untuk direkodkan. Namun perbelanjaan itu wujud, dan perniagaan kini berhutang kepada orang tersebut.

Tuntutan perbelanjaan merekodkan kedua-duanya.

Gunakan juga tuntutan perbelanjaan untuk kos perniagaan yang dicaj ke kad kredit peribadi. Jangan sediakan kad peribadi itu sebagai akaun bank.

Tuntutan perbelanjaan juga sesuai untuk elaun: kadar bagi setiap kilometer kerana menggunakan kereta persendirian, atau elaun makan harian. Tiada kedai yang dibayar, tetapi perniagaan menanggung kos dan berhutang kepada orang itu. Terangkan elaun itu dalam `Payee` atau `Description`, contohnya “Elaun perbatuan”, dan masukkan kuantiti serta kadar pada baris.

Hidupkan `Expense Claims` melalui `Customize`.

## Siapa yang boleh menjadi pembayar

| Pembayar | Disediakan di | Perniagaan kemudian berhutang kepadanya melalui |
|---|---|---|
| Pekerja | Tab `Employees` | `Employee clearing account` |
| Pemilik | Tab `Capital Accounts` | Akaun modalnya |
| Sesiapa sahaja yang lain | `Settings` → `Expense Claim Payers` | `Expense claims` |

Seseorang boleh disediakan di lebih daripada satu tempat ini. Seorang rakan kongsi mungkin ditambah juga sebagai pembayar tuntutan perbelanjaan, supaya tuntutan harian tidak bercampur dengan akaun modalnya. Dia kemudian muncul dua kali dalam senarai `Paid by`, jadi berikan kedua-dua rekod itu nama yang boleh anda bezakan.

## Masukkan tuntutan

Buka `Expense Claims` dan klik `New Expense Claim`.

| Medan | Apa yang perlu diisi |
|---|---|
| `Date` | Tarikh pada resit |
| `Reference` | Pilihan |
| `Paid by` | Orang yang membayar |
| `Payee` | Kedai atau pembekal yang menerima wang itu |
| `Description` | Pilihan |
| Baris | `Account` (perbelanjaan), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Tandakan jika amaun pada resit sudah termasuk cukai, seperti kebiasaannya |

Lampirkan gambar resit selepas menyimpan.

Jika kos itu akan dicaj semula kepada pelanggan, pilih `Billable expenses` sebagai akaun, kemudian pilih pelanggan itu. Lihat [Masa dan perbelanjaan boleh dibil](/sales/billable-time/).

## Kesannya

Tuntutan oleh seorang pekerja untuk alat tulis bernilai 66.00 termasuk cukai 10%:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Alat tulis | 60.00 | |
| Cukai berbayar | 6.00 | |
| Akaun penjelasan kakitangan (pekerja itu) | | 66.00 |

## Bayar balik kepada orang itu

Rekodkan bayaran ke akaun yang sama yang dikreditkan oleh tuntutan itu:

| Pembayar ialah | Baris bayaran |
|---|---|
| Pekerja | `Employee clearing account` → pekerja itu. Atau tambahkan amaun itu pada bayaran gajinya yang seterusnya: tuntutan itu sudah ada dalam bakinya |
| Pemilik | Selalunya tiada apa-apa. Tuntutan itu menambah jumlah yang perniagaan hutang kepada pemilik, sama seperti sumbangan modal. Jika anda tetap membayarnya: `Capital Accounts` → pemilik itu |
| Pembayar tuntutan perbelanjaan | `Expense claims` → pembayar itu |

Pengarah atau pemilik tunggal yang disediakan sebagai pembayar tuntutan perbelanjaan mungkin tidak mahu wang itu dibayar balik. Dalam hal itu, selesaikan tuntutan tersebut dengan [catatan jurnal](/accountants/journal-entries/): debitkan `Expense claims` → pembayar itu, kreditkan akaun pinjaman pengarah atau akaun ekuiti pemilik.

## Tuntutan perbelanjaan atau bayaran?

| Siapa yang membayar | Gunakan |
|---|---|
| Perniagaan, daripada akaun bank, kad atau laci tunainya | Bayaran |
| Seseorang, dengan wangnya sendiri | Tuntutan perbelanjaan |
| Pembekal secara kredit | Invois belian |

`Reports` → `Expense Claims Summary` menunjukkan tuntutan, bayaran balik dan baki yang terhutang bagi setiap pembayar tuntutan perbelanjaan. Laporan ini tidak merangkumi tuntutan oleh pekerja, yang terdapat dalam baki setiap pekerja pada tab `Employees`, atau tuntutan oleh pemilik, yang terdapat dalam akaun modal mereka. Jika anda mahu tuntutan semua orang dalam satu laporan, sediakan semua orang sebagai pembayar tuntutan perbelanjaan.
