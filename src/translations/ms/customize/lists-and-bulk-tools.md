---
title: "Senarai dan alat pukal"
description: "Pilih lajur, tetapkan nilai lalai untuk rekod baharu, eksport ke hamparan, dan cipta, ubah atau padam banyak rekod sekali gus."
sourceHash: "38eaa623057d"
---
Empat butang kecil di bahagian bawah kanan setiap senarai melakukan banyak kerja: `Edit columns`, `Form Defaults`, `Batch Operations` dan `Copy to clipboard`.

## Sunting lajur

Setiap senarai boleh memaparkan jauh lebih banyak lajur daripada yang dipaparkan pada mulanya.

1. Klik `Edit columns`.
2. Tandakan lajur yang hendak dipaparkan. Seret untuk mengubah susunannya.
3. Klik `Update`.

Ruangan khas ditawarkan sebagai lajur. Begitu juga lajur `Timestamp` yang menunjukkan bila setiap rekod kali terakhir diubah.

Pilihan itu disimpan untuk tab tersebut.

## Carian

Kotak `Search` menyembunyikan baris yang tidak mengandungi apa yang anda taip. Carian dibuat dalam teks setiap lajur yang dipaparkan: nama, rujukan, butiran, amaun. Satu baris di bawah senarai memberitahu anda bilangan baris yang disembunyikan, dengan pautan untuk mengosongkan carian.

Cara padanan dibuat:

- Taip beberapa perkataan untuk mengecilkan hasil. Sesuatu baris mesti mengandungi kesemuanya, dalam apa-apa susunan: “bob ware” dan “ware bob” kedua-duanya menemui “Bob's Hardware”.
- Sebahagian perkataan pun dipadankan, dan huruf besar atau huruf kecil tidak membawa perbezaan.
- Nombor dan tarikh dipadankan sebagai teks. “55” menemui invois 55, dan juga baki 1,550.00.
- Tanda petikan tidak mempunyai fungsi khas. Tinggalkan sahaja.
- Seluruh senarai dicari, bukan hanya halaman yang sedang anda lihat.
- Hanya lajur yang dipaparkan dicari. Untuk mencari mengikut sesuatu yang lain, tambah lajurnya dahulu dengan `Edit columns`.
- Jumlah lajur di bahagian bawah berubah menjadi jumlah baris yang ditemui.

::: example
Seorang pelanggan bertanya tentang sesuatu yang dibelinya pada awal 2015. Pada `Sales Invoices`, cari namanya bersama-sama “2015” untuk melihat invois-invois itu sahaja.
:::

## Isih

Klik tajuk lajur untuk mengisih senarai mengikut lajur itu. Klik sekali lagi untuk menterbalikkan susunan.

Isihan dan carian berfungsi bersama: isih dahulu kemudian cari, atau sebaliknya, dan kedua-duanya kekal berkuat kuasa. `Copy to clipboard` dan operasi kelompok menggunakan senarai seperti yang telah anda kecilkan.

## Beralih dari satu rekod ke rekod lain

Apabila anda membuka rekod dengan `View` daripada senarai, anak panah di bahagian atas sebelah kanan skrin paparan membawa anda ke rekod pertama, sebelumnya, seterusnya dan terakhir dalam senarai itu, tanpa perlu kembali ke senarai. Di antara anak panah itu anda nampak kedudukan anda, contohnya 5 / 51.

Anak panah itu mengikut senarai seperti keadaannya semasa anda meninggalkannya, termasuk carian dan susunan isihan anda. Cari seorang pelanggan pada `Sales Invoices`, buka invois pertama, dan beralih antara invois pelanggan itu sahaja.

Untuk penapis yang lebih tepat, gunakan [pertanyaan lanjutan](/reports/custom-reports/).

## Borang lalai

`Form Defaults` menetapkan nilai permulaan bagi rekod baharu pada tab itu. Klik butang itu, isi borang seperti rupa rekod baharu yang anda mahu, dan klik `Update`. `Reset` mengosongkan nilai lalai.

Nilai lalai yang paling berguna:

| Tab | Nilai lalai |
|---|---|
| `Sales Invoices` | `Automatic reference` ditandakan; terma `Due date` anda yang biasa; pengaki dengan butiran pembayaran; `Also acts as delivery note` jika anda tidak menggunakan nota serahan |
| `Purchase Invoices` | `Also acts as goods receipt` jika anda tidak menggunakan resit barangan |
| `Sales Quotes` | `Automatic reference`; bilangan hari `Valid for` |
| `Receipts`, `Payments` | Akaun bank utama anda |
| Mana-mana dokumen | `Custom theme`; nilai untuk ruangan khas |

Nilai lalai hanya melibatkan rekod baharu. Untuk mengubah rekod sedia ada, gunakan `Batch Update`.

Perkara yang perlu diketahui:

- `Form Defaults` ada pada senarai rekod dan juga dokumen: `Customers`, `Suppliers`, `Inventory Items` dan sebagainya.
- Tarikh tidak boleh dijadikan nilai lalai. Rekod baharu bermula dengan tarikh hari ini.
- `Clone` dan `Copy to` membawa bersama kandungan dokumen asal, yang kemudian mengambil tempat nilai lalai.

