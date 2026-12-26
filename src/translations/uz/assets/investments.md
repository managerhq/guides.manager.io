---
title: "Investitsiyalar"
description: "Biznesga tegishli aksiyalar va boshqa qimmatli qog'ozlarni qayd eting va ularni bozor qiymatida ko'rsating."
sourceHash: "7a347889c95d"
---
`Investments` yorlig'i biznesga tegishli qimmatli qog'ozlar uchun: aksiyalar, fondlardagi paylar, obligatsiyalar. Manager har birining miqdorini kuzatib boradi va ularni buxgalteriya balansida bozor qiymati bo'yicha ko'rsatadi.

U muddatli depozitlar yoki jamg'arma hisobvaraqlari uchun emas, chunki ular [bank hisobvaraqlari](/banking/bank-accounts/) hisoblanadi; biznesning o'z uskunalari uchun ham emas, chunki u [asosiy vosita](/assets/fixed-assets/) hisoblanadi.

## Sozlash

1. `Investments` yorlig'ini yorliqlar ostidagi `Customize` tugmasi orqali yoqing.
2. `New Investment` tugmasini bosing. `Name` maydonini va, xohlasangiz, `Code` maydonini to'ldiring, masalan birjadagi tiker belgisi bilan.

Ikkita hisobvaraq paydo bo'ladi: `Investments` (aktiv) va `Investment gains (losses)` (daromad).

## Sotib olish

To'lov qayd eting.

1. Miqdor ustunini yoqing: `Column` → `Qty` ni belgilang.
2. Qatorda `Investments` hisobvarag'ini, so'ng investitsiyani tanlang.
3. Sotib olingan miqdorni `Qty` maydoniga, so'ng narxni kiriting.

## Sotish

Xuddi shu tarzda kirim kvitansiyasini qayd eting: `Investments` hisobvarag'i, investitsiya, `Qty` maydonida sotilgan miqdor va narx. Miqdorni musbat son sifatida kiriting. To'lov sizdagi birliklar sonini oshiradi, kirim kvitansiyasi esa kamaytiradi.

## Broker haqi va boshqa yig'imlar

Sotuvdagi yig'im siz oladigan pulni kamaytiradi. Uni kirim kvitansiyasiga ikkinchi qator sifatida, «Broker haqi» kabi xarajat hisobvarag'iga, **manfiy** summa bilan qo'shing.

::: example
Siz 10 ta aksiyani 75.00 dan sotasiz va broker 15.00 ni o'zida olib qoladi. Kirim kvitansiyasida `Investments` hisobvarag'iga 75.00 dan 10 ta aksiya qatori va «Broker haqi» hisobvarag'iga −15.00 lik qator bo'ladi. Jami 735.00 bank hisobvarag'ingizga tushadigan summadir.
:::

Xariddagi yig'im to'lovda ikkinchi, musbat qator bo'ladi. U xarajat hisobvarag'iga yoziladimi yoki `Investments` → investitsiyaga yozilib, investitsiya tannarxiga qo'shiladimi, bu soliq va buxgalteriya qoidalaringizga bog'liq. Buxgalteringizdan so'rang.

## Bozor narxlari

`Settings` yorlig'i → `Investment Market Prices` bo'limiga o'ting va `New Investment Market Price` tugmasini bosing. `Date` maydonida sanani, `Investment` maydonida investitsiyani va bir birlik narxini kiriting. Agar narx xorijiy valyutada ko'rsatilgan bo'lsa, valyutani tanlang.

Baholashni yangilamoqchi bo'lgan har safar narx qo'shing: masalan, har oy oxirida yoki yil oxirida.

## Investitsiyalar qanday baholanadi

Buxgalteriya balansi har bir investitsiyani **miqdor × hisobot sanasidagi yoki undan oldingi eng so'nggi bozor narxi** bo'yicha ko'rsatadi.

Shu qiymat bilan siz to'lagan summa orasidagi farq foyda va zarar hisobotidagi `Investment gains (losses)` hisobvarag'iga o'tadi. Xorijiy valyutalardagi kabi, Manager buni har safar hisobot tuzilganda hisoblab chiqadi. Siz hech qachon qayta baholash yozuvini kiritmaysiz.

`Investments` yorlig'i har biri uchun `Qty`, `Market price` va `Market value` ustunlarini ko'rsatadi.

::: example
Siz 100 ta aksiyani 20.00 dan sotib olasiz: tannarxi 2,000. Yil oxirida bozor narxi 23.00.

- Buxgalteriya balansi: `Investments` 2,300.
- Foyda va zarar: `Investment gains (losses)` 300.

Keyingi yili 100 tasining hammasini 22.00 dan sotib, 2,200 olasiz. O'sha yil 100 zarar ko'rsatadi. Ikki yil davomidagi daromad 200 bo'ladi, bu esa haqiqatda topgan pulingizdir.
:::

`Reports` → `Realized investment gains (losses)` hisoboti daromadning haqiqiy sotuvlardan kelgan qismini ko'rsatadi.

Investitsiya uchun hisobot sanasida yoki undan oldingi sana bilan bozor narxi kiritilmaguncha, u siz to'lagan summa bo'yicha hisobda turadi.

## Dividendlar va foizlar

«Dividend daromadi» kabi daromad hisobvarag'iga kirim kvitansiyasini qayd eting. U investitsiyaning miqdorini ham, qiymatini ham o'zgartirmaydi.
