---
title: "Biznesni ko'chirish va ma'lumotlaringiz qayerda saqlanishi"
navTitle: "Biznesni ko'chirish"
description: "Manager ma'lumotlaringizni qayerda saqlaydi, biznesni boshqa kompyuterga yoki boshqa nashrga qanday ko'chirish va uni buxgalteringiz bilan qanday bo'lishish mumkin."
sourceHash: "5a6219c20207"
---
## Ma'lumotlaringiz qayerda

Har bir biznes `.manager` kengaytmali bitta fayl bo'lib, biznes nomi bilan ataladi. Barcha nashrlar bir xil formatdan foydalanadi.

Desktop va server nashrlarida fayllar **ma'lumotlar jildida** turadi. Odatda bu Hujjatlar jildingiz ichidagi `Manager.io` nomli jilddir.

| Ma'lumotlar jildi ichida | Nima saqlanadi |
|---|---|
| ``Businesses`` | Har bir biznes uchun bitta `.manager` fayli |
| ``Blobs``, ``Packs`` | Biriktirilgan fayllarning mazmuni |
| ``Trash`` | Siz olib tashlagan bizneslar |
| ``Users`` | Foydalanuvchi hisoblari (server nashri) |

`Businesses` ekrani har ochilganda ``Businesses`` jildidan topgan `.manager` fayllarini sanab beradi. Buxgalteriya yozuvlaringizga oid hech narsa dasturning o'zida saqlanmaydi.

Avvalgi versiyalardan qolgan o'rnatmalar ma'lumotlarini buning o'rniga tizimingizning ilova ma'lumotlari jildida saqlashi mumkin. Manager bizneslaringizni o'sha yerdan topsa, shu jilddan foydalanishda davom etadi.

### Ma'lumotlar jildini o'zgartirish (desktop)

Menyudan foydalaning: `File` → `Change Data Folder...`. Jildni tanlang va Manager'ni qayta ishga tushiring. `File` → `Reset Data Folder` standart jildga qaytaradi.

Jildni o'zgartirish fayllaringizni ko'chirmaydi. Eski jilddagi narsalarni yangisiga o'zingiz nusxalang, bunda Manager yopiq bo'lsin.

Uni o'zgartirish sabablari: ma'lumotlaringizni boshqa diskka yoki bulutli saqlash xizmati sinxronlaydigan jild ichiga joylash.

::: warning Bir vaqtda faqat bitta kompyuter
Ma'lumotlar jildini sinxronlash sizga boshqa joyda nusxa beradi. U Manager'ni ko'p foydalanuvchili qilmaydi. Hech qachon bitta biznesni ikki kompyuterda bir vaqtda ochmang: bir-biriga zid nusxalar paydo bo'ladi. Bir necha kishi bir vaqtda ishlashi uchun server yoki bulut nashridan foydalaning.
:::

## Biznesni boshqa kompyuterga ko'chirish

1. Eski kompyuterda: biznesni oching, `Backup` tugmasini bosing, fayl biriktirishdan foydalansangiz, `Attachments` katakchasini belgilang va faylni saqlang.
2. Faylni yangi kompyuterga o'tkazing.
3. Yangi kompyuterda: Manager'ni o'rnating, so'ng `Add Business` → `Import Business` tugmalarini bosing va faylni tanlang.

Bu Windows, macOS va Linux o'rtasida ishlaydi.

Yangi kompyuterdagi Manager o'sha versiyada yoki undan yangiroq bo'lishi kerak. Ishonchingiz komil bo'lmasa, avval u yerga eng so'nggi versiyani o'rnating.

## Nashrlar o'rtasida ko'chirish

Xuddi shu ikki qadam biznesni desktop, server va bulut nashrlari o'rtasida istalgan yo'nalishda ko'chiradi:

1. Biznes hozir turgan joyda `Backup` tugmasini bosing.
2. U borishi kerak bo'lgan joyda `Add Business` → `Import Business` tugmalarini bosing.

