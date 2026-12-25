---
title: "Sejarah, kemas kini dan penyelenggaraan"
navTitle: "Sejarah dan kemas kini"
description: "Lihat siapa mengubah apa dan bila, pastikan Manager sentiasa dikemas kini, dan fahami nombor versi."
sourceHash: "0a3f02673854"
---
## Sejarah

Manager merekodkan setiap perubahan yang dibuat dalam sesebuah perniagaan: setiap rekod yang dicipta, diubah atau dipadam.

Buka perniagaan dan klik `History` di bahagian atas sebelah kanan. Anda memerlukan akses penuh kepada perniagaan itu.

| Lajur | Menunjukkan |
|---|---|
| `Timestamp` | Bila |
| `User` | Siapa. Pada edisi desktop hanya ada seorang pengguna |
| `Description` | Rekod yang mana |
| `Action` | Dicipta, dikemas kini atau dipadam |

Tapis mengikut pengguna, jenis rekod atau tindakan. Klik `View` pada sesuatu baris untuk melihat nilai rekod itu sebelum dan selepas perubahan, dengan nilai lama dipotong dengan garisan.

Untuk melihat sejarah satu rekod sahaja, buka rekod itu dengan `View` dan klik butang kecil `History` di bahagian bawah skrin. Butang itu menjawab soalan “bilakah invois ini dicipta, dan siapa yang telah mengubahnya sejak itu?” tanpa perlu mencari.

Menghantar e-mel bukan perubahan kepada buku akaun anda, jadi ia tiada dalam `History`. E-mel yang dihantar mempunyai senarainya sendiri: lihat di bawah.

Kegunaan:

- **Sesuatu telah berubah dan anda tidak tahu sebabnya.** Cari rekod itu dalam `History` dan lihat siapa yang mengubahnya dan apa nilainya sebelum itu.
- **Sesuatu telah dipadam.** `History` menunjukkan kandungannya, supaya anda boleh memasukkannya semula.
- **Sesuatu perubahan perlu dibalikkan.** Butang `Undo` di bahagian bawah halaman sejarah mengembalikan perubahan yang ditunjukkan di situ kepada nilai sebelumnya. Jika satu tindakan mengubah beberapa rekod, semuanya dikembalikan bersama-sama. Pembatalan itu sendiri tidak boleh dibatalkan, jadi baca dahulu apa yang disenaraikan pada halaman itu.
- **Semakan.** Pemilik atau akauntan boleh meneliti apa yang telah dimasukkan sejak kali terakhir mereka melihatnya.

::: warning Sebelum anda membatalkan
- `Undo` tidak terhad kepada perubahan yang terkini. Anda boleh membatalkan mana-mana entri dalam senarai, dalam apa-apa urutan.
- Pembatalan hanya berfungsi jika rekod itu masih dalam keadaan yang ditinggalkan oleh perubahan tersebut. Jika rekod itu telah diubah lagi selepas itu, tiada apa-apa yang berlaku: batalkan perubahan yang kemudian itu dahulu, atau edit rekod itu dengan tangan.
- Entri yang anda batalkan hilang daripada `History`.
- Rekod merujuk antara satu sama lain. Membatalkan penciptaan aset tetap, misalnya, menjejaskan invois belian yang membelinya. Apabila rekod lain bergantung pada rekod yang anda kembalikan, buat [sandaran](/admin/backup/) dahulu.
:::

Sejarah ialah sebahagian daripada fail perniagaan, jadi ia turut serta dalam sandaran.

## E-mel dan lampiran

Di sebelah `History`:

- `Emails` menyenaraikan setiap e-mel yang dihantar daripada perniagaan itu, berserta statusnya.
- `Attachments` menyenaraikan setiap fail yang dilampirkan pada mana-mana rekod, sebaik sahaja ada sekurang-kurangnya satu lampiran.

## Mengemas kini Manager

Manager ditambah baik secara berterusan, dan versi baharu kerap dikeluarkan. Anda tidak memerlukan setiap satu. Kemas kini apabila sesuatu keluaran mengandungi perkara yang anda mahukan, atau setiap sebulan dua supaya tidak ketinggalan.

### Nombor versi

