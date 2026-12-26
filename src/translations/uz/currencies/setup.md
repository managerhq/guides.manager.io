---
title: "Valyutalarni sozlash"
description: "Asosiy valyutani belgilang, chet el valyutalarini qo'shing va valyuta kurslarini kiriting."
sourceHash: "679d68fe80f9"
---
Valyuta sozlamalari `Settings` yorlig'i → `Currencies` bo'limida joylashgan. U uch qismdan iborat: `Base Currency`, `Foreign Currencies` va `Exchange Rates`.

## Asosiy valyuta

Hisob-kitobingiz va hisobotlaringiz yuritiladigan valyuta. Odatda bu siz faoliyat yuritadigan va soliq to'laydigan mamlakatning valyutasidir.

`Base Currency` bo'limini oching va quyidagilarni to'ldiring:

| Maydon | Misol |
|---|---|
| `Code` | USD |
| `Name` | AQSH dollari |
| Summadan oldingi belgi | $ |
| Summadan keyingi belgi | (bo'sh) |
| O'nlik xonalar soni | 2 |

::: warning Uni bir marta belgilang
Asosiy valyutani operatsiyalarni kiritishdan oldin tanlang va keyin o'zgartirmang. Kodni yoki o'nlik xonalar sonini keyinchalik o'zgartirish hech qanday summani qayta hisoblamaydi.
:::

## Chet el valyutalari

`Foreign Currencies` bo'limini oching va o'zingiz ish yuritadigan har bir valyuta uchun `New Foreign Currency` tugmasini bosing. Maydonlar asosiy valyutadagi bilan bir xil.

Valyutadan foydalanmay qo'yganingizda uni `Inactive` deb belgilang.

Birinchi chet el valyutasini qo'shganingizda `Foreign exchange gains (losses)` hisobvarag'i yaratiladi hamda bank hisobvaraqlari, mijozlar, ta'minotchilar, xodimlar va maxsus hisobvaraqlarda valyuta maydonlari paydo bo'ladi.

## Valyuta kurslari

`Exchange Rates` bo'limini oching va `New Exchange Rate` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Kurs amal qila boshlaydigan sana |
| `Currency` | Chet el valyutasi |
| `Exchange rate` | Chet el valyutasining bir birligi asosiy valyutaning necha birligiga teng ekani |

Shaklda, masalan, `1 EUR = [ ] USD` deb yozilgan bo'ladi. Agar sizdagi kurs teskari yo'nalishda bo'lsa, maydon yonidagi tugma yordamida uni ag'daring, shunda `1 USD = [ ] EUR` ko'rinishiga keladi.

### Kurslar qanday qo'llanadi

- Kurs **o'z sanasidan boshlab shu valyuta uchun siz kiritgan keyingi kursgacha** amal qiladi. Har bir kun uchun kurs kiritish shart emas.
- Hujjatga kurs kerak bo'lganda Manager hujjat sanasidagi yoki undan oldingi eng so'nggi kursni oladi.
- Hisobot chet el valyutasidagi qoldiqni baholaganda hisobot sanasidagi yoki undan oldingi eng so'nggi kursni oladi.

### Kurslarni qanchalik tez-tez kiritish kerak

| Vaziyatingiz | Kurslarni kiriting |
|---|---|
| Yiliga bir nechtagina chet el valyutasidagi operatsiya | Har bir operatsiya sanasida va yil oxirida |
| Muntazam tashqi savdo | Kamida har oy, oy oxirida |
| Natijalaringiz uchun ahamiyatli bo'lgan chet el valyutasidagi bank qoldiqlari | Har safar hisobot tuzganingizda |

**Yil oxiri sanasi** uchun doim kurs kiriting, shunda balans chet el valyutasidagi qoldiqlarni yakuniy kurs bo'yicha baholaydi.

::: warning Kurs yo'q bo'lsa, u 1 deb olinadi
Agar Manager valyuta uchun umuman kurs topmasa, 1 dan foydalanadi: bir yevro bir dollar deb hisoblanadi. Hech narsa sizni ogohlantirmaydi. Agar chet el valyutasidagi qoldiq mutlaqo noto'g'ri ko'rinsa, shu valyutaning kurslari bor-yo'qligini tekshiring.
:::

### Kurslarni yuklab olish

`Settings` → `Web Services` bo'limiga o'ting va valyuta kurslari xizmatini yoqing. Shundan so'ng valyuta kursi maydonlari yonida yangilash tugmasi paydo bo'ladi; u o'sha sana uchun kursni yuklab oladi.

### Hujjatlardagi kurslarni tekshirish

Har bir hujjat o'zi saqlangan paytdagi kursni saqlab qoladi. `Exchange Rates` ro'yxatida `Transactions` ustuni bor; u har bir kursning davriga nechta operatsiya to'g'ri kelishini ko'rsatadi. Har bir operatsiyaning o'z kursini jadvaldagi kurs bilan taqqoslash va, kurslarni kech kiritgan bo'lsangiz, ularni yoppasiga yangilash uchun uni bosing.

## Kim va nima chet el valyutasida ekanini belgilash

Quyidagilarning har birida `Currency` maydonida valyutani tanlang:

- [Bank va naqd pul hisobvaraqlari](/banking/bank-accounts/)
- [Mijozlar](/sales/customers/)
- [Ta'minotchilar](/purchases/suppliers/)
- [Xodimlar](/payroll/employees/)
- [Maxsus hisobvaraqlar](/assets/special-accounts/)

Asosiy valyuta uchun uni bo'sh qoldiring.

::: warning Valyutani birinchi operatsiyadan oldin tanlang
Mijoz, ta'minotchi yoki bank hisobvarag'ining valyutasini uni yaratayotganda belgilang. Uni keyinchalik o'zgartirsangiz, shu yozuvdagi mavjud har bir summa yangi valyutada deb talqin qilinadi.
:::

Ikki valyutada hisob-faktura yoziladigan mijoz uchun ikkita mijoz yozuvi kerak: har bir valyutaga bittadan.

## Boshlang'ich qoldiqlar

Agar ishni chet el valyutasidagi qoldiqlar bilan boshlasangiz, har bir valyuta uchun kursni `Settings` → `Starting Balances` → `Exchange Rates` ostida kiriting. U chet el valyutasidagi boshlang'ich qoldiqlarni o'giradi va siz sanali kurs kiritmaguningizcha qo'llanadigan kurs bo'lib xizmat qiladi. [Boshlang'ich qoldiqlar](/accountants/starting-balances/) qo'llanmasiga qarang.
