---
title: "Memasang Manager dan membuat bisnis"
navTitle: "Memasang dan membuat bisnis"
description: "Unduh edisi desktop, pasang, buat bisnis pertama Anda, dan isi detailnya."
sourceHash: "33e4dbfb909d"
---
Panduan ini memakai edisi desktop yang gratis. Jika Anda memakai edisi cloud atau server, langsung saja ke [Membuat bisnis](#create-a-business): mulai dari bagian itu semuanya sama.

## Mengunduh dan memasang

1. Buka [www.manager.io/download](https://www.manager.io/download/).
2. Unduh file yang sesuai dengan komputer Anda, lalu buka.

| Sistem | Kebutuhan | File |
|---|---|---|
| Windows | Windows 10 (64-bit) atau yang lebih baru | `Manager-x64.appx` |
| macOS | macOS 12 atau yang lebih baru | `Manager-arm64.dmg` untuk Apple Silicon, `Manager-x64.dmg` untuk Intel |
| Linux | Ubuntu 20.04, Fedora 38 atau yang lebih baru (64-bit) | `Manager-x86_64.AppImage` |

Untuk memakainya Anda tidak memerlukan akun, kunci lisensi, ataupun sambungan internet.

## Membuat bisnis

Saat Manager terbuka, Anda melihat layar `Businesses`. Layar ini memuat daftar semua bisnis yang Anda kelola di Manager. Pertama kali dibuka, daftarnya masih kosong.

1. Klik `Add Business`, lalu `Create New Business`.
2. Ketik namanya di `Business Name`.
3. Klik `Create New Business`.

Manager membuka bisnis baru itu. Di sisi kiri ada empat tab: `Summary`, `Journal Entries`, `Reports` dan `Settings`.

::: tip Satu bisnis atau beberapa?
“Bisnis” di Manager adalah satu set pembukuan. Jika Anda menjalankan dua badan hukum yang terpisah, buatlah dua bisnis. Jika Anda menjalankan satu badan dengan beberapa cabang atau kegiatan, buatlah satu bisnis dan gunakan [divisi](/accountants/divisions-and-projects/).
:::

## Mengisi detail bisnis

1. Buka tab `Settings`.
2. Klik `Business Details`.
3. Isi nama dan alamat. Keduanya dicetak di bagian atas faktur dan dokumen Anda yang lain.
4. Untuk menambahkan logo, gunakan kolom isian `Image`.
5. Klik `Update`.

`Address` adalah satu kotak yang isinya dicetak persis seperti yang Anda ketik. Masukkan semua hal yang perlu diketahui pelanggan tentang Anda: alamat surat, nomor telepon, alamat email. Nomor pokok wajib pajak atau nomor pendaftaran perusahaan juga dapat ditulis di sana, atau di [kolom kustom](/customize/custom-fields/) yang ditempatkan pada `Business Details`.

::: note Dua nama
Sebuah bisnis mempunyai dua nama. Nama yang Anda ketik saat membuatnya adalah nama filenya dan nama yang tampil di layar `Businesses`. `Business Name` pada `Business Details` adalah nama yang dicetak di faktur dan laporan. Keduanya boleh berbeda: nama singkat di daftar, nama usaha yang lengkap di dokumen. Jika `Business Name` dibiarkan kosong, dokumen menampilkan nama yang pertama.
:::

## Mengatur mata uang dan format

Masih di `Settings`:

- `Currencies` → `Base Currency`: isi kodenya (misalnya USD), namanya, dan simbolnya. Mata uang dasar adalah mata uang yang dipakai dalam laporan Anda. Aturlah sebelum Anda memasukkan transaksi.
- `Date & Number Format`: pilih cara tanggal, waktu dan angka ditampilkan, serta hari pertama dalam minggu pada kalender tempat Anda memilih tanggal. Format ini berlaku untuk bisnis ini saja. Bisnis lain dapat memakai format yang berbeda.

Jika Anda bertransaksi dalam lebih dari satu mata uang, baca [Multi-mata uang](/currencies/how-it-works/) nanti. Saat ini Anda belum memerlukannya.

## Data Anda tersimpan selagi Anda bekerja

Tidak ada tombol Simpan untuk bisnis secara keseluruhan. Setiap kali Anda mengklik `Create` atau `Update` pada sebuah formulir, perubahannya langsung ditulis ke disk.

Setiap bisnis adalah satu file yang dinamai sesuai nama bisnisnya, dengan ekstensi `.manager`. Di edisi desktop, file-file ini berada di folder bernama `Manager.io` di dalam folder Dokumen Anda. Agar tetap aman, buatlah cadangan: lihat [Mencadangkan dan memulihkan](/admin/backup/).

## Selanjutnya

- [Mengenal tampilan Manager](/start/tour/)
- [Memilih tab](/start/tabs/)
- [Transaksi pertama Anda](/start/first-transactions/)
- [Berlatih di bisnis percobaan](/start/practice-business/)
