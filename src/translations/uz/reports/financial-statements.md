---
title: "Moliyaviy hisobotlar"
description: "Foyda va zarar hisoboti, buxgalteriya balansi, pul oqimlari to'g'risidagi hisobot va kapitaldagi o'zgarishlar to'g'risidagi hisobotni taqqoslash ustunlari bilan yarating."
sourceHash: "3a6493047119"
---
Moliyaviy hisobotlar egalarga, banklarga va soliq organlariga beradigan hisobotlaringizdir. Ular `Reports` yorlig'ida, `Financial Statements` sarlavhasi ostida turadi.

## Manager'da hisobotlar qanday ishlaydi

Hisobotlar hujjatlar kabi saqlanadi.

1. Hisobot nomini bosing. Shu turdagi avval yaratgan hisobotlaringizni ko'rasiz.
2. `New Report` tugmasini bosing.
3. Formani to'ldiring va `Create` tugmasini bosing.

Hisobot har safar ochganingizda qaytadan hisoblab chiqiladi, shuning uchun u doim joriy ma'lumotlaringizni aks ettiradi. Bu yilgi variantini tayyorlash uchun o'tgan yilgisini oching, `Clone` tugmasini bosing va sanalarni o'zgartiring.

Manager hisobotning ta'rifini saqlaydi: sanalari, sarlavhasi, ustunlari va parametrlarini. Raqamlarni saqlamaydi. Bundan ikki narsa kelib chiqadi:

- Saqlangan hisobotni o'chirsangiz, hech narsa yo'qolmaydi. Uni qayta yaratib, o'sha raqamlarni olishingiz mumkin, chunki operatsiyalarga tegilmagan.
- Hisobotni yilning birinchi kunidayoq butun yil uchun sozlab qo'yishingiz mumkin. Har safar ochganingizda u yil boshidan shu kungacha bo'lgan holatni ko'rsatadi.

Hisobotdagi har bir raqamni bosib, uning ortidagi operatsiyalarni ko'rish mumkin. Hisobotni `Print` tugmasi bilan chop etishingiz, `PDF` yaratishingiz, `Email` orqali yuborishingiz yoki elektron jadvalga qo'yish uchun `Copy to clipboard` tugmasini bosishingiz mumkin.

## Ko'pchilik hisobotlarda uchraydigan parametrlar

| Parametr | Nima qiladi |
|---|---|
| `Title`, `Description` | Hisobotdagi sarlavha |
| Ustunlar | Bir yoki bir nechta davr. Quyiga qarang |
| `Accounting method` | `Accrual basis` yoki `Cash basis`. [Foyda pul emas](/concepts/profit-vs-cash/) qo'llanmasiga qarang |
| `Rounding` | Raqamlarni yaxlitlaydi, masalan butun birliklargacha yoki minglargacha |
| `Groups to collapse` | Hisobvaraqlar guruhini bitta qator sifatida ko'rsatadi |
| `Show account codes` | Hisobvaraq nomlari yonida kodlarni ko'rsatadi |
| `Exclude zero balances` | Bo'sh hisobvaraqlarni tashlab ketadi |
| `Footer` | Pastki qismdagi matn |

## Taqqoslash ustunlari

Hisobotda bir nechta ustun bo'lishi mumkin. Har bir ustunning o'z sanalari, ba'zi hisobotlarda esa o'z bo'limi bo'ladi.

Ustun qo'shish uchun `Add comparative column` tugmasini bosing. Qo'llanish misollari:

