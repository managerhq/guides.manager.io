---
title: "Haq olinadigan vaqt va mijozdan undiriladigan xarajatlar"
navTitle: "Haq olinadigan vaqt va xarajatlar"
description: "Ishlangan soatlarni va mijoz uchun to'langan xarajatlarni yo'l-yo'lakay qayd etib boring, keyin esa ularga bir qadamda hisob-faktura yozing."
sourceHash: "ae06c467bf8b"
---
Agar ishingiz uchun soatbay haq olsangiz yoki mijoz uchun xarajatlarni o'zingiz to'lab, keyin undan undirsangiz, hisob-faktura yozguningizcha bu summalarni yig'ib boradigan joy kerak. Manager'da ularning har biri uchun shunday joy bor.

## Haq olinadigan vaqt

### Sozlash

Yorliqlar ostidagi `Customize` tugmasi orqali `Billable Time` yorlig'ini yoqing. Agar mijoz uchun odatiy soatbay stavka belgilangan bo'lsa, uni mijoz kartasida `Autofill` → `Billable Time` → `Hourly rate` maydoniga kiriting.

### Vaqtni qayd etish

`Billable Time` yorlig'ini oching va `New Billable Time` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Ish bajarilgan kun |
| `Customer` | Ish kim uchun bajarilgan |
| `Description` | Nima ish qilingan. Bu matn hisob-faktura qatoriga yoziladi |
| `Hourly rate` | Mijoz kartasidan avtomatik to'ldiriladi |
| `Hours`, `Minutes` | Sarflangan vaqt |
| `Status` | Boshida `Uninvoiced` bo'ladi. Unga tegmang: hisob-faktura yozilganda u o'zi o'zgaradi |

Haq olinadigan vaqt – mijozdan haq olinadigan ishning qaydi. Bu ish vaqtini hisoblagich emas: unda boshlanish va tugash vaqti yo'q va u ish haqi varaqalariga ta'sir qilmaydi.

Ishni kim bajarganini yoki u qanday ish bo'lganini qayd etish uchun haq olinadigan vaqtga [maxsus maydonlar](/customize/custom-fields/) qo'shing, masalan, xodimning ismi yoki xizmat turlari ro'yxati. Ularni yorliqda ustun sifatida ko'rsatish mumkin, shunda ular bo'yicha qidirish va saralash imkoni bo'ladi.

### Hisob-faktura yozish

1. `Customers` yorlig'ini oching. `Uninvoiced` ustunida har bir mijoz bo'yicha hali hisob-faktura yozilmagan vaqtning qiymati ko'rsatiladi.
2. Summani bosing. Manager yozuvlar ro'yxatini ko'rsatadi.
3. Hisob-fakturaga kiritiladigan yozuvlarni belgilang va `New Sales Invoice` tugmasini bosing.

Manager har bir yozuv uchun alohida qatorli hisob-faktura yaratadi va bu yozuvlarning holatini `Invoiced` ga o'zgartiradi. Endi har bir yozuvda u qaysi hisob-fakturaga kirgani ko'rinadi.

Bu oddiy hisob-faktura. Jo'natishdan oldin unga boshqa qatorlar qo'shish, narxni o'zgartirish yoki chegirma berish uchun `Edit` tugmasini bosing. Ishni `Uninvoiced` ro'yxatidan boshlang, boshqa qatorlarni esa keyin qo'shing: hisob-fakturaning o'zida vaqt yozuvlarini tortib olish tugmasi yo'q.

### Qayd etilganidan kamroq haq olish

| Qachon | Nima qilish kerak |
|---|---|
| Hisob-faktura yozilishidan oldin, bu vaqt uchun hech qachon haq olmaysiz | Yozuvni tahrirlang va `Status` maydonida `Written-off` ni tanlang |
| Hisob-faktura yozilishidan oldin, uning bir qismi uchun haq olasiz | Yozuvni tahrirlang va vaqtni yoki stavkani kamaytiring |
| Hisob-faktura yozish paytida | Yangi hisob-fakturani tahrirlang va narxni pasaytiring yoki qatorga `Discount` kiriting |
| Hisob-faktura yozilgandan keyin | `Billable time - invoiced` hisobvarag'iga qatori bo'lgan va tegishli hisob-faktura tanlangan [kredit eslatmasi](/sales/credit-notes/). Agar mijoz shunchaki to'lay olmasa, buning o'rniga qarzni hisobdan chiqaring: [Jurnal qaydlari](/accountants/journal-entries/) qo'llanmasiga qarang |

