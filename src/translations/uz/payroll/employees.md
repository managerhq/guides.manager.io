---
title: "Xodimlar"
description: "Ish haqi to'laydigan odamlaringizni qo'shing va Manager har biri uchun yuritadigan qoldiqni tushunib oling."
sourceHash: "8b2e4ff1237c"
---
`Employees` yorlig'ida ish haqi oladigan odamlaringiz saqlanadi. Manager har biri uchun joriy qoldiq yuritadi: biznes unga qancha qarzdor yoki u biznesga qancha qarzdor.

Yorliqlar ostidagi `Customize` tugmasi orqali `Employees` yorlig'ini yoqing.

## Bu yorliq sizga kerakmi?

::: note Kim xodim hisoblanadi
Buni mahalliy qonunchilik hal qiladi. Muntazam haq oladigan odam baribir sherik yoki yakka tartibdagi tadbirkor bo'lishi mumkin, unda uning olgani [mulkdor olgan mablag'](/assets/capital-accounts/) bo'ladi, yoki subpudratchi bo'lishi mumkin, unda u [ta'minotchi](/purchases/suppliers/) bo'ladi. Odamni unga to'laydiganingiz ish haqi bo'lgandagina xodim sifatida kiriting.
:::

Agar ish haqini hisoblash xizmati yoki buxgalteringiz ish haqini hisoblab, har bir odam bo'yicha yozuvlarni yuritsa, sizga `Employees` ham, `Payslips` ham umuman kerak bo'lmasligi mumkin. Buning o'rniga har bir ish haqi to'lovini xizmat bergan raqamlar asosida bir nechta umumiy summa bilan qayd eting: to'langan ish haqi hamda o'tkazilgan soliq va boshqa summalar. Ish haqi qoidalari murakkab yoki tez-tez o'zgaradigan joylarda bu soddaroq yo'l.

Manager ish haqi varaqalarini tuzib berishini va har bir odam bo'yicha qoldiq yuritishini istasangiz, bu yorliqlardan foydalaning.

## Xodim qo'shish

`Employees` yorlig'ini oching, `New Employee` tugmasini bosing, shaklni to'ldiring va `Create` tugmasini bosing.

| Maydon | Vazifasi |
|---|---|
| `Name` | Ish haqi varaqalarida chop etiladi |
| `Code` | Ixtiyoriy: xodimning tabel raqami |
| `Address` | Ish haqi varaqalarida chop etiladi |
| `Email` | Ish haqi varaqalarini elektron pochta orqali yuborganingizda ishlatiladi |
| `Currency` | Xodimga chet el valyutasida haq to'lansa |
| `Division` | Bo'limlardan foydalansangiz |
| `Control account` | Xodimlar uchun maxsus nazorat hisobvaraqlarini yaratgan bo'lsangiz |
| `Inactive` | Ishdan ketgan odamni yashiradi. Uning tarixi saqlanib qoladi. Qaytib kelsa, belgini olib tashlang |

Manager'dan foydalanishni boshlagan kuningiz xodimga ish haqidan qarzingiz bo'lgan yoki u sizga qarzdor bo'lgan bo'lsa, buni `Settings` yorlig'i → `Starting Balances` → `Employees` bo'limida kiriting. [Boshlang'ich qoldiqlar](/accountants/starting-balances/) qo'llanmasiga qarang.

## Xodimning qoldig'i

Har bir xodimning qoldig'i `Employee clearing account` degan hisobvaraqda turadi, u balansingizda majburiyatlar ostida ko'rinadi.

| Nima sodir bo'ladi | Qoldiqqa ta'siri |
|---|---|
| Ish haqi varaqasini yozasiz | Qo'lga beriladigan summaga oshadi: siz unga qarzdorsiz |
| Uning ish haqini to'laysiz | Kamayadi |
| U o'zi to'lagan xarajatlarini qoplab berishni so'raydi | Oshadi |
| Unga avans berasiz | Kamayadi, noldan pastga tushishi ham mumkin: u sizga qarzdor |

Ro'yxatda qoldiq va holat ko'rsatiladi:

| `Status` | Ma'nosi |
|---|---|
| `Paid` | Qoldiq nolga teng |
| `Unpaid` | Siz xodimga qarzdorsiz |
| `Paid in advance` | Xodim sizga qarzdor yoki unga ish haqi varaqasidan oldin to'langan |

Qoldiq ortidagi ish haqi varaqalari va to'lovlarni ko'rish uchun uni bosing.

`Amount to pay` tugmasi siz qarzdor bo'lgan barcha xodimlarni ro'yxat qilib beradi, bu ish haqi kuni qo'l keladi.

## Odatdagi tartib

1. Ish haqi davri uchun har bir xodimga **ish haqi varaqasi yarating**. U ish haqi xarajatini va qarzingizni qayd etadi. [Ish haqi varaqalari](/payroll/payslips/) qo'llanmasiga qarang.
2. Har bir xodimga **to'lang**. Qatorida `Employee clearing account` va xodim ko'rsatilgan to'lovni qayd eting.
3. Ushlab qolgan summalaringizni **soliq organiga** va pensiya jamg'armalariga to'lang.

## Xodimlarga avans va qarzlar

Avans berish uchun `Employee clearing account` → xodim ko'rsatilgan to'lovni qayd eting. Uning holati `Paid in advance` bo'ladi. Keyingi ish haqi varaqasi uni kamaytiradi.

Ko'p oylar davomida qaytariladigan uzoqroq muddatli qarz uchun xodimlarga mo'ljallangan, masalan «Xodimlarga berilgan qarzlar» deb nomlangan alohida maxsus nazorat hisobvarag'ini afzal ko'rishingiz mumkin, shunda qarzlar to'lanmagan ish haqi bilan aralashib ketmaydi. [Nazorat hisobvaraqlari](/accountants/control-accounts/) qo'llanmasiga qarang.

Yana bir yo'li qarzni xodimning qoldig'iga qo'shmasdan, qaytarish to'lovlarini uning ish haqidan ushlab qolishdir:

1. Hisobvaraqlar rejasida aktiv hisobvarag'ini yarating, masalan «Xodimlarga berilgan qarzlar».
2. Qarzni berganingizda shu hisobvaraqqa to'lovni qayd eting.
3. Hisobvarag'i «Xodimlarga berilgan qarzlar» bo'lgan, masalan «Qarzni qaytarish» degan ushlanma turidagi [ish haqi varaqasi bandini](/payroll/payslips/) yarating.
4. Qarz to'liq qaytarilguncha shu ushlanmani har bir ish haqi varaqasiga qo'shing.

Shunda har bir ish haqi varaqasi qarzni ham, xodimning qo'lga oladigan summasini ham bir xil miqdorga kamaytiradi. Oddiy hisobvaraq barcha xodimlar uchun bitta umumiy summani saqlaydi, shu sababli bu usul kuzatiladigan qarzlari oz bo'lgan biznesga mos keladi.

## Hisobotlar

| Hisobot | Nimani ko'rsatadi |
|---|---|
| `Employee Summary` | Davr bo'yicha har bir xodimning ish haqi varaqalari jami summalari |
| `Employee Statements (Transactions)` | Xodim bo'yicha har bir ish haqi varaqasi va to'lov |
| `Payslip Summary` | Davr bo'yicha ish haqi varaqasining har bir bandi jami summalari |
| `Payslip Totals per Item and Employee` | Xuddi shuning o'zi, xodimlar kesimida |
