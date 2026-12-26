---
title: "Mavzular va pastki kolontitullar"
description: "Hisob-fakturalar va boshqa hujjatlarning ko'rinishini o'zgartiring hamda ularning pastiga bank rekvizitlari va shartlar kabi matn qo'shing."
sourceHash: "6bffc3093548"
---
Chop etilgan hujjatning ko'rinishini uchta narsa belgilaydi:

| Nima | Nimani belgilaydi | Mehnat |
|---|---|---|
| Biznes tafsilotlari | Yuqoridagi nomingiz, manzilingiz va logotipingiz | Bir daqiqa |
| Pastki kolontitullar | Pastdagi matn: to'lov rekvizitlari, shartlar, eslatmalar | Bir necha daqiqa |
| Mavzular | Butun joylashuv | Ko'proq. HTML bilimi yoki yordam kerak |

Ko'pchilik bizneslarga faqat dastlabki ikkitasi kerak bo'ladi.

## Biznes tafsilotlari

`Settings` yorlig'i → `Business Details`. Nomingiz va manzilingizni kiriting, `Image` maydoniga esa logotipingizni qo'shing. Ular har bir hujjatda ko'rinadi.

## Pastki kolontitullar

Pastki kolontitul (Manager ekranida «Footerlar») hujjatning pastida chop etiladigan matn blokidir. Odatdagi pastki kolontitullar:

- To'lov uchun bank hisobvarag'i rekvizitlari
- To'lov shartlari va kechiktirilgan to'lov uchun penya tartibi
- Minnatdorchilik so'zlari
- Mamlakatingiz hisob-fakturalarda talab qiladigan huquqiy matn

### Pastki kolontitul yaratish

1. `Settings` → `Footers` bo'limiga o'ting.
2. Hujjat turini tanlang: savdo hisob-fakturalari, sotish takliflari, xarid buyurtmalari, ish haqi varaqalari va hokazo. Har bir turning o'z ro'yxati bor.
3. `New Footer` tugmasini bosing.
4. `Name` maydoniga o'zingiz ajratib olishingiz uchun nom, `Content` maydoniga esa matnni kiriting.

`Content` maydoniga oddiy matn yoki HTML yozish mumkin. Shaklda qo'yish mumkin bo'lgan birlashtirish teglari ro'yxati beriladi: bular hujjat chop etilayotganda hujjatdagi qiymatlar bilan almashtiriladigan o'rinbosar belgilardir.

Oddiy matnda qator uzilishlari saqlanadi. HTML esa ko'rinishni boshqarish imkonini beradi:

| Maqsadingiz | Mazmuni |
|---|---|
| Mayda kulrang harflar bilan yozilgan shartlar | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Imzo uchun bo'sh ramka | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Bank rekvizitlari va shartlar kabi har bir hujjatda bir xil bo'ladigan matn uchun pastki kolontituldan foydalaning. Hujjatdan hujjatga o'zgaradigan narsa uchun [maxsus maydondan](/customize/custom-fields/) foydalaning. Formatlangan matnni izohga yoki matnli maxsus maydonga emas, pastki kolontitulga qo'ying: ular qanday yozilgan bo'lsa, shunday chop etiladi, shuning uchun u yerdagi HTML kod bo'lib ko'rinadi.

### Pastki kolontituldan foydalanish

Hujjatda uni `Footers` maydonida tanlang. Bittadan ko'pini tanlash mumkin: ular birin-ketin chop etiladi.


Shu turdagi har bir yangi hujjatda pastki kolontitul bo'lishi uchun uni yorliqdagi `Form Defaults` orqali belgilang: `Sales Invoices` yorlig'ini oching, `Form Defaults` tugmasini bosing, pastki kolontitulni tanlang, `Update` tugmasini bosing.

### Pastki kolontituldagi rasmlar

Imzo yoki to'lov QR kodi kabi rasmni qo'shish uchun uni pastki kolontitulning HTML kodiga Base64 ko'rinishidagi `<img>` tegi sifatida joylashtirish kerak.

## Sarlavhalar

Har bir hujjat turida `Custom title` belgilash katakchasi bor. Standart sarlavhani almashtirish uchun uni belgilang: «Hisob-faktura» o'rniga «Soliq hisob-fakturasi», taklif uchun «Proforma».

## Mavzular

Mavzu hujjatlarning standart joylashuvini o'z dizayningiz bilan almashtiradi.

### Tayyor mavzu olish

Yuqori paneldagi `Extensions` tugmasini bosing va mavzular kengaytmasini toping. U hech narsa yozmasdan o'rnatish mumkin bo'lgan dizaynlarni taklif etadi. [Kengaytmalar](/customize/extensions/) bo'limiga qarang.

### O'z mavzuingizni yaratish

1. `Settings` → `Themes` bo'limiga o'ting va `New Theme` tugmasini bosing.
2. `Name` maydoniga nom bering.
3. `Template` maydonida dizayn saqlanadi. Yangi mavzu ishlaydigan tayyor qolip bilan boshlanadi.

Mavzu o'z uslublari va skriptiga ega to'liq HTML sahifadir. Hujjat ko'rsatilayotganda sahifa hujjat ma'lumotlarini yuklaydi va ularni joylashtiradi. Qolipdagi izohlar ma'lumotlarni tasvirlaydi va qolipni o'zingiz istagan dizayn tavsifi bilan birga sun'iy intellekt yordamchisiga berishni maslahat beradi; bu HTML o'rganmasdan mavzuga ega bo'lishning amaliy yo'lidir.

Eski versiyalarning Liquid shablon tilida yozilgan mavzulari (ularni `{{ business.name }}` kabi teglardan tanib olish mumkin) hali ham ishlaydi, lekin yangi mavzular joriy formatdan foydalanishi kerak.

### Mavzuni qo'llash

- Bitta hujjatda: `Custom theme` belgisini qo'ying va mavzuni tanlang.
- Biror turdagi har bir yangi hujjatda: uni shu yorliqdagi `Form Defaults` orqali belgilang.

Mavzuning o'z oldindan ko'rish oynasi yo'q. Mavzudan foydalanadigan hujjatni brauzerning ikkinchi yorlig'ida ochiq tuting va har bir o'zgarishdan keyin uni yangilang.

## Hujjatda nimalar ko'rinadi

Chop etilgan hujjatdagi ko'p narsalarni mavzu emas, hujjatning o'zidagi belgilash katakchalari boshqaradi:

| Belgilash katakchasi | Ta'siri |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Shu ustunlarni ko'rsatadi |
| `Show tax amount column` | Har bir qator bo'yicha soliqni ko'rsatadi |
| `Show item images` | Har bir qatorda buyumning rasmini ko'rsatadi |
| `Hide` → `Due date`, `Balance due` | Ularni ko'rsatmaydi |
| `Total amount in base currency` | Chet el valyutasidagi hisob-fakturalarga o'z valyutangizdagi jamini qo'shadi |
| `Hide item name on printed documents` (buyumning o'zida) | Faqat buyum kodini chop etadi |

Doim kerak bo'ladiganlarini `Form Defaults` orqali belgilab qo'ying.

Sana va son formatlari `Settings` → `Date & Number Format` bo'limidan olinadi.
