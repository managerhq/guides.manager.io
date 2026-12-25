---
title: "Manager untuk akauntan"
description: "Apa yang berbeza tentang Manager jika anda sudah memahami catatan bergu. Lejar, akaun kawalan, akhir tahun dan perkara yang akan mengejutkan anda."
sourceHash: "4dc3ee6ed1d7"
---
Jika anda pernah menggunakan perisian perakaunan lain, sebahagian besar Manager akan terasa biasa. Beberapa keputusan reka bentuknya cukup berbeza sehingga wajar diketahui sebelum anda bermula. Halaman ini menyenaraikannya dan memberikan pautan kepada butiran lanjut.

## Lejar dijana, bukan disimpan

Manager menyimpan dokumen: resit, bayaran, invois, penyata gaji, catatan jurnal. Manager tidak menyimpan catatan pos lejar am. Lejar dijana daripada dokumen setiap kali sesuatu angka diperlukan.

Akibatnya:

- **Tiada langkah pengeposan, tiada kelompok, tiada status belum dipos.** Dokumen yang disimpan sudah berada dalam lejar.
- **Suntingan mengepos semula sejarah.** Mengubah invois lama, akaun di sebalik sesuatu item inventori, akaun kawalan pelanggan atau kadar sesuatu kod cukai akan mengubah lejar bagi setiap transaksi yang terlibat, pada tarikh asalnya.
- **Pemadaman tidak meninggalkan catatan pembalikan.** Jejak audit ialah skrin `History`, yang merekodkan setiap penciptaan, pengemaskinian dan pemadaman berserta nilai sebelum dan selepas, bukannya rantaian catatan pembalikan.
- **Keutuhan tempoh ialah tanggungjawab anda.** Gunakan [tarikh kunci](/accountants/lock-date/) sebaik sahaja sesuatu tempoh telah dilaporkan.

## Tiada penutupan akhir tahun

Akaun untung rugi tidak pernah ditutup ke ekuiti. Setiap catatan pos ke akaun untung rugi, pada saat yang sama, dikira dalam `Retained earnings` pada kunci kira-kira. Oleh itu, kunci kira-kira pada mana-mana tarikh menunjukkan perdapatan terkumpul termasuk keputusan sehingga tarikh itu, dan kunci kira-kira itu sentiasa seimbang.

Penyata untung rugi hanya menjumlahkan akaun pendapatan dan perbelanjaan di antara dua tarikh. Tahun baharu bermula daripada sifar kerana anda memilih tarikh baharu. Lihat [Akhir tahun](/accountants/year-end/).

## Lejar subsidiari ialah akaun kawalan, secara automatik

