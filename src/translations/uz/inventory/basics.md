---
title: "Inventar asoslari"
description: "Inventar buyumi nima, u qanday yaratiladi va uni sotib olganingizda hamda sotganingizda nima sodir bo'ladi."
sourceHash: "8b1343ea0c40"
---
Inventar buyumi sotib oladigan yoki ishlab chiqaradigan, saqlaydigan va sotadigan moddiy narsangizdir. Manager u haqida ikki narsani kuzatib boradi: sizda **nechta** borligini va ular sizga **qanchaga tushganini**.

Miqdorlarni yoki har bir mahsulotdan olinadigan foydani bilishingiz kerak bo'lsa, inventar buyumlaridan foydalaning. Agar faqat xizmat ko'rsatsangiz yoki tovarni sotib olib, darhol ishlatib yuborsangiz, ular sizga kerak emas. Qayta-qayta hisob-faktura yoziladigan xizmatlar va to'lovlar uchun inventarga kirmaydigan buyumlardan foydalaning: [Savdo hisob-fakturalari](/sales/sales-invoices/) qo'llanmasiga qarang.

## G'oya bir xatboshida

Zaxira sotib olish xarajat emas. Bunda pul tovarga almashadi, tovar esa balansingizdagi `Inventory on hand` hisobvarag'ida turadi. Buyumni sotganingizda ikki narsa sodir bo'ladi: sotish narxi daromad bo'ladi (`Inventory - sales`), o'sha buyumning tannarxi esa `Inventory on hand` hisobvarag'idan xarajatga (`Inventory - cost`) o'tadi. Ular orasidagi farq shu savdodan olgan yalpi foydangizdir.

## Buyum yaratish

Yorliqlar ostidagi `Customize` tugmasi orqali `Inventory Items` yorlig'ini yoqing. Uni oching va `New Inventory Item` tugmasini bosing.

| Maydon | Vazifasi |
|---|---|
| `Item code` | Ixtiyoriy. Ombor kodi yoki SKU. «Kod - nom» ko'rinishida ko'rsatiladi. Seriya raqamlarini ishlatmang: har bir dona alohida buyumga aylanib qoladi |
| `Item name` | Buyumning hujjatlardagi nomi |
| `Unit Name` | Ixtiyoriy: dona, quti, kg, metr. Miqdordan keyin chop etiladi. Buyumning bitta o'lchov birligi bo'ladi, shuning uchun uni shu birlikda sotib oling, soting va sanang |
| `Valuation method` | Siz qo'llaydigan usulni qayd etuvchi belgi. Manager tannarxni qanday hisoblashini [Inventar tannarxini hisoblash](/inventory/costing/) qo'llanmasidan ko'ring |
| `Division` | Bo'limlardan foydalansangiz |
| `Control account` | Inventar uchun maxsus nazorat hisobvaraqlarini yaratgan bo'lsangiz |
| `Reorder point` | `Qty desired` maydonini, ya'ni saqlab turmoqchi bo'lgan darajani belgilash uchun katakchani belgilang. Shunda Manager nechta buyurtma qilish kerakligini aytadi |
| `Custom income account` | Bu buyumning sotuvlarini `Inventory - sales` hisobvarag'idan boshqa hisobvaraqqa yo'naltirish uchun katakchani belgilang |
| `Custom expense account` | Uning sotilgan tannarxini `Inventory - cost` hisobvarag'idan boshqa hisobvaraqqa yo'naltirish uchun katakchani belgilang |
| `Autofill` → `Line description` | Buyum tanlanganda qatorga qo'yiladigan matn |
| `Autofill` → `Purchases` → `Unit price` | Odatdagi xarid narxingiz |
| `Autofill` → `Sales` → `Unit price` | Odatdagi sotish narxingiz |
| `Autofill` → `Tax Code` | Qatorga qo'yiladigan soliq kodi |
| `Hide item name on printed documents` | Faqat kod chop etiladi |
| `Inactive` | Endi sotmaydigan buyumingizni yashiradi |

Buyumning avtomatik to'ldiriladigan narxlari yoki matnini keyinroq o'zgartirsangiz, bu faqat yangi hujjatlarga ta'sir qiladi. Allaqachon kiritilgan hujjatlardagi raqamlar o'zgarmaydi.

