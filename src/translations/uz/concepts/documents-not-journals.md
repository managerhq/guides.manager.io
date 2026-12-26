---
title: "Manager hisobni siz uchun qanday yuritadi"
navTitle: "Manager hisobni qanday yuritadi"
description: "Siz sodir bo'lgan voqeani kirim kvitansiyasi, to'lov yoki hisob-faktura sifatida qayd etasiz. Manager uni ikki yoqlama yozuvga aylantiradi. Bu ikkisi o'zaro qanday bog'langani shu yerda tushuntirilgan."
sourceHash: "1e9c951303ec"
---
Eskiroq buxgalteriya tizimlari va ko'pchilik darsliklar jurnaldan boshlanadi: siz yozuv yozasiz, keyin uni bosh kitobga o'tkazasiz. Manager buning aksicha ishlaydi. Siz biznesda allaqachon mavjud bo'lgan hujjat turidan foydalanib **nima sodir bo'lganini** qayd etasiz, yozuvni esa Manager o'zi keltirib chiqaradi.

## Siz hujjatlarni qayd etasiz

| Nima sodir bo'ldi | Manager'ga nimani kiritasiz | Yorliq |
|---|---|---|
| Bank yoki naqd pul hisobvarag'iga pul kelib tushdi | Kirim kvitansiyasi | `Receipts` |
| Bank yoki naqd pul hisobvarag'idan pul chiqib ketdi | To'lov | `Payments` |
| O'z hisobvaraqlaringiz o'rtasida pul o'tkazdingiz | Hisoblararo o'tkazma | `Inter Account Transfers` |
| Keyinroq to'laydigan mijozga hisob-faktura yozdingiz | Savdo hisob-fakturasi | `Sales Invoices` |
| Ta'minotchi sizga hisob-faktura yozdi va siz keyinroq to'laysiz | Xarid hisob-fakturasi | `Purchase Invoices` |
| Mijozga pulini qaytardingiz yoki uning qarzini kamaytirdingiz | Kredit eslatmasi | `Credit Notes` |
| Ta'minotchi sizning qarzingizni kamaytirdi | Debet eslatmasi | `Debit Notes` |
| Kimdir biznes xarajatini o'z cho'ntagidan to'ladi | Xarajat da'vosi | `Expense Claims` |
| Xodimning ish haqini hisoblab chiqdingiz | Ish haqi varaqasi | `Payslips` |
| Boshqa hech qayerga to'g'ri kelmaydigan har qanday narsa | Jurnal qaydi | `Journal Entries` |

Har bir yorliq faqat kerak bo'lganda yoqiladi. Naqd pulga sotadigan va tovar zaxirasi yo'q biznes `Bank and Cash Accounts`, `Receipts` va `Payments` yorliqlaridan foydalanib, boshqa hech narsani ishlatmasligi mumkin. [Yorliqlarni tanlang](/start/tabs/) qo'llanmasiga qarang.

## Manager yozuvlarni tuzadi

Har bir hujjatning qat'iy andozasi bor. Bir nechta misol, har biri 100 summaga, soliqsiz:

**Bank hisobvarag'idan ijara uchun to'lov**

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Ijara | 100.00 | |
| Naqd pul va uning ekvivalenti | | 100.00 |

**Maslahat xizmatlari uchun savdo hisob-fakturasi**

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Debitorlik qarzlar | 100.00 | |
| Maslahat xizmatlaridan daromad | | 100.00 |

**Hisob-fakturani to'layotgan o'sha mijozdan kirim kvitansiyasi**

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Naqd pul va uning ekvivalenti | 100.00 | |
| Debitorlik qarzlar | | 100.00 |

Hujjatlarda siz faqat «qaysi bank hisobvarag'i», «qaysi mijoz» va «qaysi daromad yoki xarajat hisobvarag'i» ekanini tanladingiz. Ikkinchi tomon hujjat turidan kelib chiqdi.

To'liq ro'yxat [Har bir operatsiya qanday provodkalar beradi](/reference/postings/) qo'llanmasida berilgan.

