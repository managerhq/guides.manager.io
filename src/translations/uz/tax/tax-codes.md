---
title: "Soliq kodlari"
description: "Savdo solig'i, QQS yoki GSTni sozlang. Stavkalar, tarkibli soliqlar, teskari hisoblash va soliq yig'iladigan hisobvaraq."
sourceHash: "c373a0837853"
---
Agar siz savdo solig'i, QQS yoki GST undirsangiz yoki xaridlaringiz bo'yicha to'langan soliqni hisobga olish huquqiga ega bo'lsangiz, buni Manager'ga soliq kodlari orqali bildirasiz. Soliq kodi operatsiya qatoriga qo'yiladigan, nomga ega stavkadir. Shundan so'ng Manager soliqni hisoblaydi va soliq organiga qancha qarzingiz borligini muntazam yuritib boradi.

Agar bunday soliqlarning hech biri bo'yicha ro'yxatdan o'tmagan bo'lsangiz, bu bo'limni o'tkazib yuboring. Soliq kodlari bo'lmasa, soliq maydonlari ko'rinmaydi.

::: tip Avval tayyor sozlama bor-yo'qligini tekshiring
Yuqori paneldagi `Extensions` tugmasini bosing. Ko'p mamlakatlar uchun kerakli soliq kodlarini, ba'zan esa soliq deklaratsiyasi hisobotlarini ham siz uchun yaratib beradigan to'plam bor. [Kengaytmalar](/customize/extensions/) bo'limiga qarang.
:::

## Soliq buxgalteriya hisobingizda qanday aks etadi

Mijozlardan undirgan solig'ingiz sizning daromadingiz emas. Uni davlat uchun yig'asiz. Ta'minotchilarga to'lagan solig'ingiz ham, agar uni hisobga olish mumkin bo'lsa, sizning xarajatingiz emas. Ikkalasi ham balansning bitta hisobvarag'iga, `Tax payable` hisobvarag'iga tushadi:

- Sotuvlar bo'yicha soliq qarzingizni ko'paytiradi.
- Xaridlar bo'yicha soliq uni kamaytiradi.
- Qoldiq siz soliq organiga to'lashingiz kerak bo'lgan yoki u sizga qaytarishi kerak bo'lgan summadir.

## Soliq kodini yaratish

`Settings` yorlig'i → `Tax Codes` bo'limiga o'ting va `New Tax Code` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Name` | Kodni tanlayotganda ko'radigan nomingiz, masalan, «GST 10%» yoki «QQS 20% standart» |
| `Label` | Ixtiyoriy. Hujjatlarda nom o'rniga chop etiladigan yozuv |
| Soliq stavkasi | `Zero (0%)`, `Pass-through (100%)` yoki `Custom %` |
| `Rate` | `Custom %` uchun: foiz miqdori |
| `Account` | Soliq qayerga tushishi. Alohida hisobvaraqlar kerak bo'lmasa, `Tax payable` holicha qoldiring |
| `Reverse charged` | Quyiga qarang |
| `Custom sales invoice title`, `Custom credit note title` | Masalan, shu koddan foydalanadigan hisob-fakturalar «Soliq hisob-fakturasi» deb nomlanishi shart bo'lsa |
| `Inactive` | Endi ishlatmaydigan kodingizni yashiradi |

### Menga qaysi kodlar kerak?

Soliq deklaratsiyangiz alohida ko'rsatishni talab qiladigan har bir soliqqa tortish tartibi uchun bittadan kod yarating. Odatdagi to'plam:

| Kod | Stavka | Nima uchun |
|---|---|---|
| Standart stavka | Mamlakatingiz stavkasi | Sotuvlar va xaridlarning ko'pchiligi |
| Pasaytirilgan stavka | Pastroq stavka | Pasaytirilgan stavkada soliqqa tortiladigan tovarlar va xizmatlar |
| Nol stavka | `Zero (0%)` | Eksport kabi 0% stavkada soliqqa tortiladigan operatsiyalar. Baribir hisobotda ko'rsatiladi |
| Soliqdan ozod | `Zero (0%)` | Soliqdan ozod qilingan yetkazib berishlar, agar deklaratsiyangiz ularning jamini so'rasa |

