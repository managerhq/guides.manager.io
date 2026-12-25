---
title: "Riwayat, pembaruan, dan pemeliharaan"
navTitle: "Riwayat dan pembaruan"
description: "Lihat siapa mengubah apa dan kapan, jaga agar Manager tetap mutakhir, dan pahami nomor versi."
sourceHash: "0a3f02673854"
---
## Riwayat

Manager mencatat setiap perubahan yang dibuat dalam sebuah bisnis: setiap catatan yang dibuat, diubah, atau dihapus.

Buka bisnis dan klik `History` di kanan atas. Anda memerlukan akses penuh ke bisnis tersebut.

| Kolom | Menampilkan |
|---|---|
| `Timestamp` | Kapan |
| `User` | Siapa. Pada edisi desktop hanya ada satu pengguna |
| `Description` | Catatan yang mana |
| `Action` | Dibuat, diperbarui, atau dihapus |

Saring berdasarkan pengguna, jenis catatan, atau tindakan. Klik `View` pada sebuah baris untuk melihat nilai catatan sebelum dan sesudahnya, dengan nilai lama dicoret.

Untuk melihat riwayat satu catatan saja, buka catatan itu dengan `View` dan klik tombol kecil `History` di bagian bawah layar. Tombol ini menjawab pertanyaan “kapan faktur ini dibuat, dan siapa yang mengubahnya sejak itu?” tanpa perlu mencari.

Mengirim email bukanlah perubahan pada pembukuan Anda, jadi tidak tercantum di `History`. Email terkirim memiliki daftarnya sendiri: lihat di bawah.

Kegunaannya:

- **Ada yang berubah dan Anda tidak tahu sebabnya.** Cari catatannya di `History`, lalu lihat siapa yang mengubahnya dan seperti apa sebelumnya.
- **Ada yang terhapus.** `History` menunjukkan isinya, sehingga Anda dapat memasukkannya kembali.
- **Sebuah perubahan perlu dibalik.** Tombol `Undo` di bagian bawah halaman riwayat mengembalikan perubahan yang ditampilkan di sana ke nilai sebelumnya. Jika satu tindakan mengubah beberapa catatan, semuanya dikembalikan bersama-sama. Pembatalan itu sendiri tidak dapat dibatalkan, jadi baca dahulu apa saja yang tercantum di halaman tersebut.
- **Peninjauan.** Pemilik atau akuntan dapat menelusuri apa saja yang dimasukkan sejak terakhir kali mereka memeriksa.

::: warning Sebelum Anda membatalkan
- `Undo` tidak terbatas pada perubahan terakhir. Anda dapat membatalkan entri mana pun dalam daftar, dalam urutan apa pun.
- Pembatalan hanya berhasil jika catatan masih sama seperti setelah perubahan itu. Jika catatan sudah diubah lagi sejak itu, tidak terjadi apa-apa: batalkan dahulu perubahan yang lebih baru, atau sunting catatan secara manual.
- Entri yang Anda batalkan hilang dari `History`.
- Catatan saling merujuk. Membatalkan pembuatan aset tetap, misalnya, memengaruhi faktur pembelian yang membelinya. Jika ada catatan lain yang bergantung pada catatan yang Anda kembalikan, buat [cadangan](/admin/backup/) terlebih dahulu.
:::

Riwayat adalah bagian dari file bisnis, sehingga ikut terbawa dalam cadangan.

## Email dan lampiran

Di samping `History`:

- `Emails` mencantumkan setiap email yang dikirim dari bisnis, beserta statusnya.
- `Attachments` mencantumkan setiap file yang dilampirkan pada catatan mana pun, begitu ada setidaknya satu lampiran.

## Memperbarui Manager

Manager terus disempurnakan, dan versi baru sering dirilis. Anda tidak memerlukan semuanya. Perbarui ketika sebuah rilis berisi sesuatu yang Anda inginkan, atau setiap satu atau dua bulan agar tetap mutakhir.

### Nomor versi