| Qayerdan → qayerga | Izohlar |
|---|---|
| Desktop → Bulut yoki Server | Keyin jamoangiz uchun foydalanuvchilar qo'shing. Hech kim ma'lumotni noto'g'ri joyga kiritmasligi uchun desktop nusxadan foydalanishni to'xtating yoki uni olib tashlang |
| Bulut yoki Server → Desktop | Foydalanuvchi hisoblari biznes fayliga kirmaydi, desktop nashrida esa login yo'q |
| Server → Bulut yoki bir server → boshqasi | Foydalanuvchi hisoblari ko'chmaydi: ularni qaytadan yarating. Har bir foydalanuvchi nomi uchun belgilangan ruxsatlar biznesda saqlanadi, shuning uchun o'sha foydalanuvchi nomiga ega foydalanuvchiga biznes berilishi bilan ular yana kuchga kiradi |

## Buxgalteringiz bilan ishlash

| Tartib | Qanday |
|---|---|
| Ikkalangiz ham desktop nashridan foydalanasiz | Zaxira nusxa yuboring. Buxgalteringiz uni import qiladi, ishlaydi va zaxira nusxani qaytarib yuboradi, siz esa uni import qilasiz. **Bu vaqt davomida faqat bittangiz ma'lumot kiritishi mumkin**, chunki ikki nusxani birlashtirib bo'lmaydi |
| Siz bulut yoki serverdan foydalanasiz | Buxgalteringizni foydalanuvchi sifatida qo'shing. Ikkalangiz bitta biznesda, xohlasangiz bir vaqtda ishlaysiz |
| Buxgalteringiz faqat ko'rib chiqishi kerak | Zaxira nusxa yuboring. U ko'rib chiqish uchun uni import qiladi va sizga kiritilishi kerak bo'lgan o'zgarishlar ro'yxatini yuboradi |

Manager'ni biladigan buxgalter topish uchun [www.manager.io](https://www.manager.io/accountants/) saytidagi katalogga qarang.

## Biznesdan nusxa olish

Xavfli biror narsani sinab ko'rish yoki mavjud biznes bilan bir xil sozlamali yangi biznes boshlash uchun:

1. Zaxira nusxa oling.
2. Uni import qiling. U nomidan keyin raqam qo'yilgan ikkinchi biznes bo'lib keladi.
3. Nomini o'zgartiring: uni oching va yuqoridagi nom yonidagi `Rename` tugmasini bosing.

`Extensions` bo'limida sozlamalarni operatsiyalarsiz bir biznesdan boshqasiga nusxalaydigan vosita ham bor.

## Biznes nomini o'zgartirish

Uni oching va nomi yonidagi `Rename` tugmasini bosing. Diskdagi faylning nomi ham o'zgaradi.

Bu faqat `Businesses` ro'yxatidagi nomni o'zgartiradi. Hisob-fakturalar va hisobotlarda chop etiladigan nom `Settings` yorlig'i → `Business Details` bo'limidagi `Business Name` maydonidir va uni o'sha yerda o'zgartirasiz. Bu o'zgarishlarning hech biri buxgalteriya ma'lumotlaringizga ham, avval olgan zaxira nusxalaringizga ham tegmaydi.

## Ochilmayotgan fayl

| Xabar | Ma'nosi | Nima qilish kerak |
|---|---|---|
| Yangiroq versiya talab qilinadi | Faylni oxirgi marta siz ishlatayotganidan yangiroq Manager saqlagan | Manager'ni yangilang |
| Ma'lumotlar bazasi buzilgan | Fayl shikastlangan, odatda disk muammosi yoki uzilib qolgan sinxronlash tufayli | Eng so'nggi zaxira nusxangizni tiklang. Xabarda texnik foydalanuvchilar uchun tiklash tartibi ham tushuntirilgan |
