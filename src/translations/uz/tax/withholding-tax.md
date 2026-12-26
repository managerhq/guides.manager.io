---
title: "Manbada ushlab qolinadigan soliq"
description: "Mijozlar sizga to'laydigan summaning bir qismini ushlab qolib, davlatga to'lashi shart bo'lganda yoki siz ta'minotchilarga nisbatan shunday qilishingiz shart bo'lganda."
sourceHash: "342a3184fd9f"
---
Ba'zi mamlakatlarda hisob-fakturani to'lovchi tomon summaning ma'lum foizini ushlab qolishi va uni ta'minotchi nomidan soliq organiga to'lashi shart. Ta'minotchi kamroq pul oladi va shu soliqni hisobga olish uchun guvohnoma oladi. Manager ekranida bu soliq «Daromad solig'i» deb nomlangan.

Bu [soliq kodlari](/tax/tax-codes/) orqali yuritiladigan savdo solig'i, QQS yoki GSTdan farq qiladi. Agar siz ishlayotgan joyda manbada ushlab qolinadigan soliq bo'lmasa, bu sahifani o'tkazib yuboring.

U xodimlarning ish haqidan ushlanadigan soliqdan ham farq qiladi; ikkinchisi [ish haqi varaqasidagi](/payroll/payslips/) ushlanmadir.

Manager ikkala yo'nalishni ham yuritadi.

| Yo'nalish | Kim ushlab qoladi | Sozlama |
|---|---|---|
| Olinadigan | Mijozlaringiz sizga to'laydigan summadan ushlab qoladi | `Withholding tax receivable` |
| To'lanadigan | Siz ta'minotchilarga to'laydigan summadan ushlab qolasiz | `Withholding tax payable` |

## Yoqish

`Settings` yorlig'i → `Withholding tax` bo'limiga o'ting va bittasini yoki ikkalasini ham belgilang. Har biri o'z balans hisobvarag'ini hamda hisob-fakturalarga `Withholding tax` belgilash katakchasini qo'shadi.

Manbada ushlab qolinadigan soliq faqat hisob-fakturalarda qayd etiladi. Kirim kvitansiyasi yoki to'lovda bunday belgilash katakchasi yo'q, shuning uchun soliq ushlanadigan sotuvni, u joyida to'langan bo'lsa ham, savdo hisob-fakturasi sifatida kiritish kerak.

## Mijozlar sizdan ushlab qolganda

### Hisob-fakturada

Savdo hisob-fakturasida `Withholding tax` belgisini qo'ying va `Rate` maydoniga foizda stavkani yoki `Amount` maydoniga summani kiriting.

`Rate` maydonidagi stavka hisob-fakturaning jami summasiga, undagi savdo solig'i, QQS yoki GST bilan birga qo'llanadi. Agar sizdagi qoida boshqacha bo'lsa, masalan, soliqsiz summadan foiz olinsa yoki turli qatorlarga turli stavkalar qo'llansa, raqamni o'zingiz hisoblab, `Amount` maydoniga summa sifatida kiriting.

Hisob-fakturaning jami summasi o'zgarmaydi. Ushlab qolingan qism mijozning sizdan qarzidan chiqariladi va har bir mijoz bo'yicha alohida yuritiladigan boshqa qoldiqqa o'tkaziladi: `Withholding tax receivable`.

::: example
1,000 lik hisob-faktura. Mijoz 10% ushlab qolishi shart.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Debitorlik qarzlar (mijoz) | 900.00 | |
| Daromad solig'i qaytishi (mijoz) | 100.00 | |
| Sotish | | 1,000.00 |

Mijoz sizga 900 to'laydi va hisob-faktura to'liq to'langan bo'ladi.
:::

`Customers` yorlig'ida `Withholding tax receivable` ustuni bor, u har bir mijoz qancha ushlab qolgani va hali guvohnoma bilan tasdiqlamaganini ko'rsatadi.

[Kredit eslatmasida](/sales/credit-notes/) ham xuddi shunday `Withholding tax` belgilash katakchasi bor. Soliq ushlangan hisob-faktura bo'yicha kredit eslatmasi yozganingizda undan foydalaning, shunda ushlab qolingan summa ham kamayadi.

### Guvohnoma kelganda

Mijoz sizga 100 ni soliq organiga to'laganini tasdiqlovchi guvohnoma beradi.

Eng tez yo'l `Customers` yorlig'idan boshlanadi: `Withholding tax receivable` ustunida mijozning raqamini, so'ng `New Receipt` tugmasini bosing. Mijoz to'ldirilgan bo'ladi. `Date` va `Amount` maydonlarini to'ldiring, `Description` maydoniga esa, masalan, guvohnoma raqamini yozing.