Nol stavkali kod soliq hisoblamaydi, lekin operatsiya soliq hisobotlarida ko'rinadi. Umuman soliq kodi qo'yilmagan qator esa soliq hisobotlariga kirmaydi. «0% stavkada soliqqa tortiladi» bilan «soliqqa aloqasi yo'q» o'rtasidagi farq shunda.

## Bitta kodda bir nechta stavka

Ba'zi joylarda bitta sotuvdan ikkita soliq olinadi, masalan, federal soliq va shtat solig'i. `Custom %` variantini, so'ng `Multiple rates` belgisini tanlang va har bir tarkibiy qism uchun `Name`, `Rate` va `Account` maydonlari bilan bittadan qator qo'shing. Stavkalar qo'shiladi, hisobotlar esa har bir tarkibiy qismni alohida ko'rsatadi.

Har bir tarkibiy qism qator summasidan mustaqil hisoblanadi. Agar bir soliq boshqa soliq ustiga hisoblansa, shu tarkibiy qism uchun samarali stavkani kiriting.

Agar tarkibiy qismlar turli organlarga yoki turli sanalarda to'lansa, har bir tarkibiy qismga o'z majburiyat hisobvarag'ini bering. Shunda `Summary` ekrani har bir organga qancha qarzingiz borligini ko'rsatadi va har biriga uning o'z hisobvarag'iga yo'naltirilgan to'lov bilan to'laysiz.

::: example Shtat, okrug va transport solig'i
Sotuvdan shtat 4%, okrug 1.5% va transport okrugi 0.75% soliq oladi. «Savdo solig'i 6.25%» degan bitta kodning uchta tarkibiy qismi bor, ular «To'lanadigan shtat savdo solig'i», «To'lanadigan okrug savdo solig'i» va «To'lanadigan transport solig'i» hisobvaraqlariga o'tkaziladi.

Okrugdan tashqariga yetkazib berilgan sotuvlarga okrug solig'i solinmaydi. Ular uchun faqat shtat va transport tarkibiy qismlaridan iborat, o'sha ikki hisobvaraqqa o'tkaziladigan ikkinchi kodni, «Savdo solig'i 4.75%»ni yarating.
:::

Tarkibiy qismlarning qo'llanishi mumkin bo'lgan har bir birikmasi uchun bittadan kod yarating. Biror tarkibiy qismning stavkasi o'zgarganda, yangi stavkali yangi kodlar yarating va hisobvaraqlarni o'sha holicha qoldiring.

## O'tkazish (100%)

`Pass-through (100%)` tanlanganda qatorning butun summasi soliq bo'ladi. Undan soliqning o'zini, soliqsiz summasiz to'laganingizda foydalaning, masalan, bojxonaga yoki yuk ekspeditoriga to'lanadigan import QQSi uchun.

## Teskari hisoblash

Teskari hisoblashda siz biror narsani soliq qo'shilmagan holda sotib olasiz va soliqni o'zingiz, go'yo ham sotuvchi, ham xaridor bo'lgandek hisoblab, aks ettirishingiz kerak. Bu chet eldan sotib olinadigan xizmatlarda keng tarqalgan.

`Custom %` turidagi kodda `Reverse charged` belgisini qo'ying. Shunda Manager soliqni hisoblaydi va uni ikki marta o'tkazadi: bir marta to'lanadigan soliq sifatida, bir marta hisobga olinadigan soliq sifatida. Ikkalasi `Tax payable` hisobvarag'ida bir-birini qoplaydi, ta'minotchiga to'laydigan summangiz o'zgarmaydi va ikkala raqam ham soliq hisobotlaringizda ko'rinadi.

::: example Chet eldan 1,000 ga sotib olingan dasturiy ta'minot, 5% teskari hisoblash bilan
| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Kompyuter xarajatlari | 1,000.00 | |
| To'lanadigan soliq | 50.00 | |
| To'lanadigan soliq | | 50.00 |
| Kreditorlik qarzlar | | 1,000.00 |

