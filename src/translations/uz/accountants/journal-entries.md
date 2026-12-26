---
title: "Jurnal qaydlari"
description: "Jurnal qaydidan qachon foydalanish kerak, qachon kerak emas, shakl qanday to'ldiriladi va amaliy misollar bilan keng tarqalgan tuzatishlar."
sourceHash: "f523927e0799"
---
Jurnal qaydi Manager'da debet va kreditlarni o'zingiz yozadigan yagona joydir. U boshqa hech bir hujjat qamramaydigan tuzatishlar uchun mo'ljallangan.

## Undan qachon foydalanish kerak va qachon kerak emas

Maxsus mo'ljallangan yorliq bo'lsa, har doim shundan foydalaning. U sizga jurnal qaydi bermaydigan raqamlash, holatlar, solishtirma dalolatnomalar va hisobotlarni beradi.

| Jurnal qaydidan foydalanmang | Uning o'rniga foydalaning |
|---|---|
| Olingan yoki to'langan pul | `Receipts`, `Payments` |
| Pulni o'z hisobvaraqlaringiz o'rtasida ko'chirish | `Inter Account Transfers` |
| Kreditga sotuvlar va xaridlar | `Sales Invoices`, `Purchase Invoices` |
| Ish haqi | `Payslips` |
| Amortizatsiya | `Depreciation Entries` |
| Zaxiralar yo'qotilishi | `Inventory Write-offs` |
| Boshlang'ich qoldiqlar | `Settings` yorlig'i → `Starting Balances` |

Jurnal qaydidan quyidagilar uchun foydalaning:

- Davr oxiridagi hisoblangan xarajatlar va oldindan to'lovlar
- Noto'g'ri hisobvaraqqa yozilgan summani tuzatish, agar asl hujjatni tahrirlay olmasangiz
- Foydani sheriklarning kapital hisobvaraqlariga taqsimlash
- Dividend e'lon qilish
- Qarzga qo'shilgan foizni qayd etish
- Umidsiz qarzni hisobdan chiqarish
- Balans hisobvaraqlari o'rtasida qayta tasniflash

## Shaklni to'ldirish

`Journal Entries` yorlig'ini oching va `New Journal Entry` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Tuzatish tegishli bo'lgan sana |
| `Reference` | Raqam. Qaydlarni Manager o'zi raqamlashi uchun `Automatic reference` katakchasini belgilang |
| `Narration` | Qayd nima uchun kiritilayotgani. Uni ikki yildan keyin o'qiydigan odam uchun yozing |
| `Currency` | Faqat qayd chet el valyutasida bo'lsa |

Har bir qatorda quyidagilar bor:

