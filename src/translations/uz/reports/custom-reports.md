---
title: "Maxsus hisobotlar va kengaytirilgan so'rovlar"
navTitle: "Maxsus hisobotlar"
description: "Ustunlar, filtrlar, saralash va guruhlashni tanlab, bosh kitob asosida o'z hisobotingizni yoki istalgan ro'yxatning o'z ko'rinishingizni tuzing."
sourceHash: "1ab2f21e90d6"
---
O'rnatilgan hisobotlarning hech biri savolingizga javob bermasa, Manager'da o'z hisobotingizni tuzish imkonini beradigan ikkita vosita bor. Ikkalasi ham bir xil to'rtta tarkibiy qismdan foydalanadi:

| Qism | Nimani belgilaydi |
|---|---|
| `Select` | Qaysi ustunlar ko'rsatilishini |
| `Where` | Qaysi qatorlar kiritilishini |
| `Order by` | Qanday saralanishini |
| `Group by` | Nima bo'yicha jamlanishini |

`Select` qismi doim bor. Qolgan uchtasi belgilash katakchalaridir: qatorlarini qo'shish uchun keraklisini belgilang.

| | Maxsus hisobotlar | Kengaytirilgan so'rovlar |
|---|---|---|
| Nima bilan ishlaydi | Bosh kitob operatsiyalari: biznesdagi har bir provodka | Bitta yorliqning qatorlari, masalan savdo hisob-fakturalari yoki mijozlar |
| Qayerda | `Reports` → `Custom Reports` | Istalgan ro'yxatdagi `Search` maydoni yonidagi ochiluvchi ro'yxat |
| Nimaga yaraydi | «Ta'minotchilar bo'yicha xarajatlar», «loyiha va oy bo'yicha sotuv» | «1,000 dan katta to'lanmagan hisob-fakturalar», «bitta shahardagi mijozlar» |

## Kengaytirilgan so'rovlar

Kengaytirilgan so'rov ro'yxatning saqlab qo'yilgan ko'rinishidir.

### So'rov yaratish

1. Yorliqni oching, masalan `Sales Invoices`.
2. `Search` maydoni yonidagi ochiluvchi ro'yxatni oching va `New Advanced Query` bandini bosing.
3. `Name` maydonida unga nom bering.
4. `Select` qismida ustunlarni tanlang.
5. Xohlasangiz, shartlar, saralash va guruhlashni qo'shing.
6. `Create` tugmasini bosing.

So'rov shu yorliq uchun saqlanadi. Kerak bo'lganda uni o'sha ochiluvchi ro'yxatdan tanlang.

### Shartlar

Har bir shart ustunni qiymat bilan solishtiradi: teng, o'z ichiga oladi, katta, bo'sh va hokazo. Qator ko'rsatilishi uchun barcha shartlar bajarilishi kerak.

### Guruhlash

Har bir qiymat uchun bittadan qator olish uchun ustun bo'yicha guruhlang. Sonli ustunlar jamlanadi.

### Misollar

| Yorliq | So'rov | Sozlash |
|---|---|---|
| `Sales Invoices` | Mijozlar bo'yicha muddati o'tganlar | Shart: `Status` qiymati `Overdue`. Guruhlash: `Customer` bo'yicha. Ustunlar: `Customer`, `Balance due` |
| `Sales Invoices` | Shu oyning hisob-fakturalari | Shart: `Issue date` shu oy ichida. Saralash: `Issue date` bo'yicha |
| `Payments` | Bitta oluvchiga to'lovlar | Shart: `Payee` maydonida shu nom bor |
| `Inventory Items` | Qayta buyurtma qilinadigan buyumlar | Shart: `Qty to order` 0 dan katta. Ustunlar: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Limitidan oshgan mijozlar | Shart: `Available credit` 0 dan kichik |

Maxsus maydonlardan ustun, shart va guruh sifatida foydalanish mumkin. Ularni qo'shishning asosiy sababi ham shu: [Maxsus maydonlar](/customize/custom-fields/) qo'llanmasiga qarang.

Natijani elektron jadvalga o'tkazish uchun `Copy to clipboard` tugmasidan foydalaning.

## Maxsus hisobotlar

Maxsus hisobot bosh kitobga so'rov yuboradi: Manager hujjatlaringizdan hosil qiladigan har bir debet va kreditga.

### Hisobot yaratish

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. `Name` maydoniga nomni, `From` va `To` maydonlariga davrni kiriting.
3. `Accounting method` maydonida hisob usulini tanlang.
4. So'rovni `Select` qismi yordamida, xohlasangiz shartlar, saralash va guruhlash bilan tuzing.
5. `Create` tugmasini bosing.

`Select` qismining har bir qatori ustunga aylanadi. Maydon nomi uzun bo'lsa, `Alias` maydoniga uning uchun qisqaroq sarlavha yozing. `Group by` belgilangan bo'lsa, `Groups to collapse` katakchasini ham belgilashingiz mumkin: u har bir guruhni bitta jami qator sifatida ko'rsatadi.

### Nimalarni so'rash mumkin

Bosh kitobdagi har bir provodka o'z sanasini, hisobvarag'ini, summasini, qaysi hujjatdan kelganini, tegishli hollarda esa mijoz, ta'minotchi, inventar buyumi, loyiha, bo'lim va soliq kodini biladi. Shuning uchun quyidagi kabi savollar berishingiz mumkin:

| Savol | Guruhlash | Shart |
|---|---|---|
| Ta'minotchilar bo'yicha xarajatlar | Ta'minotchi | Hisobvaraq xarajat guruhlaringizda |
| Loyihalar bo'yicha sotuv | Loyiha | Hisobvaraq sizning sotuv hisobvarag'ingiz |
| Bo'lim va hisobvaraq bo'yicha sarflar | Bo'lim, hisobvaraq | – |

Kichik tanlov va qisqa davrdan boshlang, natijaga qarang, so'ng aniqlashtiring.

Ikki narsa odamlarni chalg'itadi:

- **Qatorlar hujjatlar emas, provodkalardir.** Inventar buyumi bor bitta savdo hisob-fakturasi debitorlik qarzi, sotuv, soliq, inventar va sotish tannarxi hisobvaraqlariga provodka beradi, shuning uchun shartsiz u bir necha marta ko'rinadi. Kerakli provodkalarni qoldirish uchun hisobvaraq bo'yicha `Where` shartini qo'shing.
- **Shartlar «va» bilan bog'lanadi.** Provodka ularning har biridan o'tishi kerak. «Yoki» yo'q: «bu yoki u»ni olish uchun qolgan hamma narsani chiqarib tashlang.

Hisobotning boshqa variantini yaratish uchun uni `View` tugmasi bilan oching, `Clone` tugmasini bosing va nusxani o'zgartiring.

## Qachon qaysi biridan foydalanish kerak

| Sizga kerak | Foydalaning |
|---|---|
| Ro'yxatda boshqa ustunlar to'plami | `Edit columns` (ustunlarni tahrirlash, ekranda kirill yozuvida): [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/) qo'llanmasiga qarang |
| Hujjatlarning filtrlangan yoki jamlangan ro'yxati | Kengaytirilgan so'rov |
| Hisobvaraqlardagi harakatlarning biror o'lchov bo'yicha jamlari | Maxsus hisobot |
| Standart hisobotlar | [Barcha hisobotlar](/reports/all-reports/) |