Nomor versi terdiri atas tanggal dan nomor build: `26.5.15.3605` adalah versi yang dirilis pada 15 Mei 2026. Daftar rilis, beserta perubahan pada masing-masing, ada di [www.manager.io/releases](https://www.manager.io/releases/).

Versi yang sedang Anda jalankan ditampilkan dengan warna abu-abu di bagian bawah setiap layar. Pada edisi desktop, versi itu juga ada di bawah `Help` → `About`. Sebutkan nomor versi ini ketika Anda meminta bantuan.

### Edisi desktop

1. Buat [cadangan](/admin/backup/) setiap bisnis.
2. Unduh versi terkini dari [www.manager.io/download](https://www.manager.io/download/).
3. Pasang di atas versi lama. Jangan mencopot apa pun terlebih dahulu. Di macOS, seret Manager yang baru ke Applications dan biarkan ia menggantikan salinan lama.

Data Anda tidak tersentuh oleh pemasangan. Setiap bisnis dimutakhirkan secara otomatis saat pertama kali Anda membukanya.

### Edisi server

Lihat [Edisi server](/admin/server-edition/).

### Edisi cloud

Selalu menjalankan versi terbaru. Tidak ada yang perlu Anda lakukan.

::: warning Anda tidak dapat kembali
Begitu versi yang lebih baru membuka sebuah bisnis, versi yang lebih lama tidak akan dapat membukanya. Ini penting ketika ada dua komputer yang terlibat: jika akuntan Anda memperbarui lalu mengirimkan kembali bisnis Anda, Anda juga harus memperbarui sebelum dapat mengimpornya. Edisi cloud selalu memakai versi terbaru, jadi perbarui edisi desktop Anda sebelum mengimpor cadangan yang diambil dari cloud.

Jika suatu saat Anda harus kembali ke versi yang lebih lama, satu-satunya cara adalah memulihkan cadangan yang dibuat sebelum pembaruan.
:::

## Bahasa dan tampilan

- Pengalih bahasa pada bilah atas mengubah bahasa layar Manager untuk Anda. Pengalih ini tidak mengubah data Anda maupun apa yang tercetak dengan kata-kata Anda sendiri. Manager tersedia dalam sekitar tujuh puluh bahasa.
- Pengalih mode gelap ada di sebelahnya.

### Apa yang diterjemahkan dan tidak diterjemahkan saat bahasa diganti

Manager menerjemahkan kata-katanya sendiri: nama tab, label kolom, tombol, judul laporan, dan nama akun bawaan. Manager tidak menerjemahkan apa pun yang Anda ketik: akun dan kelompok yang Anda buat, nama barang, deskripsi, nama kolom kustom, catatan kaki.

Label bawaan pada dokumen cetak mengikuti bahasa yang sedang Anda gunakan saat itu. Untuk menghasilkan faktur berbahasa Prancis bagi satu pelanggan, beralihlah ke bahasa Prancis, buka fakturnya, cetak atau kirim lewat email, lalu beralih kembali.

Jika Anda bekerja dalam dua bahasa:

- Namai akun Anda sendiri dalam kedua bahasa, misalnya “Donaciones | Donations”. Akun bawaan diterjemahkan untuk Anda.
- Tulis deskripsi, syarat pembayaran, dan catatan kaki dalam bahasa orang yang akan membaca dokumen itu.
- Beralihlah bolak-balik dan lihat dokumen Anda dalam tiap bahasa sebelum mengirimkannya.

Dengan bahasa Arab, Dhivehi, Ibrani, Kurdi, Pashto, Persia, atau Urdu, seluruh layar, dan juga dokumen Anda, berjalan dari kanan ke kiri.

## Mengosongkan kembali ruang disk

Di layar `Businesses`, setiap bisnis menampilkan ukuran filenya. Klik ukuran itu untuk membuka `Vacuum`, yang membangun ulang file dan membebaskan ruang yang ditinggalkan catatan yang dihapus. Ini jarang diperlukan.

## Tanggal penguncian

Untuk mencegah periode yang sudah selesai diubah, lihat [Tanggal penguncian](/accountants/lock-date/).
