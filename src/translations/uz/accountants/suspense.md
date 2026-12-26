---
title: "«Noma'lum» hisobvarag'i"
description: "«Noma'lum» hisobvarag'i nima, unga summalar nima sababdan tushadi va uni qanday tozalash kerak."
sourceHash: "a7119c5a9774"
---
`Suspense` hisobvarag'i Manager summaning qayerga tegishli ekanini bilmaganda uni joylashtiradigan joydir. U hisob muvozanatdan chiqib ketmagan holda tugallanmagan ishni saqlashga imkon beradi.

U `Summary` yorlig'ida, `Equity` ostida, faqat qoldig'i bo'lgandagina ko'rinadi. **Tugallangan hisobda «Noma'lum» qatori bo'lmaydi.**

`Suspense` hisobvarag'ini yaratib, nomini o'zgartirib, ko'chirib yoki o'chirib bo'lmaydi va u hisobvaraqlar rejasida ko'rsatilmaydi. Shaklda bo'sh hisobvaraq maydonida kulrang rangda `Suspense` yozuvi ko'rinsa, demak, siz biror narsa tanlamaguningizcha summa o'sha yerga tushadi.

## Summalar «Noma'lum» hisobvarag'iga nima sababdan tushadi

| Sabab | Qanday tuzatiladi |
|---|---|
| Kirim kvitansiyasi, to'lov yoki hisob-faktura qatorida `Account` ham, `Item` ham ko'rsatilmagan | Hujjatni oching va hisobvaraqni tanlang |
| Hali turkumlanmagan import qilingan bank operatsiyalari | Ularni turkumlang: qarang [Bank ko'chirmalarini import qilish](/banking/import-bank-statements/) |
| Qatorda nazorat hisobvarag'i ishlatilgan, ammo quyi hisobvaraq ko'rsatilmagan, masalan, mijozsiz `Accounts receivable` yoki aktivsiz `Fixed assets, at cost` | Mijoz, ta'minotchi, aktiv, xodim yoki boshqa quyi hisobvaraqni tanlang |
| Debetlari va kreditlari teng bo'lmagan jurnal qaydi | Qaydni tuzating |
| `Fixed total` katakchasi belgilangan, ammo qatorlari yig'indisi jamiga teng kelmaydigan kirim kvitansiyasi yoki to'lov | Qatorlarni yoki jamini tuzating |
| Bank hisobvarag'i tanlanmagan kirim kvitansiyasi yoki to'lov | Hisobvaraqni tanlang |
| Hisobvarag'i ko'rsatilmagan inventarga kirmaydigan buyum | `Settings` yorlig'i → `Non-inventory Items` bo'limida buyumga hisobvaraqni ko'rsating |
| Hisobvarag'i ko'rsatilmagan ish haqi varaqasi bandi | `Settings` → `Payslip Items` bo'limida hisobvaraqni ko'rsating |
| `Paid by` maydonida hech narsa tanlanmagan xarajat da'vosi | Da'voni oching va kim to'laganini tanlang |

## Uni tozalash

1. `Summary` yorlig'ida `Suspense` qoldig'ini bosing.
2. Manager unga hissa qo'shgan har bir operatsiyani ro'yxat qilib ko'rsatadi.
3. Har birini `Edit` tugmasi bilan oching va to'ldiring.

Oxirgisi tuzatilgach, qator yo'qoladi.

::: warning «Noma'lum» hisobvarag'ini jurnal qaydi bilan tozalamang
Qoldiqni boshqa joyga ko'chiradigan jurnal qaydi qatorni yo'qotadi, ammo har bir nuqsonli operatsiyani qanday bo'lsa shundayligicha qoldiradi. Shunda balans ham, foyda va zarar hisoboti ham noto'g'ri bo'ladi, muammolarni topish esa ancha qiyinlashadi. Operatsiyalarning o'zini tuzating.
:::

::: tip Birdaniga ko'p operatsiya
Agar o'nlab operatsiyalar bir xil sabab bilan «Noma'lum» hisobvarag'ida turgan bo'lsa, masalan, yuzlab import qilingan bank qatorlari, ularni bittalab tuzatmang. Import qilingan qatorlar uchun [bank qoidalari](/banking/bank-rules/)dan, qolgan hamma narsa uchun `Batch Update` funksiyasidan foydalaning. Qarang: [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/).
:::

## «Noma'lum» hisobvarag'iga ataylab yozish kerak bo'ladimi?

Ba'zan, qisqa muddatga. Agar pul kelib tushsa-yu, uning nima uchun ekanini hali bilmasangiz, taxmin qilgandan ko'ra uni hisobvaraqsiz qayd etgan yaxshiroq: u `Suspense` hisobvarag'ida turadi va siz uni unuta olmaysiz. Bilib olganingizdan keyin qaytib, uni tuzating.

Undan hech narsa uchun doimiy joy sifatida foydalanmang va soliq deklaratsiyasi yoki buxgalteringiz uchun hisobot tayyorlashdan oldin uni tozalang.
