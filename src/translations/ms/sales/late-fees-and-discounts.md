---
title: "Caj lewat bayar dan diskaun bayaran awal"
description: "Kenakan caj kepada pelanggan yang lewat membayar, dan beri ganjaran kepada yang membayar awal."
sourceHash: "6f0ed76f5a3a"
---
## Caj lewat bayar

Caj lewat bayar ialah caj tambahan ke atas invois yang sudah tertunggak. Dalam Manager, caj ini ialah dokumen kecil tersendiri yang menambah jumlah hutang pelanggan bagi invois tersebut.

### Sediakannya

1. Hidupkan tab `Late Payment Fees` melalui `Customize`.
2. Pada setiap invois yang patut dikenakan caj, tandakan `Late payment fees` dan masukkan peratusan bulanan. Supaya pilihan ini ada pada setiap invois baharu, tetapkannya dalam `Form Defaults` untuk invois jualan.

### Kenakan caj

Manager tidak menambah caj secara senyap-senyap. Manager mengira caj yang sudah sampai masanya dan bertanya kepada anda.

1. Buka tab `Late Payment Fees`. Jika ada caj yang perlu dikenakan, Manager memaparkan notis dengan bilangan yang belum selesai.
2. Buka senarai yang belum selesai itu. Setiap baris ialah invois tertunggak berserta caj yang dikira oleh Manager.
3. Tandakan yang ingin anda kenakan dan klik `New Late Payment Fee`.

Cara caj dikira:

- Caj pertama dikenakan sehari selepas tarikh akhir bayaran invois.
- Setiap caj berikutnya dikenakan sebulan selepas caj sebelumnya.
- Amaunnya ialah baki tertunggak invois pada masa itu didarab dengan peratusan bulanan.

::: example Caj dikira atas caj
Invois sebanyak 100.00 mengenakan 1.5% sebulan. Sehari selepas tarikh akhir bayarannya, Manager mencadangkan caj sebanyak 1.50 dan baki tertunggak menjadi 101.50. Sebulan kemudian invois itu masih belum dibayar, jadi caj seterusnya ialah 1.5% daripada 101.50, iaitu 1.52. Setiap caj dikira atas jumlah hutang termasuk caj-caj terdahulu.
:::

Butiran yang elok diketahui:

- **Satu caj bagi setiap invois pada satu-satu masa.** Jika sesuatu invois sudah tertunggak beberapa bulan, senarai yang belum selesai hanya menunjukkan caj seterusnya. Cipta caj itu dan senarai akan menunjukkan caj yang berikutnya. Ulang sehingga tiada lagi yang belum selesai. Ini perlu kerana setiap caj bergantung pada caj sebelumnya.
- **Bulan yang pendek.** “Sebulan kemudian” mengikut kalendar. Caj bertarikh 31 Oktober diikuti oleh 30 November, kemudian 30 Disember.
- **Kiraan masa bermula daripada caj terkini pada invois itu**, termasuk caj yang anda masukkan sendiri. Caj manual bertarikh hari ini menolak caj automatik seterusnya kepada sebulan dari hari ini.
- **Invois yang sudah dibayar tidak dikenakan apa-apa lagi.** Caj berhenti apabila baki tertunggak mencapai sifar.
- Invois yang ditandakan `Closed invoice` tidak lagi menghasilkan caj.

::: tip Menyelesaikan dengan jumlah yang lebih rendah
Jika anda bersetuju dengan caj yang lebih rendah supaya invois lama dibayar, padam caj yang sudah dikenakan pada tab `Late Payment Fees`, masukkan sendiri amaun yang dipersetujui sebagai satu caj, dan buang tanda `Late payment fees` pada invois itu supaya tiada lagi caj dicadangkan.
:::

Anda juga boleh memasukkan caj sendiri: `New Late Payment Fee`, kemudian `Date`, `Customer`, `Sales Invoice` dan `Amount`.

