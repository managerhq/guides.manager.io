---
title: "Yetkazib berish qaydnomalari"
description: "Tovar omboringizdan chiqib ketishini unga hisob-faktura yozishdan alohida qayd eting."
sourceHash: "e7ca13e9f2eb"
---
Yetkazib berish qaydnomasida mijozga topshirilgan tovarlar sanab o'tiladi. Unda miqdorlar bor, narxlar yo'q. U tovar bilan birga boradi va mijoz uni imzolaydi.

Manager'da yetkazib berish qaydnomasi faqat ombordagi miqdorlarni o'zgartiradi. U hisobvaraqlaringizga hech qachon tegmaydi.

## Menga yetkazib berish qaydnomalari kerakmi?

| Sizning vaziyatingiz | Yetkazib berish qaydnomalari kerakmi? |
|---|---|
| Xizmat sotasiz | Yo'q |
| Tovar hisob-faktura yozilgan paytda yoki deyarli o'sha paytda chiqib ketadi | Yo'q. Buning o'rniga hisob-fakturalaringizda `Also acts as delivery note` katakchasini belgilang |
| Tovarni hisob-faktura yozishdan oldin yoki keyin jo'natasiz va nima hali yetkazib berilmaganini bilishingiz kerak | Ha |
| Bir nechta omboringiz bor va tovar qaysi biridan chiqqanini qayd etishingiz kerak | Ha |

::: warning Inventar buyumlarini sotsangiz, ikkisidan birini tanlang
Manager'da inventar buyumlari bo'yicha hisob-fakturaning o'zi tovarni javoningizdan olmaydi. U mijozga tovar berishingiz kerakligini qayd etadi (`Qty to deliver`). Tovar ombordagi haqiqiy miqdorni ko'rsatuvchi `Qty on hand` (qo'ldagi) ustunidan yetkazib berish qaydnomasini kiritganingizda yoki hisob-fakturada `Also acts as delivery note` belgilangan bo'lsa chiqib ketadi.

Ikkalasini ham qilmasangiz, `Qty on hand` (qo'ldagi) hech qachon kamaymaydi. Yetkazib berish qaydnomalarini yuritishni istamasangiz, savdo hisob-fakturalari uchun `Form Defaults` da `Also acts as delivery note` katakchasini belgilang, shunda u har bir yangi hisob-fakturada yoqilgan bo'ladi.
:::

## Yetkazib berish qaydnomasini yaratish

`Delivery Notes` yorlig'ini yoqing. Odatiy yo'l – hisob-fakturadan yoki sotish buyurtmasidan: uni oching va `Copy to` → `New Delivery Note` ni tanlang.

| Maydon | Nima kiritiladi |
|---|---|
| `Delivery date` | Tovar qachon chiqib ketgan |
| `Reference` | Yetkazib berish qaydnomasining raqami |
| `From` | Tovar chiqib ketgan ombor joyi |
| `To` | Mijoz |
| `Order number`, `Invoice number` | Sotish buyurtmasi va savdo hisob-fakturasiga bog'lanishlar |
| `Delivery address` | Mijoz kartasidan olinadi |
| Qatorlar | `Item`, `Description`, `Qty` |

Shakl haqida bilib qo'yish kerak bo'lgan narsalar:

- `Delivery address` faqat mijoz kartasida `Delivery address` ko'rsatilgan bo'lsa to'ldiriladi. Manager uning o'rniga to'lov manzilini qo'ymaydi, shuning uchun maydon bo'sh bo'lsa, manzilni o'zingiz yozing.
- Yetkazib berish qaydnomasi tovarni bitta ombor joyidan oladi. Ikki joydan chiqayotgan tovar uchun ikkita yetkazib berish qaydnomasi kerak.
- Sotish buyurtmasiga bog'lanish tufayli Manager buyurtmaning `Qty reserved` miqdorini bo'shata oladi va uning `Status` holatini aniqlay oladi. `Copy to` bog'lanishlarni siz uchun to'ldiradi. Yetkazib berish qaydnomasini noldan yozsangiz, buyurtma va hisob-fakturani o'zingiz tanlang.
- `Custom title` hujjat nomini o'zgartiradi, masalan, «Qadoqlash varaqasi» ga.
- Mijozdan qaytib kelayotgan tovar: [kredit eslatmasi](/sales/credit-notes/) bilan birga `Qty` manfiy bo'lgan yetkazib berish qaydnomasini kiriting, agar kredit eslatmasida `Also acts as delivery note` belgilanmagan bo'lsa.

## U nima qiladi

Qaydnomadagi har bir inventar buyumi uchun:

- `Qty on hand` (qo'ldagi) kamayadi.
- `Qty to deliver` kamayadi, agar mijozga tovar uchun allaqachon hisob-faktura yozilgan bo'lsa.
- `Qty to invoice` oshadi, agar yozilmagan bo'lsa. Mijozga hisob-faktura yozganingizda u yana kamayadi.

`Qty owned` (egalikdagi) miqdori o'zgarmaydi: egalik huquqi mijozga yetkazib berish bilan emas, hisob-faktura bilan o'tadi. Bu [Manager kuzatadigan miqdorlar](/inventory/quantities/) qo'llanmasida o'zingiz sinab ko'rishingiz mumkin bo'lgan misol bilan tushuntirilgan.

## Nima hali yetkazib berilmaganini ko'rish

- `Customers` yorlig'i, `Qty to deliver` ustuni: buyumlarni ko'rish uchun sonni bosing.
- `Inventory Items` yorlig'i, `Qty to deliver` ustuni: mijozlarni ko'rish uchun sonni bosing.
- `Sales Orders` yorlig'i, `Qty reserved` ustuni: hali hisob-faktura ham yozilmagan, yetkazib ham berilmagan buyurtmalardagi tovarlar.

## Nimaga hali hisob-faktura yozilmaganini ko'rish

Hisob-faktura yozishdan oldin yetkazib bergan tovaringizni unutib qo'yish oson. Manager uni ko'z oldingizda tutadi:

- `Customers` yorlig'i, `Qty to invoice` ustuni: buyumlarni ko'rish uchun sonni bosing.
- `Inventory Items` yorlig'i, `Qty to invoice` ustuni: mijozlarni ko'rish uchun sonni bosing.
