---
title: "Hisoblararo o'tkazmalar"
description: "Pulni o'z bank va naqd pul hisobvaraqlaringiz o'rtasida daromad yoki xarajatga o'xshatmasdan o'tkazing."
sourceHash: "5e8de1d3eefe"
---
Pulni bir hisobingizdan boshqasiga o'tkazish biznesni boyitmaydi ham, kambag'allashtirmaydi ham. U bir hisobda daromad, ikkinchisida xarajat sifatida ko'rinmasligi kerak. Manager dasturida buning uchun alohida hujjat bor: hisoblararo o'tkazma (ekranda «Hisob ichi pul o'tkazmasi»).

Odatiy o'tkazmalar:

- Kassadagi naqd pulni bankka topshirish
- Mayda xarajatlar kassasini to'ldirish
- Pulni jamg'arma hisobvarag'iga o'tkazish
- Kredit karta qarzini to'lash
- Mablag'ni chet el valyutasidagi hisob bilan asosiy hisobingiz o'rtasida o'tkazish

## O'tkazmani qayd etish

Yorliqlar ostidagi `Customize` tugmasi orqali `Inter Account Transfers` yorlig'ini yoqing. Uni oching va `New Inter Account Transfer` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Pul o'tkazilgan kun |
| `Reference` | Ixtiyoriy |
| `Description` | Ixtiyoriy |
| `Paid from` | Pul chiqib ketgan hisob |
| `Amount` | Qancha |
| `Received in` | Pul borib tushgan hisob |

Agar hisoblardan birida kutilayotgan operatsiyalar bo'lishi mumkin bo'lsa, har bir tomonning o'z `Cleared` maydoni bo'ladi, chunki pul bir bankdan dushanba kuni chiqib, ikkinchisiga chorshanba kuni yetib borishi mumkin.

`Create` tugmasini bosing. Bir hisob kamayadi, ikkinchisi esa xuddi shu summaga ko'payadi.

O'tkazma `Receipts` yoki `Payments` yorliqlarida ko'rinmaydi. Uni `Inter Account Transfers` yorlig'ida va ikkala hisobning har birining operatsiyalari orasida ko'rasiz.

O'tkazmani qayd etish hech qanday pulni ko'chirmaydi. O'tkazmani bankda baribir o'zingiz amalga oshirishingiz yoki naqd pulni olib borishingiz kerak.

## Turli valyutalar o'rtasidagi o'tkazmalar

Agar ikki hisob turli valyutalarda bo'lsa, `Received in` yonida ikkinchi `Amount` maydoni paydo bo'ladi. Birinchi hisobdan qancha chiqqanini va ikkinchisiga qancha kelib tushganini kiriting. Bank sizga qo'llagan valyuta kursi shu ikki summadan kelib chiqadi.

Agar ikkala hisob ham chet el valyutasida, lekin bir-biridan farqli valyutalarda bo'lsa, Manager o'tkazmani asosiy valyutangizda baholay olishi uchun `Exchange rate` maydoni ham paydo bo'ladi. [Chet el valyutasidagi operatsiyalar](/currencies/transactions/) qo'llanmasiga qarang.

## O'tkazmalar va import qilingan bank ko'chirmalari

Ikkala hisob uchun ham ko'chirmalarni import qilsangiz, o'tkazma ikki marta ko'rinadi: bir hisobning ko'chirmasida to'lov, ikkinchisinikida kirim kvitansiyasi sifatida. Agar birini xarajat, ikkinchisini daromad deb turkumlasangiz, ikkalasi ham noto'g'ri bo'ladi.

Ikkalasini ham `Inter Account Transfers` hisobvarag'iga turkumlang va har birida ikkinchi bank hisobvarag'ini tanlang:

| Import qilingan qator | Hisobvaraq | Keyin tanlang |
|---|---|---|
| Asosiy hisobdan 2,000 lik to'lov | `Inter Account Transfers` | Jamg'arma hisobvarag'i |
| Jamg'arma hisobvarag'iga 2,000 lik kirim kvitansiyasi | `Inter Account Transfers` | Asosiy hisob |

Ikkalasi bir-birini qoplaydi. `Inter Account Transfers` tranzit hisobvaraqdir: pul u orqali o'tib ketadi va uning qoldig'i oxirida nolga teng bo'lishi kerak.

Agar ko'chirmalarni ikki hisobdan faqat bittasi uchun import qilsangiz, buning o'rniga o'tkazmani qo'lda hisoblararo o'tkazma sifatida qayd eting va import qilingan qatorni o'tkazib yuboring, aks holda ikkinchi hisob o'z tomonini hech qachon olmaydi.

::: warning «Hisob ichi pul o'tkazmalar» hisobvarag'idagi qoldiq
Agar `Summary` yorlig'ida `Inter Account Transfers` qoldiq ko'rsatsa, o'tkazmaning bir tomoni yetishmayapti: to'lov shu yerga turkumlangan, unga mos kirim kvitansiyasi esa yo'q yoki summalar farq qiladi. Operatsiyalarni ko'rish va juftsiz qolganini topish uchun qoldiqni bosing.
:::

[Bank qoidasi](/banking/bank-rules/) buni siz uchun bajarishi mumkin. Masalan: tavsifda `TRANSFER TO SAVINGS` bor, hisobvaraq `Inter Account Transfers`.
