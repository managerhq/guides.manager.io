---
title: "Bank va naqd pul hisobvaraqlari"
description: "Bank hisobvaraqlaringiz, kassalaringiz va kredit kartalaringizni qo'shing hamda Manager ularning har biri uchun ko'rsatadigan qoldiqlarni tushunib oling."
sourceHash: "cf1b30d7cb99"
---
Manager dasturida bank yoki naqd pul hisobvarag'i biznes pul saqlaydigan har qanday joydir: joriy hisob, jamg'arma hisobvarag'i, kassa, mayda xarajatlar kassasi, PayPal kabi to'lov xizmati yoki kredit karta. Manager ularning barchasi bilan bir xil ishlaydi.

Agar hali yoqmagan bo'lsangiz, yorliqlar ostidagi `Customize` tugmasi orqali `Bank and Cash Accounts` yorlig'ini yoqing.

## Hisob qo'shish

1. `Bank and Cash Accounts` yorlig'ini oching va `New Bank or Cash Account` tugmasini bosing.
2. Shaklni to'ldiring va `Create` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Name` | Hisobni qanday atashingiz, masalan «ANZ korxona hisobi» yoki «Do'kon kassasi» |
| `Code` | Ixtiyoriy qisqa kod |
| `Currency` | Faqat chet el valyutalaringiz bo'lsa ko'rinadi. Asosiy valyutangiz uchun bo'sh qoldiring |
| `Division` | Faqat bo'limlardan foydalansangiz ko'rinadi |
| `Control account` | Faqat bank hisobvaraqlari uchun o'zingiz nazorat hisobvaraqlarini yaratgan bo'lsangiz ko'rinadi. Kredit kartani majburiyat sifatida ko'rsatish uchun foydalaning: [Nazorat hisobvaraqlari](/accountants/control-accounts/) qo'llanmasiga qarang |
| `International Bank Account Number (IBAN)` | IBAN raqamini yozib qo'yish uchun belgilang |
| `Can have pending transactions` | To'lov bank uni amalga oshirishidan oldin qayd etilishi mumkin bo'lgan hisoblar uchun belgilang. Quyida tushuntirilgan |
| `Credit limit` | Overdraft yoki karta limitini yozib qo'yish uchun belgilang |
| `Inactive` | Yopilgan hisobni ro'yxatlardan yashiradi |

Yangi hisobning qoldig'i nolga teng. Unda allaqachon turgan pulni kiritish uchun `Settings` yorlig'i → `Starting Balances` → `Bank and Cash Accounts` bo'limiga o'ting. [Boshlang'ich qoldiqlar](/accountants/starting-balances/) qo'llanmasiga qarang.

::: note Faqat biznesga tegishli hisoblarni qo'shing
Biznes uchun faqat ahyon-ahyonda ishlatiladigan shaxsiy bank hisobvarag'i yoki shaxsiy kartani qo'shmang. Buning o'rniga u bilan sotib olingan narsalarni [xarajat da'vosi](/purchases/expense-claims/) sifatida qayd eting.
:::

Birinchi hisobni qo'shganingizda hisobvaraqlar rejangizda ikkita hisobvaraq paydo bo'ladi: balansda barcha bank va naqd pul hisobvaraqlaringizni jamlab ko'rsatadigan `Cash & cash equivalents` hamda [Hisoblararo o'tkazmalar](/banking/transfers/) qo'llanmasida tushuntirilgan `Inter Account Transfers`.

## Pul kirimi va chiqimi

Bank yoki naqd pul hisobvarag'idagi harakatlar uchta yorliqda qayd etiladi:

| Yorliq | Nimani qayd etadi |
|---|---|
| `Receipts` | Qabul qilingan pul |
| `Payments` | To'langan pul |
| `Inter Account Transfers` | Bir hisobingizdan boshqasiga o'tkazilgan pul |

