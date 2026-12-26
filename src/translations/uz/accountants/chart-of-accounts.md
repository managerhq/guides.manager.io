---
title: "Hisobvaraqlar rejasi"
description: "Hisobvaraqlar ro'yxatini qanday tuzish kerak. Guruhlar, oraliq jamilar, Manager o'zi qo'shadigan hisobvaraqlar va tuzilma hisobotlaringizni qanday belgilashi."
sourceHash: "ec0c81c82ef0"
---
Hisobvaraqlar rejasi operatsiyalaringiz taqsimlanadigan hisobvaraqlar ro'yxatidir. Manager'da u ayni paytda `Summary` yorlig'ining, balansning va foyda va zarar hisobotining tuzilishi hamdir: bu yerda qanday tartib o'rnatsangiz, ular ham shu tartibda ko'rsatiladi.

Uni `Settings` yorlig'i → `Chart of Accounts` bo'limida oching.

## Ikki tomon

Ekranda ikkita panel bor.

| Panel | Nimalarni o'z ichiga oladi | Tugmalar |
|---|---|---|
| `Balance Sheet` | Uchta o'zgarmas sarlavha: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Daromad va xarajat guruhlaringiz hamda hisobvaraqlaringiz | `New Group`, `New Account`, `New Total` |

Har bir qatorda `Edit` tugmasi va uni yuqoriga yoki pastga siljitish uchun strelkalar bor.

Tanlanadigan «hisobvaraq turi» yo'q. Hisobvaraq aktiv hisoblanadi, chunki siz uni `Assets` ostiga qo'ygansiz. U xarajat hisoblanadi, chunki siz uni xarajat guruhiga qo'ygansiz.

`Assets` va `Liabilities` sarlavhalarining nomini o'zgartirib bo'lmaydi. `Equity` sarlavhasini esa o'zgartirish mumkin: yonidagi `Edit` tugmasini bosib, uni, masalan, klub uchun «A'zolar mablag'lari» yoki xayriya tashkiloti uchun «Jamg'arilgan mablag'lar» deb nomlang.

## Tuzishdan oldin rejalashtiring

Hisobotlaringiz sizga nimalarni ko'rsata olishini reja belgilaydi, shuning uchun operatsiyalarni kiritishdan oldin unga bir necha daqiqa ajrating.

- **Topshirishingiz shart bo'lgan shakllardan boshlang.** Agar soliq deklaratsiyangizda avtotransport xarajatlari va safar xarajatlari alohida so'ralsa, ularni alohida hisobvaraq qiling. Topshirish muddati kelganda bitta hisobvaraqni bo'lib chiqqandan ko'ra, boshidanoq shaklga mos hisobvaraqlarga yozib borish ancha oson.
- **Nimalarni taqqoslashni xohlashingizni o'ylab ko'ring.** Oyma-oy yoki yilma-yil ko'rmoqchi bo'lgan har bir raqam uchun bittadan hisobvaraq oching. Hech qachon foydalanmaydigan tafsilotlarni yig'mang.
- **Uzoq xizmat qiladigan hisobvaraqlar oching.** Operatsiyalari bor hisobvaraqni o'chirib bo'lmaydi. «Tadbirlar» yaxshi hisobvaraq. «2026-yilgi xayriya kechasi» esa yaxshi emas: u yillar o'tib ham hisobotlaringizda turaveradi. Bir martalik ishlar uchun [loyiha](/accountants/divisions-and-projects/)dan foydalaning va hech qachon har bir mijozga alohida hisobvaraq ochmang.
- **Nima qayerga yozilishini yozib qo'ying.** Har bir hisobvaraq uchun unga qaysi operatsiyalar tegishli ekanini aytadigan bir qator izoh sizdan keyin hisob yuritadigan odamga yordam beradi.

::: tip Sinov biznesida sinab ko'ring
Ikkinchi biznes yarating, rejani o'sha yerda tuzing va bir nechta odatiy operatsiyani kiriting. `Summary` yorlig'iga va hisobotlarga qarang. Sinov biznesini tashlab yuborish haqiqiy hisobni qayta tashkil qilishdan osonroq.
:::

## Daromad yoki xarajat hisobvarag'ini qo'shish

1. `Profit and Loss Statement` tomonida `New Account` tugmasini bosing.
2. Shaklni to'ldiring va `Create` tugmasini bosing.

