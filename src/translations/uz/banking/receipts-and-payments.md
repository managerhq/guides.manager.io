---
title: "Kirim kvitansiyalari va to'lovlar"
description: "Kirayotgan va chiqayotgan pulni qayd eting. Shakllardagi har bir maydon va keng tarqalgan holatlar misollar bilan."
sourceHash: "1afc8d0c0824"
---
**Kirim kvitansiyasi** bank yoki naqd pul hisobvarag'iga kelib tushgan pulni qayd etadi. **To'lov** esa hisobdan chiqib ketgan pulni qayd etadi. Bu ikkisi kichik biznes qayd etadigan narsalarning katta qismini qamraydi.

Ikkala shakl bir-birining ko'zgudagi aksi, shuning uchun bu qo'llanma kirim kvitansiyasini tasvirlaydi va to'lov qayerda farq qilishini aytib o'tadi.

## Kirim kvitansiyasini qayd etish

`Receipts` yorlig'ini oching va `New Receipt` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Pul qabul qilingan kun |
| `Reference` | Ixtiyoriy: kirim kvitansiyasi raqami yoki bank ko'chirmasidagi ma'lumotnoma |
| `Paid by` | Kim to'lagan: `Customer`, `Supplier` yoki `Other`. `Other` tanlansa, istalgan nomni yozishingiz mumkin |
| `Received in` | Pul tushgan bank yoki naqd pul hisobvarag'i |
| `Cleared` | Faqat kutilayotgan operatsiyalari bo'lishi mumkin bo'lgan hisoblar uchun. [Bank va naqd pul hisobvaraqlari](/banking/bank-accounts/) qo'llanmasiga qarang |
| `Description` | Butun kirim kvitansiyasining ixtiyoriy qisqacha tavsifi |

Keyin qatorlar keladi. Har bir qator pulning qaysi qismi nima uchun bo'lganini bildiradi.

| Ustun | Nima kiritiladi |
|---|---|
| `Item` | Ixtiyoriy. Inventar buyumi yoki inventarga kirmaydigan buyum. Qatorning qolgan qismini to'ldiradi |
| `Account` | Pul nima uchun bo'lgani |
| `Description` | Ixtiyoriy tafsilot |
| `Qty`, `Unit price` | Bu ustunlarni yoqsangiz ko'rinadi. Aks holda faqat bitta `Amount` maydoni bo'ladi |
| `Tax Code` | Soliq kodlaringiz bo'lsa ko'rinadi |
| `Project`, `Division` | Ulardan foydalansangiz va hisobvaraq ularga ruxsat bersa ko'rinadi |

Bitta kirim kvitansiyasini bir nechta hisobvaraqqa bo'lish uchun `Add line` tugmasini bosing. Tayyor bo'lgach `Create` tugmasini bosing.

**To'lovda** `Paid by` o'rnida `Payee`, `Received in` o'rnida esa `Paid from` bo'ladi. Qolgan hammasi bir xil.

## Hisobvaraqni tanlash

Hisobvaraq «bu pul nima uchun edi?» degan savolga javob beradi.

| Vaziyat | Tanlanadigan hisobvaraq |
|---|---|
| Naqd savdo | Savdodan tushgan daromad hisobvarag'ingiz yoki inventar buyumini tanlang |
| Mijoz hisob-fakturani to'layapti | `Accounts receivable`, so'ng mijoz, so'ng hisob-faktura |
| Ta'minotchining hisob-fakturasini to'lash | `Accounts payable`, so'ng ta'minotchi, so'ng hisob-faktura |
| Hisob-faktura sifatida kiritilmagan hisobni to'lash | Xarajat hisobvarag'i: ijara, elektr energiyasi, yoqilg'i |
| Mulkdor pul kiritmoqda yoki pul olmoqda | `Capital Accounts`, so'ng mulkdor |
| Xodimga ish haqi to'lash | `Employee clearing account`, so'ng xodim |
| Uskuna sotib olish | `Fixed assets, at cost`, so'ng aktiv |
| Davlatga soliq to'lash | `Tax payable` |
| Olingan yoki qaytarilgan qarz | Qarz hisobvarag'i |
| Olingan bank foizi, to'langan bank haqlari | Daromad hisobvarag'i, xarajat hisobvarag'i |

Agar biror narsa umuman daromad yoki xarajat ekaniga ishonchingiz komil bo'lmasa, [Daromad ham, xarajat ham bo'lmagan narsalar](/concepts/not-income-not-expense/) qo'llanmasini o'qing.