Yoki yorliqlar ostidagi `Customize` tugmasi orqali `Withholding Tax Receipts` (ushlab qolingan soliq guvohnomalari, ekranda kirill yozuvida) yorlig'ini yoqing va `New Withholding Tax Receipt` tugmasini bosing. Yorliqda siz qayd etgan barcha guvohnomalar ko'rsatiladi.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Daromad solig'i | 100.00 | |
| Daromad solig'i qaytishi (mijoz) | | 100.00 |

`Withholding tax` hisobvarag'i aktivdir: bu sizning nomingizdan allaqachon to'langan soliq bo'lib, uni o'z soliq majburiyatingiz hisobiga o'tkazishingiz mumkin. Hisobvaraq manbada ushlab qolingan soliq bo'yicha birinchi kvitansiyani qayd etganingizdan keyin paydo bo'ladi.

### Soliqni deklaratsiyangizda hisobga olganingizda

Ushlangan soliq Manager'da emas, soliq deklaratsiyasida hisobga olinadi. Shundan so'ng hisobga olgan summangizni `Withholding tax` hisobvarag'ini kreditlaydigan [jurnal qaydi](/accountants/journal-entries/) bilan yoping. Nimani debetlash kerakligi bu soliq kimning solig'ini qoplaganiga bog'liq:

| Soliq turi | Debet |
|---|---|
| Biznesning solig'i, masalan, kompaniyaning foyda solig'i | U kamaytiradigan soliq xarajati yoki soliq majburiyati hisobvarag'i |
| Mulkdorning shaxsiy daromad solig'i, masalan, yakka tartibdagi tadbirkor yoki shirkatda | Mulkdorning kapital hisobvarag'i, shaxsiy ehtiyojlar uchun olingan mablag' sifatida |

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Foyda solig'i xarajati | 100.00 | |
| Daromad solig'i | | 100.00 |

Qaysi biri sizga taalluqli ekanini buxgalteringiz aytadi.

## Siz ta'minotchilardan ushlab qolganda

### Xarid hisob-fakturasida

Xarid hisob-fakturasini to'liq qiymatida, odatdagi hisobvaraqlari va soliq kodlari bilan kiriting. So'ng `Withholding tax` belgisini qo'ying va stavka yoki summani kiriting. Ushlab qolingan soliq sizning xarajatingiz emas: xarajat to'liq summada qoladi, faqat ta'minotchidan qarzingiz kamayadi.

::: example
Ta'minotchining 2,000 lik hisob-fakturasi. Siz 5% ushlab qolishingiz shart.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Maslahat xizmatlari | 2,000.00 | |
| Kreditorlik qarzlar (ta'minotchi) | | 1,900.00 |
| To'langan soliq (ta'minotchi) | | 100.00 |

Ta'minotchiga 1,900 to'laysiz.
:::

`Suppliers` yorlig'ida `Withholding tax payable` ustuni bor.

### Uni soliq organiga to'lash

`Suppliers` yorlig'ida `Withholding tax payable` ustunidagi ta'minotchining raqamini, so'ng `New Payment` tugmasini bosing. To'lov `Withholding tax payable` hisobvarag'i, ta'minotchi va to'lanishi kerak bo'lgan summa oldindan to'ldirilgan qator bilan ochiladi. Bank hisobvarag'ini tanlang va saqlang.

`Payments` yorlig'idan ham boshlash mumkin: qatorda `Withholding tax payable` hisobvarag'ini, so'ng ta'minotchini tanlang.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| To'langan soliq (ta'minotchi) | 100.00 | |
| Naqd pul va uning ekvivalenti | | 100.00 |

Bu ta'minotchidan qarzingizni o'zgartirmaydi. Qolgan 1,900 ni unga odatdagidek to'lang.

Agar ta'minotchilarga guvohnoma berishingiz yoki ularni deklaratsiyada sanab o'tishingiz shart bo'lsa, `Withholding tax payable` ustunidagi har bir raqam ortidagi ekran shu ta'minotchi bo'yicha ushlab qolingan va to'langan har bir summani ko'rsatadi.

## O'z mamlakatingiz bo'yicha aniqlab olinadigan jihatlar

Stavkalar, qaysi to'lovlarga taalluqli ekani, foiz savdo solig'idan oldingi yoki keyingi summaga qo'llanishi hamda guvohnomalarning ko'rinishi mamlakatingizga bog'liq. Buxgalteringizdan yoki soliq organidan so'rang, hisob-kitob hisob-faktura summasining oddiy foizi bo'lmasa, `Rate` o'rniga `Amount` maydonini to'ldiring.