| Maydon | Vazifasi |
|---|---|
| `Name` | Hisobvaraqning ekranda va hisobotlarda ko'rinadigan nomi |
| `Code` | Ixtiyoriy. Kodlardan foydalansangiz, hisobvaraq ro'yxatlarda «Kod - Nom» ko'rinishida chiqadi |
| `Group` | U qaysi guruhda turishi. Guruhi yo'q hisobvaraq `Uncategorized` ostida ko'rsatiladi |
| `Cash Flow Statement` | Harakatlar operatsion, investitsiya yoki moliyaviy faoliyat sifatida hisoblanishi |
| `Autofill` → `Line description` | Shu hisobvaraq tanlanganda qatorga qo'yiladigan matn |
| `Autofill` → `Tax Code` | Shu hisobvaraq tanlanganda qatorga qo'yiladigan soliq kodi. Soliq kodingiz bo'lgandan keyin ko'rinadi |
| `Inactive` | Hisobvaraqni tarixiga tegmasdan ro'yxatlardan yashiradi |

::: tip Kam sonli hisobvaraqlardan boshlang
Hisobvaraqni uning jamisini hisobotda ko'rishni xohlagan paytingizda oching. «Avto ulov xarajatlari» foydali. Har bir avtomobil uchun alohida hisobvaraq esa kamdan-kam hollarda kerak bo'ladi: buning uchun [loyihalar yoki bo'limlar](/accountants/divisions-and-projects/)dan yoki maxsus maydondan foydalaning.
:::

## Foyda va zarar tomonidagi guruhlar va jamilar

Guruhlar hisobvaraqlarni oraliq jamisi bor sarlavha ostiga to'playdi. Guruh yaratayotganda uning `Income group`, `Expense group` yoki boshqa guruhga nisbatan `Subgroup of` ekanini ko'rsatasiz.

`New Total` tugmasi guruhlar orasiga o'sib boruvchi jami qatorini qo'shadi. Ko'p bosqichli hisobot shu yo'l bilan hosil qilinadi:

| Qator | Turi |
|---|---|
| Sotuvlar | Daromad guruhi |
| Sotilgan mahsulot tannarxi | Xarajat guruhi |
| **Yalpi foyda** | Jami |
| Operatsion xarajatlar | Xarajat guruhi |
| **Operatsion foyda** | Jami |
| Boshqa daromadlar | Daromad guruhi |
| Moliyaviy xarajatlar | Xarajat guruhi |
| **Sof foyda (zarar)** | Yakuniy jami, u doim mavjud. Nomini o'zgartirishingiz mumkin |

## Balans hisobvarag'ini qo'shish

`Balance Sheet` tomonida `New Account` tugmasini bosing. Maydonlar bir xil. O'z balans hisobvaraqlaringizni Manager'da maxsus funksiyasi bo'lmagan narsalar uchun ishlating, masalan, qarz, oldindan to'langan xarajatlar, hisoblangan xarajatlar yoki to'langan garov puli uchun.

«Joriy aktivlar» va «Uzoq muddatli aktivlar» kabi sarlavhalar yaratish uchun `New Group` tugmasidan foydalaning. Guruhlar guruhlar ichida joylashishi mumkin.

Balans hisobvarag'ini yaratishdan oldin Manager'da buning uchun tayyor funksiya yo'qligini tekshiring:

| Nima uchun | Oddiy hisobvaraq o'rniga mana bundan foydalaning |
|---|---|
| Bank hisobvaraqlari, naqd pul, kredit kartalar | `Bank and Cash Accounts` yorlig'i |
| Mijozlarning sizdan qarzi | `Customers` va `Sales Invoices` |
| Sizning ta'minotchilardan qarzingiz | `Suppliers` va `Purchase Invoices` |
| Uskunalar va transport vositalari | `Fixed Assets` |
| Tovar zaxiralari | `Inventory Items` |
| Mulkdorlarning kiritgan mablag'lari va olgan pullari | `Capital Accounts` |
| Bir turdagi ko'plab qarzlar yoki depozitlar | `Special Accounts` |
| Xodimlarga to'lanishi kerak bo'lgan ish haqi | `Employees` va `Payslips` |

Ularning har biri qoldiqni har bir bank hisobvarag'i, mijoz, aktiv yoki shaxs bo'yicha alohida yuritadi, oddiy hisobvaraq esa buni qila olmaydi.

::: warning O'zingizning «Debitorlik qarzlar» hisobvarag'ingizni ochmang
Agar shu nom bilan oddiy hisobvaraq yaratsangiz, Manager savdo hisob-fakturalarini mijozlarga bog'lay olmaydi, qarzlarni muddatlari bo'yicha tahlil qila olmaydi hamda avans yoki ortiqcha to'lovni hisob-fakturaga hisobga o'tkaza olmaydi. Qo'lda ochilgan «Kreditorlik qarzlar» hisobvarag'i haqida ham shuni aytish mumkin. Mijoz yoki ta'minotchi qo'shing, shunda haqiqiy hisobvaraq paydo bo'ladi.
:::

## Manager siz uchun qo'shadigan hisobvaraqlar

Biror funksiyadan foydalanishni boshlaganingizda, unga kerakli hisobvaraqlar rejada paydo bo'ladi. Ularning nomini o'zgartirishingiz, kod berishingiz va boshqa guruhga ko'chirishingiz mumkin. Funksiya ishlatilayotgan paytda ularni o'chira olmaysiz. Nomi o'zgartirilgan o'rnatilgan hisobvaraq bu ekranda yangi nomi yonida ustidan chizilgan asl nomini ham ko'rsatib turadi, shuning uchun uning nima ekanini har doim bilib olasiz. Misollar:

| Hisobvaraq | Qachon paydo bo'ladi |
|---|---|
| `Retained earnings` | Har doim |
| `Cash & cash equivalents` | Bank yoki naqd pul hisobvarag'ini qo'shganingizda |
| `Accounts receivable` | Mijoz qo'shganingizda |
| `Accounts payable` | Ta'minotchi qo'shganingizda |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Inventar buyumini qo'shganingizda |
| `Tax payable` | Stavkasi bor soliq kodini qo'shganingizda |
| `Employee clearing account` | Xodim qo'shganingizda |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Asosiy vosita qo'shganingizda |
| `Capital Accounts` | Kapital hisobvarag'ini qo'shganingizda |
| `Foreign exchange gains (losses)` | Chet el valyutasini qo'shganingizda |

To'liq ro'yxat [O'rnatilgan hisobvaraqlar](/reference/built-in-accounts/) sahifasida.

::: tip O'rnatilgan hisobvaraqlarni oldindan tartibga soling
O'rnatilgan hisobvaraq faqat uning funksiyasida yozuv paydo bo'lgandan keyin ko'rinadi. Uni ish boshlashdan oldin joylashtirish, nomini o'zgartirish va kod berish uchun hozirning o'zida bitta yozuv qo'shing: bank hisobvarag'i, mijoz, asosiy vosita. Hisobvaraq paydo bo'ladi va siz uni tartibga sola olasiz.
:::

## Tartibga keltirish

Hisobvaraqlar va guruhlarni siljitish uchun har bir qatordagi strelkalardan foydalaning. Bu yerdagi tartib `Summary` yorlig'idagi va moliyaviy hisobotlardagi tartibdir. Odatda aktivlar eng likvidlisidan eng kam likvidlisiga qarab (bank, debitorlik qarzlari, zaxiralar, asosiy vositalar), majburiyatlar esa to'lov muddati eng yaqinidan eng uzog'iga qarab joylashtiriladi.

## Rejani keyinchalik o'zgartirish

- Hisobvaraqning **nomini o'zgartirish yoki uni ko'chirish** istalgan vaqtda xavfsiz. Oldingi davrlar hisobotlari yangi nom va joydan foydalanadi, chunki bosh kitob har safar yangidan hisoblab chiqiladi.
- Ikki hisobvaraqni **birlashtirish**: birlashtirish tugmasi yo'q. Operatsiyalarni bir hisobvaraqdan ikkinchisiga ko'chirish uchun operatsiyalar saqlanadigan yorliqlarda `Batch Recode` funksiyasidan yoki qidirib qayta kodlashdan foydalaning, so'ng bo'sh qolganini o'chiring. Qarang: [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/).
- Hisobvaraqni **o'chirish** faqat undan hech narsa foydalanmayotgan bo'lsa ishlaydi. Aks holda uni `Inactive` deb belgilang.

## Tayyor rejalar

Agar noldan boshlashni istamasangiz, yuqori paneldagi `Extensions` bo'limiga qarang. U yerda hisobvaraqlar rejasini tuzish vositasi bor, ayrim mamlakat paketlari esa tayyor rejani o'z ichiga oladi. Qarang: [Kengaytmalar](/customize/extensions/).
