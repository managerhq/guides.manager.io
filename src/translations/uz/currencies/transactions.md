---
title: "Chet el valyutasidagi operatsiyalar"
description: "Chet el valyutasi ishtirok etgan hisob-fakturalar, kirim kvitansiyalari, to'lovlar va o'tkazmalar, jumladan chet el valyutasidagi hisob-fakturani asosiy valyutadagi bank hisobvarag'idan to'lash."
sourceHash: "0b6732fe6993"
---
Chet el valyutasidagi operatsiyani kiritish boshqa har qanday operatsiyani kiritish bilan bir xil, faqat bir yoki ikkita qo'shimcha maydon bo'ladi. Qaysi maydonlar paydo bo'lishi ishtirok etayotgan tomonlarning valyutalariga bog'liq.

## Ikkala tomonda bir xil valyuta

Yevrodagi mijoz yevrodagi bank hisobvarag'ingizga to'laydi. Yevrodagi ta'minotchiga shu hisobdan to'lanadi.

Hujjat yevroda bo'ladi. Yuqorida `Exchange rate` maydoni paydo bo'ladi.

- Uni bo'sh qoldirsangiz, Manager `Exchange Rates` jadvalingizdan hujjat sanasidagi yoki undan oldingi eng so'nggi kursni qo'yadi.
- Yoki haqiqiy kursni o'zingiz yozing.

Kurs hujjatda saqlanadi va u bilan birga qoladi. Jadvalni keyinchalik o'zgartirish saqlangan hujjatlarni o'zgartirmaydi.

Hisob-fakturalarga ham shu taalluqli: yevrodagi mijozga yozilgan savdo hisob-fakturasi yevroda bo'ladi va unda `Exchange rate` maydoni bor.

## Turli valyutalar: valyutadagi summa maydoni

Ko'pincha ikki tomon turli valyutalarda bo'ladi. Yevrodagi mijoz to'laydi, pul esa dollardagi bank hisobvarag'ingizga dollar bo'lib tushadi.

Qatordagi hisobvaraq valyutasi hujjat valyutasidan farq qiladigan tomonga tegishli bo'lsa, shu qatorda boshqa valyutaning kodi bilan nomlangan qo'shimcha maydon paydo bo'ladi. Uni **valyutadagi summa** deb ataymiz.

Shunda ikkala summani ham kiritasiz; bu aynan bank ko'chirmangiz va hisob-fakturadagi ma'lumotdir:

| Maydon | Nima kiritiladi |
|---|---|
| Qator summasi | Bank hisobvarag'ida qancha harakatlangani, bank hisobvarag'ining valyutasida |
| Valyutadagi summa | Bu bilan qancha qarz yopilishi, mijoz yoki ta'minotchining valyutasida |

Valyuta kursi shu ikki summadan kelib chiqadi. Uni hech qachon o'zingiz hisoblab chiqishingiz shart emas.

Bu maydon `Accounts receivable`, `Accounts payable`, `Employee clearing account`, maxsus hisobvaraqlar va bank hisobvaraqlariga yozilgan qatorlarda paydo bo'ladi.

### Misol: dollardagi hisobga to'langan yevrodagi hisob-faktura

Siz yevrodagi mijozga 1,000 EUR ga hisob-faktura yozgansiz. Bankingiz hisobingizga 1,150 USD kirim qiladi.

Kirim kvitansiyasida:

- `Received in`: USD dagi bank hisobvarag'i.
- Qator: `Accounts receivable` → mijoz → hisob-faktura.
- Summa: 1,150.00.
- Valyutadagi summa (EUR): 1,000.00.

Hisob-faktura to'liq, yevroda to'langan. Bank hisobvarag'ingiz 1,150 dollarga oshgan.

### Misol: yevrodagi ta'minotchiga dollardagi hisobdan to'lash

Ta'minotchining hisob-fakturasi 2,000 EUR. Bankingiz hisobingizdan 2,240 USD yechib oladi.

To'lovda:

- `Paid from`: USD dagi bank hisobvarag'i.
- Qator: `Accounts payable` → ta'minotchi → hisob-faktura.
- Summa: 2,240.00.
- Valyutadagi summa (EUR): 2,000.00.

### Misol: asosiy valyutadagi mijoz chet el valyutasidagi hisobga to'laydi

Dollardagi mijoz o'z hisob-fakturasining 500 USD qismini yevrodagi hisobingizga to'laydi va hisobga 455 EUR kirim qilinadi.

- `Received in`: EUR dagi bank hisobvarag'i. Summa: 455.00.
- Valyutadagi summa (USD): 500.00.

### Valyutadagi summani bo'sh qoldirsangiz

Manager hujjat sanasidagi `Exchange Rates` jadvali bo'yicha o'giradi. Natija hisob-fakturaga kamdan-kam hollarda aniq mos keladi va unda kichik qoldiq qoladi. Valyutadagi summani bilsangiz, uni doim kiriting.

## O'z hisoblaringiz o'rtasidagi o'tkazmalar

Turli valyutalardagi hisoblar o'rtasidagi [hisoblararo o'tkazmada](/banking/transfers/) `Received in` yonida ikkinchi `Amount` maydoni paydo bo'ladi. Bir hisobdan qancha chiqqanini va ikkinchisiga qancha kelib tushganini kiriting.

| Hisoblar | Siz kiritasiz |
|---|---|
| Asosiy valyuta ↔ chet el valyutasi | Ikkala summani. Kurs ulardan kelib chiqadi |
| Chet el valyutasi ↔ boshqa chet el valyutasi | Ikkala summani hamda pul chiqqan hisob valyutasi uchun `Exchange rate` qiymatini, shunda o'tkazmani asosiy valyutada baholash mumkin bo'ladi |

## Bank haqlari va bank marjasi

Bankingizning kursi odatda bozor kursidan yomonroq bo'ladi, bundan tashqari u haq olishi ham mumkin. Haqiqatda nima yuz bergan bo'lsa, shuni qayd eting: hisobingizga chindan kelib tushgan yoki undan chiqib ketgan summani. Bank marjasi hech qanday qo'shimcha ishsiz `Foreign exchange gains (losses)` hisobvarag'iga tushadi. Ko'chirmada alohida ko'rsatilgan haq esa bank xizmatlari xarajatlari hisobvarag'iga yozilgan alohida to'lov yoki o'sha to'lovdagi ikkinchi qatordir.

## Jurnal qaydlari va xarajat da'volari

Bu ikkisining o'z `Currency` maydoni bor. Chet el valyutasini tanlasangiz, hujjatdagi barcha summalar shu valyutada bo'ladi va hujjatning `Exchange rate` maydonidagi kurs bo'yicha o'giriladi.

## Chet el valyutasida sotib olingan tovar-moddiy zaxiralar va asosiy vositalar

Tovar-moddiy zaxiralar va asosiy vositalar doim asosiy valyutada hisobga olinadi. Chet el valyutasidagi xarid hisob-fakturasi o'z valyuta kursi bo'yicha o'giriladi va asosiy valyutadagi shu qiymat buyumning tannarxiga aylanadi. U keyinchalik qayta baholanmaydi. Bunday hisob-fakturadagi valyuta kursi to'g'ri ekaniga ishonch hosil qiling, chunki tannarxingizni aynan u belgilaydi.

## Chet el valyutasidagi hisob-fakturani asosiy valyutadagi jami summa bilan chop etish

Chet ellik mijozga yozilgan savdo hisob-fakturasida jami summani o'z valyutangizda ham chop etish uchun `Total amount in base currency` katakchasini belgilang. Ba'zi soliq organlari buni talab qiladi.