### Kesannya

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum terima (pelanggan itu, pada invois tersebut) | 15.00 | |
| Caj lewat bayar (pendapatan) | | 15.00 |

Baki tertunggak invois bertambah sebanyak caj itu. Akaun pendapatan `Late payment fees` ditambah ke carta akaun anda oleh Manager. Anda boleh menamakannya semula atau memindahkannya ke kumpulan lain di bawah `Settings` → `Chart of Accounts`.

## Diskaun bayaran awal

Diskaun bayaran awal ialah satu tawaran: bayar dalam tempoh sekian hari dan bayar kurang.

### Tawarkannya

Pada invois, tandakan `Early payment discount`. Masukkan diskaun sebagai peratusan atau amaun, dan bilangan hari dalam `If paid within`.

Tawaran itu dicetak pada invois. Belum ada apa-apa yang berubah dalam akaun anda, kerana anda tidak tahu sama ada pelanggan akan menerimanya.

Bilangan hari dikira dari tarikh invois dikeluarkan. Peratusan dikira daripada jumlah invois, termasuk cukai.

Ini tidak sama dengan lajur `Discount` pada baris. Diskaun baris menurunkan harga untuk semua orang, serta-merta. Diskaun bayaran awal pula bersyarat dan meliputi keseluruhan invois.

### Apabila pelanggan menerimanya

Pelanggan membayar amaun yang dikurangkan dalam tempoh yang ditetapkan. Rekodkan resit bagi jumlah yang benar-benar anda terima.

Invois itu kini mempunyai baki kecil yang tinggal: diskaun itu. Manager mengesan bahawa invois itu dibayar dalam tempoh diskaun dan menyenaraikannya sebagai diskaun yang belum selesai pada tab `Credit Notes`. Buka senarai yang belum selesai itu, tandakan invois tersebut dan klik `New Credit Note`. Nota kredit itu melangsaikan baki yang tinggal dan mengurangkan pendapatan anda sebanyak diskaun itu.

Untuk layak, pelanggan mesti sudah membayar semuanya kecuali diskaun itu sebelum tarikh akhir. Bayaran sebahagian yang lebih kecil tidak melayakkannya.

::: example
Invois sebanyak 300.00 campur cukai 10% berjumlah 330.00 dan menawarkan 5% jika dibayar dalam tempoh 10 hari. Diskaunnya ialah 16.50.

Pelanggan membayar 313.50 pada hari ke-8. Anda merekodkan resit sebanyak 313.50 terhadap invois itu, dan tinggal 16.50 yang tertunggak. Manager menyenaraikan invois itu sebagai diskaun yang belum selesai. `New Credit Note` mencipta catatan ini:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Jualan | 15.00 | |
| Cukai berbayar | 1.50 | |
| Akaun belum terima (pelanggan itu, pada invois tersebut) | | 16.50 |

Invois itu kini berstatus `Paid in full`.
:::

Nota kredit itu bertarikh hari anda menciptanya. Nota kredit itu menggunakan akaun dan kod cukai yang sama seperti baris invois dan membahagikan diskaun kepada baris-baris itu secara berkadar, jadi pendapatan dan cukai sama-sama berkurang.

::: warning Cukai ke atas diskaun
Di kebanyakan tempat, diskaun bayaran awal mengurangkan harga yang dikenakan cukai, dan itulah yang dilakukan oleh nota kredit. Di sesetengah tempat, cukai tetap kena dibayar atas harga penuh. Jika itu terpakai kepada anda, sunting nota kredit itu dan buang kod cukai daripada baris-barisnya, supaya keseluruhan diskaun ditolak daripada pendapatan. Tanya akauntan anda peraturan mana yang terpakai.
:::

### Apabila pelanggan lewat membayar

Pelanggan berhutang jumlah penuh. Jika pelanggan tetap membayar amaun yang dikurangkan, invois itu kekal belum dibayar sebahagiannya. Tuntut bezanya atau keluarkan sendiri nota kredit untuknya.