### Nombor rujukan

Medan `Reference` pada dokumen menerima apa-apa teks: nombor anda sendiri, nombor cek, nombor invois pembekal. Sebaliknya, tandakan `Automatic reference` dan Manager mengisi nombornya apabila anda klik `Create`.

Nombor automatik ialah satu lebih daripada nombor tertinggi yang sudah digunakan pada jenis dokumen itu. Untuk mencari nombor tertinggi, Manager hanya melihat digit dalam setiap rujukan sedia ada dan mengabaikan huruf serta tanda baca.

::: warning Awalan dan nombor automatik tidak serasi
Jika invois terakhir anda ditaip sebagai “INV2018-45”, Manager membacanya sebagai 201845, dan nombor automatik seterusnya ialah 201846. Gunakan nombor sahaja pada mana-mana jenis dokumen yang anda nomborkan secara automatik.
:::

Setiap jenis dokumen mempunyai urutannya sendiri. Anda boleh menomborkan invois jualan secara automatik dan masih menaip nombor pembekal sendiri pada invois belian.

Untuk memulakan urutan pada nombor tertentu, taip nombor itu pada dokumen pertama dan tandakan `Automatic reference` mulai dokumen kedua.

## Salin ke papan keratan

`Copy to clipboard` menyalin senarai seperti yang dipaparkan, dengan lajur, carian dan isihan anda, supaya anda boleh menampalnya ke dalam hamparan. Beginilah cara mengeksport dari Manager. Butang ini berfungsi pada setiap senarai dan setiap laporan.

## Operasi Kelompok

Senarai juntai bawah `Batch Operations` menawarkan:

| Operasi | Fungsi |
|---|---|
| `Batch Create` | Mencipta banyak rekod daripada baris hamparan |
| `Batch Update` | Mengubah banyak rekod sedia ada daripada baris hamparan |
| `Batch Recode` | Mengubah satu medan kepada nilai yang sama pada banyak rekod. Untuk memindahkan baris resit dan bayaran ke akaun lain, lihat `Find & recode` dalam [Resit dan bayaran](/banking/receipts-and-payments/) |
| `Batch Delete` | Memadam rekod yang anda tandakan |
| `Batch View` | Memaparkan banyak dokumen pada satu halaman, untuk dicetak |

::: warning Buat sandaran dahulu
Operasi kelompok mengubah banyak perkara sekali gus dan tiada satu langkah buat asal untuk semuanya. Buat [salinan sandaran](/admin/backup/) sebelum menjalankan kelompok yang besar.
:::

### Cipta Kelompok

Gunakannya untuk mengimport pelanggan, pembekal, item inventori, invois pembukaan, atau apa-apa lagi yang anda ada dalam hamparan.

1. Pada tab, pilih `Batch Operations` → `Batch Create`.
2. Klik `Copy to clipboard`. Ini menyalin **tajuk lajur** yang dijangka oleh Manager.
3. Tampal ke dalam hamparan. Anda mendapat satu tajuk bagi setiap medan.
4. Isi satu baris bagi setiap rekod. Biarkan kosong lajur yang anda tidak perlukan.
5. Pilih tajuk dan baris anda, salin, dan tampal ke dalam kotak di Manager.
6. Klik `Next`. Manager menunjukkan apa yang difahaminya.
7. Semak, kemudian klik `Batch Create`.

Petua:

- Jika sesuatu lajur merujuk kepada rekod lain, seperti pelanggan pada invois, anda boleh menaip **nama atau kod** rekod itu.
- Tidak pasti apa yang dijangka oleh sesuatu lajur? Cipta satu rekod secara manual dengan semuanya diisi, kemudian buka `Batch Update` dan salin rekod itu keluar. Baris itulah model anda.
- Kekalkan baris tajuk tepat seperti yang diberikan oleh Manager.
- Cuba tiga baris dahulu.
- Tarikh dan nombor hendaklah dalam format yang ditetapkan di bawah `Settings` → `Date & Number Format`.

### Kemaskini Kelompok

Pusingan yang sama, bermula daripada data sedia ada.

1. Pilih `Batch Update`. Kecilkan senarai dahulu dengan `Search` atau pertanyaan lanjutan jika anda hanya mahu sebahagian rekod.
2. `Copy to clipboard` menyalin rekod dengan semua medannya, termasuk lajur kunci yang mengenal pasti setiap rekod.
3. Tampal ke dalam hamparan dan ubah apa yang perlu. **Jangan ubah atau padam lajur kunci**, dan kekalkan semua lajur lain, walaupun yang tidak anda ubah. Anda boleh memadam baris yang tidak mahu anda ubah.
4. Salin semuanya kembali, `Next`, semak, `Batch Update`.

Kegunaan biasa: harga jualan baharu untuk semua item; akaun kawalan untuk ramai pelanggan; menandakan `Also acts as delivery note` pada setiap invois lama.

`Batch Update` tidak boleh menambah rekod, kerana baris baharu tiada kunci. Gunakan `Batch Create` untuk itu.

### Pengkodan Semula Berkelompok

