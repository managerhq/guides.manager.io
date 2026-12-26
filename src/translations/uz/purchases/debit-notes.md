---
title: "Debet eslatmalari"
description: "Qaytarilgan tovar, ortiqcha hisoblangan summa yoki chegirma tufayli ta'minotchiga bo'lgan qarzingiz kamayishini qayd eting."
sourceHash: "c7f8e7cf32bd"
---
Debet eslatmasi kredit eslatmasining xaridlar tomonidagi egizagidir. U ta'minotchiga bo'lgan qarzingizni ham, siz qayd etgan xarajat yoki tovar zaxirasini ham kamaytiradi.

Ta'minotchilar sizga yuboradigan hujjatni odatda «kredit eslatmasi» deb ataydi, chunki ularning tomonidan qaraganda u aynan shunday. Manager dasturida siz uni debet eslatmasi sifatida kiritasiz.

Undan quyidagi hollarda foydalaning:

- ta'minotchiga tovar qaytarsangiz,
- ta'minotchi ortiqcha summa hisoblab, keyin uni tuzatsa yoki
- ta'minotchi hisob-faktura berilgandan keyin sizga chegirma qilsa.

`Debit Notes` yorlig'ini yorliqlar ostidagi `Customize` tugmasi orqali yoqing.

## Debet eslatmasini yaratish

Xarid hisob-fakturasidan: `Copy to` → `New Debit Note`. Tegishli bo'lmagan qatorlarni olib tashlang, qolganlarini to'g'rilang.

Yoki `New Debit Note` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Issue date` | Ta'minotchining kredit hujjatidagi sana |
| `Reference` | Ta'minotchi hujjatining raqami |
| `Supplier` | Hujjat kimdan kelgani |
| `Purchase Invoice` | Eslatma tegishli bo'lgan hisob-faktura; yoki `Automatic` qiymatida qoldiring |
| Qatorlar | Hisob-fakturadagi buyumlar yoki hisobvaraqlarning o'zi, bekor qilinayotgan miqdor va narxlar bilan |
| `Also acts as goods receipt` | Qaytarilgan inventar buyumlari uchun: tovar shu debet eslatmasi bilan zaxirangizdan chiqib ketadi |

Musbat sonlar kiriting.

Agar tovar tushumlaridan foydalansangiz va qaytarilgan tovar tovar tushumi bilan qabul qilingan bo'lsa, boshqacha yo'l tutishingiz ham mumkin: `Also acts as goods receipt` katakchasini belgilamay qoldiring va tovarning chiqib ketishini manfiy miqdorli tovar tushumi bilan qayd eting.

Debet eslatmasi o'zingizning hisobingiz uchun. Odatda u ta'minotchiga yuborilmaydi.

## U nima qiladi

100 va unga qo'shimcha 10% soliq uchun debet eslatmasi:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Kreditorlik qarzlar (ta'minotchi) | 110.00 | |
| Xarajat hisobvarag'i yoki Qo'ldagi mol-mulk | | 100.00 |
| To'lanadigan soliq | | 10.00 |

- Hisob-faktura to'lanmagan bo'lsa, uning qoldig'i kamayadi.
- Agar to'lab bo'lgan bo'lsangiz, endi ta'minotchi sizdan qarzdor. Uning holati `Overpaid` bo'ladi. Bu kredit uning keyingi hisob-fakturasiga ishlatiladi.

Agar `Purchase Invoice` maydonida to'langan hisob-fakturani tanlagan bo'lsangiz, kredit o'sha hisob-fakturada qoladi va hisob-fakturaning o'zi `Overpaid` holatini ko'rsatadi. Kredit keyingi hisob-fakturaga o'tishini istasangiz, maydonni `Automatic` qiymatida qoldiring. Qarang: [Xarid hisob-fakturalari](/purchases/purchase-invoices/).

::: note Xarid hisob-faktura bilan qilinmagan bo'lsa
Debet eslatmasi `Accounts payable` hisobvarag'ini kamaytiradi. Agar oddiy to'lov bilan xarid qilgan bo'lsangiz, `Accounts payable` orqali hech narsa o'tmagan, shuning uchun debet eslatmasidan foydalanmang. Pul qaytib kelganda, xarid qayd etilgan o'sha xarajat hisobvarag'iga yoki buyumga kirim kvitansiyasini qayd eting.
:::

## Pulni qaytarib olish

Agar ta'minotchi kredit qoldirish o'rniga pulni qaytarsa:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, so'ng ta'minotchini tanlang.
3. Qator: `Accounts payable` → ta'minotchi. Summa: qaytarilgan pul.