Ta'minotchiga 1,000 to'laysiz. 50 esa shu kod bo'yicha ham sotuvlar solig'i, ham xaridlar solig'i sifatida hisobotda ko'rsatiladi.
:::

Nol stavkali kod ham xuddi shunday qoldiq qoldirgan bo'lardi, lekin soliq deklaratsiyalari odatda ikkala raqamni ham so'raydi. Teskari hisoblash kodi aynan shuning uchun kerak.

## Qat'iy stavka tartiblari

Qat'iy stavka tartibida siz mijozlardan standart stavkada soliq undirasiz, lekin soliq organiga pastroq foizni to'laysiz va xaridlar bo'yicha soliqni hisobga olmaysiz. Farq daromad sifatida o'zingizda qoladi.

Buni ikki tarkibiy qismli `Multiple rates` kodi sifatida sozlang:

| Tarkibiy qism | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Mijoz ko'radigan soliq | Masalan, «GST» | 10 | Soliq hisobvarag'ingiz |
| O'zingizda qoladigan qism | Bo'sh qoldiring | -3 | O'sha soliq hisobvarag'i |

Mijozdan 10% undiriladi. Soliq hisobvarag'ida faqat 7% qoladi. Qolgan 3% qatordagi daromad hisobvarag'iga qo'shiladi.

::: example Shu kod bo'yicha 100 lik sotuv
| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Debitorlik qarzlar | 110.00 | |
| Sotish | | 103.00 |
| To'lanadigan soliq | | 7.00 |
:::

Ikkala tarkibiy qism ham soliqsiz summadan hisoblanadi. Agar sizning tartibingizda foiz soliqni o'z ichiga olgan jami summaning ulushi sifatida belgilangan bo'lsa, avval uni qayta hisoblab oling. Bunday tartibda xaridlarda soliq kodidan foydalanmang: ularni soliqni tannarxga qo'shgan holda kiriting.

## Alohida soliq hisobvaraqlari

Standart holatda har bir kod `Tax payable` hisobvarag'iga o'tkazadi. Agar alohida qoldiqlar kerak bo'lsa, masalan, ikki xil organga to'lanadigan ikki xil soliq uchun, [hisobvaraqlar rejangizda](/accountants/chart-of-accounts/) majburiyat hisobvaraqlarini yarating va ularni soliq kodidagi `Account` maydonida tanlang.

## Soliq kodlari o'zi to'ldiriladigan qilish

Har bir qatorda soliq kodini qo'lda tanlashni kamdan-kam hollarda xohlaysiz.

| Standart qiymat nimada belgilanadi | Qayerda | Ta'siri |
|---|---|---|
| Hisobvaraqda | `Settings` → `Chart of Accounts` → hisobvaraq → `Autofill` → `Tax Code` | Qatorda hisobvaraq tanlansa, kod o'zi to'ldiriladi |
| Inventar buyumida yoki inventarga kirmaydigan buyumda | Buyum → `Autofill` → `Tax Code` | Buyum tanlansa, kod o'zi to'ldiriladi |

## Stavkani o'zgartirish

Davlat stavkani o'zgartirganda, yangi stavka uchun **yangi soliq kodi yarating**, eskisiga esa `Inactive` belgisini qo'ying. Mavjud koddagi stavkani tahrirlamang: bu shu koddan foydalangan o'tgan har bir operatsiyadagi soliqni qayta hisoblab yuboradi.

Faol bo'lmagan kod qatorda soliq kodini tanlayotganingizda endi taklif etilmaydi. O'tgan operatsiyalarda u saqlanib qoladi, kod yana qo'llanadigan bo'lsa, `Inactive` belgisini olib tashlashingiz mumkin. Ishlatilgan kodni o'chirib bo'lmaydi. Eski kodning nomini, masalan, «GST 10% (2025-yilgacha)» deb o'zgartirsangiz, eski hisobotlarni o'qish osonlashadi.

## Keyingi qadamlar

- [Operatsiyalardagi soliq](/tax/tax-on-transactions/): soliqni o'z ichiga olgan va soliqsiz summalar.
- [Soliq hisobotlari](/tax/tax-reports/): deklaratsiyangiz uchun raqamlar va soliqni to'lash.
