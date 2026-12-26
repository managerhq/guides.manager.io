---
title: "Boshlang'ich qoldiqlar"
description: "Mavjud biznesni Manager'ga qanday o'tkazish kerak. Boshlanish sanasini tanlash va o'sha kuni nimalaringiz borligini hamda qancha qarzingiz borligini kiritish."
sourceHash: "54928ee58f72"
---
Mutlaqo yangi biznesda o'tkaziladigan hech narsa yo'q: bu qo'llanmani o'tkazib yuboring. Allaqachon faoliyat yuritayotgan biznesning esa Manager'dan foydalanishni boshlagan kunida bank qoldiqlari, to'lanmagan hisob-fakturalari, tovar zaxiralari, uskunalari va qarzlari bo'ladi. Bular uning boshlang'ich qoldiqlaridir.

## Boshlanish sanasini tanlang

Qaysi kundan boshlab har bir operatsiya Manager'ga kiritilishini tanlang. Eng osoni moliyaviy yilning birinchi kuni, chunki raqamlarni o'tgan yilning yakuniy balansidan olishingiz mumkin. Istalgan oyning birinchi kuni ham to'g'ri keladi.

Boshlang'ich qoldiqlaringiz **undan oldingi kunning oxiridagi** qoldiqlardir.

Manager'da boshlanish sanasi uchun maydon yo'q. Boshlang'ich qoldiqlar shunchaki sanasi bor har qanday operatsiyadan oldin joylashtiriladi. Boshlanish sanasiga undan oldingi sana bilan oddiy operatsiyalarni kiritmaslik orqali amal qilasiz.

## Boshlang'ich qoldiqlar qayerda kiritiladi

`Settings` yorlig'i → `Starting Balances` bo'limiga o'ting. Ekranda boshlang'ich qoldig'i bo'lishi mumkin bo'lgan har bir hisobvaraq turi uchun alohida bo'lim ko'rsatiladi. Bo'limni oching va `New Starting Balance` tugmasini bosing.

| Bo'lim | Nima kiritasiz |
|---|---|
| `Bank and Cash Accounts` | Hisobvaraq va uning `Cleared balance` qiymati: boshlanish paytidagi bank ko'chirmasidagi qoldiq |
| `Sales Invoices` | Boshlanishdan oldin qisman to'langan hisob-faktura uchun: hisob-faktura va `Partial payment` summasi |
| `Purchase Invoices` | Xuddi shu, ta'minotchilarning hisob-fakturalari uchun |
| `Inventory Items` | Har bir buyum uchun miqdorlar va `Average cost` qiymati |
| `Fixed Assets` | Har bir aktiv uchun `Acquisition cost` va `Accumulated depreciation` qiymatlari |
| `Intangible Assets` | Sotib olish qiymati va jamg'arilgan amortizatsiya |
| `Investments` | Miqdor va `Market price` qiymati |
| `Employees` | Qoldiq `Debit` yoki `Credit` ekani va summa |
| `Capital Accounts` | `Debit` yoki `Credit` va summa |
| `Special Accounts` | `Debit` yoki `Credit` va summa |
| `Balance Sheet Accounts` | O'zingiz yaratgan hisobvaraqlar uchun: `Debit` yoki `Credit` va summa |
| `Exchange Rates` | Boshlanish paytidagi har bir chet el valyutasining kursi |

Daromad va xarajat hisobvaraqlarining boshlang'ich qoldiqlari bo'lmaydi. Ular noldan boshlanadi.

::: tip Debetmi yoki kreditmi?
Aktivlar debet bo'ladi. Majburiyatlar va kapital kredit bo'ladi. Demak, siz to'lashingiz kerak bo'lgan qarz kreditdir. Xodimga to'lashingiz kerak bo'lgan ish haqi kreditdir. Xodimning sizdan qarzi esa debetdir.
:::

## Bank hisobvaraqlari

Boshlanish sanangizdan oldingi kunning oxirida bank ko'chirmasida ko'rsatilgan qoldiqni `Cleared balance` maydoniga kiriting.

