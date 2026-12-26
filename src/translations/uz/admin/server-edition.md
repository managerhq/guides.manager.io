---
title: "Server nashri"
description: "Butun jamoangiz brauzer orqali foydalana olishi uchun Manager'ni o'z kompyuteringizda ishga tushiring. O'rnatish, parametrlar va texnik xizmat."
sourceHash: "6dc7d03bb100"
---
Server nashri bu siz nazorat qiladigan kompyuterdagi yopiq veb-sayt ko'rinishidagi Manager'dir. Jamoangizdagi har bir kishi uni veb-brauzerda ochadi va bir xil bizneslarda bir vaqtda ishlaydi.

Agar serverni o'zingiz yuritishni istamasangiz, [bulut nashri](https://www.manager.cloud) xuddi shu narsa, faqat u siz uchun xostingda joylashtirilgan.

## Sizga nima kerak

- Odamlarga kirish kerak bo'lgan vaqtda yoniq turadigan kompyuter: Windows, macOS yoki Linux.
- Har bir kishining qurilmasida veb-brauzer.

Ma'lumotlar bazasi yoki boshqa dastur talab qilinmaydi.

## O'rnatish va ishga tushirish

1. O'z tizimingiz uchun server nashrini [www.manager.io](https://www.manager.io/server-edition/) saytidan yuklab oling va arxivdan chiqaring.
2. Uni ishga tushiring:
   - Windows: `ManagerServer.exe` faylini ikki marta bosing.
   - macOS yoki Linux: terminalda `./ManagerServer` buyrug'ini bajaring.
3. Oyna server ishlayotganini ko'rsatadi. Uni ochiq qoldiring. Yopsangiz, server to'xtaydi.
4. O'sha kompyuterda brauzerni oching va `http://localhost:5000` manziliga o'ting.

Birinchi safar `administrator` foydalanuvchi nomi to'ldirilgan bo'ladi va siz uning parolini tanlaysiz.

## Boshqalarning ulanishiga imkon berish

Tarmog'ingizdagi boshqa odamlar `http://`, undan keyin server kompyuterining nomi yoki manzili va `:5000` yozilgan manzilni ochadi, masalan `http://office-pc:5000`.

- Server kompyuterining tarmoqlararo ekranida (fayrvolida) shu portga kiruvchi ulanishlarga ruxsat bering.
- Har bir kishi uchun foydalanuvchi yarating: qarang [Foydalanuvchilar va ruxsatlar](/admin/users-and-permissions/).

## Parametrlar

Server qanday ishlashini o'zgartirish uchun uni parametrlar bilan ishga tushiring.

| Parametr | Nima qiladi | Misol |
|---|---|---|
| `--urls` | Tinglanadigan manzil va portni belgilaydi | `--urls http://*:8080` |
| `--path` | Ma'lumotlar jildini belgilaydi | `--path /srv/manager-data` |
| `--smtp` | Foydalanuvchilarga unutilgan parollarni elektron pochta orqali tiklash imkonini beradi | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Konteyner obrazi mavjud.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Ma'lumotlar konteyner ichidagi `/data` jildida turadi: yangilanishlardan keyin ham saqlanib qolishi uchun uni yuqoridagidek tomda (volume) saqlang. Konteyner ichida server 8080-portni tinglaydi.

## Ofisingizdan tashqaridan kirish

Manager ulanishni o'zi shifrlamaydi. Uni internetdan kirish mumkin qilishdan oldin HTTPS ta'minlaydigan teskari proksi ortiga joylang yoki unga VPN orqali ulaning. Agar bu gap sizga hech narsa anglatmasa, buning o'rniga bulut nashridan foydalaning: bu yerda xato qilsangiz, hisoblaringiz begonalarga ochilib qoladi.

Shuningdek, har bir foydalanuvchi uchun ko'p faktorli autentifikatsiyani yoqing.

## Ma'lumotlar qayerda

Ma'lumotlar jildida. Server ishga tushganda uning yo'lini ekranga chiqaradi. Odatda bu serverni ishga tushirgan hisobning Hujjatlar jildi ichidagi `Manager.io` jildidir. Ichida nima borligini bilish uchun qarang: [Biznesni ko'chirish](/admin/moving-data/).

## Zaxira nusxa olish

**Butun ma'lumotlar jildidan** muntazam zaxira nusxa oling: bizneslar, biriktirilgan fayllar va foydalanuvchilar. Uni boshqa kompyuterga yoki bulutli saqlash xizmatiga nusxalang. Alohida bizneslardan brauzerda `Backup` tugmasi bilan ham zaxira nusxa olish mumkin. Qarang: [Zaxira nusxa olish va tiklash](/admin/backup/).

## Yangilash

1. Ma'lumotlar jildidan zaxira nusxa oling.
2. Serverni to'xtating.
3. Dastur fayllarini yangi versiya bilan almashtiring. Docker'da yangi obrazni yuklab oling va konteynerni qaytadan yarating.
4. Serverni ishga tushiring.

Ma'lumotlar jildingiz dasturdan alohida va unga tegilmaydi. Bizneslar birinchi marta ochilganda yangilanadi. Shundan keyin eskiroq versiyaga qaytib bo'lmaydi, shuning uchun ham avval zaxira nusxa olasiz.

## Unutilgan administrator paroli

1. Serverni to'xtating.
2. Ma'lumotlar jildida ``Users`` jildini oching va `administrator` nomli faylni o'chiring.
3. Serverni ishga tushiring. Sizdan yangi administrator parolini yaratish so'raladi.

Server bu tartibni har ishga tushganda ekranga chiqaradi.

## Desktopdan serverga o'tish

Har bir biznes uchun: desktopda `Backup`, so'ng serverda `Add Business` → `Import Business`. Qarang: [Biznesni ko'chirish](/admin/moving-data/).
