---
title: "Asosiy vositalar va amortizatsiya"
description: "Uskunalar, transport vositalari va binolarni qayd eting, ularning qiymatini foydalanish yillariga taqsimlang hamda sotish yoki hisobdan chiqarishni rasmiylashtiring."
sourceHash: "60f9b8881bfa"
---
Asosiy vosita biznes bir necha yil foydalanish uchun sotib oladigan narsadir: transport vositasi, dastgoh, kompyuter, mebel, bino. Uning qiymati sotib olingan yilning xarajati emas. U foydali xizmat muddatiga taqsimlanadi. Har yili xarajatga o'tkaziladigan qism **amortizatsiya** deb ataladi.

::: owner
Siz 20,000 ga furgon sotib olasiz va undan besh yil foydalanishni rejalashtirasiz. Agar butun 20,000 shu yilning foydasidan ayirilsa, bu yil juda yomon, keyingi to'rt yil esa haddan tashqari yaxshi ko'rinadi, holbuki furgon har yili bir xil ishlagan. Amortizatsiya har bir yilga o'z ulushini yozadi.
:::

## Uchta hisobvaraq

| Hisobvaraq | Turi | Nimani saqlaydi |
|---|---|---|
| `Fixed assets, at cost` | Aktiv | Aktivlar uchun to'lagan summangiz |
| `Fixed assets, accumulated depreciation` | Aktiv (manfiy) | Hozirgacha hisoblangan barcha amortizatsiya |
| `Fixed assets - depreciation` | Xarajat | Davr ichida hisoblangan amortizatsiya |

**Balans qiymati** = boshlang'ich qiymat − to'plangan amortizatsiya. Aktiv buxgalteriya balansida aynan shu qiymatda ko'rsatiladi. Manager ekranida u «Vositalar qiymati» deb ataladi.

## 1. Aktivni yaratish

`Fixed Assets` yorlig'ini yorliqlar ostidagi `Customize` tugmasi orqali yoqing. `New Fixed Asset` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Item code` | Ixtiyoriy: aktiv raqami |
| `Item name` | Masalan «Yetkazib berish furgoni, ABC-123» |
| `Description` | Ixtiyoriy: seriya raqami, joylashuvi |
| `Depreciation rate` | Yiliga foiz hisobida. Amortizatsiyani hisoblash jadvali undan foydalanadi |
| `Division` | Bo'limlardan foydalansangiz |
| Nazorat hisobvaraqlari | Agar o'zingiz maxsus hisobvaraqlar yaratgan bo'lsangiz: boshlang'ich qiymat uchun va to'plangan amortizatsiya uchun |
| `Custom depreciation expense account` | Shu aktivning amortizatsiyasini boshqa xarajat hisobvarag'iga yozish uchun |

Qiymat uchun maydon yo'q. Qiymat aktiv sotib olingan operatsiyadan olinadi.

## 2. Xaridni qayd etish

Aktiv uchun to'lovda yoki xarid hisob-fakturasida:

1. Qatorda `Fixed assets, at cost` hisobvarag'ini tanlang.
2. Paydo bo'ladigan `Fixed asset` maydonida aktivni tanlang.
3. Summani kiriting.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Aniq aktivate, xarid narxi bo'yicha (Yetkazib berish furgoni) | 20,000.00 | |
| Naqd pul va uning ekvivalenti | | 20,000.00 |

Endi aktivning `Acquisition cost` summasi `Fixed Assets` yorlig'ida ko'rinadi.

Aktivni yaratishning o'zi hisobvaraqlaringizda hech narsani qayd etmaydi. Xaridni kiritmaguningizcha u `Fixed Assets` yorlig'ida qiymatsiz turadi. Qaysi hujjatdan foydalanishingiz qanday to'laganingizga bog'liq:

| Qanday sotib oldingiz | Nima qayd etiladi |
|---|---|
| Bank yoki naqd pul hisobvarag'idan darhol to'lab | To'lov |
| Ta'minotchidan qarzga | [Xarid hisob-fakturasi](/purchases/purchase-invoices/) |
| Kimdir o'z cho'ntagidan to'lagan | [Xarajat da'vosi](/purchases/expense-claims/) |
| Sotuvchiga to'g'ridan-to'g'ri to'langan kredit hisobiga | [Jurnal qaydi](/accountants/journal-entries/): debet `Fixed assets, at cost` → aktiv, kredit qarz hisobvarag'i |

::: note Kreditni qaytarish to'lovlari aktivning bir qismi emas
Aktiv kredit hisobiga sotib olinganda, avval shu kredit uchun majburiyat hisobvarag'ini yarating. Qaytarish to'lovlari o'sha qarz hisobvarag'iga, foizlar esa xarajat hisobvarag'iga yoziladi. Ular aktivning qiymatini ham, amortizatsiyasini ham, balans qiymatini ham o'zgartirmaydi.
:::

Aktivni yaxshilaydigan keyingi xarajatlar, masalan yangi dvigatel, xuddi shu tarzda qo'shiladi. Ta'mirlash va texnik xizmat ko'rsatish esa oddiy xarajatdir.

Agar aktiv Manager bilan ishlashni boshlashingizdan oldin ham sizniki bo'lgan bo'lsa, uning qiymatini va shu paytgacha hisoblangan amortizatsiyasini `Settings` yorlig'i → `Starting Balances` → `Fixed Assets` bo'limida kiriting.

## 3. Amortizatsiyani qayd etish

Manager amortizatsiyani avtomatik hisoblamaydi. Amortizatsiyani o'zingiz kiritasiz, odatda yilda bir marta yoki oyda bir marta.

`Depreciation Entries` yorlig'ini yoqing. `New Depreciation Entry` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Davrning oxirgi kuni |
| `Reference`, `Description` | Ixtiyoriy |
| Qatorlar | Har bir aktiv uchun `Fixed asset` va `Amount` |

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Asosiy vositalar - amortizatsiya | 4,000.00 | |
| Asosiy vositalar, to'plangan amortizatsiya (Yetkazib berish furgoni) | | 4,000.00 |

Manager siz kiritgan summalarni qo'shib boradi. `Fixed Assets` yorlig'ida aktiv bo'yicha kiritilgan har bir yozuvni ko'rish uchun uning `Depreciation` summasini bosing.

::: example To'g'ri chiziqli usul, har oy
Qadoqlash dastgohi 10,500 turadi va 10 yil, ya'ni 120 oy xizmat qilishi kerak. Har oy siz 10,500 ÷ 120 = 87.50 kiritasiz.
:::

### Hisoblashni Manager dasturiga topshirish

`Reports` → `Depreciation Calculation Worksheet` hisoboti summalarni siz uchun hisoblab beradi.

1. `New Report` tugmasini bosing va davrni kiriting.
2. Har bir aktiv uchun u o'zi hisoblagan amortizatsiyani, shu davr uchun siz allaqachon kiritgan amortizatsiyani va ular orasidagi farqni ko'rsatadi.
3. Hisobotda `New Depreciation Entry` tugmasini bosing. Manager farqlar yozilgan, davrning oxirgi kuni sanasi qo'yilgan amortizatsiya yozuvini to'ldirib beradi. Raqamlarni tekshiring, keraklisini o'zgartiring va `Create` tugmasini bosing.

Hisoblash jadvali **kamayib boruvchi qoldiq** usulidan foydalanadi: har bir davrda u aktivning `Depreciation rate` stavkasini davr boshidagi balans qiymatiga, kunlar soniga mutanosib ravishda qo'llaydi. Davr ichida sotib olingan aktivlarga sotib olingan kundan boshlab amortizatsiya hisoblanadi.

Ikki narsani bilib qo'ying:

