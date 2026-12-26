---
title: "Soliq hisobotlari va soliqni to'lash"
description: "Soliq deklaratsiyangiz uchun raqamlarni oling, ularni tekshiring va soliq organiga to'lovni qayd eting."
navTitle: "Soliq hisobotlari"
sourceHash: "b35b156167b0"
---
Har bir soliq davri oxirida sizga ikki narsa kerak bo'ladi: deklaratsiyaga yoziladigan raqamlar hamda to'lov yoki qaytarilgan summa haqidagi yozuv.

## Hisobotlar

Soliq kodingiz bo'lgach, ular `Reports` yorlig'ida `Tax Codes` sarlavhasi ostida turadi.

| Hisobot | Nimani ko'rsatadi | Nima uchun ishlatiladi |
|---|---|---|
| `Tax Summary` | Har bir soliq kodi bo'yicha: sotuvlardan undirilgan soliq, xaridlarda to'langan soliq va ular orasidagi farq | Deklaratsiya uchun asosiy raqamlar |
| `Tax Audit` | Har bir soliq kodi bo'yicha: soliqsiz sotuvlar va xaridlar hamda soliq, har bir operatsiyagacha ochib ko'rish imkoni bilan | Raqamlarni tekshirish va ular bo'yicha savollarga javob berish |
| `Tax Totals` | Har bir soliq kodi va tarkibiy qism bo'yicha: soliqsiz jami, soliq, soliq bilan jami | Soliqqa tortiladigan aylanmani so'raydigan deklaratsiyalar |
| `Tax Transactions` | Davrdagi soliqqa tortilgan har bir qator | Ko'rib chiqish yoki eksport qilish uchun to'liq ro'yxat |
| `Tax Reconciliation` | Soliq hisobvaraqlari: boshlang'ich qoldiq, soliq kodlaridan hosil bo'lgan soliq, to'lovlar va qaytarilgan summalar, yakuniy qoldiq | Buxgalteriya balansi deklaratsiyalaringizga mos kelishini isbotlash |
| `Taxable Sales per Customer` | Mijozlar bo'yicha guruhlangan soliqqa tortiladigan sotuvlar | Mijozlar ro'yxati keltiriladigan deklaratsiyalar |
| `Taxable Purchases per Supplier` | Ta'minotchilar bo'yicha guruhlangan soliqqa tortiladigan xaridlar | Ta'minotchilar ro'yxati keltiriladigan deklaratsiyalar |

## Hisobot yaratish

1. Hisobot nomini, so'ng `New Report` tugmasini bosing.
2. Davrni `From` va `To` maydonlariga kiriting.
3. `Accounting method` maydonida usulni tanlang:
   - `Accrual basis`: soliq hisob-faktura sanasida hisobga olinadi.
   - `Cash basis`: soliq hisob-faktura to'langanda, to'langan qismiga mutanosib ravishda hisobga olinadi.
4. `Create` tugmasini bosing.

Hisobotlar saqlanadi. Keyingi davrda o'tgan davr hisobotini oching, `Clone` tugmasini bosing va sanalarini o'zgartiring.

## Topshirishdan oldin tekshiring

1. **`Suspense` hisobvarag'ini tozalang** va import qilingan barcha bank operatsiyalarini toifalarga ajrating. Toifaga ajratilmagan har qanday yozuvda soliq kodi bo'lmaydi.
2. **`Tax Audit` hisobotini oching** va har bir kodning operatsiyalarini ko'zdan kechiring. Sotuv turidagi kod qo'yilgan xaridlarni hamda katta yoki notanish summalarni qidiring.
3. **Tushib qolgan kodlarni qidiring.** `Summary` ekranida daromad hisobvarag'ining qoldig'ini bosing va soliq qo'yilishi kerak bo'lgan har bir qatorda soliq borligini tekshiring.
4. **Solishtiring.** `Tax Reconciliation` hisobotida `Tax payable` hisobvarag'ining yakuniy qoldig'i siz to'lamoqchi bo'lgan summaga hamda oldingi davrlardan to'lanmay qolgan summaga teng bo'lishi kerak.

## To'lovni qayd etish

Soliq organiga to'laganingizda:

1. `Payments` → `New Payment`.
2. `Paid from`: bank hisobvarag'ingiz. `Payee`: `Other`, soliq organi.
3. Qator: `Account` maydonida `Tax payable`. Summa: to'lagan summangiz. **Soliq kodi qo'yilmaydi.**

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| To'lanadigan soliq | 1,850.00 | |
| Naqd pul va uning ekvivalenti | | 1,850.00 |

Soliq organidan qaytarilgan summa xuddi shu tarzda `Tax payable` hisobvarag'iga yoziladigan kirim kvitansiyasidir.

To'lovdan keyin `Tax payable` hisobvarag'ida faqat siz to'lagan davr tugaganidan beri hosil bo'lgan soliq qolishi kerak.

## Yaxlitlash va tuzatishlar

Deklaratsiyalar ko'pincha butun sonlargacha yaxlitlanadi. Agar siz 1,850 to'lasangiz, buxgalteriya hisobida esa 1,850.37 tursa, 0.37 `Tax payable` hisobvarag'ida qoladi. Uni xarajat yoki daromad hisobvarag'iga yoziladigan kichik jurnal qaydi bilan yoping.

Soliq organi hisoblagan jarima va penyalar soliq emas: ularni `Tax payable` hisobvarag'iga emas, xarajat hisobvarag'iga yozing.

## Davrni yoping

Topshirgandan so'ng [yopilish sanasini](/accountants/lock-date/) davrning oxirgi kuniga qo'ying, shunda siz hisobotda ko'rsatgan raqamlar o'zgarib ketmaydi.

## Alohida mamlakatlarga xos deklaratsiyalar

Ba'zi mamlakatlarning deklaratsiyalarida soliq kodlariga birma-bir mos kelmaydigan kataklar bor. Yuqori paneldagi `Extensions` bo'limida mamlakatingizni qidirib ko'ring: bir nechta kengaytma rasmiy shakldagi ishchi jadval yoki deklaratsiyani taqdim etadi. [Kengaytmalar](/customize/extensions/) bo'limiga qarang.
