---
title: "Operatsiyalardagi soliq"
description: "Qatorga soliq kodini qo'yish, soliqni o'z ichiga olgan va soliqsiz summalar hamda belgilash katakchasi turli hujjatlarda qanday farq qilishi."
sourceHash: "faf4d62d41a2"
---
Kamida bitta [soliq kodingiz](/tax/tax-codes/) bo'lgach, operatsiyalaringiz qatorlarida `Tax Code` ustuni paydo bo'ladi. Qatorda kodni tanlang, shunda Manager shu qator uchun soliqni hisoblaydi.

## Soliq bilanmi yoki soliqsizmi

Narx soliq qo'shilgunga **qadar** («100 va unga qo'shimcha soliq») yoki soliq **bilan birga** («soliq bilan 110») ko'rsatilishi mumkin. Qaysi turdagi sonni kiritayotganingizni Manager'ga o'zingiz bildirasiz.

<div data-widget="tax"></div>

10% stavkada 110 summa uchun hisob-kitob:

| Siz kiritasiz | Ma'nosi | Soliq | Soliqsiz summa | Jami |
|---|---|--:|--:|--:|
| 110, soliqsiz | Soliq qo'shilgunga qadar 110 | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, soliq bilan | Soliq bilan birga 110 | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Soliq har bir qatorda hisoblanadi va yaxlitlanadi.

## Belgilash katakchasi turli hujjatlarda turlicha

Ko'pchilik shu yerda adashadi.

| Hujjat | Summalar qanday qabul qilinadi | O'zgartirish uchun nimani belgilash kerak |
|---|---|---|
| Sotish takliflari, buyurtmalari va hisob-fakturalari; kredit eslatmalari | **Soliqsiz** | `Amounts are tax inclusive` |
| Xarid takliflari, buyurtmalari va hisob-fakturalari; debet eslatmalari | **Soliqsiz** | `Amounts are tax inclusive` |
| Xarajat da'volari | **Soliqsiz** | `Amounts are tax inclusive` |
| Kirim kvitansiyalari va to'lovlar | **Soliq bilan** | `Amounts are tax exclusive` |
| Jurnal qaydlari | Har doim **soliq bilan** | – |

Mantig'i shunday: hisob-faktura odatda soliqsiz narxlardan tuziladi. Kirim kvitansiyasi yoki to'lov esa bankda haqiqatda harakatlangan, soliqni o'z ichiga olgan summadan boshlanadi.

Agar doim bir xil usulda ishlasangiz, belgilash katakchasini shu yorliqdagi `Form Defaults` orqali o'rnatib qo'ying.

::: warning Buyum narxlari qayta hisoblanmaydi
Inventar buyumida yoki inventarga kirmaydigan buyumda saqlangan sotish narxi yoki xarid narxi qanday bo'lsa, shunday to'ldiriladi. Belgilash katakchasini belgilash yoki tozalash uni qayta hisoblamaydi. Buyum narxlaringiz soliqni o'z ichiga oladimi-yo'qmi, shuni hal qiling va belgilash katakchasini shunga moslab o'rnating.
:::

## Hisobvaraqlarga nima o'tkaziladi

Soliqsiz summa qatordagi hisobvaraqqa tushadi. Soliq esa soliq kodining hisobvarag'iga, odatda `Tax payable` hisobvarag'iga tushadi.

100 va unga qo'shimcha 10% soliq bilan sotuv:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Debitorlik qarzlar | 110.00 | |
| Sotish | | 100.00 |
| To'lanadigan soliq | | 10.00 |

100 va unga qo'shimcha 10% soliq bilan xarid:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Ta'mirlash | 100.00 | |
| To'lanadigan soliq | 10.00 | |
| Kreditorlik qarzlar | | 110.00 |

Ikkalasidan keyin `Tax payable` qoldig'i nolga teng: 10 undirdingiz va 10 to'ladingiz.

## Soliq kodi qo'yilmasligi kerak bo'lgan qatorlar

- **Hisob-fakturani to'lash.** `Accounts receivable` yoki `Accounts payable` hisobvarag'iga yozilgan kirim kvitansiyasi yoki to'lov qatorida soliq kodi bo'lmaydi. Soliq hisob-fakturaning o'zida hisobga olingan.
- **Sotuv ham, xarid ham bo'lmagan pul:** o'tkazmalar, qarzlar, mulkdorning puli, ish haqi.
- **Soliq organiga to'lov.** Bu `Tax payable` hisobvarag'iga soliq kodisiz yoziladigan to'lovdir.
- **Soliqni hisobga olib bo'lmaydigan xaridlar.** To'liq summani soliq kodisiz kiriting, shunda soliq tannarxning bir qismiga aylanadi.

## Qisman shaxsiy xarajatlar

Xaridning bir qismi mulkdorning shaxsiy ehtiyoji uchun bo'lsa, shu qismga to'g'ri keladigan soliqni odatda hisobga olib bo'lmaydi. Xaridni ikki qatorga bo'ling: biznesga tegishli ulush soliq kodi bilan, shaxsiy ulush esa solig'i bilan birga, soliq kodisiz va mulkdor hisobiga yoziladi.

::: example 10% soliq bilan birga 110 lik yoqilg'i, yarmi shaxsiy
Summalar soliqni o'z ichiga oladigan to'lovda kiritiladi:

| Qator | Hisobvaraq | Summa | Soliq kodi |
|---|---|--:|---|
| Biznes ulushi | Avto ulov xarajatlari | 55.00 | GST 10% |
| Shaxsiy ulush | Mulkdorning kapital hisobvarag'i (Manager'da «Asosiy hisob»), shaxsiy ehtiyojlar uchun olingan mablag' sifatida | 55.00 | Yo'q |

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Avto ulov xarajatlari | 50.00 | |
| To'lanadigan soliq | 5.00 | |
| Asosiy hisob (mulkdor) | 55.00 | |
| Naqd pul va uning ekvivalenti | | 110.00 |

10 soliqdan faqat 5 hisobga olinadi va soliq hisobotlari 50 lik xaridni ko'rsatadi.
:::

Xuddi shunday bo'lishni xarid hisob-fakturasida yoki xarajat da'vosida ham qo'llash mumkin. Qancha ulushga ruxsat etilishini buxgalteringizdan so'rang.

## Jurnal qaydlaridagi soliq

Agar jurnal qaydining qatori soliq hisobotlarida ko'rinishi kerak bo'lsa, unga soliq kodi qo'ying. Summa soliqni o'z ichiga olgan deb qabul qilinadi va Manager soliqni ajratib chiqaradi. Bu sotuv yoki xarid hisoblanishini `For tax purposes, this is` maydonida ko'rsating.

## Bitta hujjatda aralash stavkalar

Har bir qatorning o'z soliq kodi bor, shuning uchun bitta hisob-fakturada standart, pasaytirilgan va nol stavkali qatorlar aralash kelishi mumkin.

## Chop etilgan hujjatlardagi soliq ustuni

Har bir qator uchun soliqni chop etish uchun hujjatda `Show tax amount column` belgisini qo'ying. Har bir soliq kodi bo'yicha jamlar pastda chop etiladi.

## Kassa usulidagi soliq

Agar soliqni hisob-faktura yozganingizda emas, to'lov olganingizda hisobotda ko'rsatsangiz, baribir hamma narsani xuddi shunday kiritasiz. Soliq hisobotlarida `Accounting method` maydonida `Cash basis` variantini tanlang. [Soliq hisobotlari](/tax/tax-reports/) bo'limiga qarang.
