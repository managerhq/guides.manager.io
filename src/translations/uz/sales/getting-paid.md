---
title: "To'lovni qabul qilish"
description: "Mijozning to'lovini hisob-faktura bo'yicha qayd eting. Qisman to'lovlar, bir nechta hisob-faktura uchun bitta to'lov, depozitlar va Manager to'lovlarni o'zi qanday taqsimlashi."
sourceHash: "1d26f8855b38"
---
Mijoz hisob-fakturani to'laganda siz kirim kvitansiyasini qayd etasiz. Kvitansiya sotish hisobvarag'iga emas, `Accounts receivable` ga yoziladi: savdo hisob-fakturani berganingizdayoq hisobga olingan. Uni yana savdo sifatida qayd etsangiz, u ikki marta hisoblanadi.

## Tez yo'l

1. Hisob-fakturani `View` tugmasi bilan oching.
2. `Copy to` → `New Receipt` ni bosing.
3. Manager mijozni, hisobvaraqni, hisob-fakturani va to'lanadigan qoldiqni to'ldiradi. `Date` ni belgilang, `Received in` maydonida hisobni tanlang va to'lov qisman bo'lsa, summani o'zgartiring.
4. `Create` tugmasini bosing.

## Uzun yo'l

Yangi kvitansiyada:

1. `Paid by`: `Customer`, so'ng mijozni tanlang.
2. Qatorda `Account`: `Accounts receivable`.
3. Yana ikkita maydon paydo bo'ladi. `Customer`: mijozni tanlang. `Invoice`: hisob-fakturani tanlang yoki `Automatic` holida qoldiring.
4. Summani kiriting.

