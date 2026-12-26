---
title: "Dastur bilan tanishing"
description: "Ekranning qismlari va har bir yorliqda bir xil ishlaydigan tugmalar."
sourceHash: "026399421cb0"
---
Manager har bir ekranda bir xil ko'rinadi. Bitta yorliq qanday ishlashini bilib olsangiz, hammasini bilasiz.

## Bizneslar ekrani

Bu birinchi ekran. Unda bizneslaringiz ro'yxati turadi. Biznesni ochish uchun uning nomini bosing.

Yuqori qismda:

| Element | Nima uchun kerak |
|---|---|
| `Businesses` | Bizneslar ro'yxatiga qaytish |
| `Users` | Tizimga kira oladigan odamlar (server va cloud nashrlari) |
| `Extensions` | Qo'shimchalar, jumladan ayrim mamlakatlar uchun tayyor soliq sozlamalari |
| `Support` | Yordamni qayerdan olish mumkinligi |

Yuqori panelda tilni almashtirish va tungi rejimni yoqish tugmalari ham bor. Server va cloud nashrlarida u yerda ismingiz va `Logout` tugmasi ko'rsatiladi.

## Biznes ichida

| Ekranning qismi | Unda nima bor |
|---|---|
| Yuqori chap burchak | Biznes nomi va `Rename` tugmasi |
| Yuqori o'ng burchak | `Backup`, `History`, `Emails` hamda, biriktirilgan fayllaringiz paydo bo'lgach, `Attachments` |
| Chap tomon | Yorliqlar. Yorliq yonidagi son undagi yozuvlar sonini bildiradi |
| Yorliqlar ostida | Yorliqlarni yoqadigan va o'chiradigan `Customize` tugmasi |
| O'ng tomon | Siz ishlayotgan yorliq |
| Har bir ekranning pastki qismi | Siz ishlatayotgan Manager versiyasi, kulrang rangda |

Siz ishlayotgan yorliq ustidagi qatorda ikkita kichik belgi turadi:

| Belgi | Nima qiladi |
|---|---|
| Uchta chiziq | Kichik ekranda ko'proq joy qoldirish uchun chapdagi yorliqlarni belgilargacha kichraytiradi. Yorliq nomini ko'rish uchun kursorni belgi ustiga olib boring. Nomlarni qaytarish uchun chiziqlarni yana bosing |
| Niqob | `Summary` yorlig'idagi va ro'yxatlardagi raqamlarni xiralashtiradi. Bu ekraningizni kimdir ko'rib turganda kerak bo'ladi: kassa oldidagi mijoz, stolingiz yonidagi mehmon. Ekranda `Obscure mode is on. Financial figures are concealed.` degan xabar chiqadi. Faqat bitta raqamni o'qish uchun kursorni uning ustiga olib boring. Shakllar, hujjat ko'rinishlari va hisobotlar xiralashtirilmaydi |

Ikkala tanlov ham biznesda emas, brauzeringizda eslab qolinadi.

## Yorliq bu ro'yxat

`Customers` kabi biror yorliqni bossangiz, ro'yxat ochiladi. Har bir ro'yxat bir xil ishlaydi.

| Boshqaruv elementi | Qayerda | Nima qiladi |
|---|---|---|
| `New Customer`, `New Receipt`, … | Yuqori o'ngda, ko'k rangda | Yozuv qo'shish uchun bo'sh shaklni ochadi |
| `Search` | Yuqori o'ngda | Siz yozgan matn uchramaydigan qatorlarni yashiradi |
| `Edit` | Har bir qatorning boshida | Yozuvni o'zgartirish uchun shaklni ochadi |
| `View` | Har bir qatorning boshida | Chop etish yoki elektron pochta orqali yuborishga tayyor hujjatni ko'rsatadi |
| Ustun sarlavhalari | Ro'yxatning tepasida | Saralash uchun bosing |
| Ko'k rangdagi raqamlar | Ro'yxat ichida | Ular nimalardan tashkil topganini ko'rish uchun bosing |
| `Edit columns` (ustunlarni tahrirlash, ekranda kirill yozuvida) | Pastki o'ngda | Ro'yxatda qaysi ustunlar va qanday tartibda ko'rsatilishini tanlash |
| `Form Defaults` | Pastki o'ngda | Yangi yozuvlar qanday qiymatlar bilan boshlanishini belgilash |
| `Batch Operations` | Pastki o'ngda | Bir yo'la ko'p yozuvni yaratish, o'zgartirish yoki o'chirish |
| `Copy to clipboard` | Pastki o'ngda | Ro'yxatni elektron jadvalga joylashtirish uchun undan nusxa olish |

Oxirgi to'rttasi [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/) qo'llanmasida tushuntirilgan.

## Shakl yozuvni yaratadi yoki o'zgartiradi

