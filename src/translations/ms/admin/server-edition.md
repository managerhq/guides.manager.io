---
title: "Edisi pelayan"
description: "Jalankan Manager pada komputer anda sendiri supaya seluruh pasukan anda boleh menggunakannya daripada pelayar masing-masing. Pemasangan, pilihan dan penjagaan."
sourceHash: "6dc7d03bb100"
---
Edisi pelayan ialah Manager sebagai laman web peribadi pada komputer yang anda kawal. Semua ahli pasukan anda membukanya dalam pelayar web dan bekerja dalam perniagaan yang sama pada masa yang sama.

Jika anda tidak mahu menjalankan pelayan sendiri, [edisi awan](https://www.manager.cloud) ialah perkara yang sama, dihoskan untuk anda.

## Apa yang anda perlukan

- Komputer yang sentiasa hidup selagi orang memerlukan akses: Windows, macOS atau Linux.
- Pelayar web pada peranti setiap orang.

Tiada pangkalan data atau perisian lain diperlukan.

## Pasang dan mulakan

1. Muat turun edisi pelayan untuk sistem anda dari [www.manager.io](https://www.manager.io/server-edition/) dan ekstrak.
2. Mulakan:
   - Windows: klik dua kali `ManagerServer.exe`.
   - macOS atau Linux: jalankan `./ManagerServer` dalam terminal.
3. Satu tetingkap menunjukkan bahawa pelayan sedang berjalan. Biarkan tetingkap itu terbuka. Menutupnya menghentikan pelayan.
4. Pada komputer yang sama, buka pelayar dan pergi ke `http://localhost:5000`.

Pada kali pertama, nama pengguna `administrator` sudah diisi dan anda memilih kata laluannya.

## Benarkan orang lain menyambung

Orang lain dalam rangkaian anda membuka `http://` diikuti nama atau alamat komputer pelayan dan `:5000`, contohnya `http://office-pc:5000`.

- Benarkan sambungan masuk ke port itu dalam tembok api komputer pelayan.
- Cipta pengguna untuk setiap orang: lihat [Pengguna dan kebenaran](/admin/users-and-permissions/).

## Pilihan

Mulakan pelayan dengan pilihan untuk mengubah cara ia berjalan.

| Pilihan | Fungsi | Contoh |
|---|---|---|
| `--urls` | Menetapkan alamat dan port untuk didengar | `--urls http://*:8080` |
| `--path` | Menetapkan folder data | `--path /srv/manager-data` |
| `--smtp` | Membolehkan pengguna menetapkan semula kata laluan yang terlupa melalui e-mel | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Terdapat imej kontena.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Data berada dalam `/data` di dalam kontena: simpan data itu pada volum, seperti di atas, supaya ia kekal selepas kemas kini. Di dalam kontena, pelayan mendengar pada port 8080.

## Akses dari luar pejabat anda

Manager sendiri tidak menyulitkan sambungan. Sebelum menjadikannya boleh dicapai dari internet, letakkannya di belakang proksi songsang yang menyediakan HTTPS, atau capainya melalui VPN. Jika ayat itu tidak bermakna apa-apa kepada anda, gunakan edisi awan sahaja: kesilapan di sini mendedahkan akaun anda.

Hidupkan juga pengesahan multi-faktor untuk setiap pengguna.

## Di mana data disimpan

Dalam folder data, yang dipaparkan oleh pelayan semasa ia bermula. Secara lalai, folder itu ialah `Manager.io` di dalam folder Documents bagi akaun yang menjalankan pelayan. Lihat [Pindahkan perniagaan](/admin/moving-data/) untuk mengetahui kandungannya.

## Sandaran

Buat sandaran **seluruh folder data** secara berkala: perniagaan, lampiran dan pengguna. Salin ke mesin lain atau ke storan awan. Setiap perniagaan juga boleh disandarkan satu per satu daripada pelayar dengan `Backup`. Lihat [Sandaran dan pemulihan](/admin/backup/).

## Kemas kini

1. Buat sandaran folder data.
2. Hentikan pelayan.
3. Gantikan fail program dengan versi baharu. Dengan Docker, tarik imej baharu dan cipta semula kontena.
4. Mulakan pelayan.

Folder data anda berasingan daripada program dan tidak disentuh. Perniagaan dinaik taraf apabila dibuka buat kali pertama. Anda tidak boleh kembali ke versi yang lebih lama selepas itu, dan sebab itulah anda membuat sandaran dahulu.

## Terlupa kata laluan pentadbir

1. Hentikan pelayan.
2. Dalam folder data, buka folder ``Users`` dan padam fail bernama `administrator`.
3. Mulakan pelayan. Anda diminta mencipta kata laluan pentadbir yang baharu.

Pelayan memaparkan prosedur ini setiap kali ia bermula.

## Berpindah daripada desktop ke pelayan

Bagi setiap perniagaan: `Backup` pada desktop, kemudian `Add Business` → `Import Business` pada pelayan. Lihat [Pindahkan perniagaan](/admin/moving-data/).