Agar siz yozgan cheklar yoki kiritgan pullaringiz hali ko'chirmada aks etmagan bo'lsa, har birini yozilgan sanasi bilan oddiy to'lov yoki kirim kvitansiyasi sifatida kiriting va uni kutilayotgan holatda qoldiring. Qarang: [Bank solishtiruvi](/banking/reconciliation/).

Tekshirish uchun `Bank and Cash Accounts` yorlig'iga qarang. `Cleared balance` ustuni ko'chirmaga teng bo'lishi, `Actual balance` ustuni esa eski hisobingizdagi qoldiqqa teng bo'lishi kerak, farqni `Pending deposits` va `Pending withdrawals` ustunlari tashkil qiladi.

## Mijozlar va ta'minotchilar

Mijoz uchun yagona «boshlang'ich qoldiq» yo'q. To'lovlarni hisob-fakturalarga bog'lash hamda solishtirma dalolatnomalar va qarzlarning muddatlari bo'yicha hisobotlari to'g'ri chiqishi uchun Manager qaysi hisob-fakturalar to'lanmaganini bilishi kerak.

1. Boshlanish paytida to'lanmagan har bir hisob-fakturani `Sales Invoices` yorlig'ida **asl** berilgan sanasi, to'lov muddati va raqami bilan yarating.
2. Agar hisob-faktura qisman to'langan bo'lsa, `Settings` → `Starting Balances` → `Sales Invoices` bo'limiga o'ting, `New Starting Balance` tugmasini bosing, hisob-fakturani tanlang va allaqachon olingan summani `Partial payment` maydoniga kiriting.

Ta'minotchilar uchun `Purchase Invoices` yordamida xuddi shunday qiling.

Sizga oldindan to'lagan yoki siz pul qaytarishingiz kerak bo'lgan mijoz kredit eslatmasi sifatida kiritiladi.

