---
title: "Email"
description: "Kirim faktur, laporan pelanggan, dan slip gaji langsung dari Manager. Menyiapkan server surat dan menulis templat."
sourceHash: "ade6c2793dca"
---
Setelah surat elektronik (email) disiapkan, tombol `Email` muncul pada dokumen dan laporan. Jika diklik, terbuka sebuah pesan dengan dokumen terlampir sebagai PDF, siap dikirim.

## Penyiapan

Buka `Settings` → `Email Settings` → `SMTP server`.

Pilih `Protocol`:

### SMTP

Gunakan server surat keluar milik penyedia email Anda sendiri. Pesan dikirim dari alamat Anda sendiri.

| Kolom isian | Yang diisi |
|---|---|
| Server | Server surat keluar penyedia Anda, misalnya `smtp.gmail.com` |
| `Port` | 465, 587, atau 25, sesuai ketentuan penyedia Anda |
| `Username` | Biasanya alamat email lengkap Anda |
| `Password` | Kata sandi email Anda, atau kata sandi aplikasi |
| `Email address` | Hanya jika nama pengguna Anda bukan alamat email |

Halaman bantuan penyedia email Anda mencantumkan semua ini di bagian “Pengaturan SMTP”.

Opsi:

- `Send a copy of every email to this address`: memberi Anda arsip di kotak surat Anda sendiri.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: hanya untuk server surat milik Anda sendiri yang memakai sertifikat tanda tangan sendiri (self-signed). Biarkan tidak dicentang untuk Gmail, Outlook, dan penyedia lain.

Penyedia Anda mungkin membatasi jumlah pesan yang dapat dikirim per hari. Jika Anda mengirim banyak pesan, atau ingin memisahkan faktur dari email pribadi, gunakan kotak surat terpisah atau layanan relai surat untuk Manager.

::: warning Gmail, Yahoo, Outlook, dan login dua langkah
Penyedia yang memakai verifikasi dua langkah tidak akan menerima kata sandi biasa Anda di sini. Buat **kata sandi aplikasi** di pengaturan keamanan akun email Anda dan gunakan kata sandi itu.
:::

### HTTP

Mengirim melalui layanan relai lewat web, bukan lewat server surat Anda sendiri. Isikan alamat layanan tersebut, dan alamat `Reply-to` agar balasan sampai kepada Anda. Manager menjalankan layanan publik gratis di `email.manager.io`. Berguna jika jaringan Anda memblokir SMTP, atau jika Anda tidak ingin menyiapkan kotak surat.

### Mengujinya

Gunakan `Test email settings` sebelum mengklik `Update`. Jika pengujian gagal, pesannya biasanya menyebutkan penyebabnya: kata sandi salah, port salah, atau penyedia menolak login.

## Mengirim dokumen

1. Buka dokumen atau laporan dengan `View`.
2. Klik `Email`.
3. `To` terisi dari kolom isian `Email` milik pelanggan, pemasok, atau pegawai. Untuk mengirim ke beberapa orang, pisahkan alamat-alamatnya dengan koma atau titik koma.
4. Periksa `Subject` dan pesannya. Anda dapat mengubah keduanya khusus untuk email ini.
5. Klik `Send`.

Dokumen dilampirkan sebagai PDF. Pratinjau PDF ditampilkan di samping pesan, sehingga Anda melihat persis apa yang diterima penerima.

Pesan dikirim sebagai teks berformat. Ganti baris dipertahankan, dan Markdown sederhana berfungsi: `**bold**` dikirim sebagai teks tebal.

### Menyertakan file pendukung

File yang dilampirkan pada sebuah catatan dapat ikut dikirim dalam email yang sama. Lampirkan dulu file tersebut di layar tampilan dokumen: lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/). Layar email kemudian mencantumkan setiap file dengan kotak centang di sebelah PDF. Centang file yang ingin disertakan.

::: example
Anda mengirim penawaran penjualan untuk pemasangan lampu melalui email. Gambar teknis dan syarat kontrak terlampir pada penawaran itu, jadi Anda mencentang keduanya, dan pelanggan menerima tiga file: penawaran, gambar teknis, dan syarat kontrak.
:::

## Templat

Agar Anda tidak perlu mengetik pesan yang sama setiap kali, tetapkan judul dan pesan default untuk setiap jenis dokumen.

Buka `Settings` → `Email Settings` → `Email Templates`. Tersedia templat untuk penawaran, pesanan, dan faktur penjualan, nota kredit, surat jalan, laporan pelanggan, penawaran, pesanan, dan faktur pembelian, nota debit, penerimaan, pembayaran, dan slip gaji. Masing-masing tercantum setelah tabnya diaktifkan.

Setiap templat memiliki `Subject` dan `Message body`. Anda tetap dapat mengubah keduanya pada setiap email sebelum mengirimnya.

Ada satu placeholder yang diganti saat email dibuat: `{{reference}}`, yaitu nomor referensi dokumen. Ketik persis seperti itu, tanpa spasi di dalam kurung kurawal. Placeholder ini berfungsi di judul maupun di pesan.

::: example Templat faktur penjualan
**Judul:** Faktur {{reference}} dari Northwind Traders

**Pesan:**
Pelanggan yang terhormat,

Terlampir faktur Anda. Rincian pembayaran tercantum di bagian bawah faktur.

Terima kasih atas kerja sama Anda.
:::

Tidak ada placeholder untuk nama pelanggan atau jumlah. Buat kalimatnya tetap umum, atau tambahkan nama secara manual sebelum mengirim.

Apa pun yang tidak memiliki templat, misalnya laporan keuangan, dimulai dengan judul laporan sebagai judul email dan pesan kosong.

## Log email terkirim

Setiap pesan yang dikirim dicatat. Buka `Emails` di kanan atas bisnis untuk melihat apa yang dikirim, kepada siapa, dan kapan. Jika beberapa pengguna mengirim email, sebuah daftar pilihan menyaring daftar itu per pengguna. `View` menampilkan pesan sebagaimana dikirim. Email yang sudah terkirim tidak dapat disunting.

Log ini menunjukkan bahwa Manager telah menyerahkan pesan ke server surat. Log ini tidak memberi tahu apakah penerima membukanya.

## Mengirim banyak sekaligus

Tidak ada tombol massal “kirim email ke semua” untuk faktur. Untuk mengirim laporan pelanggan ke semua pelanggan, buka setiap laporan dan kirim satu per satu. Untuk mencetak secara massal, `Batch View` menampilkan banyak dokumen dalam satu halaman: lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).

## Jika email tidak sampai

| Gejala | Yang diperiksa |
|---|---|
| Pengujian gagal dengan kesalahan login | Nama pengguna, kata sandi, kata sandi aplikasi |
| Pengujian gagal dengan kesalahan koneksi | Nama server dan port. Jaringan atau penyedia internet Anda mungkin memblokir port tersebut: coba 587 |
| Terkirim, tetapi pelanggan tidak menerimanya | Folder spam mereka. Mengirim dari alamat di domain Anda sendiri melalui penyedia Anda sendiri memberikan tingkat keterkiriman terbaik |
| Tidak ada tombol `Email` | Pengaturan surat elektronik belum disimpan |