## Hisobvaraqlaringizga ta'siri

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Naqd pul va uning ekvivalenti (bank hisobvarag'i) | 1,100.00 | |
| Debitorlik qarzlar (mijoz) | | 1,100.00 |

Foydaga ta'sir qilmaydi.

## Qisman to'lovlar

Haqiqatda olingan summani kiriting. Hisob-faktura `Coming due` yoki `Overdue` holatida qoladi, `Balance due` esa kamayadi. Keyingi to'lovni ham xuddi shunday qayd eting.

## Bir nechta hisob-faktura uchun bitta to'lov

Ikki yo'ldan biri:

- har bir hisob-faktura uchun qator qo'shing; har birida `Accounts receivable`, mijoz, hisob-faktura va shu hisob-fakturaga tegishli summa bo'lsin; yoki
- bitta qatordan foydalaning, `Invoice` ni `Automatic` holida qoldiring va pulni Manager o'zi taqsimlasin.

`Customer Statements (Unpaid Invoices)` hisobotida `Copy to` → `New Receipt` har bir to'lanmagan hisob-faktura uchun bittadan qatori bo'lgan kvitansiya yaratadi.

## Avtomatik taqsimlash

Pul mijozga hisob-faktura ko'rsatilmasdan kreditlanganda, Manager uni siz uchun taqsimlaydi:

1. U mijozning to'lanmagan hisob-fakturalarini **to'lov muddati** tartibida, eng ertasidan boshlab oladi. Muddati bir kunga to'g'ri kelgan hisob-fakturalar raqami tartibida keladi.
2. U birinchisini yopadi, so'ng qolganini keyingisiga o'tkazadi.
3. Barcha hisob-fakturalar to'langach ortib qolgan summa mijoz hisobida kredit sifatida qoladi va uning keyingi hisob-fakturasiga sarflanadi.

Qatorda hisob-fakturani ko'rsatish shu summa uchun bu tartibni bekor qiladi.

Sinab ko'ring. Quyidagi mijozning uchta to'lanmagan hisob-fakturasi bor. Olingan summani kiriting va u qayerga ketishini ko'ring. Keyin kvitansiya qatorida hisob-fakturani ko'rsatish uchun yuqoridagi «+ Qo'shish» tugmasidan foydalaning.

<div data-widget="allocation"></div>

Xuddi shunday taqsimlash hisob-faktura tanlanmagan kredit eslatmalariga, xaridlar tomonida esa ta'minotchilarga qiladigan to'lovlaringizga ham qo'llanadi.

::: tip Hisob-fakturani qachon ko'rsatish kerak
Mijoz shunchaki qarzini eng eskisidan boshlab to'layotgan bo'lsa, avtomatik holida qoldiring. Mijoz qaysi birini to'layotganini aytsa, ayniqsa eskirog'i bo'yicha e'tirozi bo'lsa, hisob-fakturani ko'rsating.
:::

## Depozitlar va oldindan to'lovlar

Mijoz siz hisob-faktura yozishingizdan oldin to'laydi.

1. Kvitansiyani `Accounts receivable` → mijozga qayd eting. Tanlanadigan hisob-faktura yo'q.
2. Mijozning `Status` ustunida `Overpaid` chiqadi va uning qoldig'i manfiy bo'ladi: siz unga tovar berishingiz yoki pulini qaytarishingiz kerak.
3. Hisob-fakturani berganingizda depozit unga avtomatik qo'llanadi.

Ungacha bu pul daromad emas. U bank hisobvarag'ingizda turibdi, lekin siz buning uchun mijozdan qarzdorsiz.

E'tibor berish kerak bo'lgan narsalar:

- **`Item` tanlamang**: depozit tovar uchun bo'lsa ham, depozit qatorida buyum tanlanmaydi. Buyum savdoni qayd etgan bo'lardi. Savdo keyinroq, hisob-faktura bilan qayd etiladi.
- **Soliq.** Depozitda odatda `Tax Code` bo'lmaydi, chunki hali hech narsa yetkazib berilmagan. Ayrim soliq organlari depozitlardan ular olingan paytdayoq soliq undiradi. O'zingiz ishlayotgan joydagi qoidani tekshiring.
- **Depozitni boshqa birov to'laydi.** `Paid by` maydonida `Other` ni tanlang va to'lovchining nomini yozing. Shunda `Accounts receivable` qatorida istalgan mijozni tanlashingiz mumkin.
- **Depozit faqat hisob-fakturaga sarflanadi.** Agar keyinchalik savdoni daromad hisobvarag'iga oddiy kvitansiya sifatida qayd etsangiz, depozit mijoz hisobida tegilmay qolaveradi. Savdo uchun hisob-faktura bering va depozit qoplamagan qismi uchun shu hisob-faktura bo'yicha kvitansiya qayd eting.
- **Mijozning eskiroq to'lanmagan hisob-fakturalari bor.** Shu tarzda qayd etilgan depozit avval o'shalarga, to'lov muddati eng eskisidan boshlab qo'llanadi, bu esa kelishuvingizga to'g'ri kelmasligi mumkin. Buning oldini olish uchun depozitni quyida tasvirlanganidek `Accounts receivable` dan tashqarida saqlang.

### Depozitni alohida saqlash

Agar depozit boshqa hisob-fakturalarga singib ketmasligi kerak bo'lsa yoki depozitlar buxgalteriya balansida alohida raqam bo'lib ko'rinishini istasangiz, uni [maxsus hisobvaraqda](/assets/special-accounts/) saqlang.

1. Mijozning depoziti uchun majburiyatlar ostidagi nazorat hisobvarag'ida, masalan, «Mijozlardan olingan depozitlar» da maxsus hisobvaraq yarating.
2. Kvitansiyani `Accounts receivable` o'rniga shu maxsus hisobvaraqqa qayd eting. Mijozning hisob-fakturalari to'lanmagan holicha qoladi, maxsus hisobvaraq esa sizda qancha pul turganini ko'rsatadi.
3. Ish uchun hisob-faktura yozganingizda, unga o'sha maxsus hisobvaraq uchun depozit manfiy summa sifatida ko'rsatilgan qator qo'shing. Hisob-fakturaning jami summasi mijoz hali to'lashi kerak bo'lgan summaga teng bo'ladi, maxsus hisobvaraq esa nolga qaytadi.

::: example
Ikkita to'lanmagan hisob-fakturasi bor mijoz yangi buyurtma uchun 5,000 depozit to'laydi. `Accounts receivable` ga qayd etilsa, bu 5,000 ikkita eski hisob-fakturani yopib yuborgan bo'lardi. Maxsus hisobvaraqqa qayd etilsa, eski hisob-fakturalar to'lanmagan holicha qoladi. Keyinroq buyurtma uchun 12,000 lik hisob-faktura yoziladi, uning ikkinchi qatorida maxsus hisobvaraqqa −5,000 ko'rsatiladi, shunda hisob-faktura 7,000 ni so'raydi.
:::

Bu ixtiyoriy. Ko'pchilik bizneslar uchun yuqoridagi oddiy yo'l yetarli.

## Ortiqcha to'lovlar

Agar mijoz qarzidan ko'proq to'lasa, olgan summangizni qayd eting. Ortiqchasi uning hisobida kredit sifatida qoladi. Uni keyingi hisob-fakturaga qoldiring yoki [qaytarib bering](/sales/credit-notes/).

## Taqsimlash kutilmagan natija berganda

### Yangi hisob-faktura allaqachon qisman to'langan

Hisob-faktura yaratasiz va uning `Balance due` qiymati darhol jami summasidan kam bo'lib chiqadi. Mijozning hisobida kredit bor edi va Manager undan foydalandi. Odatda bu to'g'ri: mijozdan sizda allaqachon turgan pulni so'ramasligingiz kerak.

Agar kredit bo'lishini kutmagan bo'lsangiz, u qayerdan kelganini toping:

1. Hisob-fakturaning `Balance due` qiymatini bosing. Ro'yxatda qaysi kvitansiya yoki kredit eslatmasi qo'llangani ko'rinadi.
2. To'liq manzarani ko'rish uchun `Customers` yorlig'ida mijozning `Accounts receivable` summasini bosing yoki u uchun `Customer Statements (Transactions)` hisobotini yarating.

Odatiy sabablar:

| Sabab | Yechim |
|---|---|
| Mijoz haqiqatan ham ortiqcha yoki oldindan to'lagan | Hech narsa. Bu to'g'ri |
| Kvitansiya noto'g'ri mijozga qayd etilgan | Kvitansiyani tahrirlang va to'g'ri mijozni tanlang |
| Bitta hisob-fakturaga mo'ljallangan kvitansiya yoki kredit eslatmasi `Automatic` holida qoldirilgan, o'sha hisob-faktura esa eng eskisi emas edi | Uni tahrirlang va hisob-fakturani tanlang |

### Hisob-fakturada `Overpaid` ko'rinadi

Hisob-fakturaga uning jami summasidan ko'proq pul qo'llangan, shuning uchun uning `Balance due` qiymati manfiy. Unga qo'llangan hamma narsani ko'rish uchun `Balance due` ni bosing, so'ng noto'g'ri operatsiyani tahrirlang.

| Sabab | Yechim |
|---|---|
| Mijoz hisob-fakturadagidan ko'proq to'lagan | Kvitansiyani tahrirlang va uni ikki qatorga bo'ling: hisob-faktura tanlangan holda hisob-faktura summasi va `Invoice` maydoni `Automatic` holida qoldirilgan qolgan summa. Qolgan summa uning boshqa to'lanmagan hisob-fakturalariga o'tadi yoki kredit sifatida qoladi |
| Kvitansiyada noto'g'ri hisob-faktura ko'rsatilgan | Kvitansiyani tahrirlang va to'g'risini tanlang |
| Kredit eslatmasida allaqachon to'langan hisob-faktura ko'rsatilgan | Mijozning qoldig'ida xato yo'q. Kredit boshqa hisob-fakturalarga o'tishi uchun kredit eslatmasini tahrirlang va `Sales Invoice` maydonini tozalang |
| Siz bitta kvitansiyada bir hisob-fakturani ko'rsatgansiz, mijoz esa boshqasini nazarda tutgan | Misolga qarang |

::: example Noto'g'ri hisob-fakturani ko'rsatish
Mijozning ikkita to'lanmagan hisob-fakturasi bor: eskirog'i 5,000 ga, yangirog'i 150 ga.

1. U nima uchun ekanini aytmasdan 150 to'laydi. Siz uni eskiroq hisob-fakturaga qayd etasiz, endi unda 4,850 qarz ko'rinadi.
2. U 5,000 to'laydi va bu eskiroq hisob-faktura uchun ekanini aytadi. Siz uni shunday qayd etasiz.

Endi eskiroq hisob-faktura 150 ga `Overpaid`, yangirog'ida esa hamon 150 qarz ko'rinadi, vaholanki mijozning hech qanday qarzi yo'q. Xato birinchi kvitansiyada edi. Uni tahrirlang va `Invoice` maydonini tozalang. Manager 150 ni hali unga muhtoj hisob-fakturaga o'tkazadi va ikkalasida ham `Paid in full` ko'rinadi.
:::

`Overpaid` holatidagi hisob-faktura mijozning umumiy qarzi noto'g'ri degani emas. Mijozning `Accounts receivable` summasi har ikki holda ham bir xil. Bu pul noto'g'ri hujjatga biriktirilganini bildiradi. Ko'chirmalarni jo'natishdan oldin bularni tartibga keltiring.

## Pul bilan emas, boshqa narsa bilan to'lash

| Vaziyat | Qanday qayd etiladi |
|---|---|
| Mijoz tovarni qaytargan yoki narxni pasaytirishga kelishgansiz | [Kredit eslatmasi](/sales/credit-notes/) |
| Mijoz to'lovdan soliq ushlab qolgan | [Manbada ushlab qolinadigan soliq](/tax/withholding-tax/) |
| Xuddi shu tarafga ta'minotchi sifatida qarzingiz bor va o'zaro hisob-kitob qilishga kelishgansiz | Jurnal qaydi: debet `Accounts payable` → ta'minotchi, kredit `Accounts receivable` → mijoz |
| Qarz hech qachon to'lanmaydi | Uni hisobdan chiqaring: [Jurnal qaydlari](/accountants/journal-entries/) qo'llanmasiga qarang |
| Bank to'lovdan komissiya ushlab qolgan | Kvitansiyada ikki qator: hisob-fakturaning to'liq summasiga `Accounts receivable` va komissiya uchun bank xizmatlari xarajatlari hisobvarag'iga manfiy qator |

## Bank importi orqali kelgan to'lovlar

Bank ko'chirmasini import qilganingizda mijozning to'lovi turkumlanmagan kvitansiya sifatida keladi. Uni `Accounts receivable` → mijozga turkumlang. Muntazam to'laydigan mijozlar uchun buni [bank qoidasi](/banking/bank-rules/) bajarishi mumkin.

## Kim to'laganini tekshirish

- `Sales Invoices` yorlig'i: `Status` yoki `Days overdue` bo'yicha saralang.
- `Customers` yorlig'i: `Accounts receivable` ustuni.
- `Reports` → `Aged Receivables`.
