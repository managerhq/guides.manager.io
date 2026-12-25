---
title: "Catatan jurnal"
description: "Bila patut menggunakan catatan jurnal, bila tidak, cara mengisi borangnya, dan pelarasan lazim dengan contoh berangka."
sourceHash: "f523927e0799"
---
Catatan jurnal ialah satu-satunya tempat dalam Manager di mana anda menaip sendiri debit dan kredit. Catatan ini adalah untuk pelarasan yang tidak diliputi oleh mana-mana dokumen lain.

## Bila patut digunakan, dan bila tidak

Gunakan tab yang dibina khas bagi tujuan itu setiap kali tab sebegitu ada. Tab itu memberi anda penomboran, status, penyata dan laporan yang tidak diberikan oleh catatan jurnal.

| Jangan gunakan catatan jurnal untuk | Gunakan ini |
|---|---|
| Wang yang diterima atau dibayar | `Receipts`, `Payments` |
| Memindahkan wang antara akaun anda | `Inter Account Transfers` |
| Jualan dan belian secara kredit | `Sales Invoices`, `Purchase Invoices` |
| Gaji | `Payslips` |
| Susut nilai | `Depreciation Entries` |
| Kehilangan stok | `Inventory Write-offs` |
| Baki permulaan | `Settings` → `Starting Balances` |

Gunakan catatan jurnal untuk:

- Akruan dan prabayar pada akhir tempoh
- Membetulkan amaun yang dimasukkan ke akaun yang salah, apabila anda tidak dapat menyunting dokumen asal
- Memperuntukkan untung ke akaun modal rakan kongsi
- Mengisytiharkan dividen
- Merekodkan faedah yang ditambah pada pinjaman
- Menghapus kira hutang lapuk
- Mengelaskan semula antara akaun kunci kira-kira

## Isi borang

