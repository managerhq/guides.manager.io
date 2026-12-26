---
title: "Kredit eslatmalari va pulni qaytarish"
description: "Qaytarilgan tovarlar, xatolar yoki chegirmalar uchun mijozning qarzini kamaytiring va pulni qaytarib bering."
sourceHash: "d6652e82c708"
---
Kredit eslatmasi – hisob-fakturaning aksi. U mijozning sizga qarzini kamaytiradi va daromadingizni ham xuddi shu summaga kamaytiradi. Undan quyidagi hollarda foydalaning:

- mijoz tovarni qaytarganda,
- ortiqcha haq hisoblaganingizda,
- hisob-faktura yozilgandan keyin chegirma berishga kelishganingizda yoki
- hisob-faktura berilmasligi kerak bo'lgan-u, mijoz uni allaqachon olganda.

Yorliqlar ostidagi `Customize` tugmasi orqali `Credit Notes` yorlig'ini yoqing.

## Kredit eslatmasini yaratish

Eng tez yo'l – hisob-fakturaning o'zidan: uni oching, `Copy to` → `New Credit Note`. Manager mijoz va qatorlarni ko'chiradi hamda kredit eslatmasini hisob-fakturaga bog'laydi. Kreditlanmaydigan qatorlarni olib tashlang va miqdor yoki narxlarni to'g'rilang.

Yoki `Credit Notes` yorlig'ida `New Credit Note` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Issue date` | Kredit sanasi |
| `Reference` | Kredit eslatmasining raqami |
| `Customer` | Kimga kredit berilmoqda |
| `Sales Invoice` | U tegishli bo'lgan hisob-faktura. Manager kreditni mijozning eng eski hisob-fakturalariga o'zi qo'llashi uchun `Automatic` holida qoldiring |
| Qatorlar | Nima kreditlanmoqda: hisob-fakturadagi bilan bir xil buyum yoki hisobvaraq, miqdor va narx |
| `Amounts are tax inclusive` | Hisob-fakturadagidek |
| `Also acts as delivery note` | Qaytarilgan inventar buyumlari uchun: tovar shu kredit eslatmasi bilan omborga qaytadi |

Miqdor va summalarni musbat son sifatida kiriting. Kredit eslatmasining o'zi allaqachon «minus» degani.

::: tip Hech narsa qaytarilmaydigan narx pasaytirish
Agar inventar buyumi narxidan chegirma berayotgan bo'lsangiz va tovar mijozda qolsa, o'sha qatorda `Qty` maydonini bo'sh qoldiring va chegirma summasini `Unit price` maydoniga kiriting. Miqdor ko'rsatilmasa, kredit eslatmasi daromadni kamaytiradi, ombor qoldig'iga esa tegmaydi.
:::

Agar yetkazib berish qaydnomalaridan foydalansangiz va `Also acts as delivery note` katakchasini belgilamasangiz, qaytib kelgan tovarni `Qty` manfiy bo'lgan [yetkazib berish qaydnomasi](/sales/delivery-notes/) bilan qayd eting.

## U nima qiladi

200 va unga qo'shimcha 10% soliq bo'lgan kredit eslatmasi:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Sotish | 200.00 | |
| To'lanadigan soliq | 20.00 | |
| Debitorlik qarzlar (mijoz) | | 220.00 |

- Agar hisob-faktura to'lanmagan bo'lsa, uning to'lanadigan qoldig'i 220 ga kamayadi.
- Agar hisob-faktura allaqachon to'langan bo'lsa, endi mijozning hisobida 220 lik kredit bor. Uning holati `Overpaid` bo'ladi.

Inventar buyumlarida qaytarilgan tovar `Inventory on hand` hisobvarag'iga qaytadi va sotilgan tovarlar tannarxi storno qilinadi.

## Pulni qaytarib berish

Agar mijozda kredit bo'lsa va u uni keyingi safarga qoldirmay, pulini qaytarib olmoqchi bo'lsa, to'lovni qayd eting:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, so'ng mijozni tanlang.
3. Qator: `Account` maydonida `Accounts receivable`, so'ng mijoz. Summa: qaytariladigan pul.
4. `Create`.

