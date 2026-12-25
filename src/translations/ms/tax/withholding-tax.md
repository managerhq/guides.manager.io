---
title: "Cukai pegangan"
description: "Apabila pelanggan mesti menahan sebahagian daripada jumlah yang mereka terhutang kepada anda dan membayarnya kepada kerajaan, atau anda mesti berbuat demikian terhadap pembekal."
sourceHash: "342a3184fd9f"
---
Di sesetengah negara, pembayar invois mesti menahan sebahagian peratusan dan membayarnya kepada pihak berkuasa cukai bagi pihak pembekal. Pembekal menerima tunai yang kurang dan mendapat sijil untuk menuntut cukai itu sebagai kredit.

Ini berbeza daripada cukai jualan, VAT atau GST, yang dikendalikan dengan [kod cukai](/tax/tax-codes/). Jika cukai pegangan tidak wujud di tempat anda, langkau halaman ini.

Ini juga berbeza daripada cukai yang dipotong daripada gaji pekerja, iaitu potongan pada [penyata gaji](/payroll/payslips/).

Manager mengendalikan kedua-dua arah.

| Arah | Siapa yang menahan | Tetapan |
|---|---|---|
| Belum terima | Pelanggan anda menahan daripada bayaran mereka kepada anda | `Withholding tax receivable` |
| Belum bayar | Anda menahan daripada bayaran anda kepada pembekal | `Withholding tax payable` |

## Hidupkan

Pergi ke `Settings` → `Withholding tax` dan tandakan satu atau kedua-duanya. Setiap satu menambah akaun kunci kira-kiranya dan kotak semak `Withholding tax` pada invois.

Cukai pegangan direkodkan pada invois sahaja. Resit atau bayaran tiada kotak semak seperti itu, jadi jualan yang melibatkan cukai pegangan mesti dimasukkan sebagai invois jualan, walaupun dibayar serta-merta.

## Apabila pelanggan menahan daripada anda

### Pada invois

Pada invois jualan, tandakan `Withholding tax` dan masukkan `Rate` dalam peratus, atau `Amount`.

`Rate` dikenakan atas jumlah invois, termasuk apa-apa cukai jualan, VAT atau GST padanya. Jika peraturan anda berbeza, contohnya peratusan daripada amaun sebelum cukai, atau kadar berlainan untuk baris berlainan, kira sendiri angkanya dan masukkan sebagai `Amount`.

Jumlah invois tidak berubah. Bahagian yang ditahan dikeluarkan daripada jumlah yang pelanggan terhutang kepada anda dan dipindahkan ke baki berasingan, juga mengikut pelanggan: `Withholding tax receivable`.

::: example
Invois sebanyak 1,000. Pelanggan mesti menahan 10%.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum terima (pelanggan) | 900.00 | |
| Cukai pegangan yang boleh diterima (pelanggan) | 100.00 | |
| Jualan | | 1,000.00 |

Pelanggan membayar anda 900 dan invois itu dibayar sepenuhnya.
:::

Tab `Customers` mempunyai lajur `Withholding tax receivable` yang menunjukkan jumlah yang telah ditahan oleh setiap pelanggan dan belum disahkan dengan sijil.

[Nota kredit](/sales/credit-notes/) mempunyai kotak semak `Withholding tax` yang sama. Gunakannya apabila anda mengkreditkan invois yang cukainya ditahan, supaya amaun yang ditahan turut dikurangkan.

### Apabila sijil tiba

Pelanggan memberi anda sijil yang membuktikan bahawa mereka telah membayar 100 itu kepada pihak berkuasa cukai.

Cara paling cepat ialah dari tab `Customers`: klik angka pelanggan itu dalam lajur `Withholding tax receivable`, kemudian `New Receipt`. Pelanggan sudah diisi. Masukkan `Date`, `Amount` dan `Description`, seperti nombor sijil.