- **Sana tartibida ishlang.** Hisoblash jadvali har bir aktivning davrning birinchi kunidagi balans qiymatidan boshlaydi. Agar oldingi davr uchun amortizatsiya hali kiritilmagan bo'lsa, bu balans qiymati oshiqcha bo'ladi, natija ham shunday. Avval oldingi davrlarni kiriting.
- **Stavka 365 kunga belgilanadi.** Bir kunlik amortizatsiya yillik stavka ÷ 365 ga teng, shuning uchun kabisa yilida natija oddiy yildagidan juda oz miqdorda ko'p chiqadi.

### Ikki usulni taqqoslash

| Usul | Har yilgi summa | Ko'rinishi |
|---|---|---|
| To'g'ri chiziqli | Boshlang'ich qiymat × stavka | Har yili bir xil, nolgacha |
| Kamayib boruvchi qoldiq | Balans qiymati × stavka | Avval ko'proq, keyin kamroq, hech qachon to'liq nolga tushmaydi |

<div data-widget="depreciation"></div>

Agar to'g'ri chiziqli usuldan yoki soliq qoidalaringiz belgilagan boshqa biror usuldan foydalansangiz, summalarni o'zingiz hisoblab, amortizatsiya yozuviga kiriting. Hisoblash jadvali majburiyat emas, qulaylik.

## Asosiy vositalar yorlig'ini o'qish

| Ustun | Ma'nosi |
|---|---|
| `Acquisition cost` | To'lagan summalaringiz jami |
| `Depreciation` | To'plangan amortizatsiya |
| `Book value` | Boshlang'ich qiymat minus amortizatsiya |
| `Status` | `Active` yoki `Disposed` |

`Reports` → `Fixed Asset Summary` hisoboti davr bo'yicha boshlang'ich qiymat, amortizatsiya va balans qiymatini ko'rsatadi: bu asosiy vositalar reyestri.

## 4. Aktivni sotish yoki hisobdan chiqarish

Aktiv sotilganda, yaroqsiz deb chiqarib tashlanganda, yo'qolganda yoki birovga berib yuborilganda, uni balansdan chiqaring. Aks holda boshlang'ich qiymat va to'plangan amortizatsiya sizda endi yo'q aktivlar hisobiga o'sib boraveradi.

Buni quyidagi tartibda bajaring:

1. Agar hisob siyosatingiz shuni talab qilsa, chiqib ketish sanasigacha **amortizatsiya hisoblang**.
2. **Agar sotgan bo'lsangiz, avval sotuvni qayd eting.** Chiqib ketish sanasida yoki undan oldingi sana bilan kirim kvitansiyasini (yoki xaridor keyinroq to'lasa, savdo hisob-fakturasini) kiriting. Qatorda `Fixed assets, at cost` hisobvarag'ini, so'ng aktivni tanlang va sotuv narxini kiriting. Bu aktivning hisobingizdagi qiymatini kamaytiradi.
3. **Uni chiqib ketgan deb belgilang.** Aktivni tahrirlang, `Disposed fixed asset` ni belgilang, `Date of disposal` maydoniga sanani kiriting va `Update` tugmasini bosing.

Chiqib ketish sanasida Manager shu aktiv bo'yicha `Fixed assets, at cost` va `Fixed assets, accumulated depreciation` hisobvaraqlarida qolgan hamma summani olib tashlaydi va farqni `Fixed assets - loss on disposal` xarajat hisobvarag'iga o'tkazadi. Boshqa hisobvaraqdan foydalanish uchun uni sana yonida paydo bo'ladigan `Account` maydonida tanlang.

Sotuv narxi aktivdan allaqachon ayirilgani uchun `Fixed assets - loss on disposal` hisobvarag'iga tushadigan summa balans qiymati minus sotuv narxiga teng: bu sotuvdan ko'rgan zararingiz. Agar balans qiymatidan qimmatga sotgan bo'lsangiz, u manfiy xarajat, ya'ni foyda bo'ladi. Agar aktivni chiqarib tashlab, evaziga hech narsa olmagan bo'lsangiz, u butun balans qiymatiga teng.