::: warning Eski hisob-fakturalar va joriy yil foydasi
Boshlanish sanangizdan oldingi sana qo'yilgan hisob-faktura o'z daromadini o'sha oldingi sanada aks ettiradi. Agar `Summary` yorlig'ingiz butun davrni ko'rsatsa, bu daromad foyda raqamiga qo'shiladi. Uni chiqarib tashlash uchun yorliq davrini joriy moliyaviy yilingizga o'rnating: `Summary` yorlig'ida `Edit` tugmasini bosing, `Show balances for specified period` katakchasini belgilang va sanalarni kiriting. Qarang: [«Hulosa» yorlig'i](/reports/summary/).
:::

## Zaxiralar

Har bir buyum uchun `Settings` → `Starting Balances` → `Inventory Items` bo'limida:

1. `Inventory Item` maydonida buyumni tanlang.
2. `Qty on hand` (qo'ldagi) katakchasini belgilang va har bir ombor joyidagi miqdorni kiriting.
3. Agar sotib olgan tovarlaringiz hali yetib kelmagan bo'lsa, `Qty to receive` katakchasini belgilang va ularni ta'minotchilar bo'yicha kiriting. Agar sotgan tovarlaringizni hali topshirmagan bo'lsangiz, `Qty to deliver` katakchasini belgilang va ularni mijozlar bo'yicha kiriting.
4. Bir birlik uchun `Average cost` qiymatini kiriting. Manager `Qty owned` (egalikdagi) va `Total cost` qiymatlarini ko'rsatadi.

So'ng birinchi sotuvlaringiz tannarxga ega bo'lishi uchun buyumga birlik tannarxini qo'shing: qarang [Inventar tannarxini hisoblash](/inventory/costing/).

::: warning Eski hisob-fakturalar ham zaxirani o'zgartiradi
Asl sanasi bilan kiritgan to'lanmagan hisob-fakturangiz baribir o'zidagi inventar buyumlarini hisobga oladi. Eski savdo hisob-fakturasi o'z birliklarini zaxiradan chiqaradi, eski xarid hisob-fakturasi esa o'z birliklarini zaxiraga qo'shadi, va bu boshlang'ich qoldiqqa qo'shimcha ravishda sodir bo'ladi. Demak, buyumning boshlang'ich miqdori shu hisob-fakturalardan **oldingi** miqdordir:

- eski to'lanmagan savdo hisob-fakturalaridagi birliklarni sanab chiqqan miqdoringizga qo'shing va
- eski to'lanmagan xarid hisob-fakturalaridagi birliklarni chiqarib tashlang.

Agar tovarlar allaqachon topshirilgan yoki qabul qilingan bo'lsa, eski hisob-fakturada `Also acts as delivery note` yoki `Also acts as goods receipt` katakchasini belgilang. So'ng `Inventory Items` yorlig'idagi `Qty on hand` (qo'ldagi) ustuni boshlanish sanangizda javonda haqiqatan bo'lgan miqdorga teng ekanini tekshiring.
:::

## Asosiy vositalar

Avval har bir aktivni `Fixed Assets` yorlig'ida yarating. So'ng `Starting Balances` → `Fixed Assets` bo'limida uning dastlabki `Acquisition cost` qiymatini va boshlanish sanasigacha bo'lgan `Accumulated depreciation` qiymatini kiriting. Farq uning balans qiymatidir.

## Balansdagi qolgan barcha narsalar

Qarzlar, to'lanishi kerak bo'lgan soliq, hisoblangan xarajatlar, oldindan to'lovlar: hisobvaraqni hisobvaraqlar rejasida yarating, so'ng uning qoldig'ini `Balance Sheet Accounts` bo'limida kiriting.

`Tax payable` hisobvarag'i uchun eng oddiy yo'l boshlanish paytida soliq organiga to'lashingiz kerak bo'lgan summani shu hisobvaraqning kreditiga kiritishdir.

## Bu qanday muvozanatlanadi

Har bir boshlang'ich qoldiq o'zining ikkinchi tomonini avtomatik ravishda `Retained earnings` hisobvarag'iga o'tkazadi. Siz hech qachon tenglashtiruvchi summani kiritmaysiz va ish yarim yo'lda bo'lganda ham hech narsa «balansdan chiqib ketmaydi».

Hammasini kiritib bo'lganingizda, `Retained earnings` boshlanish paytidagi aktivlar minus majburiyatlar minus mulkdorlar kapitaliga teng bo'ladi, aslida ham shunday bo'lishi kerak.

## Ishingizni tekshiring

1. `Reports` → `Balance Sheet` bo'limini oching va boshlanish sanangizdan oldingi kun sanasi bilan hisobot yarating.
2. Uni eski tizimingizdagi yakuniy balans bilan qatorma-qator solishtiring.
3. `Accounts receivable` jamisini mijozlarning to'lanmagan hisob-fakturalari bo'yicha eski ro'yxatingiz bilan, `Accounts payable` jamisini esa ta'minotchilarning to'lanmagan hisob-fakturalari bilan solishtiring.

Agar `Retained earnings` eski tizimdagidan farq qilsa, nimadir tushib qolgan yoki noto'g'ri tomonga kiritilgan yoxud eski balans teng kelmagan. Sababini toping va o'sha boshlang'ich qoldiqni tuzating. Raqamlarni majburan tenglashtirish uchun `Retained earnings` hisobvarag'iga tuzatish yozuvini kiritmang: bu xatoni yashiradi va boshqa bir hisobvaraqni noto'g'ri holda qoldiradi.

## Agar eski tizimingiz sinov balansini eksport qila olsa

Undan nazorat ro'yxati sifatida foydalaning. Undagi har bir balans qatori yuqoridagi bo'limlardan biri orqali Manager'ga tushishi kerak. Yil yakunidagi sinov balansidagi foyda va zarar qatorlari allaqachon taqsimlanmagan foyda ichida bo'ladi va ular kiritilmaydi.

Agar yil o'rtasida boshlasangiz va joriy yilning shu kungacha bo'lgan daromad va xarajatlari Manager'da bo'lishini istasangiz, yil boshidan beri bo'lgan operatsiyalarni kiriting yoki boshlanish sanangizdan oldingi kun sanasi bilan bitta jurnal qaydini kiriting: unda har bir daromad va xarajat hisobvarag'ining yil boshidan beri jamlangan summalari bo'lib, ular `Retained earnings` hisobvarag'i bilan muvozanatlanadi.