Atau hidupkan tab `Withholding Tax Receipts` dengan `Customize` dan klik `New Withholding Tax Receipt`. Tab itu menyenaraikan semua sijil yang telah anda rekodkan.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Cukai pegangan | 100.00 | |
| Cukai pegangan yang boleh diterima (pelanggan) | | 100.00 |

`Withholding tax` ialah aset: cukai yang sudah dibayar bagi pihak anda, yang boleh anda tolak daripada bil cukai anda sendiri. Akaun itu muncul setelah anda merekodkan resit cukai pegangan yang pertama.

### Apabila anda menggunakan kredit itu dalam penyata cukai anda

Tuntutan kredit dibuat dalam penyata cukai, bukan dalam Manager. Selepas itu, hapuskan amaun yang anda tuntut dengan [catatan jurnal](/accountants/journal-entries/) yang mengkreditkan `Withholding tax`. Akaun yang perlu didebitkan bergantung pada cukai siapa yang dibayar:

| Cukai itu ialah | Debit |
|---|---|
| Cukai perniagaan, seperti cukai pendapatan syarikat | Akaun perbelanjaan cukai atau akaun liabiliti cukai yang dikurangkannya |
| Cukai pendapatan peribadi pemilik, seperti bagi pemilik tunggal atau perkongsian | Akaun modal pemilik, sebagai ambilan |

| Akaun | Debit | Kredit |
|---|--:|--:|
| Perbelanjaan cukai pendapatan | 100.00 | |
| Cukai pegangan | | 100.00 |

Akauntan anda akan memberitahu yang mana terpakai.

## Apabila anda menahan daripada pembekal

### Pada invois belian

Masukkan invois belian pada kos penuhnya, dengan akaun dan kod cukainya yang biasa. Kemudian tandakan `Withholding tax` dan masukkan kadar atau amaunnya. Cukai pegangan bukan perbelanjaan anda: perbelanjaan kekal pada amaun penuh, dan hanya jumlah yang anda terhutang kepada pembekal yang berkurang.

::: example
Invois pembekal sebanyak 2,000. Anda mesti menahan 5%.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Yuran perundingan | 2,000.00 | |
| Akaun belum bayar (pembekal) | | 1,900.00 |
| Cukai ditahan yang perlu dibayar (pembekal) | | 100.00 |

Anda membayar pembekal 1,900.
:::

Tab `Suppliers` mempunyai lajur `Withholding tax payable`.

### Membayarnya kepada pihak berkuasa cukai

Pada tab `Suppliers`, klik angka pembekal itu dalam lajur `Withholding tax payable`, kemudian `New Payment`. Bayaran itu dibuka dengan satu baris untuk `Withholding tax payable`, dengan pembekal dan amaun yang terhutang sudah diisi. Pilih akaun bank dan simpan.

Anda juga boleh bermula dari `Payments`: pada baris itu pilih akaun `Withholding tax payable`, kemudian pembekalnya.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Cukai ditahan yang perlu dibayar (pembekal) | 100.00 | |
| Baki & baki setara | | 100.00 |

Ini tidak mengubah jumlah yang anda terhutang kepada pembekal. Bayar baki 1,900 kepada mereka seperti biasa.

Jika anda mesti memberi sijil kepada pembekal, atau menyenaraikan mereka dalam penyata cukai, skrin di sebalik setiap angka dalam lajur `Withholding tax payable` menyenaraikan setiap amaun yang ditahan dan dibayar bagi pembekal itu.

## Perkara yang perlu disemak di tempat anda

Kadar, bayaran mana yang terlibat, sama ada peratusan itu dikenakan sebelum atau selepas cukai jualan, dan rupa sijil, semuanya bergantung pada negara anda. Tanya akauntan anda atau pihak berkuasa cukai, dan masukkan `Amount` sebagai ganti `Rate` apabila pengiraannya bukan sekadar peratusan mudah daripada invois.
