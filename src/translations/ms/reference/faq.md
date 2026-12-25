---
title: "Soalan dan masalah lazim"
navTitle: "Soalan lazim"
description: "Jawapan ringkas kepada soalan yang paling kerap ditanya, setiap satu dengan pautan ke panduan penuh."
sourceHash: "2faf14128f93"
---
## Bermula

**Benarkah edisi desktop percuma?** Ya. Edisi ini mempunyai semua ciri, tanpa had masa dan tanpa pendaftaran. Lihat [Apakah itu Manager?](/start/what-is-manager/).

**Di manakah data saya?** Dalam satu fail bagi setiap perniagaan, di dalam folder `Manager.io` dalam folder Documents anda. Lihat [Pindahkan perniagaan](/admin/moving-data/).

**Di manakah butang Simpan?** Tiada butang sedemikian untuk perniagaan. Setiap borang disimpan apabila anda klik `Create` atau `Update`.

**Saya hanya nampak empat tab.** Klik `Customize` di bawah senarai tab dan tandakan tab yang anda perlukan. Lihat [Pilih tab anda](/start/tabs/).

**Saya tidak menjumpai medan yang disebut dalam panduan.** Medan muncul apabila ia boleh digunakan. `Tax Code` memerlukan sekurang-kurangnya satu kod cukai; `Currency` memerlukan mata wang asing; `Division` memerlukan bahagian; `Control account` memerlukan akaun kawalan tersuai. Medan lain tersembunyi di sebalik kotak semak pada borang.

**Bolehkah dua orang menggunakan edisi desktop serentak?** Tidak. Gunakan edisi pelayan atau edisi awan. Lihat [Pengguna dan kebenaran](/admin/users-and-permissions/).

## Tab Ringkasan

**Ada akaun bernama Tergantung.** Ada sesuatu yang belum lengkap. Klik bakinya dan betulkan setiap transaksi. Lihat [Akaun Tergantung](/accountants/suspense/).

**Untung kelihatan terlalu tinggi.** Semak mengikut urutan: tempoh Ringkasan meliputi lebih daripada satu tahun ([Tab Ringkasan](/reports/summary/)); pinjaman atau wang pemilik direkodkan sebagai pendapatan ([Bukan pendapatan, bukan perbelanjaan](/concepts/not-income-not-expense/)); bayaran pelanggan direkodkan sebagai jualan di samping invoisnya ([Menerima bayaran](/sales/getting-paid/)); item inventori tanpa kos seunit ([Pengekosan inventori](/inventory/costing/)).

**Untung kelihatan terlalu rendah.** Peralatan atau stok direkodkan sebagai perbelanjaan; bayaran kepada pembekal direkodkan sebagai perbelanjaan di samping invois beliannya; bayaran gaji direkodkan sebagai perbelanjaan di samping penyata gajinya.

**Baki bank saya betul tetapi untung tidak sama dengan wang saya di bank.** Kedua-duanya perkara yang berbeza. Lihat [Untung bukan tunai](/concepts/profit-vs-cash/).

**Bagaimanakah saya memulakan tahun kewangan baharu?** Ubah tarikh `From` pada tab `Summary`. Tiada apa-apa lagi yang perlu dibuat. Lihat [Akhir tahun](/accountants/year-end/).

**Perdapatan terkumpul berubah setiap hari.** Akaun ini merangkumi untung setakat ini. Begitulah cara Manager berfungsi. Lihat [Akhir tahun](/accountants/year-end/).

**Ada baki dalam Pemindahan Antara Akaun.** Satu sisi pemindahan tidak direkodkan. Lihat [Pemindahan antara akaun](/banking/transfers/).

## Bank

**Baki dalam Manager tidak sama dengan baki bank saya.** Bandingkan `Cleared balance`, bukan `Actual balance`, dengan penyata bank, kemudian buat penyesuaian. Lihat [Penyesuaian bank](/banking/reconciliation/).