### Holatlar

| Holat | Ma'nosi |
|---|---|
| `Uninvoiced` | Qayd etilgan va hisob-faktura yozilishini kutmoqda |
| `Invoiced` | Savdo hisob-fakturasiga kiritilgan |
| `Written-off` | Haq olinmaydi. Yozuvni tahrirlang, holatni va undan voz kechgan sanangizni ko'rsating |

### Hisobvaraqlaringizga ta'siri

::: accountant
Haq olinadigan vaqt hisob-faktura yozilganda emas, balki ish bajarilganda daromad sifatida tan olinadi.

300 lik yozuv qayd etilganda:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| To'lay oladigan vaqt (aktiv) | 300.00 | |
| To'lay oladigan vaqt - harakat (daromad) | | 300.00 |

Hisob-faktura yozilganda bu provodka hisob-faktura sanasida storno qilinadi, hisob-faktura qatori esa `Billable time - invoiced` hisobvarag'ini kreditlaydi:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Debitorlik qarzlar | 300.00 | |
| Hisob-fakturadagi to'lay oladigan vaqti (daromad) | | 300.00 |
| To'lay oladigan vaqt - harakat (daromad) | 300.00 | |
| To'lay oladigan vaqt (aktiv) | | 300.00 |

Ikki qadam bo'yicha sof daromad 300 ga teng va u ish bajarilgan paytda tan olingan. Buxgalteriya balansidagi `Billable time` – bu hali hisob-faktura yozilmagan tugallanmagan ishlaringiz. Hisobdan chiqarish birinchi provodkani hisobdan chiqarish sanasida storno qiladi.

Agar hisob-fakturada narxni o'zgartirsangiz, faqat `Billable time - invoiced` qatori o'zgaradi. Storno har doim qayd etilgan 300 ga teng bo'ladi. Vaqt uchun 250 lik hisob-faktura yozsangiz, daromad 250 bo'lib chiqadi: avval tan olingan 300, minus storno qilingan 300, plyus hisob-fakturadagi 250.
:::

Sodda qilib aytganda: hisob-faktura yozilmagan vaqt `Summary` yorlig'ida aktiv sifatida ko'rinadi va allaqachon daromad hisoblanadi.

`Reports` → `Billable Time Summary` hisoboti mijozlar bo'yicha jami summalarni ko'rsatadi.

## Mijozdan undiriladigan xarajatlar

Mijozdan undiriladigan xarajat – mijoz uchun siz to'laydigan va keyin undan qaytarib oladigan xarajat: kuryer xizmati, ro'yxatdan o'tkazish yig'imi, uning buyurtmasi uchun materiallar.

### Sozlash

`Settings` yorlig'i → `Billable Expenses` bo'limiga o'ting va `Enabled` katakchasini belgilang. Manager `Billable expenses` hisobvarag'ini qo'shadi.

### Xarajatni qayd etish

Xarajat bo'yicha to'lov, xarid hisob-fakturasi yoki xarajat da'vosini qayd etayotganda qatordagi hisobvaraq sifatida `Billable expenses` ni, so'ng `Customer` maydonida mijozni tanlang.

Bu paytda xarajat hali sizning xarajatingiz emas. U buxgalteriya balansida qaytarib olinishi kerak bo'lgan summa sifatida turadi.

Xuddi shu ishni jurnal qaydi qatorida ham qilish mumkin. Mijozdan undiriladigan qilib belgilangan xarajat bo'yicha ta'minotchidan kelgan [debet eslatmasi](/purchases/debit-notes/) ham `Billable expenses` hisobvarag'iga va o'sha mijozga yoziladi. U mijozga o'tkaziladigan manfiy summa sifatida ko'rinadi.

::: note Xarajatdagi soliq
- **Qaytarib olish mumkin bo'lgan soliq** (xaridlaringizdagi QQS yoki GST): xarid qatorida soliq kodini odatdagidek qo'llang. Soliq soliq hisobvarag'ingizga o'tadi, mijozdan esa faqat sof xarajat undiriladi.
- **Qaytarib olib bo'lmaydigan soliq**: soliq kodini qo'llamang va to'liq narxni kiriting. Soliq mijozga o'tkaziladigan xarajatning bir qismi bo'ladi.
:::