Agar `Account` maydonini bo'sh qoldirsangiz, summa siz qaytib kelib hisobvaraq tanlamaguningizcha `Suspense` hisobvarag'ida turadi.

## Kirim kvitansiyalari va to'lovlardagi soliq

Kirim kvitansiyalari va to'lovlardagi summalar, agar boshqacha ko'rsatmasangiz, soliqni **o'z ichiga olgan** deb hisoblanadi. Agar 110 olgan bo'lsangiz va soliq kodi 10% bo'lsa, 110 kiriting: Manager shundan 100 daromad va 10 soliq ekanini o'zi hisoblab chiqadi.

Agar kiritayotgan summalaringiz soliqsiz bo'lsa, `Amounts are tax exclusive` katakchasini belgilang.

Bu hisob-fakturalardagining aksidir: ularda `Amounts are tax inclusive` katakchasini belgilamaguningizcha summalar soliqsiz hisoblanadi. [Operatsiyalardagi soliq](/tax/tax-on-transactions/) qo'llanmasiga qarang.

## Qatorlar ostidagi sozlamalar

| Sozlama | Nima qiladi |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Qatorlarga shu ustunlarni qo'shadi |
| `Amounts are tax exclusive` | Soliq summalar ustiga qo'shiladi |
| `Fixed total` | Bankda haqiqatda harakatlangan jami summani kiritasiz. Agar qatorlar yig'indisi boshqacha chiqsa, farq `Suspense` hisobvarag'iga o'tadi. Jami summani bilsangiz-u, uni qanday bo'lishni hali aniqlamagan bo'lsangiz foydali |
| `Custom title` | Chop etilgan hujjatdagi sarlavhani o'zgartiradi |
| `Footers` | Chop etilgan hujjatning pastki qismiga matn qo'shadi |

## Misollar

### Naqd savdo

Mijoz 10% soliqni o'z ichiga olgan 55.00 lik tovar sotib oladi va naqd to'laydi.

- `Received in`: Do'kon kassasi. `Paid by`: `Other`.
- Qator: `Account` Sotish, `Tax Code` 10%, summa 55.00.

Manager 50.00 savdo va 5.00 to'lanadigan soliqni qayd etadi.

Naqd savdo albatta qog'oz pul va tangalar bilan to'lanishi shart emas. Bu mijoz joyida to'laydigan, shuning uchun hisob-faktura kerak bo'lmaydigan har qanday savdodir. Mayda savdolari ko'p do'kon har bir savdo uchun alohida emas, butun kunlik tushum uchun bitta kirim kvitansiyasi kiritishi mumkin.

::: note Naqd savdoda nimalar bo'lmaydi
To'g'ridan-to'g'ri daromad hisobvarag'iga yoki buyumga yozilgan kirim kvitansiyasi `Accounts receivable` hisobvarag'iga umuman tegmaydi. Shu sababli u mijozning sizdagi ortiqcha to'lovini sarflamaydi va `Paid by` maydonida mijozni tanlagan bo'lsangiz ham, mijozning hisob-kitob ko'chirmasida ko'rinmaydi. Agar shulardan biri kerak bo'lsa, savdo hisob-fakturasini yozing va kirim kvitansiyasini unga nisbatan qayd eting. Ta'minotchidan oddiy to'lov bilan xarid qilishga ham xuddi shu taalluqli.
:::

### Mijoz hisob-fakturani to'laydi

Tez usul: hisob-fakturani oching, `Copy to` → `New Receipt` ni bosing, bank hisobvarag'ini tanlang va `Create` tugmasini bosing. [To'lovni qabul qilish](/sales/getting-paid/) qo'llanmasiga qarang.

### Bir nechta narsani qoplaydigan bitta to'lov

Qurilish mollari do'koniga 1,340 to'laysiz: 900 buyurtma uchun materiallarga, 240 asboblarga va 200 tozalash vositalariga.

- Uchta qator, har biri o'z hisobvarag'i va summasi bilan.

Bank ko'chirmasida 1,340 lik bitta chiqim ko'rinadi, Manager dasturida ham shunday, xarajatlaringiz esa to'g'ri taqsimlangan bo'ladi.

### Ta'minotchidan qaytarilgan pul

