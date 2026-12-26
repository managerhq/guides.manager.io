---
title: "Nazorat hisobvaraqlari"
description: "Mijozlar, ta'minotchilar, bank hisobvaraqlari va boshqa yordamchi kitoblarning jamisini ko'rsatadigan balans qatorlari hamda ularni qanday bo'lish mumkinligi."
sourceHash: "9ddcd3f29660"
---
Nazorat hisobvarag'i balansdagi ko'plab alohida qoldiqlarni ifodalaydigan bitta qatordir.

::: owner
Balansingizdagi `Accounts receivable` qatori mijozlar sizdan jami 12,400 qarz ekanini aytadi. Kim qarzligini esa aytmaydi. Buni `Customers` yorlig'i ko'rsatadi: har bir mijozning o'z qoldig'i bor va bu qoldiqlar yig'indisi 12,400 ga teng. Balansdagi qator nazorat hisobvarag'idir. Uning ortidagi mijozlar ro'yxati esa yordamchi kitob deb ataladi.
:::

## Manager yaratadigan nazorat hisobvaraqlari

| Yordamchi kitob (yorliq) | Standart nazorat hisobvarag'i | Qayerda joylashgan |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Aktivlar |
| `Customers` | `Accounts receivable` | Aktivlar |
| `Suppliers` | `Accounts payable` | Majburiyatlar |
| `Inventory Items` | `Inventory on hand` | Aktivlar |
| `Fixed Assets` | `Fixed assets, at cost` va `Fixed assets, accumulated depreciation` | Aktivlar |
| `Intangible Assets` | `Intangible assets, at cost` va `Intangible assets, accumulated amortization` | Aktivlar |
| `Investments` | `Investments` | Aktivlar |
| `Employees` | `Employee clearing account` | Majburiyatlar |
| `Capital Accounts` | `Capital Accounts` | Kapital |
| `Special Accounts` | `Special Accounts` | Aktivlar |

Ularning har biri o'z yorlig'ida birinchi yozuvni qo'shganingizda paydo bo'ladi.

## Operatsiyada nazorat hisobvarag'idan foydalanish

Qatorda nazorat hisobvarag'ini tanlaganingizda, Manager qaysi quyi hisobvaraqni nazarda tutayotganingizni so'raydi:

- `Accounts receivable` hisobvarag'i `Customer` maydonini va ixtiyoriy ravishda `Invoice` maydonini so'raydi.
- `Accounts payable` hisobvarag'i `Supplier` maydonini va ixtiyoriy ravishda `Invoice` maydonini so'raydi.
- `Fixed assets, at cost` hisobvarag'i `Fixed asset` maydonini so'raydi.
- `Capital Accounts` hisobvarag'i kapital hisobvarag'ini so'raydi.
- `Employee clearing account` hisobvarag'i `Employee` maydonini so'raydi.

Quyi hisobvaraqni bo'sh qoldirsangiz, Manager kimning qoldig'ini o'zgartirish kerakligini bila olmaydi va summani `Suspense` hisobvarag'iga o'tkazadi.

## Nima uchun bittadan ko'p kerak bo'lishi mumkin

Standart holatda har bir yordamchi kitobga bitta qator to'g'ri keladi. Ba'zan bu yetarli emas:

| Vaziyat | Yaratiladigan maxsus nazorat hisobvaraqlari |
|---|---|
| Kredit karta aktiv emas, qarzdir | Bank hisobvaraqlari uchun majburiyatlar tarkibidagi «Kredit kartalar» nazorat hisobvarag'i |
| Har bir bankni alohida qatorda ko'rsatmoqchisiz | Har bir bankka bittadan nazorat hisobvarag'i |
| Aloqador tomonlarga berilgan va ulardan olingan, maxsus hisobvaraqlar sifatida yuritiladigan qarzlar | Aktivlar ostida «Berilgan qarzlar» va majburiyatlar ostida «Olingan qarzlar» |
| Transport vositalari va mashina-uskunalar alohida ko'rsatiladi | «Transport vositalari, boshlang'ich qiymati bo'yicha», «Mashina-uskunalar, boshlang'ich qiymati bo'yicha» va ularga mos jamg'arilgan amortizatsiya hisobvaraqlari |
| Xomashyo va tayyor mahsulot alohida ko'rsatiladi | Zaxiralar uchun ikkita nazorat hisobvarag'i |
| Savdo va savdodan tashqari debitorlik qarzlari | Mijozlar uchun ikkita nazorat hisobvarag'i |
| To'lanadigan ish haqi va xodimlarga berilgan qarzlar | Xodimlar uchun ikkita nazorat hisobvarag'i |

