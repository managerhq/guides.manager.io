---
title: "Bank ko'chirmalarini import qilish"
description: "Bankingizdan ko'chirma faylini yuklab oling, uni import qiling va qatorlarini turkumlangan kirim kvitansiyalari va to'lovlarga aylantiring."
sourceHash: "620e975c6a2b"
---
Har bir kirim kvitansiyasi va to'lovni qo'lda kiritish o'rniga bankingizdan fayl yuklab olib, ularni Manager yaratishiga imkon berishingiz mumkin. Keyin har biri nima uchun bo'lganini Manager dasturiga ko'rsatasiz.

## 1. Bankingizdan fayl yuklab oling

Internet-bankingda «eksport» yoki «operatsiyalarni yuklab olish» degan bandni qidiring. Taklif etilsa, quyidagi formatlardan birini tanlang:

| Format | Fayl kengaytmasi | Izohlar |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Ishonchli |
| QIF | `.qif` | Ishonchli |
| MT940 | `.sta`, `.swi`, `.940` | Ishonchli |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Ishonchli |
| IIF | `.iif` | Ishonchli |
| CSV | `.csv` | Faylda sarlavha qatori bo'lsa ishlaydi. Quyiga qarang |

PDF ko'chirmalarni import qilib bo'lmaydi.

### CSV formatidan foydalansangiz

CSV fayl oddiy jadvaldir va har bir bank uni o'zicha tuzadi. Manager uchun quyidagilar kerak:

- Ustun sarlavhalaridan iborat birinchi qator.
- Sana ustuni, sarlavhasi masalan ``Date`` yoki ``Transaction Date``.
- Summa ustuni, sarlavhasi masalan ``Amount``. Yoki ikkita ustun: ``Debit`` va ``Credit``.
- Ixtiyoriy ravishda ``Description``, ``Payee`` va ``Reference``.

Agar bankingiz faylidagi sarlavhalar boshqacha bo'lsa, uni elektron jadval dasturida oching, sarlavhalarni o'zgartiring va yana CSV sifatida saqlang.

CSV fayl 03/04 sanasi 3-aprelmi yoki 4-martmi ekanini aytmaydi. Manager buni fayldagi barcha sanalarga qarab aniqlaydi. Faqat oyning dastlabki o'n ikki kunini qamragan faylda tayanadigan hech narsa bo'lmaydi, shuning uchun bunday faylni import qilgach sanalarni tekshiring. CSV formatidan faqat bankingiz boshqa formatlarning birortasini ham taklif etmasa foydalaning.

## 2. Import qiling

1. `Bank and Cash Accounts` yorlig'ini oching.
2. `Import bank statement` tugmasini bosing.
3. Bank hisobvarag'ini va faylni tanlang. `Next` tugmasini bosing.
4. Manager qisqacha ma'lumot ko'rsatadi: oldingi va keyingi qoldiq, nechta operatsiya import qilinishi va nechtasi allaqachon import qilingan deb tanilgani.
5. `Import` tugmasini bosing.

Hisobning ichidan ham boshlashingiz mumkin: uning `Cleared balance` summasini, so'ng `Import bank statement` tugmasini bosing. Shunda hisob oldindan tanlangan bo'ladi.

Kirgan pul kirimga aylanadi. Chiqqan pul to'lovga aylanadi. Har biri hisobvaraqsiz yaratiladi, ya'ni u **turkumlanmagan** bo'ladi.

Har birida ko'chirmadagi sana, tavsif va ma'lumotnoma bo'ladi hamda u o'z sanasida bankdan o'tgan hisoblanadi. Kim to'lagani yoki kimga to'langani bo'sh qoldiriladi, chunki ko'chirma biror nom mijozmi, ta'minotchimi yoki ikkalasi ham emasmi ekanini aytmaydi. `Paid by` yoki `Payee` maydonini bank qoidasi yordamida yoki operatsiyani tahrirlab to'ldiring.

### Ustma-ust tushadigan ko'chirmalar xavfsiz

Agar fayldagi qatorning sanasi va summasi shu bank hisobvarag'ida allaqachon mavjud, bankdan o'tgan operatsiyaniki bilan bir xil bo'lsa, Manager uni allaqachon import qilingan deb hisoblaydi va o'tkazib yuboradi. Shu sababli har hafta «so'nggi 30 kun»ni yuklab olsangiz ham, takroriy yozuvlar paydo bo'lmaydi.