- `Paid by`: `Supplier`, ta'minotchini tanlang.
- Qator: dastlabki xarid yozilgan o'sha xarajat hisobvarag'i. Qaytarilgan pul shu xarajatni kamaytiradi.

Agar dastlabki xarid debet eslatmasi yozilgan xarid hisob-fakturasi bo'lsa, buning o'rniga `Accounts payable` hisobvarag'i va ta'minotchidan foydalaning. [Debet eslatmalari](/purchases/debit-notes/) qo'llanmasiga qarang.

### Qaytarilgan to'lov

Mijozning cheki to'lanmay qaytariladi yoki bank tushumni qaytarib oladi. [Qaytarilgan va bekor qilingan to'lovlar](/banking/bounced-payments/) qo'llanmasiga qarang.

## Ro'yxatlar

`Receipts` va `Payments` ro'yxatlarida sana, operatsiya bankdan qachon o'tgani, ma'lumotnoma, kim to'lagani yoki kimga to'langani, bank hisobvarag'i, tavsif, ishlatilgan hisobvaraqlar va summa ko'rsatiladi. Operatsiyani summasi, nomi yoki ma'lumotnomasi bo'yicha topish uchun `Search` maydonidan foydalaning.

Hisoblararo o'tkazmalar bu ro'yxatlarda yo'q. Ularning o'z yorlig'i bor. `Bank and Cash Accounts` yorlig'ida hisob qoldig'ini bossangiz, uchala tur birga ko'rinadi.

## Ko'p qatorni boshqa hisobvaraqqa ko'chirish

`Receipts` va `Payments` yorliqlarining pastki qismidagi `Find & recode` tugmasi ko'plab qatorlardagi hisobvaraqni yoki soliq kodini birdaniga o'zgartiradi.

1. `Find & recode` tugmasini bosing. Manager kirim kvitansiyasi qatorlarini (yoki to'lov qatorlarini) har bir qatorni alohida qatorda ko'rsatadi, shuning uchun bo'lingan operatsiyaning bitta qatorini boshqalariga tegmay o'zgartirish mumkin.
2. Ro'yxatni qisqartirish uchun qidiruv maydoniga yozing. Qidiruv sana, bank hisobvarag'i, tavsif, hisobvaraq va soliq kodi bo'yicha ishlaydi.
3. O'zgartiriladigan qatorlarni belgilang.
4. Pastda yangi `Account` qiymatini, yangi soliq kodini yoki ikkalasini tanlang. Bo'sh qoldirganingiz o'zgarishsiz qoladi.
5. `Bulk Update` tugmasini bosing.

Buyumli qatorlar ro'yxatda ko'rsatilmaydi, chunki ularning hisobvarag'ini buyum belgilaydi.

::: example Bitta daromad hisobvarag'ini uchtaga bo'lish
Ketring bilan shug'ullanuvchi tadbirkor har bir savdoni bitta «Sotish» hisobvarag'iga yozib kelgan. Endi u to'ylar va xususiy tadbirlarni alohida ko'rmoqchi. U «Sotish» nomini «Korporativ ketring» deb o'zgartiradi, ikkita daromad hisobvarag'i qo'shadi, `Find & recode` orqali to'y kirim kvitansiyalarini topadi, ularni belgilaydi va «To'ylar» hisobvarag'iga ko'chiradi. Keyin xususiy tadbirlar uchun ham shunday qiladi.
:::

Bu, shuningdek, [bank qoidasi](/banking/bank-rules/) import qilingan qatorlarni noto'g'ri hisobvaraqqa yuborganda yoki buxgalteringiz yil oxirida butun bir guruh to'lovlar boshqa xarajat hisobvarag'iga tegishli deb qaror qilganda tez yechimdir.

## Qo'lda kiritilmaydigan kirim kvitansiyalari va to'lovlar

- **Import qilingan bank ko'chirmalari** kirim kvitansiyalari va to'lovlarni siz uchun yaratadi. [Bank ko'chirmalarini import qilish](/banking/import-bank-statements/) qo'llanmasiga qarang.
- Ijara kabi **takroriy** kirim kvitansiyalari va to'lovlarni bir marta sozlab qo'yish mumkin. [Takroriy operatsiyalar](/customize/recurring-transactions/) qo'llanmasiga qarang.
- Hisob-fakturadagi **Nushasi kimga** buyrug'i shu hisob-faktura uchun kirim kvitansiyasi yoki to'lovni to'ldirib beradi.
