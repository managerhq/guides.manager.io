---
title: "Har bir operatsiya qanday provodkalar beradi"
description: "Ma'lumotnoma: Manager har bir turdagi hujjatdan hosil qiladigan debet va kreditlar, jumladan soliq, inventar va chet el valyutasi ta'siri."
sourceHash: "68c539744401"
---
Manager hujjatlarni saqlaydi va bosh kitobni ular asosida hosil qiladi. Bu sahifada har bir hujjat qanday provodkalar berishi sanab o'tilgan. Undan hujjatning ta'sirini oldindan bilish, biror raqamni tushuntirish uchun yoki [API](/admin/api/) orqali hujjat yaratadigan dastur yozayotganda foydalaning.

Shartli belgilar:

- **Dt** debetni, **Kt** kreditni bildiradi.
- Boshqacha aytilmagan bo'lsa, provodkalar hujjat sanasi bilan yoziladi.
- «Qator hisobvarag'i» qatorda tanlangan hisobvaraqni yoki qatordagi buyumdan kelib chiqadigan hisobvaraqni bildiradi.
- Nazorat hisobvaraqlariga provodka doim ularning subhisobvarag'i bilan birga yoziladi: mijoz, ta'minotchi, xodim, aktiv va hokazo.
- Summalar hujjatdagi valyuta kursi bo'yicha asosiy valyutaga o'tkaziladi.

## Hech qanday provodka bermaydigan hujjatlar

Ular niyatlarni yoki jismoniy harakatlarni qayd etadi. Hisobvaraq qoldig'iga hech qachon ta'sir qilmaydi.