Buka `Journal Entries` dan klik `New Journal Entry`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Date` | Tarikh pelarasan itu berkuat kuasa |
| `Reference` | Satu nombor. Tandakan `Automatic reference` supaya Manager menomborkan catatan untuk anda |
| `Narration` | Sebab catatan itu dibuat. Tulisnya untuk orang yang akan membacanya dua tahun lagi |
| `Currency` | Hanya jika catatan itu dalam mata wang asing |

Setiap baris mempunyai:

| Lajur | Apa yang perlu dimasukkan |
|---|---|
| `Account` | Akaunnya. Akaun kawalan meminta pelanggan, pembekal, pekerja, aset dan sebagainya |
| `Description` | Butiran pilihan bagi baris itu |
| `Debit` atau `Credit` | Amaunnya, di satu sebelah sahaja |
| `Tax Code` | Hanya jika baris itu perlu muncul dalam laporan cukai. Lihat [Baris dengan kod cukai](#lines-with-a-tax-code) |
| `Project`, `Division` | Jika anda menggunakannya dan akaun itu membenarkannya |

Klik `Add line` untuk menambah baris. Sesuatu catatan memerlukan sekurang-kurangnya dua baris.

**Debit mesti sama dengan kredit.** Manager memaparkan perbezaannya sebagai `Out of balance` semasa anda bekerja. Dalam senarai, lajur `Status` memaparkan `Balanced` atau `Unbalanced`. Sebarang perbezaan dalam catatan yang tidak seimbang dipos ke `Suspense` supaya buku secara keseluruhan tetap seimbang.

Pilihan di bawah baris-baris itu:

- `Column` → `Item`, `Description`, `Qty`: lajur tambahan, bagi catatan yang menggerakkan item inventori, seperti [merekodkan stok yang anda temui](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: sama ada baris dengan kod cukai dikira sebagai jualan atau belian dalam laporan cukai.
- `Cash transaction for cash flow statement purposes`: tandakan jika catatan itu mewakili pergerakan tunai.

### Baris dengan kod cukai

Pada catatan jurnal, amaun dengan kod cukai sentiasa merupakan amaun **termasuk** cukai. Manager memecahkannya: bahagian bersih masuk ke akaun pada baris itu dan bahagian cukai masuk ke akaun cukai, di sebelah yang sama. Baris tanpa kod cukai dipos sepenuhnya.

Apabila mana-mana baris mempunyai kod cukai, `For tax purposes, this is` muncul. Pilih `sale or sale adjustment` atau `purchase or purchase adjustment` supaya cukai itu masuk ke bahagian yang betul dalam laporan cukai anda.

::: example Memindahkan perbelanjaan bercukai ke aset tetap
Sebuah rak untuk trak baharu berharga 100.00 termasuk cukai 10% dan telah direkodkan sebagai perbelanjaan kenderaan bermotor dengan cukainya dituntut. Akauntan anda memutuskan bahawa keseluruhan 100.00 itu, termasuk cukai, tergolong dalam kos trak dan cukainya tidak boleh dituntut.

| Akaun | Kod Cukai | Debit | Kredit |
|---|---|--:|--:|
| Aset tetap, mengikut kos → trak itu | | 100.00 | |
| Perbelanjaan kenderaan bermotor | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Kos trak naik sebanyak 100.00. Perbelanjaan turun sebanyak 90.91, iaitu amaun yang dipos kepadanya pada mulanya, dan cukai 9.09 yang telah dituntut dibalikkan.
:::

## Contoh berangka

Amaun hanyalah contoh. Nama akaun selain akaun terbina dalam Manager ialah akaun yang perlu anda cipta sendiri.

### Mengakru perbelanjaan

Elektrik yang digunakan pada bulan Disember, 400, akan dibilkan pada bulan Januari.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Elektrik | 400.00 | |
| Perbelanjaan terakru | | 400.00 |

Bertarikh 31 Disember. Apabila bil tiba pada bulan Januari, masukkan invois belian pada “Perbelanjaan terakru” dan bukannya `Electricity`.

### Merekodkan prabayar

Pada 1 Oktober anda membayar 1,200 untuk insurans setahun dan merekodkan bayaran itu pada “Perbelanjaan prabayar”. Pada 31 Disember, tiga bulan telah digunakan.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Insurans | 300.00 | |
| Perbelanjaan prabayar | | 300.00 |

### Menghapus kira hutang lapuk

Seorang pelanggan tidak akan membayar invois 1042 berjumlah 950.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Hutang lapuk | 950.00 | |
| Akaun belum terima → pelanggan itu → invois 1042 | | 950.00 |

Invois itu kemudiannya dipaparkan sebagai berbayar. Pendapatannya kekal di tempat ia mula-mula direkodkan, jadi angka jualan anda masih menunjukkan jualan itu, dan perbelanjaan dalam “Hutang lapuk” membatalkannya.

Hapus kira adalah untuk wang yang tidak dapat anda kutip. Barang yang dipulangkan, pengurangan harga dan bayaran balik waranti ialah [nota kredit](/sales/credit-notes/), bukan hutang lapuk.

**Jika invois itu mengandungi cukai**, catatannya bergantung pada peraturan cukai anda. Tanya akauntan anda yang mana satu terpakai. Ambil contoh invois 350.00 campur cukai 10%, 385.00 kesemuanya.

*Cukai masih perlu dibayar walaupun anda tidak pernah menerima bayaran.* Hapus kira keseluruhan 385.00 tanpa kod cukai. Cukai 35.00 itu menjadi sebahagian daripada kerugian anda.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Hutang lapuk | 385.00 | |
| Akaun belum terima → pelanggan itu → invois itu | | 385.00 |

*Cukai boleh dituntut semula.* Masukkan amaun yang sama, letakkan kod cukai invois itu pada baris “Hutang lapuk” dan tetapkan `For tax purposes, this is` kepada `sale or sale adjustment`. Manager mengepos 350.00 ke “Hutang lapuk” dan mengurangkan `Tax payable` sebanyak 35.00.

| Akaun | Kod Cukai | Debit | Kredit |
|---|---|--:|--:|
| Hutang lapuk | 10% | 385.00 | |
| Akaun belum terima → pelanggan itu → invois itu | | | 385.00 |

**Jika pelanggan akhirnya membayar juga**, jangan padam hapus kira itu. Buat catatan yang bertentangan pada hari anda mengetahuinya: debit `Accounts receivable` bagi pelanggan dan invois itu, kredit “Hutang lapuk”, dengan kod cukai yang sama jika anda menggunakannya. Invois itu kembali belum dibayar dan anda merekodkan resit padanya seperti biasa.

### Mengofset hutang pelanggan kepada anda dengan hutang anda kepada mereka

Sebuah perniagaan ialah pelanggan dan juga pembekal anda. Mereka berhutang kepada anda 1,000 pada satu invois jualan dan anda berhutang kepada mereka 200 pada satu invois belian. Anda bersetuju untuk mengofset satu dengan yang lain.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum bayar → pembekal itu → invois belian itu | 200.00 | |
| Akaun belum terima → pelanggan itu → invois jualan itu | | 200.00 |

Amaunnya ialah yang lebih kecil antara dua baki itu. Invois belian dipaparkan sebagai berbayar dan invois jualan masih mempunyai 800 untuk dikutip.

Jika beberapa invois terlibat, biarkan `Invoice` pada `Automatic` di kedua-dua baris. Manager mengenakan amaun itu pada invois yang tarikh akhir bayarannya paling awal dahulu.

Catatan jurnal ialah rekod dalaman dan tiada apa-apa untuk dihantar kepada pihak yang satu lagi, jadi persetujui ofset itu dengan mereka secara bertulis. Jika anda lebih suka bertukar dokumen, keluarkan [nota kredit](/sales/credit-notes/) kepada mereka sebagai pelanggan dan masukkan [nota debit](/purchases/debit-notes/) bagi mereka sebagai pembekal, masing-masing bagi amaun yang diofset.

### Menambah faedah pada pinjaman

Bank menambah faedah sebanyak 85 pada baki pinjaman anda.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Perbelanjaan faedah | 85.00 | |
| Pinjaman bank | | 85.00 |

### Membahagikan untung antara rakan kongsi

Untung 60,000 bagi tahun itu dibahagikan sama rata antara dua rakan kongsi.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Perdapatan terkumpul | 60,000.00 | |
| Akaun modal → Rakan kongsi A → Agihan keuntungan | | 30,000.00 |
| Akaun modal → Rakan kongsi B → Agihan keuntungan | | 30,000.00 |

Lihat [Akaun modal](/assets/capital-accounts/).

### Mengisytiharkan dividen

| Akaun | Debit | Kredit |
|---|--:|--:|
| Perdapatan terkumpul | 10,000.00 | |
| Dividen belum bayar | | 10,000.00 |

Membayarnya kemudian ialah bayaran pada “Dividen belum bayar”.

## Catatan jurnal berulang

Bagi catatan yang anda buat setiap bulan, seperti melepaskan prabayar, sediakan catatan jurnal berulang di bawah `Settings` → `Recurring Transactions`. Lihat [Transaksi berulang](/customize/recurring-transactions/).

## Membalikkan catatan

Manager tidak mempunyai butang “balikkan”. Untuk membalikkan akruan pada tempoh berikutnya, buka catatan itu dengan `View`, klik `Clone`, ubah tarikhnya, dan tukar ganti amaun debit dan kredit.