**Saya mengimport penyata yang sama dua kali.** Baris yang tarikh dan amaunnya sama dengan transaksi sedia ada yang telah dijelaskan akan dilangkau, jadi biasanya tiada yang berganda. Lihat [Import penyata bank](/banking/import-bank-statements/).

**Bagaimanakah saya merekodkan kad kredit?** Sebagai akaun bank di bawah akaun kawalan liabiliti. Lihat [Akaun bank dan tunai](/banking/bank-accounts/).

**Bagaimanakah saya merekodkan pinjaman?** Wang yang diterima direkodkan ke akaun liabiliti, bukan ke pendapatan. Lihat [Akaun khas](/assets/special-accounts/).

## Jualan dan belian

**Invois masih dipaparkan sebagai belum dibayar selepas saya merekodkan bayarannya.** Resit itu mungkin direkodkan ke akaun pendapatan. Ia sepatutnya direkodkan ke `Accounts receivable` → pelanggan berkenaan. Lihat [Menerima bayaran](/sales/getting-paid/).

**Pelanggan membayar terlebih dahulu.** Rekodkan resit ke `Accounts receivable` → pelanggan berkenaan. Amaun itu akan dipadankan dengan invois mereka yang seterusnya. Lihat [Menerima bayaran](/sales/getting-paid/).

**Bagaimanakah saya memulangkan wang kepada pelanggan?** Bagi jualan yang diinvoiskan: nota kredit, kemudian bayaran ke `Accounts receivable`. Bagi jualan tunai yang direkodkan sebagai resit: resit negatif. Lihat [Nota kredit dan bayaran balik](/sales/credit-notes/).

**Bagaimanakah saya mendapat nombor invois automatik?** Tandakan `Automatic reference`, dan tetapkannya dalam `Form Defaults` supaya ia sentiasa aktif. Lihat [Invois jualan](/sales/sales-invoices/).

**Nombor invois automatik melompat kepada nombor yang sangat besar.** Ada invois terdahulu yang rujukannya mengandungi huruf atau tanda baca, seperti “INV2018-45”. Manager hanya membaca digitnya, jadi rujukan itu dikira sebagai 201845. Tukar rujukan itu kepada nombor biasa. Lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).

**Bagaimanakah saya meletakkan butiran bank saya pada invois?** Dengan pengaki. Lihat [Tema dan pengaki](/customize/themes-and-footers/).

**Bolehkah saya menghantar fail lain bersama invois yang dihantar melalui e-mel?** Ya. Lampirkan fail itu pada invois dahulu, kemudian tandakannya pada skrin e-mel. Lihat [E-mel](/customize/email/).

**Bolehkah saya tahu sama ada pelanggan telah membuka e-mel saya?** Tidak. `Emails` menunjukkan apa yang dihantar, kepada siapa dan bila.

**Bolehkah saya memasukkan nama pelanggan dalam templat e-mel?** Tidak. Satu-satunya ruang ganti ialah `{{reference}}`, iaitu nombor dokumen. Lihat [E-mel](/customize/email/).

**Bagaimanakah saya menghapus kira hutang lapuk?** Lihat [Catatan jurnal](/accountants/journal-entries/).

**Bagaimanakah saya merekodkan diskaun?** Pada invois, hidupkan lajur diskaun. Selepas invois dikeluarkan, keluarkan nota kredit.

## Inventori

**Kuantiti di tangan tidak pernah berubah.** Tandakan `Also acts as delivery note` pada invois jualan dan `Also acts as goods receipt` pada invois belian, atau gunakan nota serahan dan resit barangan. Lihat [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/).

**Kos jualan sifar.** Jalankan `Inventory Cost Correction`. Lihat [Pengekosan inventori](/inventory/costing/).

**Ada baki dalam Penghapusan inventori negatif.** Lihat [Masalah inventori](/inventory/troubleshooting/).

**Apakah beza antara Kuantiti di tangan dengan Kuantiti dimiliki?** Di tangan ialah apa yang ada secara fizikal bersama anda. Dimiliki ialah apa yang menjadi hak milik anda. Lihat [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/).

