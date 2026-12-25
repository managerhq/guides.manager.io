---
title: "Pindahkan perniagaan, dan di mana data anda disimpan"
navTitle: "Pindahkan perniagaan"
description: "Di mana Manager menyimpan data anda, cara memindahkan perniagaan ke komputer lain atau edisi lain, dan cara berkongsinya dengan akauntan anda."
sourceHash: "5a6219c20207"
---
## Di mana data anda

Setiap perniagaan ialah satu fail dengan sambungan `.manager`, dinamakan mengikut nama perniagaan itu. Semua edisi menggunakan format yang sama.

Pada edisi desktop dan edisi pelayan, fail-fail itu berada dalam **folder data**. Secara lalai, folder itu bernama `Manager.io` di dalam folder Documents anda.

| Di dalam folder data | Mengandungi |
|---|---|
| ``Businesses`` | Satu fail `.manager` bagi setiap perniagaan |
| ``Blobs``, ``Packs`` | Kandungan lampiran |
| ``Trash`` | Perniagaan yang telah anda buang |
| ``Users`` | Akaun pengguna (edisi pelayan) |

Skrin `Businesses` menyenaraikan fail `.manager` yang ditemuinya dalam folder ``Businesses`` setiap kali skrin itu dibuka. Tiada apa-apa tentang buku akaun anda yang disimpan dalam program itu sendiri.

Pemasangan daripada versi terdahulu mungkin menyimpan datanya dalam folder data aplikasi sistem anda. Manager terus menggunakan folder itu jika perniagaan anda ditemui di situ.

### Tukar folder data (desktop)

Gunakan menu: `File` → `Change Data Folder...`. Pilih folder dan mulakan semula Manager. `File` → `Reset Data Folder` mengembalikan folder lalai.

Menukar folder tidak memindahkan fail anda. Salin sendiri kandungan folder lama ke folder baharu, semasa Manager ditutup.

Sebab untuk menukarnya: meletakkan data anda pada pemacu lain, atau di dalam folder yang diselaraskan oleh perkhidmatan storan awan.

::: warning Satu komputer pada satu masa
Menyelaraskan folder data memberi anda satu salinan di tempat lain. Ini tidak menjadikan Manager berbilang pengguna. Jangan sekali-kali membuka perniagaan yang sama pada dua komputer serentak: anda akan mendapat salinan yang bercanggah. Untuk beberapa orang yang bekerja pada masa yang sama, gunakan edisi pelayan atau edisi awan.
:::

## Pindahkan perniagaan ke komputer lain

1. Pada komputer lama: buka perniagaan, klik `Backup`, tandakan `Attachments` jika anda menggunakan lampiran, dan simpan fail itu.
2. Bawa fail itu ke komputer baharu.
3. Pada komputer baharu: pasang Manager, kemudian `Add Business` → `Import Business`, dan pilih fail itu.

Cara ini berfungsi antara Windows, macOS dan Linux.

Manager pada komputer baharu mestilah versi yang sama atau lebih baharu. Jika ragu-ragu, pasang versi terkini di situ dahulu.

## Pindah antara edisi

Dua langkah yang sama memindahkan perniagaan antara edisi desktop, pelayan dan awan ke mana-mana arah:

1. `Backup` di tempat perniagaan itu berada sekarang.
2. `Add Business` → `Import Business` di tempat yang ditujunya.

| Dari → ke | Catatan |
|---|---|
| Desktop → Awan atau Pelayan | Selepas itu, tambah pengguna untuk pasukan anda. Berhenti menggunakan salinan desktop, atau buangnya, supaya tiada sesiapa memasukkan data di tempat yang salah |
| Awan atau Pelayan → Desktop | Akaun pengguna bukan sebahagian daripada fail perniagaan, dan edisi desktop tiada log masuk |
| Pelayan → Awan, atau satu pelayan → pelayan lain | Akaun pengguna tidak ikut berpindah: cipta semula. Kebenaran yang ditetapkan bagi setiap nama pengguna disimpan dalam perniagaan, jadi kebenaran itu terpakai semula sebaik sahaja pengguna dengan nama pengguna yang sama diberi perniagaan tersebut |

## Bekerja dengan akauntan anda

| Susunan | Caranya |
|---|---|
| Anda berdua menggunakan edisi desktop | Hantar sandaran. Akauntan anda mengimportnya, membuat kerjanya, dan menghantar semula sandaran, yang anda import pula. **Hanya seorang daripada anda boleh memasukkan data dalam tempoh itu**, kerana dua salinan itu tidak boleh digabungkan |
| Anda menggunakan awan atau pelayan | Tambah akauntan anda sebagai pengguna. Anda berdua bekerja dalam perniagaan yang sama, pada masa yang sama jika mahu |
| Akauntan anda hanya perlu melihat | Hantar sandaran. Mereka mengimportnya untuk disemak, dan menghantar kepada anda senarai perubahan yang perlu dibuat |

Untuk mencari akauntan yang mahir dengan Manager, lihat direktori di [www.manager.io](https://www.manager.io/accountants/).

## Salin perniagaan

Untuk mencuba sesuatu yang berisiko, atau untuk memulakan perniagaan baharu dengan persediaan yang sama seperti perniagaan sedia ada:

1. Buat sandaran.
2. Import sandaran itu. Ia tiba sebagai perniagaan kedua dengan nombor selepas namanya.
3. Namakan semula: buka perniagaan itu dan klik `Rename` di sebelah nama di bahagian atas.

Di bawah `Extensions` terdapat juga alat untuk menyalin persediaan, tanpa transaksi, daripada satu perniagaan ke perniagaan lain.

## Namakan semula perniagaan

Buka perniagaan itu dan klik `Rename` di sebelah namanya. Fail pada cakera turut dinamakan semula.

Ini menukar nama dalam senarai `Businesses` sahaja. Nama yang dicetak pada invois dan laporan ialah `Business Name` di bawah `Settings` → `Business Details`, dan anda menukarnya di situ. Kedua-dua perubahan itu tidak menyentuh data perakaunan anda atau sandaran yang anda buat sebelum ini.

## Fail yang tidak dapat dibuka

| Mesej | Maksud | Apa yang perlu dilakukan |
|---|---|---|
| Versi yang lebih baharu diperlukan | Fail itu kali terakhir disimpan oleh Manager yang lebih baharu daripada yang sedang anda jalankan | Kemas kini Manager |
| Pangkalan data rosak | Fail itu rosak, biasanya akibat masalah cakera atau penyelarasan yang terganggu | Pulihkan sandaran terkini anda. Mesej itu juga menerangkan prosedur pemulihan untuk pengguna teknikal |
