---
title: "Xarajat da'volari"
description: "Kimdir o'z pulidan to'lagan biznes xarajatlarini qayd eting va ularni qaytarib bering."
sourceHash: "c3de8b983313"
---
Xodim printer qog'ozini o'z kartasi bilan sotib oladi. Biznes egasi ish yuzasidan bo'lgan tushlik uchun o'z hamyonidan naqd pul to'laydi. Biznes to'lamagan, shuning uchun qayd etiladigan to'lov yo'q, lekin xarajat bor va biznes endi o'sha odamdan qarzdor.

Xarajat da'vosi bularning ikkalasini ham qayd etadi.

Shaxsiy kredit kartasidan to'langan biznes xarajati uchun ham undan foydalaning. Shaxsiy kartani bank hisobvarag'i sifatida kiritmang.

Xarajat da'volari kompensatsiya to'lovlari uchun ham yaraydi: shaxsiy avtomobildan foydalanganlik uchun har bir kilometrga belgilangan stavka yoki kunlik ovqatlanish puli. Hech qaysi do'konga pul to'lanmagan, lekin biznesda xarajat bor va u o'sha odamdan qarzdor. Kompensatsiyani `Payee` yoki `Description` maydonida tasvirlang, masalan «Yo'l bosganlik uchun kompensatsiya», qatorda esa miqdor va stavkani kiriting.

`Expense Claims` yorlig'ini yorliqlar ostidagi `Customize` tugmasi orqali yoqing.

## Kim to'lovchi bo'la oladi

| To'lovchi | Qayerda kiritiladi | Biznes undan qaysi hisobvaraq orqali qarzdor bo'ladi |
|---|---|---|
| Xodim | `Employees` yorlig'i | `Employee clearing account` |
| Mulkdor | `Capital Accounts` yorlig'i | Uning kapital hisobvarag'i |
| Boshqa har qanday shaxs | `Settings` yorlig'i → `Expense Claim Payers` | `Expense claims` |

Bir odamni bularning bir nechtasida kiritish mumkin. Masalan, kundalik da'volar kapital hisobvarag'iga tushmasligi uchun sherikni xarajat da'vosi to'lovchisi sifatida ham qo'shish mumkin. Shunda u `Paid by` ro'yxatida ikki marta ko'rinadi, shuning uchun ikkala yozuvga bir-biridan ajratsa bo'ladigan nom bering.

## Da'voni kiritish

`Expense Claims` yorlig'ini oching va `New Expense Claim` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Chekdagi sana |
| `Reference` | Ixtiyoriy |
| `Paid by` | To'lagan shaxs |
| `Payee` | Pul to'langan do'kon yoki ta'minotchi |
| `Description` | Ixtiyoriy |
| Qatorlar | `Account` (xarajat), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Chekdagi summalar soliqni o'z ichiga olsa, belgilang; odatda shunday bo'ladi |

Saqlagandan keyin chekning suratini biriktiring.

Agar xarajat keyinchalik mijozga qayta hisoblansa, hisobvaraq sifatida `Billable expenses` ni, so'ng mijozni tanlang. Qarang: [Haq olinadigan vaqt va xarajatlar](/sales/billable-time/).

## U nima qiladi

Xodimning 10% soliqni o'z ichiga olgan 66.00 lik kanselyariya mollari uchun da'vosi:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Kanselyariya mollari | 60.00 | |
| To'lanadigan soliq | 6.00 | |
| Xodimlarni hisobga olish hisobvarag'i (xodim) | | 66.00 |

## Pulni qaytarib berish

Da'vo kreditlagan o'sha hisobvaraqqa to'lov qayd eting:

| To'lovchi kim edi | To'lov qatori |
|---|---|
| Xodim | `Employee clearing account` → xodim. Yoki summani uning navbatdagi ish haqi to'loviga qo'shing: da'vo allaqachon uning qoldig'ida turibdi |
| Mulkdor | Ko'pincha hech narsa. Da'vo, xuddi kiritilgan mablag' kabi, biznesning mulkdor oldidagi qarzini oshirgan. Agar baribir to'lab bersangiz: `Capital Accounts` → mulkdor |
| Xarajat da'vosi to'lovchisi | `Expense claims` → to'lovchi |

Xarajat da'vosi to'lovchisi sifatida kiritilgan direktor yoki yakka tartibdagi tadbirkor pulni qaytarib olishni istamasligi mumkin. U holda da'voni [jurnal qaydi](/accountants/journal-entries/) bilan yoping: debet `Expense claims` → to'lovchi, kredit direktorning qarz hisobvarag'i yoki mulkdorning kapital hisobvarag'i.

## Xarajat da'vosimi yoki to'lovmi?

| Kim to'lagan | Nimadan foydalaniladi |
|---|---|
| Biznes: o'z bank hisobvarag'idan, kartasidan yoki kassasidan | To'lov |
| Biror shaxs: o'z pulidan | Xarajat da'vosi |
| Ta'minotchi qarzga bergan | Xarid hisob-fakturasi |

`Reports` → `Expense Claims Summary` hisoboti har bir xarajat da'vosi to'lovchisi bo'yicha da'volarni, qaytarilgan summalarni va qarz qoldig'ini ko'rsatadi. Unga xodimlarning da'volari kirmaydi: ular `Employees` yorlig'ida har bir xodimning qoldig'ida turadi. Mulkdorlarning da'volari ham kirmaydi: ular kapital hisobvaraqlarida turadi. Hammaning da'volarini bitta hisobotda ko'rmoqchi bo'lsangiz, hammani xarajat da'vosi to'lovchisi sifatida kiriting.
