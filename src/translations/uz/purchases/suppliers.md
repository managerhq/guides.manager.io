---
title: "Ta'minotchilar"
description: "Qarzga xarid qiladigan korxonalaringizni qo'shing va har biriga qancha qarzdor ekaningizni kuzatib boring."
sourceHash: "d66bb6988759"
---
Manager dasturida ta'minotchi sizga keyinroq to'lanadigan hisob-fakturalar yuboradigan tomondir. Joyida to'lanadigan narsalar uchun ta'minotchi yozuvi kerak emas: [to'lov](/banking/receipts-and-payments/) qayd eting va nomini yozib qo'ying.

`Suppliers` yorlig'ini yorliqlar ostidagi `Customize` tugmasi orqali yoqing.

## Ta'minotchi qo'shish

`Suppliers` yorlig'ini oching, `New Supplier` tugmasini bosing, shaklni to'ldiring va `Create` tugmasini bosing.

| Maydon | Vazifasi |
|---|---|
| `Name` | Ta'minotchining nomi |
| `Code` | Ixtiyoriy. Nom o'rniga uni yozishingiz mumkin |
| `Credit limit` | Ta'minotchi sizga ruxsat beradigan eng katta qarz. Manager qancha qolganini ko'rsatadi |
| `Currency` | Xorijiy valyutalaringiz bo'lsa ko'rinadi. Shunda bu ta'minotchining buyurtmalari, hisob-fakturalari va debet eslatmalari shu valyutada bo'ladi |
| `Address` | Xarid buyurtmalarida chop etiladi |
| `Email` | Xarid buyurtmasini elektron pochta orqali yuborganingizda ishlatiladi |
| `Division` | Bo'limlardan foydalansangiz ko'rinadi |
| `Control account` | Ta'minotchilar uchun maxsus nazorat hisobvaraqlari yaratgan bo'lsangiz ko'rinadi |
| `Inactive` | Ta'minotchini ro'yxatlardan yashiradi |

Operatsiyalari bor ta'minotchini o'chirib bo'lmaydi, chunki operatsiyalar ta'minotchisiz qolar edi. Buning o'rniga `Inactive` katakchasini belgilang. Faol bo'lmagan ta'minotchilar `Suppliers` ro'yxatining oxirida xira rangda turadi; u yerda ularni tahrirlashingiz va belgini qayta olib tashlashingiz mumkin.

`Code` faqat tez kiritish uchun emas: u bir xil nomli ikki ta'minotchini yoki bitta kompaniyaning siz alohida ta'minotchilar sifatida kiritgan ikkita buyurtma bo'limini bir-biridan ajratadi. Ta'minotchi haqida boshqa biror narsani, masalan aloqa uchun shaxsni yozib qo'yish uchun [maxsus maydon](/customize/custom-fields/) qo'shing.

## Ro'yxatni o'qish

| Ustun | Ma'nosi |
|---|---|
| `Accounts payable` | Ta'minotchiga hozirgi qarzingiz, uning valyutasida. Operatsiyalarni ko'rish uchun bosing |
| `Status` | Qoldiq nol bo'lsa `Paid`, siz qarzdor bo'lsangiz `Unpaid`, ta'minotchi sizdan qarzdor bo'lsa `Overpaid` |
| `Available credit` | `Credit limit` minus `Accounts payable` |
| `Qty to receive` | Ta'minotchi hisob-fakturasini bergan, lekin hali yetib kelmagan tovarlar |
| `Qty awaiting invoice` | Yetib kelgan, lekin ta'minotchi hali hisob-fakturasini bermagan tovarlar |
| `Withholding tax payable` | Ta'minotchiga to'lovlardan ushlab qolgan va soliq organiga hali to'lamagan solig'ingiz |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Har biridan nechta borligi. Ko'rish uchun bosing |

`Accounts payable` ustunining jami summasi buxgalteriya balansingizdagi `Accounts payable` qatoriga teng.

## Hisobotlar va qarz muddatlari

| Hisobot | Nimani ko'rsatadi |
|---|---|
| `Aged Payables` | Ta'minotchilarning to'lanmagan hisob-fakturalari, qancha muddati o'tgani bo'yicha. To'lovlarni rejalashtirish uchun foydalaning |
| `Supplier Summary` | Davr ichida har bir ta'minotchi bo'yicha boshlang'ich qoldiq, hisob-fakturalangan va to'langan summalar hamda yakuniy qoldiq |
| `Supplier Statements (Unpaid Invoices)` | Bitta ta'minotchining to'lanmagan hisob-fakturalari |
| `Supplier Statements (Transactions)` | Davr ichida bitta ta'minotchi bilan bo'lgan barcha operatsiyalar; u sizga yuborgan solishtirma dalolatnoma bilan tekshirish uchun |

Ta'minotchi hisobotlari o'zingiz foydalanishingiz uchun. Ular ta'minotchiga kamdan-kam yuboriladi.

`Supplier Statements (Transactions)` hisobotida debet va kredit sizning qarzingiz nuqtai nazaridan ko'rsatiladi: hisob-faktura kredit bo'ladi, chunki u qarzni oshiradi, to'lov esa debet bo'ladi.

Hisobotda faqat `Accounts payable` orqali o'tgan narsalar bo'ladi. Xarajat hisobvarag'iga oddiy to'lov bilan to'langan hisob, hatto `Payee` maydonida ta'minotchini tanlagan bo'lsangiz ham, unda bo'lmaydi.

## Ta'minotchilar umuman kerak bo'lmaganda

Agar har bir hisobni kelishi bilan to'lasangiz, `Suppliers` va `Purchase Invoices` yorliqlarisiz ishlashingiz va har bir hisobni xarajat hisobvarag'iga to'lov sifatida qayd etishingiz mumkin. Bunda qancha qarzdor ekaningizni ko'rish imkoniyatidan mahrum bo'lasiz, lekin siz baribir hech qachon uzoq vaqt qarzdor bo'lib qolmaysiz.

Ikki usulni aralashtirish mumkin: sizga qarzga beradigan ta'minotchilar uchun hisob-fakturalar, do'kon, kommunal xizmatlar va karta bilan sotib olinadigan hamma narsa uchun oddiy to'lovlar. Yodda tuting: oddiy to'lov ta'minotchida turgan avansingiz yoki kreditingizni ishlatmaydi va o'sha ta'minotchining tarixiga kirmaydi. Buning uchun xarid hisob-fakturasini kiriting va uni to'lang.

Ta'minotchilar va xarid hisob-fakturalaridan quyidagi hollarda foydalaning:

- hisoblarni olganingizdan bir muncha vaqt o'tgach to'lasangiz,
- xarajatlar to'lagan oyingizda emas, balki o'zi tegishli bo'lgan oyda hisobga olinishini istasangiz,
- tovar zaxirasini qarzga sotib olsangiz yoki
- qarzlaringiz ro'yxati kerak bo'lsa.
