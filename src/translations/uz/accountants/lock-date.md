---
title: "Yopilish sanasi"
description: "Yakunlangan davrdagi operatsiyalarni qo'shish, o'zgartirish yoki o'chirishning oldini oling."
sourceHash: "39a4e0c0ca23"
---
Manager hisobotlarni hujjatlaringiz asosida hisoblab chiqqani uchun eski hujjatni o'zgartirish eski hisobotlarni ham o'zgartiradi. Davr ochiq bo'lganda bu qulay, davr bo'yicha hisobot topshirilgandan keyin esa xavfli. Yopilish sanasi yakunlangan davrlarni himoya qiladi.

## Uni o'rnating

1. `Settings` yorlig'i → `Lock Date` bo'limiga o'ting.
2. `Lock accounting periods` katakchasini belgilang.
3. `Until` maydoniga himoya qilmoqchi bo'lgan davrning oxirgi kunini kiriting.
4. `Update` tugmasini bosing.

Yopilish sanasi o'rnatilgan paytda biznesning yuqori qismida qulf belgisi paydo bo'ladi. Sanani ko'rish uchun kursorni uning ustiga olib boring. To'g'ridan-to'g'ri `Lock Date` shakliga o'tish uchun uni bosing.

## U nimalarni taqiqlaydi

Sanasi yopilish sanasiga **teng yoki undan oldin** bo'lgan operatsiyalarni:

- yaratib bo'lmaydi,
- o'chirib bo'lmaydi va
- hisobvaraqlarni o'zgartiradigan tarzda tahrirlab bo'lmaydi.

Qulflangan operatsiyada raqamlarga ta'sir qilmaydigan narsalarni, masalan, tavsifni baribir tuzatishingiz mumkin.

U quyidagilarni ham taqiqlaydi:

- qulflangan davrga to'g'ri keladigan valyuta kurslari va zaxiralarning birlik tannarxlari,
- qulflangan operatsiyalarga nisbatan `Batch Delete` amali,
- sanasi yopilish sanasiga teng yoki undan oldin bo'lgan import qilingan bank ko'chirmasi qatorlari, ular o'tkazib yuboriladi.

`Inventory Cost Correction` funksiyasi faqat yopilish sanasidan keyingi sanalarni qayta hisoblaydi.

## Uni qachon surish kerak

| Qachon | Yopilish sanasini nimaga o'rnatish kerak |
|---|---|
| Biror davr uchun soliq deklaratsiyasini topshirdingiz | O'sha davrning oxirgi kuni |
| Buxgalteringiz yillik hisobotni tugatdi | Yil yakuni sanasi |
| Bir oyni tugatib, tekshirib chiqdingiz | O'sha oyning oxirgi kuni, agar oyma-oy nazorat qilishni istasangiz |

## Qulflangan davrni o'zgartirish

Agar qulflangan davrda biror narsani tuzatishingiz shart bo'lsa:

1. `Settings` → `Lock Date` bo'limiga o'ting va sanani orqaga suring yoki katakchadan belgini olib tashlang.
2. O'zgartirishni kiriting.
3. Yopilish sanasini qayta o'rnating.

Qulf o'chirilgan paytda qulf belgisi ochiq holda ko'rsatiladi, bu uni qayta yoqish kerakligini eslatib turadi.

Yopilish sanasi xavfsizlik to'sig'i emas, balki tasodifiy xatolardan saqlovchi choradir: `Lock Date` sozlamasini ocha oladigan har bir kishi uni o'zgartira oladi. Server va bulut nashrlarida bu ruxsatni faqat unga ega bo'lishi kerak bo'lgan kishilarga bering. Qarang: [Foydalanuvchilar va ruxsatlar](/admin/users-and-permissions/).

::: warning Qulfni ochishdan oldin o'ylab ko'ring
Agar davr raqamlari allaqachon soliq organiga, bankka yoki aksiyadorlarga taqdim etilgan bo'lsa, o'zgartirish kiritilsa, hisob endi topshirilgan ma'lumotlarga mos kelmay qoladi. Ko'pincha tuzatishni joriy davrda kiritib, sababini yozib qo'ygan ma'qul.
:::