Yangi buyumning miqdori bo'lmaydi. Qo'lingizda allaqachon bor zaxira uchun boshlang'ich qoldiq kiriting: [Boshlang'ich qoldiqlar](/accountants/starting-balances/) qo'llanmasiga qarang.

Birinchi buyumni qo'shganingizda hisobvaraqlar rejangizda to'rtta hisobvaraq paydo bo'ladi:

| Hisobvaraq | Turi | Nimani aks ettiradi |
|---|---|---|
| `Inventory on hand` | Aktiv | O'zingizga tegishli zaxiraning tannarxi |
| `Inventory - sales` | Daromad | Inventar buyumlarining sotuvlari |
| `Inventory - cost` | Xarajat | Sotgan buyumlaringizning tannarxi |
| `Negative inventory clearing` | Aktiv | Odatda bo'sh. [Inventar muammolari](/inventory/troubleshooting/) qo'llanmasiga qarang |

## Zaxira sotib olish

Xarid hisob-fakturasining qatorida (yoki joyida to'lasangiz, to'lov qatorida) buyumni tanlang. Miqdorni va to'lagan narxingizni kiriting.

5.00 dan 10 dona xarid:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Qo'ldagi mol-mulk | 50.00 | |
| Kreditorlik qarzlar | | 50.00 |

Hozircha xarajat yo'q.

## Zaxirani sotish

