---
title: "API va kirish tokenlari"
navTitle: "API"
description: "Boshqa dasturlarga Manager ma'lumotlaringizni o'qish va yozish imkonini bering. API nimalarga qodir, dastur tizimga qanday kiradi va ma'lumotnoma qayerda joylashgan."
sourceHash: "71ce3c43e84a"
---
Manager'da dasturlash interfeysi, ya'ni API bor. U boshqa dasturlarga ma'lumotlaringiz bilan ishlash imkonini beradi: internet-do'kon hisob-fakturalar yaratadi, skript operatsiyalarni import qiladi, hisobot vositasi qoldiqlarni o'qiydi.

API sizga faqat o'zingiz yoki siz uchun ishlayotgan dasturchi Manager'ni boshqa biror narsaga ulayotgan bo'lsa kerak bo'ladi. U server va bulut nashrlarida eng foydali, chunki boshqa dasturlar ularga tarmoq orqali ulana oladi.

## U nimalarga qodir

Formalar qila oladigan deyarli hamma narsaga:

- Ro'yxatlar va alohida yozuvlarni **o'qish**: mijozlar, hisob-fakturalar, kirim kvitansiyalari, inventar buyumlari, sozlamalar.
- Ularni **yaratish, yangilash va o'chirish**.
- **Hisobotlarni** va ko'rinishlarni **o'qish**.
- **Biriktirilgan fayllarni yuklash**.

Foydalanuvchi sifatida tizimga kirgan dastur o'sha foydalanuvchiga ruxsat etilgan ishlarni qila oladi: ekranda kirim kvitansiyalarini o'chira olmaydigan foydalanuvchi ularni API orqali ham o'chira olmaydi.

Yopilish sanasi esa boshqacha. Uni API emas, ekrandagi shakllar tekshiradi, shuning uchun dastur yopilgan davrga baribir yoza oladi. Bu siz uchun muhim bo'lsa, shu tekshiruvni o'z dasturingizga kiriting.

## So'rovlar qanday ko'rinadi

So'rovlar JSON yuboradigan va qabul qiladigan oddiy HTTPS so'rovlaridir. Yozuvlar kalit bilan aniqlanadi. Boshqa yozuvlarga ishora qiluvchi maydonlar, masalan, hisob-fakturadagi mijoz, o'sha yozuvning kalitini saqlaydi.

Umumiy ko'rinishi:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Tizimga kirish.** Server va bulut nashrlarida har bir so'rov bilan HTTP Basic autentifikatsiyasi orqali Manager foydalanuvchisining nomi va parolini yuboring. Dastur uchun foydalanuvchi yarating va unga faqat kerakli ruxsatni bering. Desktop nashrida foydalanuvchilar yo'q va tizimga kirish talab qilinmaydi.
- **Biznesni tanlash.** Biznes nomini ``business`` so'rov parametrida yoki ``Manager-Business`` sarlavhasida ko'rsating. ``GET /api4/businesses`` bizneslarni sanab beradi va biznes nomini talab qilmaydi.

Agar so'rovlarni server qabul qila oladiganidan tezroq yuborsangiz, u 429 holat kodi bilan javob beradi va bir soniyadan keyin qayta urinishni so'raydi.

## Ma'lumotnoma