## Bosh kitob doim dolzarb

Manager bosh kitob yozuvlarini saqlamaydi. U har safar raqam ko'rsatayotganda ularni hujjatlaringizdan hisoblab chiqadi. Bundan uchta foydali narsa kelib chiqadi:

- **«O'tkazish» bosqichi yo'q.** Hujjat saqlagan zahotingiz hisobotlarga ta'sir qiladi.
- **Tahrirlash hammasini tuzatadi.** Eski hisob-fakturadagi summa, sana yoki hisobvaraqni o'zgartirsangiz, har bir hisobot bu o'zgarishni aks ettiradi. Hech narsani storno qilib, qaytadan kiritish kerak emas.
- **O'chirish uni haqiqatan ham yo'q qiladi.** O'chirilgan hujjat hisobvaraqlarda hech qanday iz qoldirmaydi.

Ana shu erkinlik tufayli Manager'da [yopilish sanasi](/accountants/lock-date/) ham bor: davr yakunlangach, uni hech kim tasodifan o'zgartirmasligi uchun qulflab qo'yasiz.

## Istalgan raqam ortidagi yozuvlarni ko'ring

`Summary` yorlig'ida har bir qoldiq havoladir. `Accounts receivable` yonidagi raqamni bossangiz, Manager kim qarzdor ekanini ko'rsatadi. Mijozning qoldig'ini bossangiz, u shu qoldiqni tashkil etgan hisob-fakturalar va kirim kvitansiyalarini ro'yxat qilib beradi. Xarajat hisobvarag'i yonidagi raqamni bossangiz, undagi har bir operatsiyani `Debit` va `Credit` ustunlari bilan ko'rasiz.

Biror raqam noto'g'ri ko'rinsa, sababini shunday topasiz: uni bosing va hujjatga yetib borguningizcha bosishda davom eting.

## Siz hech qachon yaratishingiz shart bo'lmagan hisobvaraqlar

Ba'zi hisobvaraqlar biror imkoniyatdan foydalana boshlaganingizda o'z-o'zidan paydo bo'ladi:

| Siz qo'shganingizda | Manager qo'shadigan hisobvaraq |
|---|---|
| Bank yoki naqd pul hisobvarag'i | `Cash & cash equivalents` |
| Mijoz | `Accounts receivable` |
| Ta'minotchi | `Accounts payable` |
| Inventar buyumi | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Xodim | `Employee clearing account` |
| Asosiy vosita | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Soliq kodi | `Tax payable` |

Ularning har biri buxgalteriya balansidagi bitta qator bo'lib, ko'plab kichikroq qoldiqlarni jamlaydi. `Accounts receivable` barcha mijozlar qarzining jami summasidir; har bir mijoz bo'yicha summa `Customers` yorlig'ida turadi. Buxgalterlar ularni **nazorat hisobvaraqlari** deb ataydi. Ularning nomini o'zgartirishingiz va ularni bo'lishingiz mumkin, lekin tegishli imkoniyat ishlatilayotgan paytda ularni o'chira olmaysiz. Batafsil ma'lumot [Nazorat hisobvaraqlari](/accountants/control-accounts/) qo'llanmasida.

Daromad va xarajat hisobvaraqlarini esa o'zingiz tuzasiz. [Hisobvaraqlar rejasi](/accountants/chart-of-accounts/) qo'llanmasiga qarang.

## Manager biror narsani qayerga qo'yishni bilmaganda

Agar qatorni hisobvaraq tanlamasdan saqlasangiz, summa `Suspense` deb nomlangan hisobvaraqqa tushadi. U `Summary` yorlig'ida faqat ichida biror narsa bo'lgandagina ko'rinadi. Unga bajarilishi kerak bo'lgan ishlar ro'yxati sifatida qarang: qoldiqni bosing, har bir operatsiyani oching va to'g'ri hisobvaraqni tanlang. Tugallangan hisob-kitobda `Suspense` qoldig'i bo'lmaydi. [«Noma'lum» hisobvarag'i](/accountants/suspense/) qo'llanmasiga qarang.