Savdo hisob-fakturasining qatorida (yoki naqd savdo bo'lsa, kirim kvitansiyasi qatorida) buyumni tanlang. Miqdorni va sotish narxini kiriting.

Har biri 5.00 ga tushgan 4 donani 12.00 dan sotish:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Debitorlik qarzlar | 48.00 | |
| Inventar - savdo-sotiq | | 48.00 |
| Inventar - narx | 20.00 | |
| Qo'ldagi mol-mulk | | 20.00 |

Yalpi foyda: 28.00. Ikkinchi juft qatorni hech qachon o'zingiz kiritmaysiz. Manager ularni buyumning sotuv sanasidagi birlik qiymatidan foydalanib o'zi qo'shadi.

::: warning Bu ishlashi uchun ikki narsani qilishingiz shart
**1. Tovar amalda qachon kelgani va qachon chiqib ketganini Manager'ga ma'lum qiling.** Hisob-faktura tovarning egasini o'zgartiradi. U tovarni tokchangizga qo'ymaydi ham, undan olmaydi ham. Buning uchun `Also acts as goods receipt` (xarid hisob-fakturalarida) yoki `Also acts as delivery note` (savdo hisob-fakturalarida) katakchasini belgilashingiz yoki alohida tovar tushumlari va yetkazib berish qaydnomalarini kiritishingiz kerak. [Manager kuzatadigan miqdorlar](/inventory/quantities/) qo'llanmasiga qarang.

**2. Birlik qiymatlarini yangilab turing.** Savdoning tannarxi buyumning birlik qiymatidan olinadi, birlik qiymatlari esa `Inventory Cost Correction` amalini ishga tushirganingizda yangilanadi. Agar buyumning birlik qiymati bo'lmasa, uning sotuvlari nol tannarx bilan qayd etiladi. [Inventar tannarxini hisoblash](/inventory/costing/) qo'llanmasiga qarang.
:::

## Qaytarish va almashtirish

Hisob-faktura yozilgan mijozdan qaytib kelgan tovar [kredit eslatmasi](/sales/credit-notes/) bilan qayd etiladi. Sizga hisob-faktura yozgan ta'minotchiga qaytarib yuborgan tovaringiz [debet eslatmasi](/purchases/debit-notes/) bilan qayd etiladi.

Tovar haqi joyida to'langani uchun hisob-faktura bo'lmasa, almashtirishni bitta hujjatda qayd etishingiz mumkin. Har bir buyumga alohida qator ajrating va qaytarilayotgan buyum uchun **manfiy** miqdor kiriting.

| Kim | Hujjat | Musbat miqdor | Manfiy miqdor |
|---|---|---|---|
| Mijoz buyumni almashtiradi | Kirim kvitansiyasi | Mijoz olib ketadigan buyum | Mijoz qaytarib olib kelgan buyum |
| Siz ta'minotchi bilan buyum almashtirasiz | To'lov | Siz oladigan buyum | Siz qaytarib yuboradigan buyum |

Qaytarilgan buyumga dastlabki savdo yoki xariddagi narx va soliq kodini qo'ying. Jami summa narxlar farqiga teng bo'ladi. Manfiy jami summa pul teskari yo'nalishda harakatlanishini bildiradi: kirim kvitansiyasida bu mijozga pul qaytarayotganingizni anglatadi.

::: example
Chiroq uchun naqd 195 to'lagan mijoz uni qaytarib olib keladi va o'rniga narxi 87 bo'lgan chiroq to'plamini oladi. Ikki qatorli kirim kvitansiyasi kiriting: chiroq to'plami, miqdor 1, narx 87 va chiroq, miqdor −1, narx 195. Jami summa −108, ya'ni qaytarib beradigan pulingiz. Chiroqlar bittaga ko'payadi, chiroq to'plamlari bittaga kamayadi.
:::

Mijoz uchun kirim kvitansiyasidan, ta'minotchi uchun to'lovdan foydalaning, aksincha emas. Kirim kvitansiyasi o'z qatorlarini savdo deb hisoblaydi, shuning uchun qaytarilgan buyum daromadni va sotilgan tovarlar tannarxini teskari yozuv bilan bekor qiladi. To'lov o'z qatorlarini xarid deb hisoblaydi, shuning uchun qaytarilgan buyum siz kiritgan narx bo'yicha `Inventory on hand` hisobvarag'idan chiqariladi.

## Inventar buyumlari yorlig'ini o'qish

Ro'yxat quyidagi ustunlar bilan boshlanadi:

| Ustun | Ma'nosi |
|---|---|
| `Item name` | |
| `Qty owned` (egalikdagi) | Sizga nechta tegishli ekani |
| `Average cost` | `Total cost` ÷ `Qty owned` (egalikdagi) |
| `Total cost` | O'zingizga tegishli zaxira sizga qanchaga tushgani. Bu ustunning jami summasi `Inventory on hand` hisobvarag'ingizning qoldig'idir |

Miqdor ustunlari yana ko'p. Ularni `Edit columns` (ustunlarni tahrirlash, ekranda kirill yozuvida) tugmasi bilan qo'shing. Ularning hammasi [Manager kuzatadigan miqdorlar](/inventory/quantities/) qo'llanmasida tushuntirilgan.

Istalgan raqamni bossangiz, uning ortidagi operatsiyalarni ko'rasiz.

## Ishlaydigan oddiy sozlama

Yetkazib berish qaydnomalari va tovar tushumlari kerak bo'lmagan kichik do'kon yoki savdogar uchun:

1. `Inventory Items`, `Suppliers`, `Purchase Invoices` yorliqlarini, kreditga sotsangiz, `Customers` va `Sales Invoices` yorliqlarini ham yoqing.
2. Xarid hisob-fakturalari uchun `Form Defaults` bo'limida `Also acts as goods receipt` katakchasini belgilang. Savdo hisob-fakturalari uchun `Form Defaults` bo'limida `Also acts as delivery note` katakchasini belgilang.
3. Buyumlaringizni sotish narxlari bilan yarating.
4. Xarid va savdolarni sodir bo'lishi bilan kiritib boring.
5. Oyiga bir marta yoki foydani ko'rishdan oldin `Inventory Cost Correction` amalini ishga tushiring.
6. Vaqti-vaqti bilan zaxirangizni sanab chiqing va farqni hisobdan chiqaring. [Ombor joylari, ko'chirishlar va hisobdan chiqarishlar](/inventory/locations-and-write-offs/) qo'llanmasiga qarang.

## Hisobotlar

| Hisobot | Nimani ko'rsatadi |
|---|---|
| `Inventory Value Summary` | Davr bo'yicha har bir buyum uchun: boshlang'ich qiymat, xaridlar, ishlab chiqarish, tuzatishlar, sotilgan tovarlar tannarxi, yakuniy qiymat |
| `Inventory Quantity Summary` | Xuddi shuning o'zi, donalarda |
| `Inventory Profit Margin` | Har bir buyum bo'yicha sotuvlar, sotilgan tovarlar tannarxi, foyda va marja |
| `Inventory Price List` | Sotish narxlaringiz |
| `Inventory Quantity by Location` | Har bir ombor joyidagi mavjud miqdor |