Pelanggan, pembekal, akaun bank, pekerja, item inventori, aset tetap, pelaburan, akaun modal dan akaun khas ialah lejar subsidiari. Setiap satunya dijumlahkan ke dalam akaun kawalan yang dicipta oleh Manager apabila rekod pertama ditambah: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` dan seterusnya.

- Anda tidak boleh mengepos ke akaun kawalan tanpa menamakan subakaunnya. Baris ke `Accounts receivable` meminta pelanggan. Jika subakaun tiada, amaun itu masuk ke `Suspense`.
- Lejar subsidiari sentiasa sepadan dengan akaun kawalannya, kerana kedua-duanya ialah data yang sama.
- Anda boleh mencipta akaun kawalan tambahan dan menetapkan pelanggan, akaun bank atau aset tertentu kepadanya, contohnya untuk menunjukkan kad kredit sebagai liabiliti. Lihat [Akaun kawalan](/accountants/control-accounts/).

## Carta akaun bermula hampir kosong

Tiada carta templat dan tiada medan “jenis” akaun. Sifat sesuatu akaun ditentukan oleh tempat anda meletakkannya: di bahagian kunci kira-kira di bawah `Assets`, `Liabilities` atau `Equity`, atau di bahagian untung rugi dalam kumpulan pendapatan atau perbelanjaan. Anda membina sendiri susun atur untung rugi dengan kumpulan dan jumlah kecil. Lihat [Carta akaun](/accountants/chart-of-accounts/).

Kod akaun adalah pilihan.

## Akaun Tergantung menggantikan ralat pengesahan

Manager lebih suka menyimpan dokumen yang belum lengkap dan menandakannya daripada enggan menyimpannya. Baris tanpa akaun, catatan jurnal yang tidak seimbang atau import bank yang belum dikategorikan akan mengepos amaun yang tidak dapat dijelaskan ke `Suspense`, yang muncul pada tab `Summary` hanya apabila akaun itu berbaki. Lihat [Akaun Tergantung](/accountants/suspense/).

## Buku asas akruan, asas tunai apabila diperlukan

Buku sentiasa disimpan mengikut asas akruan. Asas tunai ialah pilihan pelaporan (`Accounting method`) pada penyata kewangan dan laporan cukai, yang dikira secara langsung dengan mengiktiraf setiap invois mengikut kadar amaun yang telah dibayar. Satu set buku memberikan kedua-dua pandangan. Lihat [Untung bukan tunai](/concepts/profit-vs-cash/).

## Bayaran diperuntukkan secara automatik melainkan anda menetapkan sebaliknya

Resit yang dipos ke `Accounts receivable` bagi seorang pelanggan, tanpa invois dipilih, dikenakan pada invois pelanggan itu bermula dengan tarikh akhir bayaran yang paling awal. Perkara yang sama berlaku bagi pembekal. Pilih invois pada baris itu untuk mengatasinya. Lihat [Menerima bayaran](/sales/getting-paid/).

## Mata wang asing dinilai semula dalam laporan, tidak sekali-kali melalui catatan

Baki mata wang asing (akaun bank, pelanggan, pembekal, pekerja, akaun khas) dinyatakan semula pada kadar tukaran terkini pada atau sebelum tarikh laporan setiap kali laporan dijana. Perbezaannya masuk ke `Foreign exchange gains (losses)`. Anda tidak perlu mengepos jurnal penilaian semula. Amaun terealisasi dan belum terealisasi tidak diasingkan dalam penyata untung rugi; satu laporan berasingan memberikan bahagian yang terealisasi. Lihat [Keuntungan dan kerugian mata wang](/currencies/gains-and-losses/).

## Inventori: berterusan, dengan langkah pengekosan yang anda jalankan

Inventori direkodkan secara berterusan. Belian didebitkan ke `Inventory on hand`. Jualan mengepos kos jualan pada tarikh invois dengan menggunakan kos seunit yang bertarikh. Kos seunit itu tidak diselenggarakan secara automatik: anda menjalankan `Inventory Cost Correction`, yang mengira purata wajaran bergerak daripada sejarah transaksi dan mengemas kini kos tersebut. Selagi anda belum menjalankannya, jualan sesuatu butiran yang tiada kos seunit akan mengepos kos sifar. Lihat [Pengekosan inventori](/inventory/costing/).

Kuantiti dijejaki dalam dua dimensi, iaitu pemilikan dan lokasi fizikal, supaya barang yang telah diinvoiskan tetapi belum diserahkan dapat dilihat. Lihat [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/).

## Susut nilai dimasukkan, bukan dijadualkan

Tiada proses susut nilai automatik. Satu laporan lembaran kerja mengira amaun mengikut kaedah baki berkurangan dan boleh mencipta catatan itu untuk anda; selain itu, anda memasukkan amaunnya sendiri. Lihat [Aset tetap dan susut nilai](/assets/fixed-assets/).

## Baki permulaan tidak bertarikh

Baki permulaan dimasukkan di bawah `Settings` → `Starting Balances`. Baki ini terletak sebelum setiap transaksi bertarikh dan setiap satunya diimbangi dengan `Retained earnings`, jadi tiada jurnal pembukaan yang perlu diseimbangkan. Akaun belum terima dan akaun belum bayar dibawa masuk sebagai invois belum dibayar satu per satu. Lihat [Baki permulaan](/accountants/starting-balances/).

## Bekerja dengan klien

- Klien yang menggunakan edisi desktop boleh menghantar fail sandaran (backup) kepada anda. Anda mengimportnya, membuat kerja anda, dan menghantar semula fail sandaran. Hanya seorang daripada anda patut memasukkan data pada satu-satu masa.
- Pada edisi pelayan atau edisi awan, klien menambah anda sebagai pengguna. Lihat [Pengguna dan kebenaran](/admin/users-and-permissions/).
- Perubahan pukal dibuat dengan menyalin senarai ke hamparan, menyuntingnya, dan menampalnya semula. Lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).

## Rujukan pantas

| Anda mahu | Pergi ke |
|---|---|
| Melihat imbangan duga | `Reports` → `Trial Balance` |
| Melihat lejar bagi satu akaun | Klik bakinya pada `Summary`, atau `Reports` → `General Ledger Transactions` |
| Mengepos pelarasan | `Journal Entries` |
| Melihat apa yang dipos oleh sesuatu dokumen | [Apa yang dipos oleh setiap transaksi](/reference/postings/) |
| Mengunci sesuatu tempoh | `Settings` → `Lock Date` |
| Melihat siapa mengubah apa | `History`, di bahagian atas sebelah kanan perniagaan |
