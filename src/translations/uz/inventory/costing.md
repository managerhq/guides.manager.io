---
title: "Inventar tannarxini hisoblash"
description: "Manager sotgan tovarlaringiz sizga qanchaga tushganini qanday aniqlaydi. O'rtacha tannarx, birlik qiymatlari va ishga tushirishingiz kerak bo'lgan inventar qiymatini tuzatish amali."
sourceHash: "88594c6d35e8"
---
Buyumni sotganingizda foydani ko'rsata olishi uchun Manager o'sha buyum sizga qanchaga tushganini bilishi kerak. Agar bir xil buyumni turli vaqtda turli narxda sotib olgan bo'lsangiz, qaysi narx qo'llanadi?

## O'rtacha tannarx

Manager **sirg'aluvchi o'rtacha tortilgan qiymat** usulini qo'llaydi. Buyumning barcha donalari bitta umumiy to'p sifatida qaraladi. Har bir xarid shu to'pga o'z miqdorini va o'z qiymatini qo'shadi. Bir donaning tannarxi to'pning jami qiymatini uning miqdoriga bo'lishdan chiqadi. Har bir savdo donalarni shu o'rtacha qiymat bo'yicha chiqaradi.

::: example
Siz 5.00 dan 10 dona, keyin 7.00 dan 10 dona sotib olasiz. Qo'lingizda 120.00 ga tushgan 20 dona bor, demak o'rtacha qiymat 6.00. 8 donasini sotasiz: ularning tannarxi 48.00. Qo'lingizda hali 6.00 dan 12 dona, ya'ni 72.00 lik zaxira qoladi.
:::

Sinab ko'ring. Turli narxlarda sotib oling, soting va o'rtacha qiymatni kuzating.

<div data-widget="average-cost"></div>

E'tibor beradigan jihatlar:

- Yangi narxdagi xarid zaxiradagi hamma dona uchun o'rtacha qiymatni o'zgartiradi.
- Savdo o'rtacha qiymatni o'zgartirmaydi.
- Sotish narxining tannarxga hech qanday aloqasi yo'q.

## Manager tannarxni qayerda saqlaydi: birlik qiymatlari

Manager har bir buyumning bir donasi tannarxini sanalangan ro'yxat sifatida `Settings` yorlig'i → `Inventory Unit Costs` bo'limida saqlaydi. Har bir yozuvda `Date`, `Inventory Item` va asosiy valyutangizdagi `Unit cost` maydonlari bor.

Buyumni sotganingizda, hisobdan chiqarganingizda yoki ishlab chiqarishda ishlatganingizda, Manager buyumning **operatsiya sanasidagi yoki undan oldingi** birlik qiymatini qidiradi va eng oxirgisini oladi. Yozuv o'rnini keyingi sanali yozuv egallamaguncha kuchda qoladi.

| Agar | Unda |
|---|---|
| Buyumning savdo sanasida yoki undan oldin birlik qiymati bo'lsa | Savdoning tannarxi = miqdor × shu birlik qiymati |
| Buyumning birlik qiymati umuman bo'lmasa | Savdoning tannarxi = nol. Miqdorlar baribir o'zgaradi. Buni tuzatmaguningizcha foydangiz oshirib ko'rsatiladi |

## Inventar qiymatini tuzatish

Birlik qiymatlari har safar xarid qilganingizda avtomatik **yangilanmaydi**. Ularni `Inventory Cost Correction` amalini ishga tushirib yangilaysiz.

U har bir buyum bo'yicha barcha xarid, savdo, hisobdan chiqarish va ishlab chiqarish buyurtmalarini sana tartibida o'qib chiqadi, har bir nuqtadagi sirg'aluvchi o'rtacha qiymatni hisoblaydi va natijani sizdagi birlik qiymatlari bilan solishtiradi. So'ng nimani o'zgartirishni taklif qilayotganini ko'rsatadi.

### Ishga tushirish

1. `Settings` → `Inventory Unit Costs` bo'limiga o'ting va `Inventory Cost Correction` tugmasini bosing. Yoki `Inventory Items` yorlig'ida `Total cost` ustuni ustidagi `Recalculate` tugmasini bosing.
2. Manager yaratadigan, yangilaydigan yoki o'chiradigan birlik qiymatlarini buyumma-buyum ro'yxat qilib ko'rsatadi.
3. Qabul qiladiganlaringizni belgilangan holda qoldiring va `Apply Changes` tugmasini bosing.

Hisobotlaringiz darhol o'zgaradi: sotilgan tovarlar tannarxi, foyda va zaxira qiymati yangi birlik qiymatlaridan foydalanadi.

### Qachon ishga tushirish kerak

- Davr foydasini ko'rishdan oldin: kamida oyiga bir marta.
- O'tgan sana bilan xaridlarni kiritgan yoki tuzatganingizdan keyin.
- Ishlab chiqarish buyurtmalarini kiritganingizdan keyin.
- Yil oxirida, davrni yopishdan oldin.

