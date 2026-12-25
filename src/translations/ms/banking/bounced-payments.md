---
title: "Bayaran yang ditolak dan dibalikkan"
description: "Apa yang perlu dilakukan apabila cek pelanggan dikembalikan tanpa dibayar atau bank menarik balik deposit yang telah anda rekodkan."
navTitle: "Bayaran yang ditolak"
sourceHash: "15e4fd83a520"
---
Anda telah merekodkan resit daripada pelanggan. Kemudian cek itu dikembalikan tanpa dibayar, atau bank membalikkan deposit tersebut. Pelanggan masih berhutang kepada anda, dan buku anda mesti menunjukkannya.

Terdapat tiga cara pembetulan, dan pilihannya bergantung pada satu soalan: **adakah wang itu pernah muncul dalam penyata bank anda?**

| Apa yang berlaku di bank | Apa yang perlu dilakukan dalam Manager |
|---|---|
| Belum ada apa-apa. Cek itu akan dikemukakan semula | Biarkan resit itu belum selesai |
| Tiada apa-apa. Cek itu tidak bernilai dan tidak pernah sampai ke penyata anda | Padam resit itu |
| Deposit itu muncul dalam penyata dan kemudian ditarik balik | Rekodkan pembalikan itu sebagai bayaran |

## Biarkan belum selesai

Gunakan cara ini apabila masalahnya sementara dan bank akan menerima cek itu semula.

Sunting resit itu, tetapkan `Cleared` kepada `On a later date` dan biarkan tarikhnya kosong. Resit itu kini berstatus `Pending`. Apabila cek itu akhirnya dijelaskan, masukkan tarikhnya.

Cara ini hanya boleh digunakan bagi akaun bank yang `Can have pending transactions` ditandakan. Lihat [Akaun bank dan tunai](/banking/bank-accounts/).

## Padam resit

Cek yang tidak pernah ditunaikan sama seperti tiada bayaran langsung. Jika cek itu tidak pernah muncul dalam penyata bank anda, padam resit tersebut. Invois itu kembali menjadi belum dibayar.

::: warning Bukan untuk jualan tunai
Jika resit itu ialah jualan tunai, tanpa invois jualan di sebaliknya, resit itulah satu-satunya rekod jualan tersebut dan rekod stok yang telah keluar. Memadamnya bermakna memadam jualan itu. Sebaliknya, balikkan resit itu seperti yang diterangkan di bawah.
:::

## Rekodkan pembalikan

Jika bank telah merekodkan deposit itu dan kemudian menariknya balik, penyata anda menunjukkan dua baris: wang masuk dan wang keluar. Buku anda memerlukan kedua-duanya, jika tidak akaun itu tidak akan [sepadan dengan penyata](/banking/reconciliation/).

Kekalkan resit asal. Rekodkan bayaran bagi wang yang keluar:

| Medan | Apa yang perlu diisi |
|---|---|
| `Date` | Tarikh bank membalikkan deposit itu |
| `Paid from` | Akaun bank |
| `Payee` | `Customer`, dan pilih pelanggan itu |
| `Account` | `Accounts receivable`, kemudian pelanggan, kemudian invois yang sama yang dibayar melalui resit itu |
| Jumlah | Amaun cek |
| `Description` | Contohnya “Cek 1234 dikembalikan tanpa dibayar” |

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum terima (pelanggan) | 550.00 | |
| Baki & baki setara (akaun bank) | | 550.00 |

Invois itu kembali belum dibayar dan ditunjukkan sebagai tertunggak jika tarikh akhir bayarannya telah berlalu.

Jika anda mengimport penyata bank, pembalikan itu tiba dengan sendirinya sebagai bayaran tidak berkategori. Kategorikannya dengan cara yang sama.

### Jika tiada invois

Bagi jualan tunai, tiada invois untuk dibuka semula dan mungkin juga tiada rekod pelanggan. Cipta pelanggan itu, kemudian rekodkan bayaran kepada `Accounts receivable` dan pelanggan itu, tanpa invois. Jualan dan pergerakan stok kekal seperti sedia ada, dan pelanggan itu kini berhutang wang tersebut kepada anda.

Apabila pelanggan itu membayar dengan betul, rekodkan resit kepada `Accounts receivable` dan pelanggan itu. Jika pelanggan itu tidak pernah membayar, hapus kira baki tersebut sebagai hutang lapuk: lihat [Catatan jurnal](/accountants/journal-entries/#write-off-a-bad-debt).

## Caj bank

Caj yang dikenakan oleh bank kepada anda bagi cek yang dikembalikan ialah bayaran yang berasingan: `Payee` ialah bank, dan akaunnya ialah akaun perbelanjaan caj bank anda.

Jika anda mengenakan caj itu kepada pelanggan, keluarkan invois jualan yang berasingan untuknya. Jangan tambahkannya pada pembalikan.
