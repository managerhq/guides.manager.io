---
title: "Zaxira nusxa olish va tiklash"
description: "Xato, kompyuter buzilishi yoki o'g'irlikdan keyin tiklash mumkin bo'lgan biznes nusxasini yarating. Qanchalik tez-tez olish, qayerda saqlash va qanday qaytarib olish kerak."
sourceHash: "2274e2bbb696"
---
Zaxira nusxa bitta biznesning yagona fayldagi nusxasidir. U bilan disk ishdan chiqqanda, noutbuk o'g'irlanganda yoki bekor qilib bo'lmaydigan xatodan keyin buxgalteriya yozuvlaringizni qaytarib olasiz. Usiz hamma narsani yo'qotishingiz mumkin.

Desktop va server nashrlarida **zaxira nusxalar uchun o'zingiz javobgarsiz**. Ularni siz uchun hech narsa yaratmaydi.

## Zaxira nusxa olish

1. Biznesni oching.
2. Yuqori o'ng burchakdagi `Backup` tugmasini bosing.
3. Parametrlarni tanlang:

| Parametr | Nima qiladi |
|---|---|
| `Timestamp` | Fayl nomiga bugungi sanani qo'shadi, masalan `Northwind (2026-03-31).manager`. Zaxira nusxalar bir-birining ustiga yozilmasligi uchun uni belgilang |
| `Attachments` | Yozuvlarga biriktirgan fayllaringizni qo'shadi. Bunda zaxira nusxa biznes va unga biriktirilgan fayllarni o'z ichiga olgan `.tar` fayli bo'ladi |

4. Faylni saqlang.

Zaxira nusxada bitta biznes bo'ladi. Agar bir nechta biznes yuritsangiz, har biridan alohida zaxira nusxa oling.

::: warning Biriktirilgan fayllar alohida saqlanadi
`.manager` faylida barcha buxgalteriya ma'lumotlaringiz bor: operatsiyalar, sozlamalar, tarix va yuborilgan elektron xatlar jurnali. Unda skanerlangan hisoblar kabi biriktirilgan fayllar **yo'q**. Agar fayl biriktirishdan foydalansangiz, `Attachments` katakchasini belgilang, aks holda ular zaxira nusxangizga kirmaydi.
:::

## Zaxira nusxalarni qayerda saqlash kerak

Asl nusxa bilan bir diskda turgan zaxira nusxa sizni xatolardan himoya qiladi, lekin kompyuterni yo'qotishdan himoya qilmaydi. Nusxalarni boshqa joyda saqlang:

- ishlatib bo'lgach uzib qo'yiladigan tashqi diskda,
- bulutli saqlash xizmatida,
- boshqa kompyuterda.

Bittadan ko'p nusxa saqlang. Agar xato uch hafta oldin yuz bergan bo'lsa-yu, siz uni faqat bugun payqagan bo'lsangiz, kechagi zaxira nusxada ham o'sha muammo bor.

## Qanchalik tez-tez

Mezon oddiy: zaxira nusxani shunchalik tez-tez olingki, oxirgi nusxadan beri kiritilgan hamma narsani qaytadan kiritishga rozi va qodir bo'ling.

| Faoliyat | Zaxira nusxa olish |
|---|---|
| Kundalik foydalanish | Ma'lumot kiritgan har kuni yoki kamida haftada bir marta |
| Ommaviy amal yoki bank importidan oldin | Har safar |
| Manager'ni yangilashdan oldin | Har safar |
| Oy yoki yilni yakunlagandan keyin | O'sha zaxira nusxani doimiy saqlang |

Oddiy tartib: `Timestamp` katakchasini belgilang va har ish kuni oxirida zaxira nusxani bulutli saqlash xizmatingiz sinxronlaydigan jildga saqlang.

## Zaxira nusxani tiklash

Tiklash zaxira nusxani biznes sifatida import qilishni anglatadi.

