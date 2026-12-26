---
title: "API va kirish tokenlari"
navTitle: "API"
description: "Boshqa dasturlarga Manager ma'lumotlaringizni o'qish va yozish imkonini bering. API nimalarga qodir, kirish tokeni qanday olinadi va ma'lumotnoma qayerda joylashgan."
sourceHash: "c3dd9efe36f1"
---
Manager'da dasturlash interfeysi, ya'ni API bor. U boshqa dasturlarga ma'lumotlaringiz bilan ishlash imkonini beradi: internet-do'kon hisob-fakturalar yaratadi, skript operatsiyalarni import qiladi, hisobot vositasi qoldiqlarni o'qiydi.

API sizga faqat o'zingiz yoki siz uchun ishlayotgan dasturchi Manager'ni boshqa biror narsaga ulayotgan bo'lsa kerak bo'ladi. U server va bulut nashrlarida eng foydali, chunki boshqa dasturlar ularga tarmoq orqali ulana oladi.

## U nimalarga qodir

Formalar qila oladigan deyarli hamma narsaga:

- Ro'yxatlar va alohida yozuvlarni **o'qish**: mijozlar, hisob-fakturalar, kirim kvitansiyalari, inventar buyumlari, sozlamalar.
- Ularni **yaratish, yangilash va o'chirish**.
- **Hisobotlarni** va ko'rinishlarni **o'qish**.
- **Biriktirilgan fayllarni yuklash**.

U ekranlar bilan bir xil qoidalarga amal qiladi. Yopilish sanasi va foydalanuvchi ruxsatlariga rioya qiladi, ekranda rad etiladigan yozuv API orqali ham rad etiladi.

## Kirish tokenlari

Dastur o'zini kirish tokeni bilan tanitadi: bu foydalanuvchi nomi va parol o'rnini bosadigan maxfiy kalit.

1. Biznesni oching va `Settings` yorlig'i → `Access Tokens` bo'limiga o'ting.
2. `New Access Token` tugmasini bosing va tokenga uning nima uchun ekanini bildiradigan nom bering, masalan, «Internet-do'kon».
3. Tokenni oching. Ekranda so'rovlar yuboriladigan manzil va maxfiy kalit ko'rsatiladi. Maxfiy kalit faqat bir marta ko'rsatiladi: uni hoziroq nusxalab oling va xavfsiz joyda saqlang.

Har bir dasturga alohida token bering, shunda birini boshqalariga ta'sir qilmasdan bekor qila olasiz. Kirish huquqini bekor qilish uchun tokenni o'chiring.

::: warning Tokenga parol kabi munosabatda bo'ling
Maxfiy kalitga ega bo'lgan har kim buxgalteriya yozuvlaringizni o'qishi va o'zgartirishi mumkin. Uni elektron pochta orqali yubormang, veb-sahifaga joylamang va kod repozitoriysiga qo'shmang.
:::

## Ma'lumotnoma

`Access Tokens` ekranidagi `API` tugmasi aynan sizning o'rnatmangiz uchun ma'lumotnomani ochadi. Unda har bir amal va har bir yozuvning maydonlari ko'pchilik dasturchi vositalari o'qiy oladigan OpenAPI formatida sanab o'tilgan.

Spetsifikatsiyalar [www.manager.io](https://www.manager.io/extend/) saytida ham e'lon qilingan.

## So'rovlar qanday ko'rinadi

So'rovlar JSON yuboradigan va qabul qiladigan oddiy HTTPS so'rovlaridir. Kirish tokenining maxfiy kaliti har bir so'rov bilan `X-API-KEY` sarlavhasida yuboriladi. Yozuvlar kalit bilan aniqlanadi. Boshqa yozuvlarga ishora qiluvchi maydonlar, masalan, hisob-fakturadagi mijoz, o'sha yozuvning kalitini saqlaydi.

Umumiy ko'rinishi:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

O'z versiyangizdagi aniq yo'llar va maydon nomlarini ma'lumotnomadan oling: ular dasturning o'zidan hosil qilinadi va doim dolzarb bo'ladi.

Agar so'rovlarni server qabul qila oladiganidan tezroq yuborsangiz, u 429 holat kodi bilan javob beradi va bir soniyadan keyin qayta urinishni so'raydi.

## Dasturchilar uchun maslahatlar

- **Nusxada ishlab chiqing.** Zaxira nusxani ikkinchi biznes sifatida import qiling va ishlab chiqish davomida dasturingizni o'shanga yo'naltiring.
- **Avval haqiqiy yozuvni ko'rib chiqing.** Ekranda bitta yozuv yarating, uni API orqali o'qing va natijadan yuboradigan ma'lumotingiz uchun namuna sifatida foydalaning.
- **Nomlar va kodlar.** Mijozlar, buyumlar va hisobvaraqlarni qidirib topish uchun o'zingizning barqaror identifikatoringiz kerak bo'lsa, ularning `Code` maydonini to'ldiring.
- **Bosh kitob provodkalarini yubormang.** Hujjatlar yarating: savdo hisob-fakturasi, kirim kvitansiyasi. Manager buxgalteriya yozuvlarini ulardan xuddi qo'lda kiritilgan hujjatlardagi kabi o'zi hosil qiladi. Qarang: [Har bir operatsiya qanday provodkalar beradi](/reference/postings/).
- **Kodsiz ommaviy import.** Agar vazifa bir martalik import bo'lsa, elektron jadvaldan `Batch Create` funksiyasi yetarli bo'lishi mumkin: qarang [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/).

## Kengaytmalar ham shu API'dan foydalanadi

[Kengaytma](/customize/extensions/) Manager ichida ko'rsatiladigan veb-sahifa bo'lib, bu API'ni tizimga kirgan foydalanuvchi nomidan chaqiradi. Agar sizga boshqa tizim bilan ulanish emas, balki Manager'dan foydalanuvchi odamlar uchun vosita kerak bo'lsa, kengaytma yozing.

## Bu qo'llanmalar sun'iy intellekt agentlari uchun ham ochiq

Bu saytdagi har bir qo'llanma oddiy Markdown ko'rinishida ham e'lon qilingan: mundarijasi [/llms.txt](/llms.txt) manzilida, hammasi bitta faylda esa [/llms-full.txt](/llms-full.txt) manzilida. Sizga Manager bo'yicha yordam berayotgan yoki integratsiya yozayotgan sun'iy intellekt yordamchisi ularni o'qishi mumkin.