Mijozning qoldig'i nolga qaytadi. Summani musbat son sifatida kiriting. Agar qaytarilayotgan pul bitta hisob-fakturaga tegishli bo'lsa, uni `Invoice` maydonida tanlang; aks holda `Automatic` holida qoldiring.

::: warning To'lov faqat pulni ko'chiradi
`Accounts receivable` ga yozilgan qaytarish to'lovi daromadingizni ham, soliqni ham kamaytirmaydi, tovarni ham omborga qaytarmaydi. Buni kredit eslatmasi qiladi. Agar mijozga tovar qaytarilgani yoki ortiqcha haq hisoblangani sababli pul qaytarilishi kerak bo'lsa, avval kredit eslatmasini bering, keyin u hosil qilgan kreditni to'lab bering.
:::

## Naqd savdo bo'yicha pulni qaytarish

Hisob-fakturasiz, kvitansiya bilan qayd etilgan savdo hech qachon `Accounts receivable` orqali o'tmagan, shuning uchun kredit eslatmasi kamaytiradigan narsa yo'q. Savdoni u qanday qayd etilgan bo'lsa, shunday bekor qiling: kvitansiya bilan, manfiy sonlar yordamida.

1. Dastlabki kvitansiyani oching va `Clone` tugmasini bosing yoki `New Receipt` ni boshlang.
2. Puli qaytarilayotgan har bir narsa uchun bittadan qator qoldiring; ularda `Item` yoki `Account` ham, `Tax Code` ham savdodagi bilan bir xil bo'lsin.
3. Qaytib kelayotgan tovar uchun `Qty` ni manfiy qiling. Agar `Qty` ustuni bo'lmasa, `Column` → `Qty` katakchasini belgilang. Hech narsa qaytarilmaydigan chegirma uchun `Qty` ni bo'sh qoldiring va summani manfiy son sifatida kiriting.
4. `Create`. Kvitansiyaning jami summasi manfiy: pul bank hisobvarag'idan chiqib ketadi, daromad va soliq esa kamayadi.

::: warning Buyumlar savdosi bo'yicha pulni to'lov bilan qaytarmang
To'lovda inventar buyumi uni sotib olayotganingizni bildiradi. Shu tarzda kiritilgan qaytarish xarid deb hisoblanadi: u savdoni ham, uning tannarxini ham bekor qilmaydi va buyumning o'rtacha tannarxini o'zgartiradi. Manfiy miqdorli kvitansiya esa teskari savdo deb hisoblanadi. Tovar `Inventory on hand` hisobvarag'iga qaytadi va sotilgan tovarlar tannarxi qaytarib olinadi.
:::

Agar naqd xaridor mijoz sifatida ham kiritilgan bo'lsa va pulni qaytarib olishdan ko'ra hisobida kredit qolishini afzal ko'rsa, buning o'rniga kredit eslatmasi berishingiz mumkin.

## Qaysi birini qo'llash kerak

| Vaziyat | Nima qilish kerak |
|---|---|
| Hisob-fakturada xato bor va u hali jo'natilmagan | Hisob-fakturani tahrirlang |
| Hisob-faktura jo'natilgan va uning bir qismini bekor qilish kerak | Shu qism uchun kredit eslatmasi |
| Hisob-faktura jo'natilgan va u butunlay noto'g'ri | To'liq summaga kredit eslatmasi, so'ng yangi to'g'ri hisob-faktura |
| Hisob-fakturasiz naqd savdo bo'yicha pul qaytarilmoqda | Manfiy kvitansiya. [Naqd savdo bo'yicha pulni qaytarish](#refunding-a-cash-sale) bo'limiga qarang |
| Mijoz adashib ortiqcha to'lagan | Kredit eslatmasi kerak emas. Ortiqcha to'lovning o'zi allaqachon kredit. Uni to'lov bilan qaytaring yoki keyingi hisob-fakturaga qoldiring |
| Mijoz hech qachon to'lamaydi | Soliq qoidalaringiz soliqni qaytarib olishga ruxsat bersa, kredit eslatmasi; aks holda umidsiz qarz bo'yicha [jurnal qaydi](/accountants/journal-entries/) |
