---
title: "Akaun Tergantung"
description: "Apa itu akaun Tergantung, perkara yang memasukkan amaun ke dalamnya, dan cara mengosongkannya."
sourceHash: "a7119c5a9774"
---
`Suspense` ialah tempat Manager meletakkan sesuatu amaun apabila Manager tidak tahu ke mana amaun itu patut pergi. Akaun ini membolehkan anda menyimpan kerja yang belum siap tanpa menyebabkan buku menjadi tidak seimbang.

Akaun ini muncul pada tab `Summary`, di bawah `Equity`, hanya apabila ada bakinya. **Set buku yang lengkap tidak mempunyai baris Tergantung.**

Anda tidak boleh mencipta, menamakan semula, memindahkan atau memadam `Suspense`, dan akaun ini tidak disenaraikan dalam carta akaun. Di mana-mana borang yang memaparkan `Suspense` berwarna kelabu dalam medan akaun yang kosong, ke situlah amaun itu akan pergi sehingga anda memilih sesuatu.

## Apa yang memasukkan amaun ke dalam akaun Tergantung

| Punca | Cara membetulkannya |
|---|---|
| Baris pada resit, bayaran atau invois tiada `Account` dan tiada `Item` | Buka dokumen itu dan pilih akaunnya |
| Transaksi bank yang diimport dan belum dikategorikan | Kategorikannya: lihat [Import penyata bank](/banking/import-bank-statements/) |
| Baris menggunakan akaun kawalan tetapi subakaunnya tiada, contohnya `Accounts receivable` tanpa pelanggan atau `Fixed assets, at cost` tanpa aset | Pilih pelanggan, pembekal, aset, pekerja atau subakaun lain |
| Catatan jurnal yang debit dan kreditnya tidak sama | Betulkan catatan itu |
| Resit atau bayaran yang `Fixed total` ditandakan, tetapi jumlah barisnya tidak sama dengan jumlah itu | Betulkan baris atau jumlahnya |
| Resit atau bayaran tanpa akaun bank dipilih | Pilih akaunnya |
| Item bukan inventori yang tiada akaun ditetapkan | Tetapkan akaun pada item itu di bawah `Settings` → `Non-inventory Items` |
| Butiran penyata gaji yang tiada akaun ditetapkan | Tetapkan akaun di bawah `Settings` → `Payslip Items` |
| Tuntutan perbelanjaan tanpa apa-apa dipilih dalam `Paid by` | Buka tuntutan itu dan pilih siapa yang membayar |

## Kosongkannya

1. Pada tab `Summary`, klik baki `Suspense`.
2. Manager menyenaraikan setiap transaksi yang menyumbang kepadanya.
3. Buka setiap satunya dengan `Edit` dan lengkapkannya.

Apabila transaksi yang terakhir dibetulkan, baris itu hilang.

::: warning Jangan kosongkan akaun Tergantung dengan catatan jurnal
Catatan jurnal yang memindahkan baki itu ke tempat lain menghilangkan baris tersebut tetapi membiarkan setiap transaksi yang bermasalah seperti sedia ada. Kunci kira-kira dan penyata untung rugi kedua-duanya menjadi salah, dan masalahnya jauh lebih sukar dicari. Betulkan transaksi itu sendiri.
:::

::: tip Banyak sekali gus
Jika berpuluh-puluh transaksi berada dalam akaun Tergantung atas sebab yang sama, contohnya beratus-ratus baris bank yang diimport, jangan betulkannya satu demi satu. Gunakan [peraturan bank](/banking/bank-rules/) bagi baris yang diimport, atau `Batch Update` bagi yang lain. Lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).
:::

## Patutkah saya sengaja mengepos ke akaun Tergantung?

Kadangkala, untuk sementara. Jika wang masuk dan anda belum tahu tujuannya, merekodkannya tanpa akaun lebih baik daripada meneka: amaun itu akan berada dalam `Suspense`, tempat yang tidak mungkin anda terlupa. Kembali dan betulkannya sebaik sahaja anda tahu.

Jangan gunakannya sebagai tempat tetap bagi apa-apa pun, dan kosongkannya sebelum anda menghasilkan laporan untuk penyata cukai atau untuk akauntan anda.
