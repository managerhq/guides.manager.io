---
title: "Inventar muammolari va ularni tuzatish yo'llari"
navTitle: "Inventar muammolari"
description: "Manfiy miqdorlar, nolga teng sotilgan tovarlar tannarxi, manfiy inventarni tozalash hisobvarag'idagi qoldiq va hech qachon kamaymaydigan miqdorlar."
sourceHash: "2d39c5898243"
---
Inventar muammolarining aksariyati uchta sababdan biriga borib taqaladi: hujjatlar noto'g'ri tartibda kiritilgan, «shuningdek, … sifatida foydalaniladi» katakchasi yoki eskirgan birlik qiymatlari. Bu sahifada alomatlar va har birining yechimi keltirilgan.

## Qo'ldagi miqdor hech qachon kamaymaydi (yoki hech qachon ko'paymaydi)

**Alomat.** Bir necha oydan beri sotyapsiz, `Qty on hand` (qo'ldagi) esa o'zgarmagan. `Qty to deliver` katta.

**Sabab.** Savdo hisob-fakturalaringizda `Also acts as delivery note` katakchasi belgilanmagan va siz yetkazib berish qaydnomalarini kiritmayapsiz. Xarid tomonidagi ko'rinishi: `Qty to receive` katta, chunki xarid hisob-fakturalarida `Also acts as goods receipt` katakchasi belgilanmagan.

**Yechim.**

1. Kelajak uchun `Sales Invoices` va `Purchase Invoices` yorliqlaridagi `Form Defaults` bo'limida katakchani belgilang.
2. Mavjud hisob-fakturalar uchun shu yorliqlardagi `Batch Update` funksiyasi yordamida katakchani hammasida bir yo'la belgilang. [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/) qo'llanmasiga qarang.

[Manager kuzatadigan miqdorlar](/inventory/quantities/) qo'llanmasiga qarang.

## Sotilgan tovarlar tannarxi nolga teng yoki foyda haddan tashqari yuqori ko'rinadi

**Alomat.** `Inventory - cost` nolga teng yoki juda past. `Inventory Profit Margin` hisoboti 100% ga yaqin marjani ko'rsatadi.

**Sabab.** Buyumlarning birlik qiymati yo'q yoki birlik qiymatlari eskirgan.

**Yechim.** `Inventory Cost Correction` amalini ishga tushiring: `Settings` yorlig'i → `Inventory Unit Costs` → `Inventory Cost Correction`, so'ng `Apply Changes`. [Inventar tannarxini hisoblash](/inventory/costing/) qo'llanmasiga qarang.

## Egalikdagi yoki qo'ldagi miqdor manfiy

**Alomat.** Miqdor noldan past va qizil rangda ko'rsatilgan.

**Sabab.** Yozuvlaringizga ko'ra siz sotib olgan yoki qabul qilganingizdan ko'proq sotgansiz yoki yetkazib bergansiz. Manager bunga yo'l qo'yadi, chunki hayotda savdo ko'pincha xariddan oldin kiritiladi. Odatdagi sabablar:

| Sabab | Yechim |
|---|---|
| Xarid hali kiritilmagan | Uni kiriting |
| Xaridning sanasi savdodan keyin | Sanani to'g'rilang |
| Xarid boshqa buyum nomiga kiritilgan | Xaridni tahrirlang va to'g'ri buyumni tanlang |
| Savdo ikki marta kiritilgan | Takroriy nusxani o'chiring |
| Manager'dan foydalanishni boshlashingizdan oldin zaxira bor edi | Buyum uchun boshlang'ich qoldiq kiriting |
| O'lchov birliklari mos kelmaydi: quti bilan olingan, donalab sotilgan | Doim bitta birlikdan foydalaning yoki ishlab chiqarish buyurtmasi bilan o'giring |

Operatsiyalarni sana tartibida ko'rish va miqdor birinchi marta qayerda manfiy bo'lganini topish uchun miqdorni bosing.

::: note Hali sizda yo'q tovarning naqd savdosi
Kirim kvitansiyasi tovarni har doim darhol tokchadan oladi. Zaxirada yo'q narsa uchun to'lov qabul qilsangiz, buyum manfiyga o'tadi va mijoz hali kutayotganini eslatadigan hech narsa `Qty to deliver` ustunida paydo bo'lmaydi. Nima qarz ekanini o'zingiz yozib boring. Yoki savdoni `Also acts as delivery note` belgilanmagan savdo hisob-fakturasi va shu hisob-fakturaga bog'langan kirim kvitansiyasi sifatida qayd eting: shunda tovar siz uni topshirguningizcha `Qty to deliver` ustunida ko'rinib turadi.
:::

## Manfiy inventarni tozalash hisobvarag'idagi qoldiq

**Alomat.** `Negative inventory clearing` degan hisobvaraq `Summary` yorlig'ida qoldiq ko'rsatadi.

**Bu nima.** Buyumning egalikdagi miqdori nol yoki manfiy bo'lsa, tokchada `Inventory on hand` baholaydigan hech narsa bo'lmaydi. Buyumga hali bog'lanib turgan har qanday tannarx summasi uning o'rniga `Negative inventory clearing` hisobvarag'ida ko'rsatiladi, shunda `Inventory on hand` har doim faqat sizga haqiqatan tegishli zaxiraning qiymatini ko'rsatadi.

U yerdagi qoldiq shuni anglatadi: bu buyumlarning miqdori nol yoki undan kam va ularning tannarxi hali tartibga keltirilmagan.

**Yechim.**

1. Qoldiqni bosing. Manager tegishli buyumlarni ro'yxat qilib ko'rsatadi.
2. Sababni bartaraf eting: odatda bu yuqoridagi jadvaldagi kabi kiritilmagan yoki kech kiritilgan xarid.
3. `Inventory Cost Correction` amalini ishga tushirish uchun `Recalculate` tugmasini bosing.

Buyumda yana zaxira paydo bo'lib, uning tannarxi qayta hisoblangach, qoldiq o'z-o'zidan yopiladi.

Endi zaxirada saqlamaydigan buyumingiz bo'yicha kichik summa qolsa, o'sha ekranda `New Journal Entry` tugmasi bor. U tanlangan qoldiqlarni `Inventory - cost` hisobvarag'iga o'tkazadigan qaydni tayyorlab beradi.

## Inventar buyumlari yorlig'idagi jami tannarx balansga mos kelmaydi

**Tekshiring.**

- `Negative inventory clearing`: u yerdagi summalar `Inventory on hand` hisobvarag'iga kirmaydi.
- Maxsus nazorat hisobvaraqlari: boshqa nazorat hisobvarag'iga biriktirilgan buyumlar balansning boshqa qatorida turadi.
- Sanalar: yorliq bugungi holatni ko'rsatadi; balansingiz boshqa sanaga tuzilgan bo'lishi mumkin.

`Reports` → `Inventory Value Summary` har bir buyum bo'yicha boshlang'ich qiymat, harakatlar va yakuniy qiymatni solishtirib beradi.

## Buyumning o'rtacha tannarxi noto'g'ri ko'rinadi

Har bir operatsiyani summasi bilan birga ko'rish uchun buyumning `Total cost` yoki `Qty owned` (egalikdagi) ustunidagi qiymatini bosing.

| Nimani ko'rasiz | Ma'nosi |
|---|---|
| Miqdori bor, summasi yo'q yoki summasi bor, miqdori yo'q xarid | Noto'g'ri kiritilgan qator. Hujjatni tahrirlang |
| G'alati qiymatli chet el valyutasidagi xarid | O'sha hisob-fakturadagi valyuta kursi noto'g'ri |
| Narxlari soliqni o'z ichiga olgan, soliq kodi esa yo'q xarid hisob-fakturasi | Soliq tannarxga qo'shilib ketgan |
| Yaqin sanalardagi savdolar tannarxi juda farq qiladigan birlik qiymatlari bo'yicha hisoblangan | Birlik qiymatlari qo'lda kiritilgan yoki tuzatish muddati o'tib ketgan. `Inventory Cost Correction` amalini ishga tushiring |

## Eski xaridni o'zgartirdim, sotilgan tovarlar tannarxida esa hech narsa o'zgarmadi

Birlik qiymatlari faqat `Inventory Cost Correction` amalini ishga tushirganingizda yangilanadi. Uni ishga tushiring.

Agar davr yopilgan bo'lsa, undagi birlik qiymatlari o'zgartirilmaydi. [Yopilish sanasi](/accountants/lock-date/) qo'llanmasiga qarang.

## Inventar buyumini o'chira olmayapman

U kamida bitta hujjatda ishlatilgan. Manager ularni ro'yxat qilib ko'rsatadi. Buning o'rniga buyumda `Inactive` katakchasini belgilang: u ro'yxatlardan yo'qoladi, tarixi esa saqlanib qoladi.
