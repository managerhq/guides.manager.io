---
title: "Nota kredit dan bayaran balik"
description: "Kurangkan hutang pelanggan kerana pulangan barang, kesilapan atau diskaun, dan pulangkan wang."
sourceHash: "d6652e82c708"
---
Nota kredit ialah lawan kepada invois. Nota kredit mengurangkan hutang pelanggan kepada anda dan mengurangkan pendapatan anda sebanyak jumlah yang sama. Gunakannya apabila:

- pelanggan memulangkan barang,
- anda terlebih caj,
- anda bersetuju memberi diskaun selepas invois dikeluarkan, atau
- invois itu tidak sepatutnya dikeluarkan dan pelanggan sudah menerimanya.

Hidupkan `Credit Notes` melalui `Customize`.

## Cipta nota kredit

Cara paling cepat ialah daripada invois: buka invois itu, `Copy to` → `New Credit Note`. Manager menyalin pelanggan dan baris-barisnya serta memautkan nota kredit itu kepada invois. Buang baris yang tidak dikreditkan dan laraskan kuantiti atau harga.

Atau klik `New Credit Note` pada tab `Credit Notes`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Issue date` | Tarikh kredit itu |
| `Reference` | Nombor nota kredit |
| `Customer` | Siapa yang dikreditkan |
| `Sales Invoice` | Invois yang berkaitan. Biarkan medan ini menunjukkan `Automatic` supaya Manager menggunakan kredit itu pada invois pelanggan yang paling lama |
| Baris | Apa yang dikreditkan: item atau akaun, kuantiti dan harga yang sama seperti pada invois |
| `Amounts are tax inclusive` | Sama seperti pada invois |
| `Also acts as delivery note` | Untuk item inventori yang dipulangkan: barang itu masuk semula ke dalam stok dengan nota kredit ini |

Masukkan kuantiti dan amaun sebagai nombor positif. Nota kredit sudah pun bermaksud “tolak”.

::: tip Pengurangan harga tanpa pulangan barang
Jika anda mengurangkan harga item inventori dan pelanggan menyimpan barang itu, biarkan `Qty` kosong pada baris tersebut dan masukkan amaun pengurangan sebagai `Unit price`. Tanpa kuantiti, nota kredit itu mengurangkan pendapatan dan tidak mengubah stok.
:::

Jika anda menggunakan nota serahan dan tidak menandakan `Also acts as delivery note`, rekodkan barang yang dipulangkan dengan [nota serahan](/sales/delivery-notes/) yang mempunyai `Qty` negatif.

## Kesannya

Nota kredit sebanyak 200 campur cukai 10%:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Jualan | 200.00 | |
| Cukai berbayar | 20.00 | |
| Akaun belum terima (pelanggan itu) | | 220.00 |

- Jika invois itu belum dibayar, baki tertunggaknya turun sebanyak 220.
- Jika invois itu sudah dibayar, pelanggan kini mempunyai kredit sebanyak 220 dalam akaunnya. Statusnya menjadi `Overpaid`.

Bagi item inventori (pada skrin: “Butiran Inventori”), barang yang dipulangkan masuk semula ke dalam `Inventory on hand` dan kos jualan dibalikkan.

## Pulangkan wang

Jika pelanggan mempunyai kredit dan mahukan bayaran balik, bukan menyimpannya untuk urusan akan datang, rekodkan bayaran:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, kemudian pilih pelanggan itu.
3. Baris: `Account` `Accounts receivable`, kemudian pelanggan itu. Jumlah: amaun bayaran balik.
4. `Create`.

Baki pelanggan kembali kepada sifar. Masukkan amaun sebagai nombor positif. Jika bayaran balik itu berkaitan dengan satu invois, pilih invois itu dalam `Invoice`; jika tidak, biarkan pada `Automatic`.

::: warning Bayaran hanya memindahkan wang
Bayaran balik ke `Accounts receivable` tidak mengurangkan pendapatan atau cukai anda, dan tidak memasukkan semula barang ke dalam stok. Nota kreditlah yang melakukannya. Jika pelanggan berhak mendapat bayaran balik kerana pulangan barang atau terlebih caj, keluarkan nota kredit dahulu, kemudian bayar kredit yang terhasil daripadanya.
:::

## Bayaran balik untuk jualan tunai

Jualan yang direkodkan dengan resit tanpa invois tidak pernah melalui `Accounts receivable`, jadi tiada apa-apa yang boleh dikurangkan oleh nota kredit. Balikkan jualan itu mengikut cara jualan itu direkodkan: dengan resit, menggunakan nombor negatif.

1. Buka resit asal dan klik `Clone`, atau mulakan `New Receipt`.
2. Kekalkan satu baris bagi setiap perkara yang dibayar balik, dengan `Item` atau `Account` yang sama dan `Tax Code` yang sama seperti jualan itu.
3. Jadikan `Qty` negatif bagi barang yang dipulangkan. Jika tiada lajur `Qty`, tandakan `Column` → `Qty`. Bagi pengurangan harga tanpa pulangan barang, biarkan `Qty` kosong dan masukkan amaun sebagai nombor negatif.
4. `Create`. Resit itu mempunyai jumlah negatif: wang keluar dari akaun bank, dan pendapatan serta cukai berkurang.

::: warning Jangan bayar balik jualan item dengan bayaran
Pada bayaran, item inventori bermaksud anda membelinya. Bayaran balik yang dimasukkan dengan cara itu dianggap sebagai belian: ia tidak membalikkan jualan atau kosnya, dan ia mengubah kos purata item itu. Resit dengan kuantiti negatif dianggap sebagai jualan songsang. Barang itu kembali ke `Inventory on hand` dan kos jualan ditarik balik.
:::

Jika pembeli tunai itu juga didaftarkan sebagai pelanggan dan lebih suka mendapat kredit dalam akaunnya daripada wang dipulangkan, anda boleh mengeluarkan nota kredit.

## Yang mana perlu digunakan

| Situasi | Lakukan ini |
|---|---|
| Invois ada kesilapan dan belum dihantar | Sunting invois itu |
| Invois sudah dihantar dan sebahagiannya perlu dibalikkan | Nota kredit untuk bahagian itu |
| Invois sudah dihantar dan salah sepenuhnya | Nota kredit untuk jumlah penuh, kemudian invois baharu yang betul |
| Jualan tunai tanpa invois perlu dibayar balik | Resit negatif. Lihat [Bayaran balik untuk jualan tunai](#refunding-a-cash-sale) |
| Pelanggan terlebih bayar secara tidak sengaja | Tiada nota kredit. Lebihan bayaran itu sudah pun menjadi kredit. Pulangkan dengan bayaran, atau biarkan untuk invois seterusnya |
| Pelanggan tidak akan membayar sampai bila-bila | Nota kredit jika peraturan cukai anda membenarkan anda menuntut semula cukai itu; jika tidak, [catatan jurnal](/accountants/journal-entries/) hutang lapuk |