### Nega u avtomatik emas

Bitta xariddagi o'zgarish o'sha buyumning keyingi har bir savdosi tannarxini va undan ishlab chiqarilgan hamma narsaning tannarxini o'zgartirishi mumkin. Buni har safar hujjat saqlaganingizda bildirmasdan qilish o'tgan davr raqamlarini ogohlantirishsiz o'zgartirib yuborgan bo'lardi. Amalni o'zingiz ishga tushirsangiz, raqamlar qachon o'zgarishini o'zingiz nazorat qilasiz.

U [yopilish sanasiga](/accountants/lock-date/) rioya qiladi: yopilgan davrdagi birlik qiymatlariga tegilmaydi.

### Birlik qiymatlarini qo'lda ham belgilash mumkin

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Bu normativ tannarx bo'yicha hisob yuritishda yoki ish boshlagan kuningiz buyumga birinchi qiymatini berish uchun foydali.

## O'sha misol sanalar bilan

| Sana | Hujjat | Miqdor | Qiymat | Egalikdagi miqdor | Jami qiymat | O'rtacha |
|---|---|--:|--:|--:|--:|--:|
| 1-mart | Xarid hisob-fakturasi, 5.00 dan 10 dona | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8-mart | Xarid hisob-fakturasi, 7.00 dan 10 dona | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15-mart | Savdo hisob-fakturasi, 12.00 dan 8 dona | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` amali buyum uchun bitta birlik qiymati yaratadi: 15-mart, 6.00. Shundan keyin 15-martdagi savdo quyidagicha aks etadi:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Debitorlik qarzlar | 96.00 | |
| Inventar - savdo-sotiq | | 96.00 |
| Inventar - narx | 48.00 | |
| Qo'ldagi mol-mulk | | 48.00 |

Amalni ishga tushirmaguningizcha buyumning birlik qiymati bo'lmaydi va oxirgi ikki qator nolga teng bo'ladi.

## Tannarxga nimalar kiradi

| Hujjat | Tannarxga ta'siri |
|---|---|
| Buyum ko'rsatilgan xarid hisob-fakturasi, to'lov yoki xarajat da'vosi | Qator summasini hujjatning valyuta kursi bo'yicha asosiy valyutaga o'girib, `Inventory on hand` hisobvarag'iga qo'shadi |
| Xarid hisob-fakturasidagi `Freight-in` | Yuk tashish, boj va shunga o'xshash xarajatlarni o'sha hisob-fakturadagi inventar buyumlariga qo'shadi va ularni har bir qatorning qiymatiga mutanosib ravishda taqsimlaydi |
| Buyum ko'rsatilgan va `Qty` maydoni bo'sh xarid qatori | Miqdorni o'zgartirmagan holda summani buyum qiymatiga qo'shadi. [Boshqa birov hisob-faktura yozgan yuk tashish xarajatlari](#freight-billed-by-someone-else) bo'limiga qarang |
| Debet eslatmasi | Qaytarilgan summani chiqarib tashlaydi |
| Ishlab chiqarish buyurtmasi | Tayyor buyumning tannarxi ishlatilgan materiallar va siz qo'shgan boshqa xarajatlar yig'indisiga teng. [To'plamlar va ishlab chiqarish buyurtmalari](/inventory/kits-and-production/) qo'llanmasiga qarang |
| Boshlang'ich qoldiq | Egalikdagi miqdor × siz kiritgan o'rtacha tannarx |

Qaytarib olishingiz mumkin bo'lgan soliq tannarxga kirmaydi.

### Yuk tashish xarajatlariga misol

Xarid hisob-fakturasida ikki qator bor: A buyumi 600 ga va B buyumi 400 ga. Yuk tashish 100 turadi. `Freight-in` katakchasini belgilang va 100 lik qator qo'shing.

- A buyumining tannarxi 600 + 60 = 660 bo'ladi.
- B buyumining tannarxi 400 + 40 = 440 bo'ladi.

### Boshqa birov hisob-faktura yozgan yuk tashish xarajatlari

`Freight-in` faqat yuk tashish xarajati tovar bilan bir xarid hisob-fakturasida bo'lgandagina ishlaydi. Ko'pincha bunday bo'lmaydi: yuk tashuvchi kompaniya, bojxona brokeri yoki bojxona organi sizga alohida hisob-faktura yozadi yoki siz ularga joyida to'laysiz.

Bu xarajatlarni buyumlarga o'zingiz qo'shing. Yuk tashish uchun xarid hisob-fakturasida yoki to'lovda:

1. Qator qo'shing va xarajat tegishli bo'lgan inventar buyumini tanlang.
2. `Qty` maydonini tozalang, u bo'sh qolsin.
3. Xarajatni summa sifatida kiriting va tavsifda uning nima ekanini yozing.

Summa buyumning `Inventory on hand` hisobvarag'idagi qiymatiga qo'shiladi. Miqdor o'zgarmaydi, shuning uchun buyumning o'rtacha tannarxi oshadi. Xarajat taqsimlanadigan har bir buyum uchun bittadan qator qo'shing.

::: example
Ta'minotchidan 4.00 dan 100 dona sotib olasiz. Kuryer ularni yetkazib bergani uchun sizga 20.00 lik hisob-faktura yozadi. Kuryerning hisob-fakturasida buyum ko'rsatilgan, miqdorsiz va 20.00 summali qator qo'shing. Endi buyumda 420.00 ga tushgan 100 dona bor: o'rtacha 4.20.
:::

Xarajat qiymatga mutanosib taqsimlanmasligi kerak bo'lsa, xuddi shunday qatorni `Freight-in` o'rniga ta'minotchining o'z hisob-fakturasida ham ishlatish mumkin. Og'ir va arzon buyumga yengil va qimmat buyumga qaraganda yuk tashish xarajatining ko'proq qismi to'g'ri kelishi mumkin. Taqsimotni o'zingiz hal qilasiz.

Ikki hujjatning sanalari har xil bo'lishi mumkin. Qo'shimcha xarajat yuk tashish hujjati sanasidan boshlab hisobga olinadi. Shundan keyin `Inventory Cost Correction` amalini ishga tushiring.

## Tannarx qachon tan olinadi

Sotilgan tovarlar tannarxi yetkazib berish sanasida emas, **hisob-faktura sanasida** (yoki naqd savdoda kirim kvitansiyasi sanasida) qayd etiladi. Daromad va uning tannarxi bir davrga tushadi.

## Boshlang'ich qoldiq uchun ham birlik qiymati kerak

Boshlang'ich qoldiq ishni qanday miqdor va qiymat bilan boshlashingizni belgilaydi. U birlik qiymatini yaratmaydi. Boshlang'ich qoldiqlarni kiritganingizdan keyin yo bir nechta operatsiya to'plangach `Inventory Cost Correction` amalini ishga tushiring, yoki har bir buyum uchun boshlanish sanangiz bilan, uning boshlang'ich o'rtacha tannarxiga teng birlik qiymati qo'shing.

## Baholash usuli maydoni

Har bir buyumda `Valuation method` maydoni bor, undagi tanlovlar: `First in, first out`, `Weighted average cost` va `Manual`. U buyum uchun qaysi usulni qo'llashingizni qayd etadi va ustun sifatida ko'rsatilishi mumkin. `Inventory Cost Correction` amali sirg'aluvchi o'rtacha tortilgan qiymatni hisoblaydi.

`Inventory Costing Calculation Worksheet` hisoboti yakuniy zaxirangizni ma'lum sanaga FIFO usulida ham, o'rtacha tortilgan qiymat usulida ham baholab bera oladi. U hisoblash uchun yordamchi vosita bo'lib, hisobvaraqlaringizni o'zgartirmaydi.

## Buxgalterlar uchun

::: accountant
- Tizim uzluksiz hisobga asoslangan. Xaridlar inventar nazorat hisobvarag'iga kapitallashtiriladi; sotilgan tovarlar tannarxi savdo sanasida sanalangan birlik qiymati bo'yicha hisobdan chiqariladi.
- Birlik qiymati operatsiya darajasidagi qatlam emas, balki asosiy ma'lumotlarning vaqt qatoridir. Birlik qiymati yozuvini o'zgartirish yoki o'chirish uning amal qilish oralig'idagi har bir chiqimning tannarxini qayta hisoblaydi.
- Tuzatish har bir buyumni xronologik tartibda ko'rib chiqadi, miqdor va qiymatning joriy yig'indisini yuritadi, chiqim bo'lgan har bir kun uchun birlik qiymatini qiymat ÷ miqdor qilib belgilaydi va ketma-ket kelgan bir xil qiymatlarni birlashtiradi. Ishlab chiqarish buyurtmalari zanjirlari yaqinlashishi uchun u takroran bajariladi.
- Miqdorni noldan pastga tushiradigan chiqimlarning tannarxi keyingi kirimlar miqdorni manfiy bo'lmagan holatga qaytargach hisoblanadi.
- Hisobot tuzilayotganda egalikdagi miqdori nol yoki manfiy bo'lgan va qoldiq qiymati bor har qanday buyumning shu qiymati `Negative inventory clearing` hisobvarag'iga o'tkaziladi. [Inventar muammolari](/inventory/troubleshooting/) qo'llanmasiga qarang.
- `Inventory Value Summary` hisoboti balansdagi inventar nazorat hisobvaraqlariga mos kelishi kerak.
:::
