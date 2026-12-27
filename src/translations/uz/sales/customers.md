---
title: "Mijozlar"
description: "Kreditga sotadigan shaxs va korxonalaringizni qo'shing, har birining qancha qarzi borligini ko'ring va ularga ko'chirmalar jo'nating."
sourceHash: "810b109ce1fd"
---
Manager'da mijoz – siz hisob-faktura jo'natadigan va keyinroq to'laydigan shaxs. Joyida to'laydigan odam uchun mijoz kartasi kerak emas: [kirim kvitansiyasini](/banking/receipts-and-payments/) qayd eting va uning ismini yozib qo'ying.

Yorliqlar ostidagi `Customize` tugmasi orqali `Customers` yorlig'ini yoqing.

## Mijoz qo'shish

`Customers` yorlig'ini oching, `New Customer` tugmasini bosing, shaklni to'ldiring va `Create` tugmasini bosing.

| Maydon | Vazifasi |
|---|---|
| `Name` | Mijozning nomi, hujjatlarda chop etiladi |
| `Code` | Ixtiyoriy. Mijozni tanlayotganda nomi o'rniga kodini yozishingiz mumkin |
| `Credit limit` | Sizga qarzdor bo'lishiga rozi bo'lgan eng katta summa. Manager qancha kredit qolganini ko'rsatadi. U limitdan oshiq hisob-faktura yozishingizga to'sqinlik qilmaydi |
| `Currency` | Xorijiy valyutalaringiz bo'lsa ko'rinadi. Shunda bu mijozning har bir taklifi, buyurtmasi, hisob-fakturasi va kredit eslatmasi shu valyutada bo'ladi |
| `Billing address` | Taklif, buyurtma, hisob-faktura va kredit eslatmalarida avtomatik to'ldiriladi |
| `Delivery address` | Yetkazib berish qaydnomalarida to'ldiriladi. `Delivery Notes` yorlig'idan foydalansangiz ko'rinadi |
| `Email` | Mijozga hujjatni elektron pochta orqali jo'natganingizda ishlatiladi |
| `Division` | Bo'limlardan foydalansangiz ko'rinadi |
| `Control account` | Mijozlar uchun maxsus nazorat hisobvaraqlarini yaratgan bo'lsangiz ko'rinadi |
| `Autofill` → `Sales Invoice` → `Due date` | Shu mijoz uchun to'lov shartlaringiz, masalan, `Net` 30 `Days`. Mijozning yangi hisob-fakturalari shu shartlar bilan boshlanadi |
| `Autofill` → `Billable Time` → `Hourly rate` | Haq olinadigan vaqtdan foydalansangiz ko'rinadi |
| `Inactive` | Mijozni ro'yxatlardan yashiradi. Tarixi saqlanib qoladi |

::: tip Kodlar nimaga yaraydi
`Code` bir xil nomli ikki mijozni bir-biridan ajratadi. Shuningdek, u bitta yirik mijozning har bir bo'limi yoki filialini o'z hisob-fakturalari va qoldig'iga ega alohida mijoz sifatida kiritish imkonini beradi.
:::

Mijoz haqida saqlamoqchi bo'lgan boshqa har qanday ma'lumot, masalan, yetkazib berish yo'nalishi yoki savdo hududi uchun [maxsus maydon](/customize/custom-fields/) qo'shing.

Yangi mijozning qarzi yo'q. Agar Manager'dan foydalanishni boshlaganingizda mijoz sizdan allaqachon qarzdor bo'lgan bo'lsa, uning to'lanmagan hisob-fakturalarini kiriting: [Boshlang'ich qoldiqlar](/accountants/starting-balances/) qo'llanmasiga qarang.

## Mijozni olib tashlash

Mijozni faqat unga hech narsa havola qilmayotgan paytda o'chirish mumkin: `Edit`, so'ng `Delete`. Mijozda hisob-fakturalar yoki boshqa operatsiyalar paydo bo'lgach, Manager o'chirishni rad etadi va unga nimalar havola qilayotganini sanab beradi. Buning o'rniga `Inactive` katakchasini belgilang. Mijoz qaytib kelsa, belgini olib tashlang.

