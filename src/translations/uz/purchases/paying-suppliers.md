---
title: "Ta'minotchilarga to'lash"
description: "Ta'minotchi hisob-fakturalari bo'yicha to'lovlarni, qisman to'lovlarni, oldindan to'lovlarni va o'zaro hisob-kitobni qayd eting."
sourceHash: "f6985db32757"
---
Ta'minotchining hisob-fakturasini to'laganingizda, to'lovni `Accounts payable` hisobvarag'iga qayd etasiz. Xarajat xarid hisob-fakturasini kiritganingizda hisobga olingan, shuning uchun to'lov yana xarajat hisobvarag'iga yozilmasligi kerak.

## Tez usul

1. Xarid hisob-fakturasini `View` tugmasi bilan oching.
2. `Copy to` → `New Payment` ni bosing.
3. Manager ta'minotchini, hisobvaraqni, hisob-fakturani va to'lanadigan qoldiqni o'zi to'ldiradi. `Date` maydonida sanani belgilang va `Paid from` maydonida hisobni tanlang.
4. `Create` tugmasini bosing.

## Uzun usul

Yangi to'lovda:

1. `Payee`: `Supplier`, so'ng ta'minotchini tanlang.
2. Qatorda, `Account`: `Accounts payable`. So'ng `Supplier` va `Invoice` ni tanlang yoki hisob-fakturani `Automatic` qiymatida qoldiring.
3. Summani kiriting.