Nombor versi terdiri daripada tarikh dan nombor binaan: `26.5.15.3605` ialah versi yang dikeluarkan pada 15 Mei 2026. Senarai keluaran, berserta perubahan dalam setiap satu, ada di [www.manager.io/releases](https://www.manager.io/releases/).

Versi yang sedang anda jalankan ditunjukkan dalam warna kelabu di bahagian bawah setiap skrin. Dalam edisi desktop, versi itu juga ada di bawah `Help` → `About`. Nyatakan versi itu apabila anda meminta bantuan.

### Edisi desktop

1. Buat [sandaran](/admin/backup/) bagi setiap perniagaan.
2. Muat turun versi semasa dari [www.manager.io/download](https://www.manager.io/download/).
3. Pasang versi itu di atas versi lama. Jangan nyahpasang apa-apa dahulu. Pada macOS, seret Manager yang baharu ke dalam Applications dan biarkan ia menggantikan salinan lama.

Data anda tidak disentuh oleh pemasangan. Setiap perniagaan dikemas kini secara automatik pada kali pertama anda membukanya.

### Edisi pelayan

Lihat [Edisi pelayan](/admin/server-edition/).

### Edisi awan

Sentiasa menjalankan versi terkini. Tiada apa-apa yang perlu dilakukan.

::: warning Anda tidak boleh berpatah balik
Setelah versi yang lebih baharu membuka sesebuah perniagaan, versi yang lebih lama tidak akan dapat membukanya. Hal ini penting apabila dua komputer terlibat: jika akauntan anda mengemas kini dan menghantar semula perniagaan anda, anda juga mesti mengemas kini sebelum boleh mengimportnya. Edisi awan sentiasa menggunakan versi terkini, jadi kemas kini edisi desktop anda sebelum mengimport sandaran yang diambil dari awan.

Jika anda terpaksa kembali ke versi yang lebih lama, satu-satunya cara ialah memulihkan sandaran yang dibuat sebelum kemas kini itu.
:::

## Bahasa dan rupa

- Suis bahasa pada bar atas menukar bahasa skrin Manager untuk anda. Suis itu tidak mengubah data anda atau apa yang dicetak dalam kata-kata anda sendiri. Manager tersedia dalam kira-kira tujuh puluh bahasa.
- Suis mod gelap ada di sebelahnya.

### Apa yang diterjemah dan tidak diterjemah apabila bahasa ditukar

Manager menterjemah kata-katanya sendiri: nama tab, label medan, butang, tajuk laporan dan nama akaun terbina dalam. Manager tidak menterjemah apa-apa yang anda taip: akaun dan kumpulan yang anda cipta, nama item, keterangan, nama ruangan khas, pengaki.

Label terbina dalam pada dokumen bercetak mengikut bahasa yang sedang anda gunakan pada ketika itu. Untuk menghasilkan invois dalam bahasa Perancis bagi seorang pelanggan, tukar ke bahasa Perancis, buka invois itu dan cetak atau e-melkannya, kemudian tukar kembali.

Jika anda bekerja dalam dua bahasa:

- Namakan akaun anda sendiri dalam kedua-dua bahasa, contohnya “Donaciones | Donations”. Akaun terbina dalam diterjemah untuk anda.
- Tulis keterangan, terma bayaran dan pengaki dalam bahasa orang yang akan membaca dokumen itu.
- Tukar berulang-alik dan lihat dokumen anda dalam setiap bahasa sebelum menghantar apa-apa.

Dengan bahasa Arab, Dhivehi, Ibrani, Kurdi, Pashto, Parsi atau Urdu, seluruh skrin, dan dokumen anda, disusun dari kanan ke kiri.

## Menuntut semula ruang cakera

Pada skrin `Businesses`, setiap perniagaan menunjukkan saiz failnya. Klik saiz itu untuk sampai ke `Vacuum`, yang membina semula fail dan membebaskan ruang yang ditinggalkan oleh rekod yang dipadam. Langkah ini jarang diperlukan.

## Tarikh kunci

Untuk menghalang tempoh yang telah selesai daripada diubah, lihat [Tarikh kunci](/accountants/lock-date/).