[Kirim kvitansiyalari va to'lovlar](/banking/receipts-and-payments/) qo'llanmasiga qarang.

## Ustunlar

| Ustun | Ma'nosi |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Hali hisobvaraq tanlanmagan import qilingan operatsiyalar. Ular bilan shug'ullanish uchun sonni bosing |
| `Cleared balance` | Bank amalga oshirgan operatsiyalar jami. U bank ko'chirmangizga mos kelishi kerak |
| `Pending deposits` | Siz qabul qilingan deb qayd etgan, ammo bank hali amalga oshirmagan pul |
| `Pending withdrawals` | Siz qayd etgan, ammo bank hali amalga oshirmagan to'lovlar |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Hammasi bankdan o'tgach hisobda qoladigan summa. Hisob-kitobingizdagi qoldiq aynan shu |
| `Last Bank Reconciliation` | Hisob bo'yicha eng so'nggi bank solishtiruvining sanasi |

Qaysi ustunlar ko'rsatilishini `Edit columns` (ustunlarni tahrirlash, ekranda kirill yozuvida) tugmasi orqali tanlang.

## Kutilayotgan va bankdan o'tgan operatsiyalar

Ba'zi operatsiyalar vaqt talab qiladi. Siz chekni oyning 28-kunida yozasiz, ta'minotchi esa uni 4-kuni bankka topshiradi. Juma kuni karta orqali to'lovlar qabul qilasiz, pul esa hisobingizga dushanba kuni tushadi.

Agar hisobda `Can have pending transactions` belgilangan bo'lsa, shu hisobdagi har bir kirim kvitansiyasi, to'lov va o'tkazmada `Cleared` maydoni bo'ladi:

| Tanlov | Ma'nosi |
|---|---|
| `On the same date` | Bank uni operatsiya sanasining o'zida amalga oshirgan |
| `On a later date` | Operatsiya bank ko'chirmasida ko'ringan sanani kiriting. Hali kutayotgan bo'lsangiz, sanani bo'sh qoldiring: shunda operatsiya `Pending` holatida bo'ladi |

Hisob-kitobingizda operatsiya o'z sanasidan boshlab hisobga olinadi. Bank ko'chirmasi bilan solishtirishda esa u bankdan o'tgan sanasidan boshlab hisobga olinadi. [Bank solishtiruvi](/banking/reconciliation/) aynan shu farqqa tayanadi.

Kassa uchun `Can have pending transactions` belgisini qo'ymang. Naqd pul hech qachon kutilayotgan holatda bo'lmaydi. Faqat ko'chirmalarni import qilish orqali to'ldiradigan bank hisobvarag'ingiz uchun ham uni belgilamasangiz bo'ladi: import qilingan operatsiyalar doim o'z sanasida bankdan o'tgan hisoblanadi.

### Kutilayotgan operatsiya bankdan o'tganda

`Bank and Cash Accounts` yorlig'ida kerakli hisob uchun `Pending deposits` yoki `Pending withdrawals` ustunidagi summani bosing. Manager hali kutilayotgan operatsiyalar ro'yxatini ko'rsatadi. Bankka yetib borgan operatsiya yonidagi `Edit` tugmasini bosing va ko'chirmadagi sanani kiriting.

## Naqd pul hisobvaraqlari

Naqd pul saqlanadigan har bir joy uchun alohida naqd pul hisobvarag'i yarating: «Do'kon kassasi», «Mayda xarajatlar kassasi». Naqd savdoni kassaga kirim kvitansiyasi sifatida, tushumni bankka topshirishni esa kassadan bank hisobvarag'iga hisoblararo o'tkazma sifatida qayd eting.

Naqd pulni muntazam sanab, Manager dasturidagi qoldiq bilan taqqoslang. Agar ular farq qilsa, «Kassadagi ortiqcha va kamomad» kabi hisobvaraqqa to'lov (kamomad) yoki kirim kvitansiyasi (ortiqcha) qayd eting.

## Kredit kartalar

Biznesga tegishli kredit karta manfiy qoldiqli bank hisobvarag'idir. Xaridlar kartadan qilingan to'lovlar bo'lgani uchun qoldiq kamayadi. Qaytarilgan pullar va karta qarzini to'lash uni yana oshiradi.

1. Kartani bank hisobvarag'i sifatida qo'shing. Karta limitini yozib qo'yish uchun `Credit limit` katakchasini belgilang.
2. Har bir xaridni kartadan qilingan to'lov sifatida qayd eting.
3. Karta qarzini to'lashni bank hisobvarag'ingizdan kartaga hisoblararo o'tkazma sifatida qayd eting.

Agar Manager dasturidan foydalanishni boshlaganingizda karta bo'yicha qarzingiz bo'lgan bo'lsa, uning boshlang'ich qoldig'ini manfiy summa sifatida kiriting.

Kartani balansda ikki xil usulda ko'rsatish mumkin. Ikkalasi ham to'g'ri.

| Karta qayerda ko'rinadi | Qanday qilinadi | Nima uchun qulay |
|---|---|---|
| `Cash & cash equivalents` ichida, uni kamaytirib | Hech narsa qilmang. Bu standart holat | Karta qarzi to'langach qancha pulingiz qolishini bir qarashda ko'rish uchun |
| Majburiyat sifatida | Majburiyatlar (ekranda «Passiv») ostida bank hisobvaraqlari uchun, masalan, «Kredit kartalar» nomli nazorat hisobvarag'ini yarating va uni kartadagi `Control account` maydonida tanlang. [Nazorat hisobvaraqlari](/accountants/control-accounts/) qo'llanmasiga qarang | Bor pulingiz bilan qarzingizni alohida ko'rish uchun. Kartani har oy to'liq yopmasangiz, shu usul yaxshiroq |

`Bank and Cash Accounts` yorlig'ida kartaning qoldig'i har ikki holatda ham manfiy bo'ladi. `Summary` yorlig'idagi majburiyatlar ostida esa xuddi shu qoldiq musbat qarz summasi sifatida ko'rsatiladi.

## Qo'lda kiritish o'rniga ko'chirmalarni import qilish

Agar bankingiz ko'chirmalarni yuklab olish imkonini bersa, har bir kirim kvitansiyasi va to'lovni qo'lda kiritish o'rniga ularni import qilib, qatorlarini turkumlashingiz mumkin. [Bank ko'chirmalarini import qilish](/banking/import-bank-statements/) qo'llanmasiga qarang.