### Hisob-faktura yozish

Xarajat `Customers` yorlig'idagi o'sha `Uninvoiced` ustunida, haq olinadigan vaqt bilan birga ko'rinadi. Summani bosing, xarajatlarni belgilang va `New Sales Invoice` tugmasini bosing.

::: accountant
Hisob-faktura yozilganda uning qatori `Billable expenses - invoiced` (daromad) hisobvarag'ini kreditlaydi, dastlabki xarajat esa `Billable expenses` aktividan `Billable expenses - cost` (xarajat) hisobvarag'iga o'tkaziladi. Shunda foyda va zarar hisobotida mijozdan undirilgan summa va uning tannarxi alohida qatorlarda ko'rinadi.
:::

Agar ro'yxatda debet eslatmasidan kelgan manfiy summa bo'lsa, uni o'zi tegishli bo'lgan xarajat bilan birga belgilang. Aks holda mijozdan xarajatni to'liq undirasiz, ta'minotchi qaytargan summa esa o'zingizda qoladi.

### Ustama va chegirma

Hisob-faktura qatori dastlab tannarxga teng bo'ladi. Ustama qo'shsangiz yoki xarajatning bir qismini o'z zimmangizga olishga qaror qilsangiz, hisob-fakturadagi narxni o'zgartiring. Faqat `Billable expenses - invoiced` hisobvarag'iga tushadigan summa o'zgaradi. `Billable expenses - cost` hisobvarag'iga o'tkaziladigan summa har doim siz to'lagan summaga teng, shuning uchun bu ikki hisobvaraq o'rtasidagi farq mijozdan undirilgan xarajatlar bo'yicha foyda yoki zararingizdir.

::: example
Mijoz uchun materiallarga 350 to'ladingiz va unga 400 lik hisob-faktura yozdingiz. `Billable expenses - invoiced` 400 ni, `Billable expenses - cost` 350 ni ko'rsatadi, foyda esa 50.
:::

### Qaytarib olinmaydigan xarajat

| Qachon | Nima qilish kerak |
|---|---|
| Hisob-faktura yozilishidan oldin | To'lovni yoki xarid hisob-fakturasini tahrirlang va qatordagi hisobvaraqni `Billable expenses` dan oddiy xarajat hisobvarag'iga o'zgartiring. U o'zingizning xarajatingizga aylanadi |
| Hisob-faktura yozish paytida | Hisob-faktura qatorida narxni pasaytiring yoki `Discount` kiriting. 100% chegirma xarajatni butunlay kechib yuboradi |
| Hisob-faktura yozilgandan keyin | `Billable expenses - invoiced` hisobvarag'iga qatori bo'lgan [kredit eslatmasi](/sales/credit-notes/). Bu mijozning qarzini kamaytiradi, xarajatni esa o'z holicha qoldiradi. Kredit eslatmasida `Billable expenses` ning o'zini tanlab bo'lmaydi |

### Xarajatni hisob-fakturaga qo'lda kiritish

`Uninvoiced` ro'yxati – ishonchli yo'l. Agar undiriladigan summani hisob-fakturaga o'zingiz yozsangiz, qatordagi hisobvaraq sifatida `Billable expenses - invoiced` ni tanlang. Keyin Manager'ga u qaysi xarajatga tegishli ekanini ko'rsating:

- **Xarajat allaqachon qayd etilgan.** To'lovni yoki xarid hisob-fakturasini tahrirlang. `Billable expenses` qatorida `Invoice` maydonini `Uninvoiced` dan o'sha savdo hisob-fakturasiga o'zgartiring.
- **Xarajat keyinroq keladi.** Uni qayd etayotganda `Billable expenses` ni, mijozni va `Invoice` maydonida o'sha savdo hisob-fakturasini tanlang.

::: warning
Buni o'tkazib yuborsangiz, xarajat go'yo hali hisob-faktura yozilishi kerakdek `Billable expenses` da qolaveradi. Uni bog'lamaguningizcha aktivlaringiz ham, foydangiz ham oshirib ko'rsatiladi.
:::