## Ro'yxatni o'qish

Ustunlarni tanlash uchun `Edit columns` (ustunlarni tahrirlash, ekranda kirill yozuvida) tugmasidan foydalaning. Eng foydalilari:

| Ustun | Ma'nosi |
|---|---|
| `Accounts receivable` | Mijozning hozir sizga qarzi, o'z valyutasida. Uning ortidagi operatsiyalarni ko'rish uchun bosing |
| `Status` | Qoldiq nol bo'lsa `Paid`, mijoz sizdan qarzdor bo'lsa `Unpaid`, siz undan qarzdor bo'lsangiz `Overpaid` |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Limit belgilanmagan bo'lsa bo'sh turadi |
| `Uninvoiced` | Mijoz bo'yicha hali hisob-faktura yozilmagan haq olinadigan vaqt va mijozdan undiriladigan xarajatlar. Ularga hisob-faktura yozish uchun bosing |
| `Qty to deliver` | Mijozga hisob-faktura yozilgan, lekin hali yetkazib berilmagan tovarlar |
| `Qty to invoice` | Mijozga yetkazib berilgan, lekin hali hisob-faktura yozilmagan tovarlar |
| `Withholding tax receivable` | Mijoz to'lovlardan ushlab qolgan va siz guvohnomasini kutayotgan soliq |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Mijozda ularning har biridan nechta borligi. Ularni ko'rish uchun sonni bosing |

`Accounts receivable` ustunining jami summasi buxgalteriya balansingizdagi `Accounts receivable` qatoriga teng.

## Kredit qoldig'i bor mijoz

`Overpaid` holati va manfiy `Accounts receivable` siz mijozdan qarzdor ekaningizni bildiradi. Bu quyidagi hollarda yuz beradi:

- u siz hisob-faktura yozishingizdan oldin depozit to'lagan,
- u ikki marta yoki ortiqcha to'lagan, yoki
- u to'lab bo'lganidan keyin kredit eslatmasi bergansiz.

Kredit uning keyingi hisob-fakturasiga avtomatik sarflanadi. Buning o'rniga pulni qaytarib berish uchun [Kredit eslatmalari va pulni qaytarish](/sales/credit-notes/) qo'llanmasiga qarang.

## Ko'chirmalar

Ko'chirma – mijozga qancha qarzi borligini eslatish uchun jo'natiladigan qisqa hisobot. Uning ikki turi bor, ikkalasi ham `Reports` yorlig'ida:

| Hisobot | Nimani ko'rsatadi | Qachon ishlatiladi |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Har bir to'lanmagan hisob-fakturani to'lov muddati va qoldig'i bilan | To'lovni talab qilish uchun |
| `Customer Statements (Transactions)` | Davr ichidagi har bir hisob-faktura, kredit eslatmasi va to'lovni, o'sib boruvchi qoldiq bilan | Mijoz o'z yozuvlarini siznikilar bilan solishtirmoqchi bo'lganda |

Hisobotni bosing, so'ng `New Report` ni bosing, mijoz va sanalarni tanlang va `Create` tugmasini bosing. Ko'chirmani `Print` bilan chop etish, `PDF` ga aylantirish yoki `Email` orqali jo'natish mumkin.

Ko'chirma hisobvaraqlaringizga hech qanday ta'sir qilmaydi. Operatsiyalar ko'chirmasida hisob-fakturalar debet (mijozning qarzi ortadi), to'lovlar esa kredit (mijozning qarzi kamayadi) bo'ladi.

::: note Naqd savdolar ko'chirmalarda ko'rinmaydi
Ko'chirma mijozning `Accounts receivable` qoldig'i orqali o'tgan narsalarni ko'rsatadi. Faqat daromad hisobvarag'iga kvitansiya sifatida qayd etilgan savdo bu qoldiqqa hech qachon tegmagan, shuning uchun `Paid by` maydonida mijozni tanlagan bo'lsangiz ham, u ko'rinmaydi.
:::