Menetapkan satu medan kepada satu nilai pada setiap rekod yang anda pilih. Kegunaan biasa: memindahkan transaksi dari satu akaun ke akaun lain apabila anda menggabungkan dua akaun.

### Hapus Kelompok

Tandakan rekod dan sahkan. Rekod yang dilindungi oleh [tarikh kunci](/accountants/lock-date/), dan rekod yang diperlukan oleh rekod lain, tidak boleh dipadam.

Kegunaan biasa: membuang penyata bank yang diimport dua kali atau ke dalam akaun yang salah, dan membersihkan rekod contoh. Gunakan `Search` dahulu supaya hanya baris yang anda memang mahu padam disenaraikan.

### Paparan Kelompok

Memaparkan dokumen yang dipilih satu demi satu pada satu halaman. Cetak halaman itu untuk mencetak kesemuanya: invois sebulan, penyata gaji bagi satu pusingan gaji, nota serahan hari itu. Untuk mendapatkan satu PDF bagi kesemuanya, cetak dan pilih pencetak “Simpan sebagai PDF” pada komputer anda.

::: example
Seorang pelanggan berhenti membayar. Pada `Sales Invoices`, cari namanya, pilih `Batch View`, tandakan invois yang tertunggak, dan cetak satu set salinan untuk dihantar bersama peringatan anda.
:::

## Klon dan Salin kepada

Pada skrin paparan dokumen:

- `Clone` memulakan dokumen baharu daripada jenis yang sama dengan kandungan yang sama.
- `Copy to` memulakan dokumen daripada jenis lain berdasarkan dokumen itu: sebut harga kepada pesanan, pesanan kepada invois, invois kepada nota kredit, invois kepada resit, mana-mana dokumen kepada transaksi berulang.

Kedua-duanya tidak menyimpan apa-apa sehingga anda klik `Create`, jadi anda boleh mengubah dokumen baharu itu dahulu.

Klon menyalin semuanya kecuali rujukan. Rujukan bermula kosong, atau sebagai `Automatic reference` jika itu nilai lalai borang anda, jadi klon tidak sekali-kali mengulangi nombor dokumen asal. Semak tarikh sebelum anda menyimpan.

`Copy to` hanya menyenaraikan jenis dokumen yang tabnya dihidupkan. Apabila item disalin daripada dokumen jualan kepada dokumen belian, atau sebaliknya, semak harga dan akaun pada dokumen baharu.

Laporan juga mempunyai `Clone`. Butang ini menyalin tetapan laporan, bukan angkanya: klon laporan tempoh lepas dan ubah tarikhnya.

## Pengiraan dalam medan nombor

Medan nombor pada borang, seperti `Qty`, `Unit price` dan `Amount`, menerima pengiraan sebagai ganti nombor. Taip `3*12.5`, `1200/12` atau `(40+25)*2` dan Manager menggunakan hasilnya. Gunakan `+`, `-`, `*`, `/` dan kurungan, tanpa tanda sama dengan.

Jumlah pada borang dikemas kini semasa anda menaip. Jika pengiraan itu belum lengkap atau tidak sah, medan itu ditanda sebagai ralat sehingga anda membetulkannya. Hanya hasilnya disimpan: apabila anda menyunting rekod itu kemudian, anda nampak nombornya, bukan pengiraannya.

## Lampiran

Pada skrin paparan dokumen, dan rekod seperti pelanggan, pembekal dan item inventori, anda boleh melampirkan fail: bil yang diimbas, kontrak bertandatangan, gambar resit.

- Untuk menambah lampiran, klik `New Attachment` di bahagian bawah skrin paparan dan pilih fail, atau seret fail ke kawasan itu.
- Klik nama lampiran untuk membukanya. Mengeluarkannya daripada rekod tidak menjejaskan fail asal pada komputer anda.
- `Attachments` di bahagian atas sebelah kanan perniagaan menyenaraikan setiap fail yang dilampirkan bersama rekod yang berkaitan dengannya. Gunakan `Edit` di situ untuk menamakan semula lampiran.
- Apabila anda [menghantar dokumen melalui e-mel](/customize/email/), anda boleh menghantar lampirannya sekali.

Fail yang dilampirkan disimpan berasingan daripada data perniagaan anda yang lain. Tandakan `Attachments` apabila anda membuat [salinan sandaran](/admin/backup/), jika tidak fail itu tertinggal.

## Folder

Sesetengah fail tidak berkaitan dengan mana-mana satu transaksi: penyata cukai tahun itu, perjanjian pajakan, polisi insurans. Folder, yang dipanggil “Fail” pada skrin Manager, ialah tempat untuk melampirkan fail seperti itu.

Hidupkan tab `Folders` dengan `Customize`, klik `New Folder` dan berikan `Description`, seperti “Dokumen cukai 2025”. Kemudian buka folder itu dengan `View` dan lampirkan fail seperti pada mana-mana rekod lain.

Folder tidak memberi kesan kepada akaun anda. Untuk merekodkan maklumat lanjut tentang setiap folder, tambah [ruangan khas](/customize/custom-fields/) yang diletakkan pada folder dan paparkannya sebagai lajur.