## Maxsus nazorat hisobvarag'ini yaratish

1. `Settings` yorlig'i → `Control Accounts` bo'limiga o'ting.
2. U qaysi turdagi yordamchi kitob uchun ekanini tanlang.
3. `New Control Account` tugmasini bosing.
4. `Name` maydonini, ixtiyoriy ravishda `Code` maydonini to'ldiring va `Group` maydonida u balansning qaysi guruhiga tegishli ekanini tanlang. `Create` tugmasini bosing.

## Unga yozuvlarni biriktirish

Yordamchi kitob uchun kamida bitta maxsus nazorat hisobvarag'i mavjud bo'lgach, shu yordamchi kitobdagi har bir yozuvning shaklida `Control account` maydoni paydo bo'ladi.

1. Yozuvni `Edit` tugmasi bilan oching: bank hisobvarag'i, mijoz, asosiy vosita va hokazo.
2. `Control account` maydonida nazorat hisobvarag'ini tanlang.
3. `Update` tugmasini bosing.

Maydonni bo'sh qoldirsangiz, yozuv standart nazorat hisobvarag'ida qoladi. Asosiy vositalarda ikkita maydon bor: biri boshlang'ich qiymat uchun, ikkinchisi jamg'arilgan amortizatsiya uchun.

Yozuvning o'tgan va kelgusi barcha operatsiyalari birdaniga yangi nazorat hisobvarag'iga o'tadi. Agar standart nazorat hisobvarag'idan boshqa hech bir yozuv foydalanmay qolsa, u hisobvaraqlar rejasidan yo'qoladi. U baribir standart bo'lib qoladi: `Control account` maydoni bo'sh qoldirilgan yangi yozuv uni qaytaradi.

::: example Asosiy vositalar toifalar bo'yicha
Biznes yer va binolarni, avtotransport vositalarini va mebelni alohida qatorlarda, har birini o'z jamg'arilgan amortizatsiyasi bilan ko'rsatmoqchi.

1. `Settings` → `Control Accounts` bo'limida boshlang'ich qiymati bo'yicha asosiy vositalar uchun uchta nazorat hisobvarag'ini yarating: «Yer va binolar», «Avtotransport vositalari» va «Mebel».
2. Jamg'arilgan amortizatsiya uchun yana uchtasini yarating: «Yer va binolar, jamg'arilgan amortizatsiya» va qolgan ikkitasi uchun ham xuddi shunday.
3. Oltalasini ham balansning bitta guruhiga joylang, shunda har bir boshlang'ich qiymat qatori o'z amortizatsiya qatori bilan yonma-yon turadi.
4. `Fixed Assets` yorlig'ida har bir aktivni tahrirlang va uning ikkita nazorat hisobvarag'ini tanlang.
:::

::: example Kredit karta
1. `Settings` → `Control Accounts`, turi bank hisobvaraqlari, `New Control Account`, nomi «Kredit kartalar», guruhi `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nomi «Company Visa», `Control account` maydonida «Kredit kartalar».
3. Karta orqali qilingan xaridlarni «Company Visa» hisobvarag'idan to'lovlar sifatida qayd eting. Karta qarzini so'ndirishni bank hisobvarag'ingizdan «Company Visa» hisobvarag'iga hisoblararo o'tkazma sifatida qayd eting.

Endi kartaning qoldig'i majburiyatlar ostida ko'rinadi.
:::

## Endi kerak bo'lmay qolganda

Nazorat hisobvarag'ini `Edit` tugmasi bilan oching va `Inactive` katakchasini belgilang. U tanlov ro'yxatlaridan yashiriladi va tarixini saqlab qoladi. Faqat o'zingiz yaratgan nazorat hisobvaraqlarini nofaol qilish mumkin, o'rnatilganlarini emas.