| Ustun | Nima kiritiladi |
|---|---|
| `Account` | Hisobvaraq. Nazorat hisobvaraqlari mijoz, ta'minotchi, xodim, aktiv va hokazoni so'raydi |
| `Description` | Qator uchun ixtiyoriy tafsilot |
| `Debit` yoki `Credit` | Summa, faqat bir tomonda |
| `Tax Code` | Faqat qator soliq hisobotlarida ko'rinishi kerak bo'lsa. Qarang: [Soliq kodi bor qatorlar](#lines-with-a-tax-code) |
| `Project`, `Division` | Agar ulardan foydalansangiz va hisobvaraq bunga yo'l qo'ysa |

Yana qator qo'shish uchun `Add line` tugmasini bosing. Qaydda kamida ikkita qator bo'lishi kerak.

**Debetlar kreditlarga teng bo'lishi shart.** Ishlayotganingizda Manager farqni `Out of balance` sifatida ko'rsatib turadi. Ro'yxatda `Status` ustuni `Balanced` yoki `Unbalanced` holatini ko'rsatadi. Muvozanatlanmagan qayddagi har qanday farq `Suspense` hisobvarag'iga o'tkaziladi, shunda hisob umuman olganda baribir teng keladi.

Qatorlar ostidagi parametrlar:

- `Column` → `Item`, `Description`, `Qty`: inventar buyumlarini harakatlantiradigan qaydlar uchun qo'shimcha ustunlar, masalan, [topilgan zaxirani kirim qilish](/inventory/locations-and-write-offs/#stock-you-find-writing-on) uchun.
- `For tax purposes, this is`: soliq kodi bor qatorlar soliq hisobotlarida sotuv sifatida yoki xarid sifatida hisoblanishini belgilaydi.
- `Cash transaction for cash flow statement purposes`: agar qayd pul mablag'lari harakatini ifodalasa, belgilang.

### Soliq kodi bor qatorlar

Jurnal qaydida soliq kodi bor summa har doim soliqni **o'z ichiga olgan** summadir. Manager uni bo'ladi: sof qismi qatordagi hisobvaraqqa, soliq qismi esa soliq hisobvarag'iga, xuddi shu tomonga o'tadi. Soliq kodi yo'q qatorlar to'liq summada o'tkaziladi.

Biror qatorda soliq kodi bo'lsa, `For tax purposes, this is` parametri paydo bo'ladi. Soliq soliq hisobotlaringizning to'g'ri tomoniga tushishi uchun `sale or sale adjustment` yoki `purchase or purchase adjustment` variantini tanlang.

::: example Soliq solingan xarajatni asosiy vositaga o'tkazish
Yangi yuk mashinasi uchun yukxona panjarasi 10% soliq bilan birga 100.00 turgan va soliq hisobga olingan holda avtotransport xarajati sifatida qayd etilgan. Buxgalteringiz butun 100.00, soliq bilan birga, yuk mashinasining qiymatiga kirishi kerak va soliqni hisobga olib bo'lmaydi, degan qarorga keldi.

| Hisobvaraq | Soliq kodi | Debet | Kredit |
|---|---|--:|--:|
| Aniq aktivate, xarid narxi bo'yicha → yuk mashinasi | | 100.00 | |
| Avto ulov xarajatlari | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Yuk mashinasining qiymati 100.00 ga oshadi. Xarajat 90.91 ga kamayadi, dastlab unga aynan shuncha o'tkazilgan edi, hisobga olingan 9.09 soliq esa storno qilinadi.
:::

## Amaliy misollar

Summalar misol tariqasida berilgan. Manager'ning o'rnatilgan hisobvaraqlaridan boshqa nomlar siz o'zingiz yaratadigan hisobvaraqlardir.

### Xarajatni hisoblash

Dekabrda ishlatilgan 400 lik elektr energiyasi uchun hisob yanvarda keladi.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Elektr energiyasi | 400.00 | |
| Hisoblangan xarajatlar | | 400.00 |

Sana: 31-dekabr. Yanvarda hisob kelganda xarid hisob-fakturasini `Electricity` hisobvarag'i o'rniga «Hisoblangan xarajatlar» hisobvarag'iga kiriting.

### Oldindan to'lovni qayd etish

Siz 1-oktabrda bir yillik sug'urta uchun 1,200 to'ladingiz va to'lovni «Oldindan to'langan xarajatlar» hisobvarag'iga qayd etdingiz. 31-dekabr holatiga uch oyi sarflangan.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Sug'urta | 300.00 | |
| Oldindan to'langan xarajatlar | | 300.00 |

### Umidsiz qarzni hisobdan chiqarish

Mijoz 950 lik 1042-raqamli hisob-fakturani hech qachon to'lamaydi.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Umidsiz qarzlar | 950.00 | |
| Debitorlik qarzlar → mijoz → 1042-raqamli hisob-faktura | | 950.00 |

Shundan keyin hisob-faktura to'langan deb ko'rsatiladi. Daromad dastlab qayd etilgan joyida qoladi, shuning uchun savdo raqamlaringiz sotuvni ko'rsatishda davom etadi, «Umidsiz qarzlar»dagi xarajat esa uni qoplaydi.

Hisobdan chiqarish undirib bo'lmaydigan pul uchun qo'llanadi. Qaytarilgan tovarlar, narx chegirmalari va kafolat bo'yicha qaytarilgan pullar umidsiz qarz emas, balki [kredit eslatmalari](/sales/credit-notes/)dir.

**Agar hisob-fakturada soliq bo'lgan bo'lsa**, qayd soliq qoidalaringizga bog'liq. Qaysi biri qo'llanishini buxgalteringizdan so'rang. 350.00 plyus 10% soliq, jami 385.00 lik hisob-fakturani olaylik.

*Sizga hech qachon to'lanmagan bo'lsa ham, soliq baribir to'lanishi kerak.* To'liq 385.00 ni soliq kodisiz hisobdan chiqaring. 35.00 soliq zararingizning bir qismiga aylanadi.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Umidsiz qarzlar | 385.00 | |
| Debitorlik qarzlar → mijoz → hisob-faktura | | 385.00 |

*Soliqni qaytarib olish mumkin.* Xuddi shu summalarni kiriting, «Umidsiz qarzlar» qatoriga hisob-fakturaning soliq kodini qo'ying va `For tax purposes, this is` parametrida `sale or sale adjustment` variantini tanlang. Manager «Umidsiz qarzlar»ga 350.00 ni o'tkazadi va `Tax payable` hisobvarag'idan 35.00 ni ayiradi.

| Hisobvaraq | Soliq kodi | Debet | Kredit |
|---|---|--:|--:|
| Umidsiz qarzlar | 10% | 385.00 | |
| Debitorlik qarzlar → mijoz → hisob-faktura | | | 385.00 |

**Agar mijoz baribir to'lasa**, hisobdan chiqarish qaydini o'chirmang. Bundan xabar topgan kuningiz teskari qaydni kiriting: mijoz va hisob-faktura bo'yicha `Accounts receivable` debeti, «Umidsiz qarzlar» krediti, agar soliq kodini ishlatgan bo'lsangiz, o'sha soliq kodi bilan. Hisob-faktura yana to'lanmagan holatga qaytadi va siz kirim kvitansiyasini unga odatdagi tartibda qayd etasiz.

### Mijozning sizdan qarzini sizning undan qarzingiz bilan o'zaro hisobga olish

Bir korxona ham mijozingiz, ham ta'minotchingiz. U savdo hisob-fakturasi bo'yicha sizga 1,000 qarz, siz esa xarid hisob-fakturasi bo'yicha unga 200 qarzsiz. Birini ikkinchisi hisobiga o'tkazishga kelishasiz.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Kreditorlik qarzlar → ta'minotchi → xarid hisob-fakturasi | 200.00 | |
| Debitorlik qarzlar → mijoz → savdo hisob-fakturasi | | 200.00 |

Summa ikki qoldiqning kichigiga teng. Xarid hisob-fakturasi to'langan deb ko'rsatiladi, savdo hisob-fakturasi bo'yicha esa undirilishi kerak bo'lgan 800 qoladi.

Agar bir nechta hisob-faktura ishtirok etsa, ikkala qatorda ham `Invoice` maydonini `Automatic` holatida qoldiring. Manager summani avval to'lov muddati eng erta bo'lgan hisob-fakturalarga taqsimlaydi.

Jurnal qaydi ichki yozuv bo'lib, unda boshqa tomonga yuboriladigan hech narsa yo'q, shuning uchun o'zaro hisobga olishni u bilan yozma ravishda kelishib oling. Agar hujjat almashishni afzal ko'rsangiz, unga mijoz sifatida [kredit eslatmasi](/sales/credit-notes/) bering va ta'minotchi sifatida u uchun [debet eslatmasi](/purchases/debit-notes/) kiriting, har birini hisobga olinayotgan summaga.

### Qarzga foiz qo'shish

Bank qarzingiz qoldig'iga 85 miqdorida foiz to'lovi qo'shdi.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Foiz xarajatlari | 85.00 | |
| Bank qarzi | | 85.00 |

### Foydani sheriklar o'rtasida taqsimlash

Yil bo'yicha 60,000 foyda ikki sherik o'rtasida teng taqsimlanadi.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Taqsimlanmagan foyda | 60,000.00 | |
| Asosiy hisob → A sherik → Foyda ulushi | | 30,000.00 |
| Asosiy hisob → B sherik → Foyda ulushi | | 30,000.00 |

Qarang: [Kapital hisobvaraqlari](/assets/capital-accounts/).

### Dividend e'lon qilish

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Taqsimlanmagan foyda | 10,000.00 | |
| To'lanadigan dividendlar | | 10,000.00 |

Uni keyinroq to'lash «To'lanadigan dividendlar» hisobvarag'iga qayd etiladigan to'lovdir.

## Takroriy jurnal qaydlari

Har oy kiritadigan qayd uchun, masalan, oldindan to'lovni xarajatga o'tkazish uchun, `Settings` → `Recurring Transactions` bo'limida takroriy jurnal qaydini sozlang. Qarang: [Takroriy operatsiyalar](/customize/recurring-transactions/).

## Qaydni storno qilish

Manager'da «storno» tugmasi yo'q. Hisoblangan xarajatni keyingi davrda storno qilish uchun qaydni `View` tugmasi bilan oching, `Clone` tugmasini bosing, sanani o'zgartiring va debet hamda kredit summalarini o'rin almashtiring.
