---
title: "Qaytarilgan va bekor qilingan to'lovlar"
navTitle: "Qaytarilgan to'lovlar"
description: "Mijozning cheki to'lanmay qaytarilganda yoki bank siz allaqachon qayd etgan tushumni qaytarib olganda nima qilish kerak."
sourceHash: "15e4fd83a520"
---
Siz mijozdan kelgan kirim kvitansiyasini qayd etdingiz. Keyin chek to'lanmay qaytariladi yoki bank tushumni bekor qiladi. Mijoz sizdan hamon qarzdor va hisob-kitobingiz buni ko'rsatishi kerak.

Uchta yechimdan qaysi birini qo'llash bitta savolga bog'liq: **pul bank ko'chirmangizda biror marta ko'rindimi?**

| Bankda nima yuz berdi | Manager dasturida nima qilish kerak |
|---|---|
| Hozircha hech narsa. Chek qaytadan taqdim etiladi | Kirim kvitansiyasini kutilayotgan holatda qoldiring |
| Hech narsa. Chek yaroqsiz va ko'chirmangizga umuman tushmagan | Kirim kvitansiyasini o'chiring |
| Tushum ko'chirmada ko'ringan, keyin esa qaytarib olingan | Bekor qilishni to'lov sifatida qayd eting |

## Kutilayotgan holatda qoldirish

Muammo vaqtinchalik bo'lib, bank chekni qayta qabul qiladigan bo'lsa, shu usuldan foydalaning.

Kirim kvitansiyasini tahrirlang, `Cleared` maydonida `On a later date` variantini tanlang va sanani bo'sh qoldiring. Endi kirim kvitansiyasi `Pending` holatida. Chek nihoyat bankdan o'tgach, sanani kiriting.

Bu faqat `Can have pending transactions` belgilangan bank hisobvarag'ida ishlaydi. [Bank va naqd pul hisobvaraqlari](/banking/bank-accounts/) qo'llanmasiga qarang.

## Kirim kvitansiyasini o'chirish

Hech qachon to'lanmagan chek umuman to'lov bo'lmagani bilan barobar. Agar u bank ko'chirmangizda umuman ko'rinmagan bo'lsa, kirim kvitansiyasini o'chiring. Hisob-faktura yana to'lanmagan holatga qaytadi.

::: warning Naqd savdo uchun emas
Agar kirim kvitansiyasi ortida savdo hisob-fakturasi bo'lmagan naqd savdo bo'lsa, bu kirim kvitansiyasi savdoning ham, ombordan chiqqan tovarning ham yagona qaydidir. Uni o'chirsangiz, savdo ham o'chadi. Buning o'rniga quyida tasvirlanganidek uni bekor qiling.
:::

## Bekor qilishni qayd etish

Agar bank tushumni qayd etib, keyin qaytarib olgan bo'lsa, ko'chirmangizda ikkita qator bo'ladi: pul kirimi va pul chiqimi. Hisob-kitobingizda ikkalasi ham bo'lishi kerak, aks holda hisob [solishtiruvdan o'tmaydi](/banking/reconciliation/).

Dastlabki kirim kvitansiyasini saqlab qoling. Chiqib ketgan pul uchun to'lov qayd eting:

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Bank tushumni bekor qilgan sana |
| `Paid from` | Bank hisobvarag'i |
| `Payee` | `Customer`, so'ng mijozni tanlang |
| `Account` | `Accounts receivable`, so'ng mijoz, so'ng kirim kvitansiyasi yo'naltirilgan o'sha hisob-faktura |
| Summa | Chek summasi |
| `Description` | Masalan, «1234-chek to'lanmay qaytarildi» |

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Debitorlik qarzlar (mijoz) | 550.00 | |
| Naqd pul va uning ekvivalenti (bank hisobvarag'i) | | 550.00 |

Hisob-faktura yana to'lanmagan bo'ladi va to'lov muddati o'tgan bo'lsa, muddati o'tgan deb ko'rsatiladi.

Agar bank ko'chirmalarini import qilsangiz, bekor qilish o'zi turkumlanmagan to'lov sifatida keladi. Uni xuddi shu tarzda turkumlang.

### Hisob-faktura bo'lmagan bo'lsa

Naqd savdoda qayta ochiladigan hisob-faktura yo'q, mijoz yozuvi ham bo'lmasligi mumkin. Mijozni yarating, so'ng to'lovni hisob-fakturasiz `Accounts receivable` hisobvarag'iga va shu mijozga qayd eting. Savdo va tovar harakati o'zgarishsiz qoladi, mijoz esa endi sizga shu pulni qarzdor bo'ladi.

Mijoz to'lovni to'g'ri amalga oshirganda, `Accounts receivable` hisobvarag'iga va shu mijozga kirim kvitansiyasi qayd eting. Agar umuman to'lamasa, qoldiqni umidsiz qarz sifatida hisobdan chiqaring: [Jurnal qaydlari](/accountants/journal-entries/#write-off-a-bad-debt) qo'llanmasiga qarang.

## Bank haqi

Qaytarilgan chek uchun bank sizdan oladigan haq alohida to'lovdir: `Payee` maydonida bank, hisobvaraq esa bank xizmatlari xarajatlari hisobvarag'ingiz.

Agar bu haqni mijozdan undirsangiz, uning uchun alohida savdo hisob-fakturasini yozing. Uni bekor qilish to'loviga qo'shmang.
