---
title: "Akaun terbina dalam"
description: "Rujukan: setiap akaun yang dicipta sendiri oleh Manager, kedudukannya, apa yang menyebabkannya muncul dan kegunaannya."
sourceHash: "1efad2ad0ded"
---
Manager menambah akaun ke dalam [carta akaun](/accountants/chart-of-accounts/) anda apabila anda mula menggunakan sesuatu ciri. Anda boleh menamakannya semula, memberinya kod dan memindahkannya ke kumpulan lain. Anda tidak boleh memadamnya selagi ciri yang memerlukannya masih digunakan. Akaun itu hilang apabila ciri tersebut tidak lagi digunakan.

## Kunci kira-kira: aset

| Akaun | Muncul apabila | Mengandungi |
|---|---|---|
| `Cash & cash equivalents` | Anda menambah akaun bank atau akaun tunai | Jumlah semua akaun bank dan akaun tunai |
| `Accounts receivable` | Anda menambah pelanggan | Jumlah yang pelanggan berhutang kepada anda |
| `Inventory on hand` | Anda menambah item inventori | Kos stok yang anda miliki |
| `Negative inventory clearing` | Anda menambah item inventori | Kos yang terlekat pada item yang kuantiti dimilikinya sifar atau negatif. Biasanya kosong |
| `Fixed assets, at cost` | Anda menambah aset tetap | Jumlah yang anda bayar untuk aset tetap |
| `Fixed assets, accumulated depreciation` | Anda menambah aset tetap | Susut nilai yang telah dicaj setakat ini (amaun negatif) |
| `Intangible assets, at cost` | Anda menambah aset tak ketara | Jumlah yang anda bayar untuk aset tak ketara |
| `Intangible assets, accumulated amortization` | Anda menambah aset tak ketara | Pelunasan yang telah dicaj setakat ini |
| `Investments` | Anda menambah pelaburan | Pelaburan pada nilai pasaran |
| `Special Accounts` | Anda menambah akaun khas | Jumlah semua akaun khas di bawah akaun kawalan lalai |
| `Billable time` | Anda merekodkan masa boleh dibil | Kerja yang telah dibuat tetapi belum diinvoiskan |
| `Billable expenses` | Anda menghidupkan perbelanjaan boleh dibil | Kos yang akan dicaj semula kepada pelanggan |
| `Withholding tax receivable` | Anda menghidupkannya di `Settings` → `Withholding tax` | Cukai yang ditahan oleh pelanggan, sementara menunggu sijil |
| `Withholding tax` | Anda merekodkan resit cukai pegangan | Cukai pegangan bersijil yang boleh anda tuntut |

## Kunci kira-kira: liabiliti

| Akaun | Muncul apabila | Mengandungi |
|---|---|---|
| `Accounts payable` | Anda menambah pembekal | Jumlah yang anda berhutang kepada pembekal |
| `Tax payable` | Anda menambah kod cukai yang mempunyai kadar, pada akaun lalai | Cukai yang dikutip tolak cukai yang dibayar: jumlah yang anda berhutang kepada pihak berkuasa cukai |
| `Employee clearing account` | Anda menambah pekerja | Jumlah yang anda berhutang kepada pekerja, atau yang mereka berhutang kepada anda |
| `Expense claims` | Anda menambah pembayar tuntutan perbelanjaan | Jumlah yang anda berhutang kepada orang yang membayar kos perniagaan |
| `Withholding tax payable` | Anda menghidupkannya di `Settings` → `Withholding tax` | Cukai yang anda tahan daripada pembekal dan perlu dibayar kepada pihak berkuasa cukai |
| `Interdivisional loan` | Anda menambah bahagian | Jumlah yang bahagian-bahagian berhutang sesama sendiri. Bersihnya sifar bagi perniagaan secara keseluruhan |

## Kunci kira-kira: ekuiti

| Akaun | Muncul apabila | Mengandungi |
|---|---|---|
| `Retained earnings` | Sentiasa | Semua untung dan rugi setakat ini, serta catatan imbangan bagi baki permulaan dan pengeposan terus |
| `Capital Accounts` | Anda menambah akaun modal | Kepentingan pemilik |
| `Inter Account Transfers` | Anda menambah akaun bank atau akaun tunai | Akaun penjelasan bagi pemindahan yang direkodkan sebagai bayaran dan resit yang berasingan. Sepatutnya sifar |
| `Suspense` | Sentiasa, tetapi hanya dipaparkan apabila ada baki | Amaun yang tidak dapat ditempatkan oleh Manager. Sepatutnya sifar |

## Untung rugi: pendapatan

| Akaun | Muncul apabila | Mengandungi |
|---|---|---|
| `Inventory - sales` | Anda menambah item inventori | Jualan item inventori |
| `Billable time - invoiced` | Anda merekodkan masa boleh dibil | Masa yang telah diinvoiskan |
| `Billable time - movement` | Anda merekodkan masa boleh dibil | Masa yang direkodkan tolak masa yang telah diinvoiskan atau dihapus kira |
| `Billable expenses - invoiced` | Anda menghidupkan perbelanjaan boleh dibil | Perbelanjaan yang telah dicaj semula |
| `Late payment fees` | Anda merekodkan caj lewat bayar | Caj yang dikenakan kepada pelanggan |
| `Investment gains (losses)` | Anda menambah pelaburan | Perubahan nilai pasaran pelaburan |

## Untung rugi: perbelanjaan

| Akaun | Muncul apabila | Mengandungi |
|---|---|---|
| `Inventory - cost` | Anda menambah item inventori | Kos item inventori yang dijual |
| Pembatalan Inventori | Anda merekodkan hapus kira inventori | Kos stok yang dihapus kira |
| `Billable expenses - cost` | Anda menghidupkan perbelanjaan boleh dibil | Kos perbelanjaan yang dicaj semula |
| `Fixed assets - depreciation` | Anda menambah aset tetap | Susut nilai bagi tempoh |
| `Fixed assets - loss on disposal` | Anda melupuskan aset tetap | Nilai buku aset yang dilupuskan, tolak hasil pelupusan |
| `Intangible assets - amortization` | Anda menambah aset tak ketara | Pelunasan bagi tempoh |
| `Intangible assets - loss on disposal` | Anda melupuskan aset tak ketara | Nilai buku aset tak ketara yang dilupuskan, tolak hasil pelupusan |
| `Foreign exchange gains (losses)` | Anda menambah mata wang asing | Keuntungan dan kerugian tukaran, yang direalisasi dan yang belum direalisasi |
| `Rounding expense` | Anda menggunakan `Rounding` pada invois jualan | Perbezaan penggenapan |

## Akaun kawalan dan versi tersuainya

Banyak akaun kunci kira-kira di atas ialah akaun kawalan: satu baris yang menjumlahkan sebuah lejar subsidiari. Anda boleh mencipta lebih banyak akaun bagi setiap jenis di `Settings` → `Control Accounts` dan menetapkan rekod kepadanya. Sebaik sahaja tiada lagi yang menggunakan akaun lalai, akaun itu hilang. Lihat [Akaun kawalan](/accountants/control-accounts/).

## Akaun yang anda cipta sendiri

Semua yang lain: akaun jualan anda untuk perkhidmatan, setiap perbelanjaan biasa, pinjaman, modal saham, akruan dan bayaran terdahulu. Lihat [Carta akaun](/accountants/chart-of-accounts/).