Xuddi shu tekshiruv kamdan-kam hollarda takroriy bo'lmagan qatorni ham o'tkazib yuborishi mumkin. Agar summasi bir xil ikki xil operatsiya bir kunda bankdan o'tgan bo'lsa va siz ulardan birini allaqachon qo'lda kiritgan bo'lsangiz, Manager fayl qatorlari bu ikkisidan qaysi biri ekanini ajrata olmaydi. `Import` tugmasini bosishdan oldin allaqachon import qilingan deb tanilgan operatsiyalar sonini tekshiring, keyin esa `Cleared balance` summasini ko'chirma bilan taqqoslang.

### Yopilish sanasi

Sanasi [yopilish sanasi](/accountants/lock-date/)ga teng yoki undan oldin bo'lgan qatorlar o'tkazib yuboriladi.

## 3. Turkumlang

Importdan so'ng `Bank and Cash Accounts` yorlig'ida `Uncategorized Receipts` va `Uncategorized Payments` ustunlarida sonlar ko'rinadi. Ular bilan shug'ullanmaguningizcha summalari `Suspense` hisobvarag'ida turadi.

Sonni bosing. Manager shu hisobdagi turkumlanmagan operatsiyalar ro'yxatini ko'rsatadi.

Har bir qator uchun uchta holat bo'lishi mumkin:

| Vaziyat | Nima qilish kerak |
|---|---|
| Bank qoidasi mos keladi | Manager qoida taklif etgan hisobvaraqni ko'rsatadi. Qatorni belgilang |
| Hech qaysi qoida mos kelmaydi va bunday operatsiya yana takrorlanadi | Qatordan qoida yarating. U siz uchun qatorning tavsifi bilan to'ldirib qo'yiladi. [Bank qoidalari](/banking/bank-rules/) qo'llanmasiga qarang |
| Bir martalik operatsiya | Operatsiyani `Edit` tugmasi orqali oching va hisobvaraqni tanlang |

Takliflari to'g'ri bo'lgan qatorlarni belgilab bo'lgach, `Batch Update` tugmasini bosing. Manager taklif etilgan hisobvaraqlarni ularning hammasiga birdaniga qo'llaydi.

To'lovlar uchun ham shuni takrorlang.

## 4. Alohida yondashuv talab qiladigan qatorlar

Ba'zi qatorlar oddiy daromad yoki xarajat emas.

| Ko'chirmadagi qator | Qanday turkumlash kerak |
|---|---|
| Mijoz hisob-fakturani to'layapti | `Accounts receivable` → mijoz. Hisob-fakturani avtomatik tanlovda qoldiring yoki o'zingiz tanlang |
| Siz ta'minotchining hisob-fakturasini to'layapsiz | `Accounts payable` → ta'minotchi |
| Boshqa hisobingizga yoki boshqa hisobingizdan o'tkazma | `Inter Account Transfers`. [Hisoblararo o'tkazmalar](/banking/transfers/) qo'llanmasiga qarang |
| To'langan ish haqi | `Employee clearing account` → xodim |
| Mulkdor olgan yoki kiritgan mablag'lar | `Capital Accounts` → mulkdor |
| Bir nechta hisob-fakturani qoplaydigan bitta tushum | Kirim kvitansiyasini tahrirlang va har bir hisob-faktura uchun bittadan qator qo'shing |

::: warning Ikki marta qayd etmang
Agar mijoz to'lovi uchun kirim kvitansiyasini allaqachon qo'lda kiritgan bo'lsangiz va keyin o'sha to'lov import orqali boshqa sana bilan kelsa, u sizda ikki marta bo'lib qoladi. Muayyan hisob uchun to'lovlarni yo qo'lda kiriting, yo importga tayaning. Ikkalasini ham qilsangiz, qo'lda kiritilgan operatsiyaning bankdan o'tgan sanasi va summasi ko'chirmaga mos kelishiga ishonch hosil qiling, shunda Manager qatorni allaqachon import qilingan deb taniydi.
:::

::: tip Import tekshirishdan emas, terishdan qutqaradi
Nima import qilinganini va qanday turkumlanganini ko'zdan kechiring. Qoida uni yozayotganda xayolingizga kelmagan operatsiyaga ham mos kelishi mumkin.
:::

## 5. Qoldiqni tekshiring

Turkumlab bo'lgach, hisobning `Cleared balance` summasini bank ko'chirmangizdagi yakuniy qoldiq bilan taqqoslang. Ular teng bo'lishi kerak. So'ng buni [bank solishtiruvi](/banking/reconciliation/) bilan rasman qayd eting.

## Importni bekor qilish

Agar noto'g'ri faylni yoki noto'g'ri hisobga import qilgan bo'lsangiz, biznes oynasining yuqori o'ng qismidagi `History` bo'limini oching va importni o'sha yerdan bekor qiling. Yoki import yaratgan operatsiyalarni olib tashlash uchun `Receipts` va `Payments` yorliqlaridagi `Batch Delete` tugmasidan foydalaning.