## Cukai

**Cukai ditambah sedangkan harga saya sudah termasuk cukai.** Tandakan `Amounts are tax inclusive` pada invois. Lihat [Cukai pada transaksi](/tax/tax-on-transactions/).

**Bagaimanakah saya merekodkan pembayaran bil cukai saya?** Bayaran ke `Tax payable`, tanpa kod cukai. Lihat [Laporan cukai](/tax/tax-reports/).

**Kadar cukai telah berubah.** Cipta kod cukai baharu. Jangan sunting kod yang lama. Lihat [Kod cukai](/tax/tax-codes/).

**Sebahagian daripada perbelanjaan adalah untuk kegunaan peribadi.** Pecahkannya kepada dua baris: bahagian perniagaan dengan kod cukai, bahagian peribadi tanpa kod cukai dan dipos kepada pemilik. Lihat [Cukai pada transaksi](/tax/tax-on-transactions/).

**Saya membeli dari luar negara dan perlu mengakaunkan sendiri cukainya.** Gunakan kod cukai yang `Reverse charged` ditandakan. Lihat [Kod cukai](/tax/tax-codes/).

**Pelanggan membayar kurang kerana mereka menahan cukai.** Rekodkan cukai pegangan itu pada invois jualan, bukan pada resit. Lihat [Cukai pegangan](/tax/withholding-tax/).

## Gaji

**Akaun penjelasan kakitangan terus meningkat.** Bayaran gaji mungkin direkodkan ke akaun perbelanjaan. Ia sepatutnya direkodkan ke `Employee clearing account` → pekerja berkenaan. Lihat [Penyata gaji](/payroll/payslips/).

**Adakah Manager mengira cukai gaji?** Tidak. Anda sendiri yang memasukkan amaunnya. Lihat [Penyata gaji](/payroll/payslips/).

## Mata wang

**Baki mata wang asing menunjukkan keuntungan atau kerugian yang sangat besar.** Kadar tukaran tiada atau terbalik. Lihat [Keuntungan dan kerugian mata wang](/currencies/gains-and-losses/).

**Bagaimanakah saya mengeluarkan invois dalam mata wang lain?** Tetapkan `Currency` pelanggan itu. Lihat [Sediakan mata wang](/currencies/setup/).

## Data

**Bagaimanakah saya membuat sandaran?** `Backup`, di bahagian atas sebelah kanan perniagaan. Lihat [Sandaran dan pemulihan](/admin/backup/).

**Saya terpadam sesuatu secara tidak sengaja.** Cari dalam `History`. Lihat [Sejarah dan kemas kini](/admin/history-and-updates/).

**Bagaimanakah saya menghantar buku saya kepada akauntan saya?** Dengan fail sandaran, atau tambah akauntan itu sebagai pengguna. Lihat [Pindahkan perniagaan](/admin/moving-data/).

**Bolehkah saya mengimport data daripada hamparan?** Ya, dengan `Batch Create`. Lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).

**Bolehkah saya mengeksport ke hamparan?** Ya: `Copy to clipboard` pada mana-mana senarai atau laporan.

**Bolehkah saya menaip kiraan dalam medan amaun?** Ya. Taip `1200/12` atau `(40+25)*2` dan Manager menggunakan hasilnya. Lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).

**Carian tidak menemui apa-apa, tetapi saya tahu rekod itu ada.** Carian hanya melihat lajur yang dipaparkan. Tambah lajur itu dengan `Edit columns`. Lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).


**Manager mengatakan versi yang lebih baharu diperlukan.** Fail itu disimpan oleh versi yang lebih baharu. Kemas kini Manager. Lihat [Sejarah dan kemas kini](/admin/history-and-updates/).

## Masih buntu?

Cari dalam panduan ini menggunakan kotak di bahagian atas halaman, atau tanya di [forum](https://forum.manager.io).