Shakllarda maydonlar yuqoridan pastga qarab joylashgan, tugmalar esa pastda turadi.

| Tugma | Nima qiladi |
|---|---|
| `Create` | Yangi yozuvni saqlaydi |
| `Create & add another` | Uni saqlaydi va keyingisi uchun bo'sh shaklni ochadi |
| `Update` | Mavjud yozuvdagi o'zgarishlarni saqlaydi |
| `Delete` | Yozuvni o'chiradi. Manager avval `Are you sure?` deb so'raydi |

Shakllar haqida bilish kerak bo'lgan narsalar:

- **Belgilash katakchalari qo'shimcha maydonlarni ochadi.** Ko'pgina ixtiyoriy imkoniyatlar belgilash katakchasi ko'rinishida bo'ladi. Uni belgilasangiz, o'sha imkoniyatning maydonlari paydo bo'ladi. Qo'llanmada tasvirlangan maydonni topa olmasangiz, shu nomdagi katakchani qidiring.
- **Maydonlar faqat ulardan foydalanish mumkin bo'lganda paydo bo'ladi.** `Tax Code` maydoni soliq kodi yaratganingizdan keyingina ko'rinadi. `Currency` maydoni chet el valyutasini qo'shganingizdan keyingina ko'rinadi. `Division` maydoni bo'lim yaratganingizdan keyingina ko'rinadi.
- **Qatorlar.** Hisob-faktura kabi hujjatlarda qatorlar bo'ladi. Yana bitta qator uchun `Add line` tugmasini bosing.
- **Ishlatilayotgan narsani o'chirib bo'lmaydi.** Hisob-fakturalari bor mijozni o'chirmoqchi bo'lsangiz, Manager rad etadi va o'sha hisob-fakturalar ro'yxatini ko'rsatadi.

## Ko'rinish tayyor hujjatni ko'rsatadi

Hujjatni mijozingiz ko'radigan holatda ko'rish uchun qatordagi `View` tugmasini bosing. Yuqoridagi tugmalar:

| Tugma | Nima qiladi |
|---|---|
| `Edit` | Shaklga qaytaradi |
| `Clone` | Xuddi shu turdagi va xuddi shu mazmundagi yangi hujjatni boshlaydi |
| `Copy to` | Shu hujjat asosida boshqa turdagi hujjatni boshlaydi. Masalan, sotish taklifi sotish buyurtmasiga, keyin savdo hisob-fakturasiga aylanadi |
| `Print` | Uni chop etadi |
| `PDF` | Uni PDF fayl sifatida yuklab oladi |
| `Email` | Uni PDF holida elektron pochta orqali yuboradi. [Elektron pochtani](/customize/email/) sozlaganingizdan keyin ko'rinadi |

Manager hujjatni siz kiritgan ma'lumot qanchalik sodda bo'lsa, shunchalik sodda saqlaydi. Hech bir qatorda ishlatilmagan ustun tushirib qoldiriladi: qatorlarida `Qty` ko'rsatilmagan hisob-faktura miqdor va birlik narxi ustunlarisiz chop etiladi.

Istalgan yozuvga uning ko'rinish ekranidan fayllarni, masalan, ta'minotchi hisob-fakturasining skanerlangan nusxasini biriktirishingiz mumkin. Ko'rinishning pastidagi kichik `History` tugmasi shu yozuvga kiritilgan har bir o'zgarishni ro'yxat qilib ko'rsatadi. [Tarix va yangilanishlar](/admin/history-and-updates/) qo'llanmasiga qarang.

## Ko'k raqamlar havolalardir

Manager'dagi deyarli har bir jami summani bosish mumkin. `Summary` yorlig'ida qoldiqni bosib, uni tashkil etgan operatsiyalarni ko'ring. `Customers` yorlig'ida mijozning `Accounts receivable` ustunidagi raqamini bosib, uning hisob-fakturalari va to'lovlarini ko'ring. Bu tafsilotlarga kirib borish deb ataladi va «bu raqam qayerdan keldi?» degan savolga javob topishning eng tez yo'lidir.

## Sozlamalar

`Settings` yorlig'i alifbo tartibida joylashgan plitkalar to'plamidan iborat. Siz allaqachon foydalanayotganlari tepada turadi. Hali foydalanmaganlaringiz chiziq ostida, xiraroq ko'rsatiladi. Ba'zi plitkalar o'zi tegishli bo'lgan yorliqni yoqqaningizdan keyingina paydo bo'ladi: masalan, `Inventory Kits` uchun `Inventory Items` yorlig'i kerak. To'liq ro'yxat [Barcha sozlamalar](/reference/settings/) qo'llanmasida berilgan.

## Yordam olish

- Shu sahifaning tepasidagi maydon orqali ushbu qo'llanmalardan qidiring.
- [Forumda](https://forum.manager.io) savol bering.
