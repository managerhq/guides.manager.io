---
title: "Bank qoidalari"
description: "Manager dasturiga import qilingan bank operatsiyalarini tavsifidagi so'zlarga qarab siz uchun turkumlashni o'rgating."
sourceHash: "aab639849be3"
---
Bank qoidasi shunday deydi: «import qilingan operatsiya mana bunday ko'rinsa, uni mana bunday turkumla». Bir necha oy qoidalar tuzganingizdan so'ng har bir importning katta qismi o'zi turkumlanadi.

Qoidalar faqat import qilingan, turkumlanmagan operatsiyalarga qo'llanadi. Ular qo'lda kiritgan yoki allaqachon turkumlagan operatsiyalaringizni hech qachon o'zgartirmaydi.

## Qoida yaratish

Eng oson yo'li turkumlanmaganlar ro'yxatidan boshlash: mos qoidasi yo'q operatsiya yonidagi tugma orqali qoida yarating. Manager tavsifni siz uchun to'ldirib beradi.

Shuningdek, `Settings` yorlig'i → `Bank Rules` bo'limiga o'tishingiz mumkin. U yerda ikkita ro'yxat bor: kirgan pul uchun `Receipt Rules` va chiqqan pul uchun `Payment Rules`. `New Receipt Rule` yoki `New Payment Rule` tugmasini bosing.

### Shartlar

Qoida mos kelishi uchun barcha shartlar bajarilishi kerak.

| Shart | Ma'nosi |
|---|---|
| `If bank account is:` | Qoida faqat shu hisobga qo'llanadi. Istalgan hisob uchun bo'sh qoldiring |
| `... and amount is` | `Any amount`, `Exactly`, `More than` yoki `Less than` va tegishli son |
| `... and description contains` | Bir yoki bir nechta so'z yoki ibora. Operatsiya tavsifida ularning har biri bo'lishi kerak. Katta va kichik harflarning farqi yo'q |

Qoidada kamida bitta tavsif so'zi bo'lishi shart. Bironta ham so'zi yo'q qoida hech qachon mos kelmaydi.

### Natija

| Maydon | Ma'nosi |
|---|---|
| `Paid by` yoki `Payee` | Operatsiyaga yoziladigan mijoz, ta'minotchi yoki boshqa nom |
| Qatorlar | Bir yoki bir nechta qator; har birida `Account` yoki `Item`, ixtiyoriy ravishda esa `Description`, `Tax Code` va `Division` bo'ladi |

Operatsiyani bo'lish uchun bittadan ortiq qator qo'shing. Har bir qatorga `Exact amount` yoki `Percentage` beriladi. Foizlar aniq summalar ayirilgandan keyin qolgan qismga qo'llanadi.

## Misollar

**Ijaraga beruvchiga ijara haqi**

- Tavsifda bor: `ACME PROPERTY`
- Qator: `Rent` hisobvarag'i

**Doim kichik bo'ladigan bank to'lovlari**

- Tavsifda bor: `FEE`
- Summa: `Less than` 50
- Qator: `Bank charges` hisobvarag'i

**30 foizi shaxsiy bo'lgan telefon to'lovi**

- Tavsifda bor: `TELCO MOBILE`
- 1-qator: `Telephone` hisobvarag'i, `Percentage` 70
- 2-qator: `Capital Accounts` hisobvarag'i → mulkdor → mulkdor olgan mablag'lar, `Percentage` 30

**O'tkazma orqali to'laydigan doimiy mijoz**

- Tavsifda bor: `BLUE HARBOUR CAFE`
- To'lovchi: Blue Harbour Café mijozi
- Qator: `Accounts receivable` hisobvarag'i → Blue Harbour Café

Shundan so'ng Manager pulni shu mijozning eng eski to'lanmagan hisob-fakturasiga yo'naltiradi. [To'lovni qabul qilish](/sales/getting-paid/) qo'llanmasiga qarang.

## Bir nechta qoida mos kelganda

Manager eng aniq qoidani qo'llaydi: tavsif so'zlarining umumiy uzunligi eng katta bo'lgan qoidani. Shu sababli `FUEL STATION MAIN ST` uchun tuzilgan qoida `FUEL` uchun tuzilgan qoidadan ustun keladi.

## Qoidalarni qo'llash

1. `Bank and Cash Accounts` yorlig'ida `Uncategorized Receipts` yoki `Uncategorized Payments` ustunidagi sonni bosing.
2. Mos qoidasi bor qatorlarda taklif etilgan hisobvaraq ko'rsatiladi.
3. Agar qoida noto'g'ri bo'lgani uchun taklif ham noto'g'ri chiqsa, qatordagi `Edit Bank Rule` tugmasini bosing va qoidani to'g'rilang.
4. Rozi bo'lgan qatorlaringizni belgilang yoki hammasini belgilang.
5. `Batch Update` tugmasini bosing.

`Edit` tugmasi orqali qo'lda turkumlagan operatsiyalaringiz ro'yxatdan darhol chiqib ketadi, shuning uchun odatda faqat qoidalar mos kelgan qatorlarni belgilaysiz.

## Yaxshi qoidalar uchun maslahatlar

- **Takrorlanmaydigan eng qisqa matndan foydalaning.** Bank tavsiflarida ko'pincha o'zgarib turadigan sanalar va ma'lumotnoma raqamlari bo'ladi. `NETFLIX.COM 0412 REF 88213` emas, `NETFLIX` so'zini izlating.
- **Summa shartidan** bitta oluvchiga tegishli ikki xil narsani, masalan, oylik va yillik obunani **farqlash uchun foydalaning**.
- **Nomni qoidaga kiriting.** Import qilingan operatsiyalar mijoz yoki ta'minotchisiz keladi. `Paid by` yoki `Payee` maydonini to'ldirishning eng oson yo'li qoidadir.
- **Bir martalik operatsiyalar uchun qoida tuzmang.** Qayta takrorlanmaydigan operatsiyani ikkinchi marta ishlatilmaydigan qoida bilan emas, `Edit` tugmasi orqali turkumlash tezroq.
- **Takliflarni qo'llashdan oldin ko'zdan kechiring.** `SHELL` so'ziga mos keladigan qoida «SHELLEY CONSULTING» ga ham mos keladi.
- **Tartibga keltirib turing.** Endi ishlamaydigan ta'minotchilaringiz uchun qoidalarni faol emas deb belgilang.