1. `Businesses` ekraniga o'ting.
2. `Add Business` → `Import Business` tugmalarini bosing.
3. Zaxira nusxa faylini tanlang: `.manager` fayli yoki, biriktirilgan fayllar ham bo'lsa, `.tar` fayli.
4. `Import Business` tugmasini bosing.

Import mavjud biznesning ustiga **hech qachon yozmaydi**. Agar shu nomli biznes mavjud bo'lsa, import qilingani nomidan keyin raqam bilan qo'shiladi, masalan «Northwind(1)». Uning sizga kerakli nusxa ekanini tekshiring, so'ng eskisini olib tashlang va yangisining nomini o'zgartiring.

Import qilingan biznes fayl nomi bilan ataladi. Shuning uchun `Timestamp` bilan olingan zaxira nusxa nomida sana bilan keladi, masalan «Northwind (2026-03-31)», va bu qaysi nusxaga qarayotganingizni bildiradi. Sanani olib tashlash uchun import qilishdan oldin fayl nomini o'zgartiring yoki keyin `Rename` tugmasidan foydalaning. Hujjatlaringizda chop etiladigan nomga bu ta'sir qilmaydi: u `Settings` yorlig'i → `Business Details` bo'limidagi `Business Name` maydonidir.

Import qilingan biznesga tayanishdan oldin uni oching va `Summary` ekraniga qarang. Keyin faqat bitta nusxa ishlatilayotganiga ishonch hosil qiling. Nomi deyarli bir xil ikkita biznes bo'lsa, yozuvlar osongina noto'g'risiga kiritilib qoladi.

Tiklashni kerak bo'lishidan oldin bir marta mashq qilib ko'ring.

Manager'ning yangiroq versiyasida olingan zaxira nusxani eskiroq versiya ocha olmaydi. Avval Manager'ni yangilang.

## Zaxira nusxasiz bekor qilish

Bitta xato uchun zaxira nusxa umuman kerak bo'lmasligi mumkin:

- Noto'g'ri operatsiyani **tahrirlang yoki o'chiring**. Hisobotlar o'zi to'g'rilanadi.
- Biznesning yuqori o'ng burchagidagi **Tarix** har bir o'zgarishni, uni kim va qachon qilganini sanab beradi hamda yozuv avval qanday ko'rinishda bo'lganini ko'rsatadi. Qarang: [Tarix, yangilanishlar va texnik xizmat](/admin/history-and-updates/).
- **Olib tashlangan biznes** o'chib ketmaydi. U savatga tushadi va uni o'sha yerdan tiklashingiz mumkin.

## Biznesni olib tashlash

`Businesses` ekranida `Remove Business` tugmasini bosing, biznesni tanlang va tasdiqlang. U savatga ko'chadi.

Olib tashlangan bizneslarni ko'rish uchun savat belgisini bosing. U yerdan `Restore Business` amalini bajarishingiz mumkin. Butunlay o'chirish faqat biznes savatda 30 kundan ortiq turganidan keyin mumkin bo'ladi.

## Bulut nashri

Bulut nashrida zaxira nusxalarni xizmatning o'zi siz uchun saqlaydi. Shunga qaramay `Backup` tugmasi bilan o'z nusxangizni yuklab olishingiz mumkin, va buni har yil oxirida qilib turish oqilona ish.

## Desktop: boshqa joydagi avtomatik nusxa

Desktop nashri barcha bizneslarni bitta ma'lumotlar jildida saqlaydi. Agar o'sha jildni bulutli saqlash xizmati sinxronlaydigan jild ichiga ko'chirsangiz, har bir o'zgarish avtomatik ravishda kompyuteringizdan tashqariga nusxalanadi: qarang [Biznesni ko'chirish](/admin/moving-data/). Bu foydali qo'shimcha, lekin sanali zaxira nusxalarning o'rnini bosmaydi, chunki xato ham sinxronlanadi.