| Sizga kerak | Ustunlar |
|---|---|
| Bu yilni o'tgan yil bilan taqqoslash | Har bir yilning sanalari bilan ikkita ustun |
| Oyma-oy | O'n ikkita ustun, har bir oyga bittadan |
| Filialma-filial | Har bir [bo'limga](/accountants/divisions-and-projects/) bittadan ustun, sanalari bir xil |
| Joriy va jamlanma | Bitta ustun oy uchun, bittasi yil boshidan shu kungacha |

## Foyda va zarar bayonnomasi

Davr uchun daromaddan xarajatlarni ayirgandagi natija. Har bir ustunda `From` va `To` sanalari, ixtiyoriy nom va ixtiyoriy bo'lim bo'ladi.

Uning tuzilishi, jumladan yalpi foyda kabi oraliq jamlar, [hisobvaraqlar rejangizning](/accountants/chart-of-accounts/) foyda va zarar qismidan olinadi.

Uni qanday o'qish kerak:

| Qator | Qaysi savolga javob beradi |
|---|---|
| Sotuv minus sotish tannarxi = yalpi foyda | Tovarlarni o'zingizga tushgan narxdan qimmatroq sotyapsizmi? |
| Yalpi foyda minus operatsion xarajatlar | Shu marja biznesni yuritish xarajatlarini qoplaydimi? |
| `Net profit (loss)` | Nima qoladi |

`Profit and Loss Statement by Group` hisoboti bitta guruhning tafsilotini ko'rsatadi; asosiy hisobotda shu guruh yig'ib qo'yilgan bo'lsa, foydali.

## Balanslar varaqasi

Muayyan sanadagi aktivlar, majburiyatlar va kapital. Har bir ustunda bitta `Date` maydoni bo'ladi.

`Layout` maydoni joylashuvni belgilaydi:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` hisobvarag'i hisobot sanasigacha bo'lgan barcha foydani o'z ichiga oladi. Alohida «joriy yil foydasi» qatori yo'q: bunday taqsimot uchun kapitaldagi o'zgarishlar to'g'risidagi hisobotdan foydalaning.

`Balance Sheet by Group` hisoboti bitta guruhning tafsilotini ko'rsatadi.

## Naqd oqimlari hisoboti

Davr ichida bank qoldig'i nima uchun o'zgarganini uch bo'limda tushuntiradi:

| Bo'lim | Odatdagi tarkibi |
|---|---|
| Operatsion faoliyat | Mijozlardan kelgan pul, ta'minotchilar va xodimlarga to'langan pul, soliq |
| Investitsiya faoliyati | Uskunalar va investitsiyalarni sotib olish va sotish |
| Moliyaviy faoliyat | Olingan va qaytarilgan qarzlar, egalarning qo'ygan va shaxsiy olgan mablag'lari |

U ikki shaklda bo'ladi: olingan va to'langan pulni sanab ko'rsatadigan `Direct method` hamda foydadan boshlab, pul bo'lmagan moddalarga tuzatish kiritadigan `Indirect method`.

Hisobvaraqdagi harakatlar qaysi bo'limga tushishi hisobvaraqning o'zida, `Cash Flow Statement` maydonida belgilanadi. Hisobot uchun guruhlar `Settings` yorlig'i → `Cash Flow Statement Groups` bo'limida yaratiladi.

## Kapitaldagi o'zgarishlar to'g'risidagi hisobot («Qimmatli qog'ozlardagi o'zgarishlar»)

Davr ichida har bir kapital hisobvarag'i uchun: boshidagi qoldiq, harakatlar, oxiridagi qoldiq. `Retained earnings` hisobvarag'i uchun davr foydasi yoki zararini alohida qatorda ko'rsatadi. Yil foydasini oldingi yillarnikidan alohida aynan shu yerda ko'rasiz.

## Sinov balansi va bosh kitob

`General Ledger` sarlavhasi ostida:

| Hisobot | Nimani ko'rsatadi |
|---|---|
| `Trial Balance` | Har bir hisobvaraq debet yoki kredit qoldig'i bilan. Debetlar jami kreditlar jamiga teng |
| `General Ledger Summary` | Har bir hisobvaraq uchun: boshlang'ich qoldiq, debetlar, kreditlar, yakuniy qoldiq |
| `General Ledger Transactions` | Har bir provodka, barcha hisobvaraqlar yoki bittasi bo'yicha |

Buxgalter yoki auditor aynan shularni so'raydi.

## Qo'lingizdagi tayyor raqamlar asosida hisobotlar

Ba'zan Manager'ga hech qachon kiritilmagan davr uchun hisobot kerak bo'ladi: bank o'tgan yilgi foyda va zarar hisobotini so'raydi yoki oldingi yillarni taqqoslash ustunlari sifatida ko'rmoqchisiz. Jamlarni, masalan elektron jadvaldan bilsangiz, har bir operatsiyani kiritishingiz shart emas.

1. Davrning oxirgi kuni sanasi bilan bitta jurnal qaydi yarating.
2. Har bir daromad hisobvarag'ini uning davr uchun jami summasiga kreditlang, har bir xarajat hisobvarag'ini esa uning jami summasiga debetlang.
3. Qaydni `Retained earnings` hisobvarag'i bilan balanslang: davr foyda bilan yakunlangan bo'lsa, debet bo'yicha.
4. Shu davr uchun `Profit and Loss Statement` hisobotini yarating. Oldingi har bir davr uchun takrorlang va ularni taqqoslash ustunlari sifatida qo'shing.

Buxgalteriya balansiga ta'sir bo'lmaydi, chunki foyda baribir `Retained earnings` tarkibiga kiradi. [Jurnal qaydlari](/accountants/journal-entries/) qo'llanmasiga qarang.

## Byudjetlar va prognozlar

`Reports` yorlig'ida, `Forecasts` sarlavhasi ostida ikkita hisobot bor. Ular turlicha ishlaydi.

### Byudjet

Byudjet bitta davr uchun reja bo'lib, uni haqiqatda sodir bo'lgan natija bilan taqqoslaysiz. U hisobotning o'ziga kiritiladi.

1. `Profit and Loss Statement (Actual vs Budget)` hisobotini, so'ng `New Report` tugmasini bosing.
2. `From` va `To` sanalarini kiriting, `Accounting method` maydonida hisob usulini, byudjet bitta bo'lim uchun bo'lsa, `Division` maydonida bo'limni tanlang.
3. Byudjetlashtirayotgan har bir daromad va xarajat hisobvarag'i uchun qator qo'shing va `Amount` maydoniga uning davr uchun summasini yozing. Daromadni musbat son, xarajatlarni manfiy son sifatida kiriting.
4. Xohlasangiz, `Exclude zero balances` va `Round decimals` katakchalarini belgilang. `Create` tugmasini bosing.

Hisobot shu davr uchun haqiqiy va byudjet raqamlarini yonma-yon ko'rsatadi. Bitta hisobotda bitta byudjet bo'ladi. Har oy uchun alohida byudjet kerak bo'lsa, birinchisini yarating, so'ng har bir keyingi oy uchun `Clone` tugmasi bilan nusxalab, sanalar va summalarni o'zgartiring.

Avval [hisobvaraqlar rejangizni](/accountants/chart-of-accounts/) tuzing: faqat mavjud hisobvaraqlar uchun byudjet tuzish mumkin.

### Prognoz

Prognoz boshlang'ich summa va o'sish sur'ati asosida daromad va xarajatlarni kelajakka proyeksiya qiladi.

1. `Settings` → `Forecasts` bo'limiga o'ting va `New Forecast` tugmasini bosing.
2. `Date` maydoniga birinchi prognoz summasining sanasini kiriting va `Repeat` maydonida u qanchalik tez-tez takrorlanishini tanlang: `Every day` qiymatidan `Every year` qiymatigacha yoki yagona summa uchun `Never`.
3. Takrorlansa, `Growth` maydonini to'ldiring: bu har bir summa o'zidan oldingisidan necha foiz katta bo'lishini bildiradi. Pasayish uchun manfiy son kiriting.
4. Har bir hisobvaraq uchun qator qo'shing va `Amount` maydoniga boshlang'ich summasini yozing. Daromad musbat, xarajatlar manfiy.
5. `Reports` → `Forecast Profit & Loss Statement` (foyda va zarar prognozi, ekranda kirill yozuvida) → `New Report` bo'yicha o'ting va ko'rmoqchi bo'lgan har bir davr uchun ustun qo'shing. Bu hisobot sizda prognoz paydo bo'lgach ko'rinadi.

::: example
1 aprel sanali, `Every month` takrorlanadigan, `Growth` qiymati 5% va sotuvi 10,000 bo'lgan prognoz aprelda 10,000, mayda 10,500 va iyunda 11,025 beradi.
:::

Bilib qo'yish kerak bo'lgan narsalar:

- **Har bir prognoz har bir prognoz hisobotida hisobga olinadi.** Hisobot qaysilaridan foydalanishini tanlab bo'lmaydi. Prognozni chiqarib tashlash uchun unda `Inactive` katakchasini belgilang.
- Bundan o'z foydangizga foydalanishingiz mumkin. Bitta prognozni 5% ga o'sadigan daromad uchun, boshqasini 2% ga o'sadigan xarajatlar uchun tuzing, hisobot ularni birlashtiradi.
- `Repeat` qiymatini hisobotda ko'rsatmoqchi bo'lgan ustunlarga moslang. Oylik ustunlar uchun `Every month` takrorlanadigan oylik summalarni kiriting.

Prognozdan ko'nglingiz to'lgach, haqiqiy natijalarni u bilan solishtirib borish uchun uning raqamlarini byudjet hisobotiga kiriting.

## Hisobotlarni ulashish

Hisobotlarga tushunarli sarlavha bering va davrni ko'rsating. Har oy bir xil to'plamni yuborsangiz, har bir turdan bittadan saqlangan hisobot tuting va uni har oy nusxalang.
