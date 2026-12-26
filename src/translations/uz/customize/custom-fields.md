---
title: "Maxsus maydonlar"
description: "Shakllarga o'z maydonlaringizni qo'shing: hisob-fakturalarga xarid buyurtmasi raqami, mijozlarga soliq to'lovchi raqami, qatorlarga seriya raqami."
sourceHash: "5227818c96b7"
---
Manager shakllarida har qanday biznesga kerak bo'ladigan maydonlar bor. Maxsus maydonlar esa faqat sizning biznesingizga kerak bo'lgan maydonlarni qo'shish imkonini beradi.

Misollar:

- Savdo hisob-fakturalarida «Buyurtma raqami»
- Mijozlar va ta'minotchilarda «Soliq to'lovchi raqami»
- Savdo hisob-fakturalarida «Sotuvchi» ochiluvchi ro'yxati: sotuvlar bo'yicha har bir sotuvchi kesimida hisobot olish uchun
- Hisob-fakturaning har bir qatorida «Seriya raqami»
- Asosiy vositalarda «Kafolat muddati tugashi» sanasi
- Inventar buyumlarida mahsulot surati

## Maxsus maydon yaratish

`Settings` yorlig'i → `Custom Fields` bo'limiga o'ting. Maydonlar turlari bo'yicha guruhlangan:

| Turi | Nimani saqlaydi | Misol |
|---|---|---|
| `Text Custom Fields` | Bitta qator, xatboshi yoki ochiluvchi ro'yxatdan tanlangan qiymat | Buyurtma raqami, eslatmalar, sotuvchi |
| `Number Custom Fields` | Son | Og'irlik, soatlar |
| `Date Custom Fields` | Sana | Kafolat muddati tugashi |
| `Checkbox Custom Fields` | Ha yoki yo'q | «Imzolangan shartnoma olindi» |
| `Multiple Value Custom Fields` | Ro'yxatdan tanlangan bir nechta qiymat | Teglar |
| `Image Custom Fields` | Rasm | Mahsulot surati, imzo |

Kerakli turni oching va `New Custom Field` tugmasini bosing.

| Sozlama | Vazifasi |
|---|---|
| `Name` | Maydonning shakldagi nomi |
| `Placement` | Maydon qaysi shakllarda ko'rinishi. Bitta maydonni bir nechta shaklga joylashtirish mumkin: masalan, «Soliq to'lovchi raqami» maydonini ham mijozlarga, ham ta'minotchilarga |
| `Position` | Son. Soni kichikroq maydonlar oldinroq turadi |
| `Description` | Maydon ostida ko'rsatiladigan yordamchi matn |
| `Show custom field on printed documents` | Maydonni hujjatda chop etadi |
| `Show at the top of printed documents` | Maydonni hujjatning pastida emas, yuqori qismida chop etadi |
| `Exclude from copying or cloning` | Hujjatdan nusxa olinganda yoki u boshqa turdagi hujjatga ko'chirilganda qiymat o'tkazilmaydi |
| `Inactive` | Kiritib bo'lingan qiymatlarni yo'qotmasdan maydonni yashiradi |

Matnli maydonlarda turini ham (bitta qator, xatboshi, ochiluvchi ro'yxat) tanlash mumkin. Ochiluvchi ro'yxat uchun variantlar har biri alohida qatorda yoziladi.

## Maydonlarni qayerga joylashtirish mumkin

Biznes tafsilotlariga; bank hisobvaraqlari, mijozlar, ta'minotchilar, xodimlar, inventar buyumlari, inventarga kirmaydigan buyumlar, asosiy vositalar va nomoddiy aktivlar, kapital hisobvaraqlari va maxsus hisobvaraqlar, soliq kodlari hamda jildlarga; shuningdek, deyarli har qanday turdagi hujjatga.

Sotish takliflari, buyurtmalar, hisob-fakturalar, kredit eslatmalari, yetkazib berish qaydnomalari, debet eslatmalari, tovar tushumlari va zaxiralarni ko'chirish hujjatlarida maydonni yo butun hujjatga, yo **har bir qatorga** joylashtirish mumkin.

## Maxsus maydon bilan nimalar qilish mumkin

| Maqsad | Qanday qilinadi |
|---|---|
| Ro'yxatda ustun sifatida ko'rsatish | Yorliqdagi `Edit columns` (ustunlarni tahrirlash, ekranda kirill yozuvida) tugmasi |
| U bo'yicha izlash | `Search` maydoni uning ichidan ham izlaydi |
| U bo'yicha saralab olish va jamlash | [Kengaytirilgan so'rov](/reports/custom-reports/) |
| Hujjatlarda chop etish | `Show custom field on printed documents` belgisi, yoki uni [pastki kolontitul yoki mavzuga](/customize/themes-and-footers/) qo'ying |
| Standart qiymat berish | Yorliqdagi `Form Defaults` tugmasi |
| U bo'yicha sotuvlar hisobotini olish | `Reports` → `Sales Invoice Totals by Custom Field` |
| Bir yo'la ko'plab yozuvlarda to'ldirish | `Batch Update`: [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/) bo'limiga qarang |

## Mijozdagi maxsus maydonlar uning hujjatlariga o'tadi

Mijozdagi maydonni, masalan, uning soliq to'lovchi raqamini pastki kolontitul yoki mavzu orqali shu mijozning hisob-fakturalarida chop etish mumkin. Shunda uni faqat bir marta kiritasiz.

## Qatorlardagi sonli maydonlar

Qatorlarga joylashtirilgan sonli maxsus maydon chop etilgan hujjatda ustun ostida jamini ko'rsatadi. Jami ma'nosiz bo'lsa, masalan, «Kenglik» maydonida, maydon sozlamasida `Hide total amount` belgisini qo'ying.

## Maxsus maydonmi, loyihami, bo'limmi yoki hisobvaraqmi?

| Maqsadingiz | Nimadan foydalanish kerak |
|---|---|
| Qo'shimcha ma'lumot yozib qo'yish va, ehtimol, u bo'yicha saralab olish | Maxsus maydon |
| Alohida ish bo'yicha foydani ko'rish | [Loyiha](/accountants/divisions-and-projects/) |
| Filial bo'yicha foyda va zarar hisoboti hamda buxgalteriya balansini ko'rish | [Bo'lim](/accountants/divisions-and-projects/) |
| Moliyaviy hisobotlarda jami summani ko'rish | Hisobvaraq |

## Eski bizneslar

Ancha oldin yaratilgan bizneslarda maydonlar `Settings` → `Obsolete Features` → `Classic Custom Fields` ostida turgan bo'lishi mumkin. Yangi maydonlarni `Custom Fields` bo'limida yaratish kerak.