| Hujjat | Ta'siri |
|---|---|
| Sotish taklifi, xarid taklifi | Yo'q |
| Sotish buyurtmasi | `Qty reserved` |
| Xarid buyurtmasi | `Qty on order` |
| Yetkazib berish qaydnomasi | `Qty on hand` (qo'ldagi) kamayadi. `Qty to deliver` kamayadi yoki tovarga hali hisob-faktura yozilmagan bo'lsa, `Qty to invoice` ko'payadi |
| Tovar tushumi | `Qty on hand` (qo'ldagi) ko'payadi. `Qty to receive` kamayadi yoki tovarga hali hisob-faktura yozilmagan bo'lsa, `Qty awaiting invoice` ko'payadi |
| Inventarni ko'chirish | `Qty on hand` (qo'ldagi) joylar o'rtasida ko'chadi |

[Manager kuzatadigan miqdorlar](/inventory/quantities/) qo'llanmasiga qarang.

## Bank va naqd pul

### Kirim kvitansiyasi

| | Hisobvaraq |
|---|---|
| Dt | Bank yoki naqd pul hisobvarag'i (`Cash & cash equivalents` tarkibida), jami summaga |
| Kt | Qator hisobvarag'i, har bir qatorning sof summasiga |
| Kt | Soliq kodining hisobvarag'i (odatda `Tax payable`), har bir qatordagi soliqqa |

Qo'shimcha ta'sirlar:

- Inventar buyumi bor qator naqd sotuvdir: u «Savdo hisob-fakturasi» bo'limida ko'rsatilgan sotish tannarxi provodkalari juftligini ham beradi hamda `Qty on hand` (qo'ldagi) va `Qty owned` (egalikdagi) miqdorlarini kamaytiradi.
- Hisobvarag'i yo'q qator `Suspense` hisobvarag'iga yoziladi.
- `Fixed total` belgilanganda jami summa bilan qatorlar o'rtasidagi har qanday farq `Suspense` hisobvarag'iga yoziladi.

### To'lov

| | Hisobvaraq |
|---|---|
| Dt | Qator hisobvarag'i, har bir qatorning sof summasiga |
| Dt | Soliq kodining hisobvarag'i, har bir qatordagi soliqqa |
| Kt | Bank yoki naqd pul hisobvarag'i, jami summaga |

Inventar buyumi bor qator `Inventory on hand` hisobvarag'ini debetlaydi hamda `Qty on hand` (qo'ldagi) va `Qty owned` (egalikdagi) miqdorlarini oshiradi.

### Hisob ichi pul o'tkazmasi

| | Hisobvaraq |
|---|---|
| Dt | Pul kelib tushgan bank hisobvarag'i |
| Kt | Pul to'langan bank hisobvarag'i |

Provodkalar ikkala bank hisobvarag'iga to'g'ridan-to'g'ri yoziladi. `Inter Account Transfers` hisobvarag'i faqat o'tkazma har biri shu hisobvaraqqa yozilgan alohida to'lov va kirim kvitansiyasi sifatida qayd etilganda ishlatiladi: [Hisoblararo o'tkazmalar](/banking/transfers/) qo'llanmasiga qarang.

### Bank solishtiruvi

Hech qanday provodka bermaydi. U ko'chirma qoldig'ini bankdan o'tgan operatsiyalar bilan solishtiradi.

## Sotuv

### Savdo hisob-fakturasi

| | Hisobvaraq |
|---|---|
| Dt | `Accounts receivable` (mijoz, shu hisob-faktura), jami summaga |
| Kt | Qator hisobvarag'i, har bir qatorning sof summasiga. Inventar buyumi uchun: `Inventory - sales` yoki buyumning maxsus daromad hisobvarag'i |
| Kt | Soliq kodining hisobvarag'i, soliqqa |

Inventar buyumi bor har bir qator uchun qo'shimcha ravishda:

| | Hisobvaraq | Summa |
|---|---|---|
| Dt | `Inventory - cost` yoki buyumning maxsus xarajat hisobvarag'i | Miqdor × buyumning hisob-faktura sanasidagi birlik tannarxi |
| Kt | `Inventory on hand` | Xuddi shu summa |

Parametrlar:

| Parametr | Provodka |
|---|---|
| `Rounding` | Yaxlitlash farqi `Rounding expense` hisobvarag'iga |
| `Withholding tax` | Dt `Withholding tax receivable` (mijoz), Kt `Accounts receivable`, ushlab qolingan summaga |

Miqdorlar: `Qty owned` (egalikdagi) kamayadi. `Qty to deliver` ko'payadi yoki `Also acts as delivery note` belgilangan bo'lsa, `Qty on hand` (qo'ldagi) kamayadi. Agar tovar hisob-fakturadan oldin yetkazib berilgan bo'lsa, `Qty to invoice` kamayadi, `Qty to deliver` esa o'zgarmaydi.

### Kredit eslatmasi

Savdo hisob-fakturasining teskarisi.

| | Hisobvaraq |
|---|---|
| Dt | Qator hisobvarag'i, sof summa |
| Dt | Soliq kodining hisobvarag'i, soliq |
| Kt | `Accounts receivable` (mijoz; tanlangan hisob-faktura yoki avtomatik moslashtirilgani) |

Inventar buyumlari uchun: Dt `Inventory on hand`, Kt `Inventory - cost`, kredit eslatmasi sanasidagi birlik tannarxi bo'yicha.

### Kechikkan to'lov uchun jarima

| | Hisobvaraq |
|---|---|
| Dt | `Accounts receivable` (mijoz, hisob-faktura) |
| Kt | `Late payment fees` |

### Mijozga hisoblanadigan vaqt

| Qachon | Dt | Kt |
|---|---|---|
| Kiritilganda | `Billable time` (mijoz) | `Billable time - movement` |
| Hisob-faktura yozilganda, hisob-faktura sanasida | `Billable time - movement` | `Billable time` (mijoz) |
| | (hisob-faktura qatori esa `Billable time - invoiced` hisobvarag'ini kreditlaydi) | |
| Hisobdan chiqarilganda, hisobdan chiqarish sanasida | `Billable time - movement` | `Billable time` (mijoz) |

### Ushlab qolingan soliq kvitansiyasi

| | Hisobvaraq |
|---|---|
| Dt | `Withholding tax` |
| Kt | `Withholding tax receivable` (mijoz) |

## Xaridlar

### Xarid hisob-fakturasi

| | Hisobvaraq |
|---|---|
| Dt | Qator hisobvarag'i, sof summa. Inventar buyumi uchun: `Inventory on hand` |
| Dt | Soliq kodining hisobvarag'i, soliq |
| Kt | `Accounts payable` (ta'minotchi, shu hisob-faktura), jami summaga |

Parametrlar:

| Parametr | Provodka |
|---|---|
| `Freight-in` | Yuk tashish summasi inventar qatorlariga ularning qiymatiga mutanosib ravishda qo'shiladi |
| `Withholding tax` | Dt `Accounts payable`, Kt `Withholding tax payable` (ta'minotchi) |

Miqdorlar: `Qty owned` (egalikdagi) ko'payadi. `Qty to receive` ko'payadi yoki `Also acts as goods receipt` belgilangan bo'lsa, `Qty on hand` (qo'ldagi) ko'payadi. Agar tovar hisob-fakturadan oldin qabul qilingan bo'lsa, `Qty awaiting invoice` kamayadi, `Qty to receive` esa o'zgarmaydi.

### Debet eslatmasi

Xarid hisob-fakturasining teskarisi: Dt `Accounts payable`; Kt qator hisobvarag'i yoki `Inventory on hand`; Kt soliq.

### Xarajat da'vosi

| | Hisobvaraq |
|---|---|
| Dt | Qator hisobvarag'i, sof summa |
| Dt | Soliq kodining hisobvarag'i, soliq |
| Kt | `Paid by` maydoniga bog'liq: xodim → `Employee clearing account`; kapital hisobvarag'i → `Capital Accounts`; xarajat da'vosi to'lovchisi → `Expense claims` |

## Ish haqi

### Ish haqi varaqasi

| | Hisobvaraq | Summa |
|---|---|---|
| Dt | Har bir hisoblash bandining xarajat hisobvarag'i | Hisoblangan summalar |
| Kt | Har bir ushlanma bandining hisobvarag'i | Ushlanmalar |
| Kt | `Employee clearing account` (xodim) | Qo'lga beriladigan ish haqi = hisoblangan summalar − ushlanmalar |
| Dt | Har bir ajratma bandining xarajat hisobvarag'i | Ish beruvchi ajratmalari |
| Kt | Har bir ajratma bandining majburiyat hisobvarag'i | Ish beruvchi ajratmalari |

## Aktivlar

### Asosiy vositalar amortizatsiyasi yozuvi

| | Hisobvaraq |
|---|---|
| Dt | `Fixed assets - depreciation` yoki aktivning maxsus xarajat hisobvarag'i |
| Kt | `Fixed assets, accumulated depreciation` (aktiv) |

### Nomoddiy aktivlar amortizatsiyasi yozuvi

| | Hisobvaraq |
|---|---|
| Dt | `Intangible assets - amortization` |
| Kt | `Intangible assets, accumulated amortization` (aktiv) |

### Asosiy vosita yoki nomoddiy aktivning chiqib ketishi

Bu hujjat emas: u aktivda chiqib ketish katakchasini belgilash natijasida yuzaga keladi. Chiqib ketish sanasida:

| | Hisobvaraq | Summa |
|---|---|---|
| Dt | Jamg'arilgan amortizatsiya (aktiv) | Jamg'arilgan amortizatsiya |
| Dt | `Fixed assets - loss on disposal` yoki tanlangan hisobvaraq | Balans qiymati |
| Kt | `Fixed assets, at cost` (aktiv) | Tannarx |

Aktivning tannarx hisobvarag'iga yozilgan, sanasi chiqib ketish sanasida yoki undan oldin bo'lgan sotuvdan tushum chiqib ketishdan zararga o'tadigan summani kamaytiradi. [Asosiy vositalar va amortizatsiya](/assets/fixed-assets/) qo'llanmasiga qarang.

## Inventar

### Inventarni hisobdan chiqarish

| | Hisobvaraq | Summa |
|---|---|---|
| Dt | Tanlangan hisobdan chiqarish hisobvarag'i (standart bo'yicha: inventarni hisobdan chiqarish xarajat hisobvarag'i) | Miqdor × shu sanadagi birlik tannarxi |
| Kt | `Inventory on hand` | Xuddi shu summa |

### Ishlab chiqarish buyurtmasi

| | Hisobvaraq | Summa |
|---|---|---|
| Kt | `Inventory on hand`, har bir material uchun | Miqdor × birlik tannarxi |
| Kt | Qo'shilgan har bir noinventar xarajat hisobvarag'i | Kiritilgan summa |
| Dt | `Inventory on hand`, tayyor buyum uchun | Yuqoridagilarning jami |

### Birlik tannarxi

Yuqoridagi har bir «birlik tannarxi» buyumning `Settings` yorlig'i → `Inventory Unit Costs` bo'limidagi, sanasi operatsiya sanasida yoki undan oldin bo'lgan eng so'nggi yozuvidir. Yozuv bo'lmasa, tannarx nolga teng. [Inventar tannarxini hisoblash](/inventory/costing/) qo'llanmasiga qarang.

## Jurnal qaydi

Aynan kiritilgan debet va kreditlar, soliq kodi ishlatilgan joyda esa qo'shimcha soliq qatorlari. Balanslanmagan farq `Suspense` hisobvarag'iga yoziladi.

## Boshlang'ich qoldiqlar

Har bir boshlang'ich qoldiq o'z hisobvarag'iga yoziladi, qarshi tomoni esa `Retained earnings` hisobvarag'idan olinadi. Boshlang'ich qoldiqlar sanasi bor barcha operatsiyalardan oldin turadi. [Boshlang'ich qoldiqlar](/accountants/starting-balances/) qo'llanmasiga qarang.

## Soliq

| Qatorda | Provodka |
|---|---|
| Soliqsiz summa | Sof summa qator hisobvarag'iga; soliq qo'shiladi va soliq kodining hisobvarag'iga yoziladi |
| Soliqni o'z ichiga olgan summa | Soliq = summa ÷ (100 + stavka) × stavka, summadan ajratib olinadi; qolgani qator hisobvarag'iga |
| `Reverse charged` kodi | Soliq ikki marta, debet va kredit sifatida yoziladi, natijada nolga teng bo'ladi |
| `Pass-through (100%)` kodi | Qatorning butun summasi soliq kodining hisobvarag'iga |
| Bir nechta stavkali kod | Har bir tarkibiy qism o'z hisobvarag'iga |

## Manager hisobot tuzishda qo'shadigan yozuvlar

Ular saqlanmaydi va hech qaysi hujjatga bog'lanmagan. Har safar hisobot tuzilganda qaytadan hisoblab chiqiladi.

| Yozuv | Nima qiladi | Qarang |
|---|---|---|
| Foydani kapitalga o'tkazish | Daromad yoki xarajat hisobvarag'iga yozilgan har bir provodka buxgalteriya balansidagi `Retained earnings` qatorida ham hisobga olinadi | [Yil yakuni](/accountants/year-end/) |
| Chet el valyutasini qayta baholash | Chet el valyutasidagi har bir qoldiqni hisobot sanasidagi yoki undan oldingi eng so'nggi kurs bo'yicha qayta hisoblaydi; farq `Foreign exchange gains (losses)` hisobvarag'iga | [Kurs farqidan foyda va zararlar](/currencies/gains-and-losses/) |
| Investitsiyalarni qayta baholash | Har bir investitsiyani miqdor × eng so'nggi bozor narxi bo'yicha qayta hisoblaydi; farq `Investment gains (losses)` hisobvarag'iga | [Investitsiyalar](/assets/investments/) |
| Manfiy inventar | Egalikdagi miqdori nol yoki manfiy bo'lgan buyumlarning qiymatini `Inventory on hand` hisobvarag'idan `Negative inventory clearing` hisobvarag'iga o'tkazadi | [Inventar muammolari](/inventory/troubleshooting/) |
| Hisob-fakturalarni avtomatik moslashtirish | Hisob-fakturasi ko'rsatilmagan kirim kvitansiyalari, to'lovlar va kredit eslatmalarini to'lov muddati tartibida hisob-fakturalarga hisoblaydi | [To'lovni qabul qilish](/sales/getting-paid/) |
| Kassa usuli | Hisobot `Cash basis` usulidan foydalanganda: har bir hisob-fakturaning daromadi, xarajati va solig'ining to'lanmagan ulushini chiqarib tashlaydi | [Foyda pul emas](/concepts/profit-vs-cash/) |
| Bo'limlararo qarz | Operatsiya bir nechta bo'limga taalluqli bo'lganda har bir bo'limni balanslaydi | [Bo'limlar va loyihalar](/accountants/divisions-and-projects/) |
