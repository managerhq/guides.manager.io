---
title: "Foyda pul emas"
description: "Nega foydali biznesning puli tugab qolishi mumkin, hisoblash usuli va kassa usuli nimani anglatadi hamda Manager ikkalasini ko'rishga qanday imkon beradi."
sourceHash: "eaab2c916b02"
---
Yangi biznes egalari ishlar qanday ketayotganini baholash uchun ko'pincha bankdagi qoldiqqa qarashadi. Buning uchun u noto'g'ri raqam. Biznes foydali bo'la turib puldan qiynalishi yoki bankda yaxshigina qoldig'i bo'la turib zarar ko'rayotgan bo'lishi mumkin.

## Nega bu ikkisi farq qiladi

To'rtta narsa foydaga tegmasdan pulni yoki pulga tegmasdan foydani o'zgartiradi:

| Voqea | Pul | Foyda |
|---|---|---|
| Kelasi oy to'laydigan mijozga hisob-faktura yozasiz | Hozircha o'zgarmaydi | Hozir oshadi |
| Ta'minotchi sizga hisob-faktura yozadi va siz kelasi oy to'laysiz | Hozircha o'zgarmaydi | Hozir kamayadi |
| Uskuna yoki tovar zaxirasi sotib olasiz | Hozir kamayadi | Hozircha o'zgarmaydi (u keyinroq, amortizatsiya sifatida yoki tovar sotilganda xarajatga aylanadi) |
| Qarz olasiz, qarzni qaytarasiz yoki mulkdor pul kiritadi yoxud oladi | O'zgaradi | Hech qachon o'zgarmaydi |

## Hisoblashning ikki usuli

**Hisoblash usuli** daromadni uni ishlab topganingizda (hisob-faktura sanasi), xarajatlarni esa ular yuzaga kelganda (ta'minotchi hisob-fakturasining sanasi) hisobga oladi. Buxgalterlar faoliyat natijasini shunday o'lchaydi va Manager hisobingizni shunday yuritadi.

**Kassa usuli** daromadni pul kelib tushganda, xarajatlarni esa pul chiqib ketganda hisobga oladi. Ba'zi soliq organlari kichik bizneslarga shu usulda hisobot topshirishga ruxsat beradi.

Quyidagi misol ikkala usulda hisoblangan bitta biznesdir. U bitta hisob-fakturadan boshlanadi: u yozilgan oyni va to'langan oyni o'zgartirib ko'ring. Keyin tepadagi «+ Qo'shish» tugmasi yordamida qisman to'lovlarni, undan so'ng ta'minotchi hisob-fakturasi va ijarani qo'shing.

<div data-widget="cash-accrual"></div>

## Xuddi shu misol jadvalda

Mijozga yanvarda 4,000 lik hisob-faktura yoziladi, u yarmini fevralda, qolganini martda to'laydi. Ta'minotchining 1,500 lik hisob-fakturasi yanvar sanasi bilan yozilgan va fevralda to'lanadi. Ijara oyiga 500.

| Oy | Hisoblash usuli: daromad | Hisoblash usuli: xarajatlar | Hisoblash usuli: foyda | Kassa usuli: daromad | Kassa usuli: xarajatlar | Kassa usuli: foyda |
|---|--:|--:|--:|--:|--:|--:|
| Yanvar | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Fevral | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Mart | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Aprel | 0 | 500 | (500) | 0 | 500 | (500) |
| **Jami** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Jami summalar bir xil. Faqat vaqti farq qiladi.

## Manager'da usulni har bir hisobot uchun tanlaysiz

Siz hech qachon Manager'ga «bu biznes kassa usulida» deb aytmaysiz. Hisob-fakturalarni doim ular yozilgan sana bilan, kirim kvitansiyalarini esa pul kelib tushgan sana bilan kiritasiz. Keyin har bir hisobotda `Accounting method` ni tanlaysiz: `Accrual basis` yoki `Cash basis`. Hisoblash usuli va kassa usuli ekranda shu nomlar bilan ko'rsatiladi.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` va soliq hisobotlarining hammasida bu tanlov bor.
- `Summary` yorlig'ining `Edit` shaklida `Show balances on cash basis` degan belgilash katakchasi bor.

Kassa usulida Manager har bir hisob-fakturani uning qancha qismi to'langaniga mutanosib ravishda hisobga oladi. Yarmi to'langan hisob-faktura daromadining yarmini va solig'ining yarmini ko'rsatadi. To'lanmagan hisob-fakturalar `Accounts receivable` va `Accounts payable` hisobvaraqlaridan tushib qoladi.

::: tip Qaysi biridan foydalanishim kerak?
Biznesni boshqarish uchun hisoblash usulidan foydalaning: u haqiqatan ham pul ishlayotganingizni ko'rsatadi. Kassa usulidan faqat soliq qoidalaringiz talab qilgan joyda foydalaning. Qaysi biri sizga taalluqli ekaniga ishonchingiz komil bo'lmasa, buxgalteringizdan yoki soliq organidan so'rang.
:::

## Pulni kuzatish

Pul qayerga ketganini ko'rish uchun quyidagilardan foydalaning:

- `Bank and Cash Accounts` yorlig'i har bir hisobvaraqning qoldig'ini ko'rsatadi.
- `Cash Flow Statement` hisoboti davr mobaynida pulning o'zgarishini operatsion, investitsiya va moliyaviy faoliyatga bo'lib tushuntiradi.
- `Aged Receivables` hisoboti kim sizga va qanchadan beri qarzdor ekanini ko'rsatadi. To'lanmagan hisob-fakturalar hali sarflab bo'lmaydigan foydadir.

Batafsil ma'lumot [Moliyaviy hisobotlar](/reports/financial-statements/) qo'llanmasida.