## Kim sizdan qarzdor va qancha kechikkan

`Reports` → `Aged Receivables` hisoboti to'lanmagan hisob-fakturalarni muddati qancha o'tganiga qarab sanab beradi. Unga har hafta qarab turing. [Barcha hisobotlar](/reports/all-reports/) qo'llanmasiga qarang.

## Mijoz portali

Server va bulut nashrlarida mijozga o'z hujjatlarini internet orqali ko'rishga ruxsat berishingiz mumkin.

### Portalni sozlash

`Settings` yorlig'i → `Customer Portals` bo'limiga o'ting, `New Customer Portal` tugmasini bosing, mijozni tanlang va u nimalarni ko'ra olishini belgilang: sotish takliflari, sotish buyurtmalari, savdo hisob-fakturalari, kredit eslatmalari, yetkazib berish qaydnomalari.

### Mijozga kirish huquqini berish

Foydalanuvchi nomi ham, parol ham yo'q. Portal – uzun tasodifiy identifikatorni o'z ichiga olgan veb-manzil, va manzilni bilgan har kim uni ocha oladi.

1. `Settings` → `Customer Portals` bo'limida portal yonidagi `View` tugmasini bosing.
2. `Customer Portal` maydonida `Go to Customer Portal` havolasi ko'rinadi. Havolaning manzilidan nusxa oling.
3. Manzilni mijozga jo'nating.

### Mijoz nimani ko'radi

- Sizdagi ma'lumotlarga ko'ra uning nomi, to'lov manzili, yetkazib berish manzili va elektron pochtasi ko'rsatilgan `Summary` sahifasi.
- Siz belgilagan har bir hujjat turi uchun ro'yxat. Hisob-fakturalar ro'yxatida har bir hisob-fakturaning jami summasi, to'lanadigan qoldig'i va to'langan-to'lanmagani ko'rinadi.
- Har bir hujjatni ochish va chop etish mumkin.

Portal faqat o'qish uchun. Mijoz hech narsani o'zgartira olmaydi, kvitansiyalar, ko'chirmalar va hisobotlarni ham ko'ra olmaydi. Portal joriy ma'lumotlaringizni o'qiydi, shuning uchun yangi yoki tahrirlangan hisob-faktura mijoz keyingi safar qaraganida ko'rinadi.

### Bilib qo'yish kerak bo'lgan narsalar

- Mijozning brauzeri sizning Manageringizga ulana olishi kerak. Bulut nashrida bu har doim shunday. Server nashrida serveringizga internetdan kirish mumkin bo'lishi kerak. Ish stoli nashrida havola faqat o'z kompyuteringizda ochiladi.
- Mijoz ko'radigan narsalarni o'zgartirish uchun portalni tahrirlang va hujjat turlarini belgilang yoki belgisini olib tashlang.
- Portalni yopish uchun uni tahrirlang va `Delete` tugmasini bosing. Manzil shu zahoti ishlamay qoladi.

::: warning Havolaga kalitdek munosabatda bo'ling
Manzilni qo'lga kiritgan har kim o'sha hujjatlarni, ulardagi narxlaringiz bilan birga ko'radi. Uni taxmin qilib topib bo'lmaydi, lekin boshqalarga uzatish mumkin. Faqat mijozga kerakli hujjat turlarini belgilang va manzil begona qo'llarga tushib qolsa, portalni o'chirib tashlang.
:::

## Ayni paytda mijoz ham bo'lgan ta'minotchi

Uni har bir yorliqda bir martadan yarating. Mijozning `View` ekranida `Copy to` → `New Supplier` uning ma'lumotlarini ko'chirib beradi. Uning ikki qoldig'i alohida yuritiladi. Birini ikkinchisi hisobiga qoplash uchun [Ta'minotchilarga to'lash](/purchases/paying-suppliers/) qo'llanmasiga qarang.