::: example
Furgon 20,000 turgan va unga 12,000 amortizatsiya to'plangan, demak balans qiymati 8,000. Siz uni 9,500 ga sotasiz.

Kirim kvitansiyasi:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Naqd pul va uning ekvivalenti | 9,500.00 | |
| Aniq aktivate, xarid narxi bo'yicha (Yetkazib berish furgoni) | | 9,500.00 |

Manager bajargan hisobdan chiqarish:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Asosiy vositalar, to'plangan amortizatsiya (Yetkazib berish furgoni) | 12,000.00 | |
| Aniq aktivate, xarid narxi bo'yicha (Yetkazib berish furgoni) | | 10,500.00 |
| Asosiy vositalar - tassarufda zarar | | 1,500.00 |

Xarajat hisobvarag'ining kreditida 1,500: sotuvdan 1,500 foyda.
:::

::: warning Katakchani belgilashdan oldin sotuvni qayd eting
Chiqib ketgan aktivni yangi operatsiyalarda tanlab bo'lmaydi va hisobdan chiqarishga faqat chiqib ketish sanasida yoki undan oldingi sana bilan kiritilgan summalar kiradi. Agar aktivni allaqachon chiqib ketgan deb belgilagan bo'lsangiz, yo belgini olib tashlab, sotuvni kiriting va qayta belgilang, yoki kirim kvitansiyasini to'g'ridan-to'g'ri `Fixed assets - loss on disposal` hisobvarag'iga qayd eting. Foyda summasi ikkala holda ham bir xil.
:::

`Reports` → `Fixed Asset Summary` hisoboti davr bo'yicha to'liq manzarani ko'rsatadi. Har bir aktiv uchun xaridlar `Acquisition cost` ustunida, yuqoridagidek qayd etilgan sotuv `Consideration received` ustunida, chiqib ketishda olib tashlangan summalar esa `Profit (loss)` ustunida ko'rinadi. To'g'ridan-to'g'ri `Fixed assets - loss on disposal` hisobvarag'iga qayd etilgan sotuv bu hisobotda ko'rinmaydi, chunki u aktivga yozilmagan.

Chiqib ketgan aktiv `Fixed Assets` yorlig'ida `Disposed` holati bilan qoladi va uning tarixi saqlanadi.

## Butun qiymatni birinchi yilda xarajatga o'tkazish

Ba'zi soliq qoidalari aktivning to'liq qiymatini u sotib olingan yilda chegirib tashlashga ruxsat beradi. Baribir aktivni yarating va xaridni yuqoridagidek qayd eting. So'ng butun qiymatga amortizatsiya yozuvini kiriting. Aktiv reyestringizda nol balans qiymati bilan qoladi, bu esa aynan kerakli natija: u hali ham sizniki, keyinroq sotsangiz, sotuv narxi foyda bo'ladi.

Agar bunday qoidalar aktivdan muayyan yillar davomida foydalanishni talab qilsa, buni asosiy vositalardagi [maxsus maydonlar](/customize/custom-fields/) yordamida kuzatib boring, masalan foydalanishga topshirilgan sana, qo'llangan usul va muddat tugaydigan sana. Ustun sifatida ko'rsatilsa, ular `Fixed Assets` yorlig'ini biror narsani hisobdan chiqarishdan oldin tekshirib olsa bo'ladigan reyestrga aylantiradi.

## Arzon buyumlar

Aksariyat bizneslar chegara belgilaydi: undan arzon xarid, hatto yillar davomida xizmat qilsa ham, oddiy xarajat hisoblanadi: stepler, stul. Bu chegarani soliq qoidalaringiz belgilab qo'ygan bo'lishi ham mumkin.