Har bir amalning o'z spetsifikatsiyasi bor. Unda har bir yozuvning maydonlari ko'pchilik dasturchi vositalari o'qiy oladigan OpenAPI formatida sanab o'tilgan. Spetsifikatsiyalar [www.manager.io](https://www.manager.io/extend/) saytida e'lon qilingan.

O'z o'rnatmangiz ham siz ishlatayotgan versiya uchun xuddi shu spetsifikatsiyalarni ``/openapi/<operation>.json`` manzilida taqdim etadi. Aniq yo'llar va maydon nomlarini ulardan oling: ular dasturning o'zidan hosil qilinadi va doim dolzarb bo'ladi.

## Kirish tokenlari

Kirish tokeni dasturning tizimga kirishining eskiroq usulidir: bu bitta biznesga tegishli bo'lgan, foydalanuvchi nomi va parol o'rnini bosadigan maxfiy kalit. ``/api4`` manzilidagi joriy API kirish tokenlarini qabul qilmaydi. Yangi ishlar uchun foydalanuvchi nomi va paroldan foydalaning.

Agar sizda allaqachon tokendan foydalanadigan dastur bo'lsa:

1. Biznesni oching va `Settings` yorlig'i → `Access Tokens` bo'limiga o'ting.
2. `New Access Token` tugmasini bosing va tokenga uning nima uchun ekanini bildiradigan nom bering, masalan, «Internet-do'kon».
3. Tokenni oching. Ekranda so'rovlar yuboriladigan manzil va maxfiy kalit ko'rsatiladi. Maxfiy kalit faqat bir marta ko'rsatiladi: uni hoziroq nusxalab oling va xavfsiz joyda saqlang.

Har bir dasturga alohida token bering, shunda birini boshqalariga ta'sir qilmasdan bekor qila olasiz. Kirish huquqini bekor qilish uchun tokenni o'chiring.

::: warning Tokenga parol kabi munosabatda bo'ling
Maxfiy kalitga ega bo'lgan har kim buxgalteriya yozuvlaringizni o'qishi va o'zgartirishi mumkin. Uni elektron pochta orqali yubormang, veb-sahifaga joylamang va kod repozitoriysiga qo'shmang. Dastur uchun yaratgan foydalanuvchingizning paroliga ham xuddi shu qoida tegishli.
:::

## Dasturchilar uchun maslahatlar

- **Nusxada ishlab chiqing.** Zaxira nusxani ikkinchi biznes sifatida import qiling va ishlab chiqish davomida dasturingizni o'shanga yo'naltiring.
- **Avval haqiqiy yozuvni ko'rib chiqing.** Ekranda bitta yozuv yarating, uni API orqali o'qing va natijadan yuboradigan ma'lumotingiz uchun namuna sifatida foydalaning.
- **Nomlar va kodlar.** Mijozlar, buyumlar va hisobvaraqlarni qidirib topish uchun o'zingizning barqaror identifikatoringiz kerak bo'lsa, ularning `Code` maydonini to'ldiring.
- **Bosh kitob provodkalarini yubormang.** Hujjatlar yarating: savdo hisob-fakturasi, kirim kvitansiyasi. Manager buxgalteriya yozuvlarini ulardan xuddi qo'lda kiritilgan hujjatlardagi kabi o'zi hosil qiladi. Qarang: [Har bir operatsiya qanday provodkalar beradi](/reference/postings/).
- **Kodsiz ommaviy import.** Agar vazifa bir martalik import bo'lsa, elektron jadvaldan `Batch Create` funksiyasi yetarli bo'lishi mumkin: qarang [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/).

## Kengaytmalar ham shu API'dan foydalanadi

[Kengaytma](/customize/extensions/) Manager ichida ko'rsatiladigan veb-sahifa bo'lib, ``/api4`` API'sini tizimga kirgan foydalanuvchi nomidan chaqiradi. Agar sizga boshqa tizim bilan ulanish emas, balki Manager'dan foydalanuvchi odamlar uchun vosita kerak bo'lsa, kengaytma yozing.

## Bu qo'llanmalar sun'iy intellekt agentlari uchun ham ochiq

Bu saytdagi har bir qo'llanma oddiy Markdown ko'rinishida ham e'lon qilingan: mundarijasi [/llms.txt](/llms.txt) manzilida, hammasi bitta faylda esa [/llms-full.txt](/llms-full.txt) manzilida. Sizga Manager bo'yicha yordam berayotgan yoki integratsiya yozayotgan sun'iy intellekt yordamchisi ularni o'qishi mumkin.
