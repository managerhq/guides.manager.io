---
title: "E-mel"
description: "Hantar invois, penyata dan penyata gaji terus dari Manager. Menyediakan pelayan mel dan menulis templat."
sourceHash: "ade6c2793dca"
---
Setelah e-mel disediakan, butang `Email` muncul pada dokumen dan laporan. Apabila diklik, satu mesej dibuka dengan dokumen itu dilampirkan sebagai PDF, sedia untuk dihantar.

## Persediaan

Pergi ke `Settings` → `Email Settings` → `SMTP server`.

Pilih `Protocol`:

### SMTP

Gunakan pelayan mel keluar penyedia e-mel anda sendiri. Mesej dihantar daripada alamat anda sendiri.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| Pelayan | Pelayan mel keluar penyedia anda, contohnya `smtp.gmail.com` |
| `Port` | 465, 587 atau 25, seperti yang ditetapkan oleh penyedia anda |
| `Username` | Biasanya alamat e-mel penuh anda |
| `Password` | Kata laluan e-mel anda, atau kata laluan aplikasi |
| `Email address` | Hanya jika nama pengguna anda bukan alamat e-mel |

Halaman bantuan penyedia e-mel anda menyenaraikan semua ini di bawah “tetapan SMTP”.

Pilihan:

- `Send a copy of every email to this address`: memberi anda rekod dalam peti mel anda sendiri.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: hanya untuk pelayan mel anda sendiri yang menggunakan sijil tandatangan sendiri. Biarkan tidak bertanda untuk Gmail, Outlook dan penyedia lain.

Penyedia anda mungkin mengehadkan bilangan mesej yang boleh anda hantar sehari. Jika anda menghantar banyak mesej, atau mahu mengasingkan invois daripada mel peribadi anda, gunakan peti mel berasingan atau perkhidmatan geganti mel untuk Manager.

::: warning Gmail, Yahoo, Outlook dan log masuk dua langkah
Penyedia yang menggunakan pengesahan dua langkah tidak akan menerima kata laluan biasa anda di sini. Cipta **kata laluan aplikasi** dalam tetapan keselamatan akaun e-mel anda dan gunakan kata laluan itu.
:::

### HTTP

Menghantar melalui perkhidmatan geganti di web, bukan melalui pelayan mel anda sendiri. Masukkan alamat perkhidmatan itu, dan alamat `Reply-to` supaya balasan sampai kepada anda. Manager mengendalikan perkhidmatan awam percuma di `email.manager.io`. Berguna apabila rangkaian anda menyekat SMTP, atau apabila anda tidak mahu menyediakan peti mel.

### Uji tetapan

Gunakan `Test email settings` sebelum anda klik `Update`. Jika ujian gagal, mesejnya biasanya menyatakan sebabnya: kata laluan salah, port salah, atau penyedia menolak log masuk.

## Hantar dokumen

1. Buka dokumen atau laporan dengan `View`.
2. Klik `Email`.
3. `To` diisi daripada medan `Email` pelanggan, pembekal atau pekerja. Untuk menghantar kepada beberapa orang, asingkan alamat dengan koma atau koma bertitik.
4. Semak `Subject` dan mesejnya. Anda boleh mengubah kedua-duanya untuk e-mel yang satu ini.
5. Klik `Send`.

Dokumen dilampirkan sebagai PDF. Pratonton PDF itu dipaparkan di sebelah mesej, jadi anda nampak dengan tepat apa yang diterima oleh penerima.

Mesej dihantar sebagai teks berformat. Pemisah baris dikekalkan, dan Markdown ringkas berfungsi: `**bold**` dihantar sebagai teks tebal.

### Hantar fail sokongan bersamanya

Fail yang dilampirkan pada rekod boleh disertakan dalam e-mel yang sama. Lampirkan fail itu dahulu, pada skrin paparan dokumen: lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/). Skrin e-mel kemudian menyenaraikan setiap fail dengan kotak semak di sebelah PDF. Tandakan fail yang hendak disertakan.

::: example
Anda menghantar sebut harga jualan untuk pemasangan lampu melalui e-mel. Lukisan dan terma kontrak dilampirkan pada sebut harga itu, jadi anda menandakan kedua-duanya, dan pelanggan menerima tiga fail: sebut harga, lukisan dan terma.
:::

## Templat

Supaya anda tidak perlu menaip mesej yang sama setiap kali, tetapkan subjek dan mesej lalai bagi setiap jenis dokumen.

Pergi ke `Settings` → `Email Settings` → `Email Templates`. Terdapat templat untuk sebut harga jualan, pesanan jualan dan invois jualan, nota kredit, nota serahan, penyata pelanggan, sebut harga belian, pesanan belian dan invois belian, nota debit, resit, bayaran dan penyata gaji. Setiap satu disenaraikan setelah tabnya dihidupkan.

Setiap templat mempunyai `Subject` dan `Message body`. Anda masih boleh mengubah kedua-duanya pada setiap e-mel sebelum menghantarnya.

Satu ruang letak digantikan apabila e-mel dicipta: `{{reference}}`, iaitu nombor rujukan dokumen. Taipkannya tepat seperti itu, tanpa ruang di dalam kurungan. Ruang letak ini berfungsi dalam subjek dan dalam mesej.

::: example Templat invois jualan
**Subjek:** Invois {{reference}} daripada Northwind Traders

**Mesej:**
Pelanggan yang dihormati,

Bersama-sama ini dilampirkan invois anda. Butiran pembayaran ada di bahagian bawah invois.

Terima kasih kerana berurusan dengan kami.
:::

Tiada ruang letak untuk nama pelanggan atau amaun. Kekalkan ayat yang umum, atau tambah nama secara manual sebelum anda menghantar.

Apa-apa yang tiada templat, seperti laporan kewangan, bermula dengan tajuknya sebagai subjek dan mesej yang kosong.

## Log e-mel yang dihantar

Setiap mesej yang dihantar direkodkan. Buka `Emails` di bahagian atas sebelah kanan perniagaan untuk melihat apa yang dihantar, kepada siapa dan bila. Jika beberapa pengguna menghantar e-mel, satu senarai juntai bawah menapis senarai itu mengikut pengguna. `View` memaparkan mesej seperti yang dihantar. E-mel yang telah dihantar tidak boleh disunting.

Log itu menunjukkan bahawa Manager telah menyerahkan mesej kepada pelayan mel. Log itu tidak memberitahu anda sama ada penerima membukanya.

## Menghantar banyak sekali gus

Tiada butang pukal “e-mel semua” untuk invois. Untuk menghantar penyata kepada semua pelanggan, buka setiap penyata dan hantarkannya. Untuk mencetak secara pukal, `Batch View` memaparkan banyak dokumen pada satu halaman: lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).

## Jika e-mel tidak sampai

| Gejala | Semak |
|---|---|
| Ujian gagal dengan ralat log masuk | Nama pengguna, kata laluan, kata laluan aplikasi |
| Ujian gagal dengan ralat sambungan | Nama pelayan dan port. Rangkaian atau penyedia internet anda mungkin menyekat port itu: cuba 587 |
| Dihantar, tetapi pelanggan tidak menerimanya | Folder spam mereka. Menghantar daripada alamat domain anda sendiri melalui penyedia anda sendiri memberi kadar penghantaran terbaik |
| Tiada butang `Email` | Tetapan e-mel belum disimpan |
