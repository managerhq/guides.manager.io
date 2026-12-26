---
title: "Kurs farqidan foyda va zararlar"
description: "«Valyuta daromadi (zarari)» hisobvarag'idagi raqam qayerdan kelishi, amalga oshirilgan va amalga oshirilmagan natijaning farqi hamda uni qanday tekshirish."
sourceHash: "4ab156596423"
---
Agar chet el valyutasida qoldiqlaringiz bo'lsa, foyda va zarar hisobotingizda `Foreign exchange gains (losses)` degan qator bo'ladi. Unga hech qachon o'zingiz yozuv kiritmaysiz. Bu sahifa Manager bu raqamni qanday hosil qilishini tushuntiradi.

## Hisoblash

Har safar biror sanaga hisobot tuzilganda Manager chet el valyutasidagi har bir bank hisobvarag'i, mijoz, ta'minotchi, xodim va maxsus hisobvaraq uchun quyidagilarni bajaradi:

1. Hisobot sanasigacha bo'lgan qoldiqni **chet el valyutasida** jamlaydi.
2. Har bir operatsiya kiritilgan kursdan foydalanib, shu qoldiq **asosiy valyutada** qancha summada qayd etilganini jamlaydi.
3. Chet el valyutasidagi qoldiqni **yakuniy kurs** bo'yicha o'giradi: bu hisobot sanasidagi yoki undan oldingi eng so'nggi valyuta kursi.
4. 3-band bilan 2-band o'rtasidagi farq foyda yoki zarardir.

Balansda qoldiq yakuniy kurs bo'yicha qiymatda ko'rsatiladi. Foyda yoki zarar `Foreign exchange gains (losses)` hisobvarag'iga o'tadi.

Davr uchun foyda va zarar hisoboti shu raqamning davr boshlanishidan oldingi kun bilan davr tugaydigan kun o'rtasidagi **o'zgarishini** ko'rsatadi.

::: example
Yevrodagi bank hisobvarag'ida 5,000 EUR bor. Yevrolar kurs 1.08 bo'lgan paytda kelib tushgan, shuning uchun hisob-kitobda ular 5,400 USD qilib qayd etilgan.

| Hisobot sanasi | Yakuniy kurs | Balansdagi qiymat | Shu sanagacha foyda (zarar) |
|---|--:|--:|--:|
| 31-mart | 1.10 | 5,500 | 100 |
| 30-aprel | 1.07 | 5,350 | (50) |

Aprel oyining foyda va zarar hisoboti 150 zarar ko'rsatadi: bu +100 dan −50 gacha bo'lgan o'zgarish.
:::

## Amalga oshirilgan va amalga oshirilmagan

| | Ma'nosi |
|---|---|
| **Amalga oshirilmagan** | Qoldiq hali ochiq. Foyda faqat qog'ozda mavjud va keyingi kurs bilan o'zgaradi |
| **Amalga oshirilgan** | Qoldiq to'langan yoki konvertatsiya qilingan. Foyda qat'iy |

Foyda va zarar hisoboti bu ikkisini **ajratmaydi**. `Foreign exchange gains (losses)` umumiy summadir.

Amalga oshirilgan qismni ko'rish uchun `Reports` → `Realized Currency Gains and Losses` hisobotidan foydalaning. Unda hisob-kitoblar `Acquisition cost`, `Settlement amount` (hisob-kitob summasi, ekranda kirill yozuvida) va `Realized Gain` ustunlari bilan ko'rsatiladi. Amalga oshirilmagan qism foyda va zarar hisobotidagi raqamdan shu hisobotning jami summasini ayirgandagi farqqa teng.