## U nima qiladi

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Kreditorlik qarzlar (ta'minotchi) | 550.00 | |
| Naqd pul va uning ekvivalenti (bank hisobvarag'i) | | 550.00 |

## Bitta to'lovda bir nechta hisob-faktura

Har bir hisob-faktura uchun alohida qator qo'shing yoki `Invoice` maydoni `Automatic` qiymatida turgan bitta qatordan foydalaning. Avtomatik taqsimlash mijozlardagi kabi ishlaydi: pul ta'minotchining to'lanmagan hisob-fakturalariga to'lov muddati tartibida yo'naltiriladi. Qoida va o'zingiz sinab ko'rishingiz mumkin bo'lgan misol uchun qarang: [To'lovni qabul qilish](/sales/getting-paid/).

Bitta ta'minotchiga bo'lgan butun qarzingizni har bir hisob-fakturani ko'rsatgan holda to'lash uchun: `Reports` → `Supplier Statements (Unpaid Invoices)` ni oching, ta'minotchining hisobotini ko'ring va `Copy to` → `New Payment` ni bosing. To'lovda har bir to'lanmagan hisob-faktura uchun bittadan qator bo'ladi. To'lamayotgan qatorlaringizni olib tashlang, `Paid from` maydonida hisobni tanlang va `Create` tugmasini bosing.

## Qisman to'lovlar

Qancha to'lagan bo'lsangiz, shuni kiriting. Qolgan qismi hisob-fakturaning `Balance due` ustunida saqlanadi.

## Oldindan to'lash

Ba'zi ta'minotchilar tovarni yetkazishdan oldin avans so'raydi.

1. Hisob-fakturani ko'rsatmasdan, `Accounts payable` → ta'minotchiga to'lov qayd eting.
2. Ta'minotchining holati `Overpaid` bo'ladi: u sizga tovar yoki pul qarzdor.
3. Uning hisob-fakturasi kelib, siz uni kiritganingizda, avans hisob-fakturaga avtomatik hisobga olinadi.

Avans bo'yicha:

- Avans tovar zaxirasi uchun bo'lsa ham, `Item` maydonida hech narsa tanlamang. Hali hech narsa sotib olinmagan. Tovarni xarid hisob-fakturasi qayd etadi.
- `Tax Code` maydonini bo'sh qoldiring; soliq qoidalaringiz avansning o'zini soliqqa tortiladigan deb hisoblasa, bundan mustasno. Ishonchingiz komil bo'lmasa, buxgalteringizdan so'rang.

Mehmonxonaga beriladigan avans, kommunal xizmat ko'rsatuvchiga oldindan to'lov yoki ijarachining ijaraga beruvchiga to'laydigan garov puli ham xuddi shunday qayd etiladi, faqat ta'minotchi keyinroq sizga hisob-faktura berishi shart. Avans faqat xarid hisob-fakturasi bilan ishlatiladi. Xarajat hisobvarag'iga qilingan oddiy to'lov uni o'z joyida qoldiradi.

## Erta to'lov uchun chegirmalar

Ta'minotchi 10 kun ichida to'lasangiz, 5% chegirma taklif qiladi. Siz bundan foydalanasiz. Chegirma narxning kamayishidir va buni Manager dasturiga bildirish kerak, aks holda hisob-fakturaning 5 foizi to'lanmagan bo'lib qoladi.

300.00 va unga qo'shimcha 10% soliqli hisob 330.00 bo'ladi. Siz 313.50 to'laysiz. Chegirma 16.50.

**Debet eslatmasi bilan.** Ta'minotchi uchun [debet eslatmasi](/purchases/debit-notes/) kiriting va `Purchase Invoice` maydonida hisob-fakturani tanlang:

- Qator: hisob-fakturadagi xarajat hisobvarag'ining o'zi yoki, qancha tejayotganingizni ko'rmoqchi bo'lsangiz, «Olingan chegirmalar» kabi alohida hisobvaraq. `Unit price` 16.50, o'sha `Tax Code` va `Amounts are tax inclusive` belgilangan.

Hisob-fakturaning qoldig'i 313.50 ga tushadi. Shuni to'lang.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Kreditorlik qarzlar (ta'minotchi) | 16.50 | |
| Xarajat hisobvarag'i | | 15.00 |
| To'lanadigan soliq | | 1.50 |

**Debet eslatmasisiz.** Chegirmani to'lovning o'ziga, manfiy summali ikkinchi qator sifatida kiriting:

| Qator | Hisobvaraq | Soliq kodi | Summa |
|---|---|---|--:|
| 1 | `Accounts payable` → ta'minotchi → hisob-faktura | | 330.00 |
| 2 | Xarajat hisobvarag'i | 10% | −16.50 |

To'lov jami 313.50 bo'ladi, hisob-faktura to'liq to'lanadi, provodkalar esa bir xil.

Agar hisob-fakturada turli soliq stavkali qatorlar bo'lsa, har bir stavka uchun bittadan chegirma qatoridan foydalaning.

::: warning Chegirma soliqni kamaytiradimi?
Ko'p joylarda erta to'lov uchun chegirma narxni pasaytiradi, shu sababli, yuqoridagidek, hisobga olishingiz mumkin bo'lgan soliqni ham kamaytiradi. Ba'zi joylarda esa kamaytirmaydi. U holda chegirma qatorida soliq kodini ko'rsatmang. Mahalliy qoidani tekshiring.
:::

## Ta'minotchi sizga kredit beradi

Agar ta'minotchi qarzingizni kamaytirsa, [debet eslatmasi](/purchases/debit-notes/) kiriting. Agar pulni qaytarib yuborsa, ta'minotchidan `Accounts payable` hisobvarag'iga kirim kvitansiyasini qayd eting.

## Mijoz qoldig'i bilan o'zaro hisob-kitob

Bir tomon ham mijoz, ham ta'minotchi bo'lsa va ikki qoldiqni o'zaro qoplashga kelishsangiz, jurnal qaydidan foydalaning:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Kreditorlik qarzlar → ta'minotchi | 300.00 | |
| Debitorlik qarzlar → mijoz | | 300.00 |

## Nimani to'lashni rejalashtirish

`Reports` → `Aged Payables` hisoboti to'lanmagan hisob-fakturalarni muddati bo'yicha ko'rsatadi. `Purchase Invoices` yorlig'ida `Due date` yoki `Days overdue` ustuni bo'yicha saralang.

## Bank importi orqali keladigan to'lovlar

Agar onlayn bank orqali to'lab, ko'chirmani import qilsangiz, to'lov toifalanmagan holda keladi. Uni `Accounts payable` → ta'minotchiga toifalang. Muntazam to'laydigan ta'minotchilaringiz uchun buni [bank qoidasi](/banking/bank-rules/) bajarishi mumkin.