::: accountant
Amalga oshirilgan natija hisoboti barcha qoldiqlarni hisoblar bo'yicha emas, **valyutalar bo'yicha** bitta jamlanmaga birlashtiradi va jamlanmaning har bir kamayishini uning o'rtacha kursi bo'yicha baholaydi. Shu sababli bitta chet el valyutasidagi ikki hisob o'rtasidagi o'tkazma natijaning amalga oshishi hisoblanmaydi. Agar soliq qoidalaringiz boshqa usulni, masalan, hisob-fakturalar bo'yicha FIFO («birinchi kelgan birinchi ketadi») usulini talab qilsa, uni Manager dasturidan tashqarida hisoblang.
:::

## Eng muhim kurs: yakuniy kurs

Chet el valyutasidagi har bir qoldiqning balansdagi qiymati hisobot sanasidagi yoki undan oldingi eng so'nggi valyuta kursiga bog'liq. Agar yevroning oxirgi kursi yanvardagi bo'lsa-yu, siz iyun balansini tuzsangiz, yevrolar yanvar kursi bo'yicha baholanadi.

Davr oxiridagi hisobotlarni tuzishdan oldin davr oxiri sanasi uchun kursni kiriting. [Valyutalarni sozlash](/currencies/setup/) qo'llanmasiga qarang.

Agar umuman kurs bo'lmasa, Manager boshlang'ich valyuta kursidan foydalanadi, u ham bo'lmasa, 1 dan.

## Men hech narsani o'zgartirmasam ham, nega raqam o'zgaradi

Chunki u har safar qaytadan hisoblanadi. Yangi valyuta kursini qo'shish sanasi shu kursga teng yoki undan keyin bo'lgan har bir hisobot uchun yakuniy kursni o'zgartiradi. Bu ataylab shunday qilingan: qoldiqlar joriy qiymatda turishi shu orqali ta'minlanadi.

O'tgan davr hisobotlari, agar siz sanasi shu davr ichida yoki undan oldin bo'lgan kursni qo'shmasangiz yoki tahrirlamasangiz, yoxud shu davrdagi operatsiyalarni tahrirlamasangiz, o'zgarmaydi. Buning oldini olish uchun [yopilish sanasi](/accountants/lock-date/)dan foydalaning.

## Qoldiqni tekshirish

1. `Summary` yorlig'ida nazorat hisobvarag'ini, masalan `Accounts receivable` ni bosing.
2. Chet ellik mijozning qoldig'ini bosing.
3. Operatsiyalar ro'yxatida har bir summa mijoz valyutasida va asosiy valyutada, qayta baholash esa alohida qatorda ko'rsatiladi.

Chet el valyutasidagi qoldiq nolga teng bo'lib, asosiy valyutadagi qoldiq nolga teng bo'lmasligi odatiy hol: asosiy valyutadagi bu summa yopilgan operatsiyalar bo'yicha amalga oshirilgan foyda yoki zarardir.

## Keng tarqalgan muammolar

| Belgi | Ehtimoliy sabab |
|---|---|
| Juda katta foyda yoki zarar | Valyuta uchun kurs yo'q (shuning uchun 1 ishlatilgan), kurs teskari kiritilgan yoki hujjat noto'g'ri kurs bilan saqlangan |
| To'liq to'langan hisob-fakturada hamon kichik qoldiq ko'rinadi | Kirim kvitansiyasida valyutadagi summa bo'lmagan, shuning uchun jadvaldagi kurs ishlatilgan. Kirim kvitansiyasini tahrirlang va chet el valyutasidagi summani kiriting |
| Chet el valyutasidagi bank hisobvarag'ining Manager dasturidagi qoldig'i bankdagidan farq qiladi | **Chet el** valyutasida taqqoslang. Asosiy valyutadagi qiymat bank ko'rsatadigan hech narsaga hech qachon mos kelmaydi |
| Siz asosiy valyutada deb o'ylagan hisobda foyda paydo bo'ladi | Uning `Currency` maydoni to'ldirilgan. Yozuvni tekshiring |

## Qayta baholash bo'yicha jurnal qaydini biror marta kiritamanmi?

Yo'q. «Ehtiyot shart» ham kiritmang: Manager baribir o'z qayta baholashini qo'llaydi va foyda ikki marta hisobga olinadi.
