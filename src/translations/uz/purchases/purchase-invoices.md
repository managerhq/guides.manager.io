---
title: "Xarid hisob-fakturalari"
description: "Ta'minotchilar yuborgan hisoblarni kiriting: shunda xarajat to'g'ri sanada hisobga olinadi va qancha qarzdor ekaningizni bilasiz."
sourceHash: "508da6b0f6c5"
---
Xarid hisob-fakturasi ta'minotchidan kelgan va siz keyinroq to'laydigan hisobdir. Uni siz emas, ta'minotchi tuzadi. Siz uni Manager dasturiga kiritasiz, shunda hisobingizda xarajat ham, qarz ham ko'rinadi.

::: note Joyida to'ladingizmi? Sizga xarid hisob-fakturasi kerak emas
Agar xarid paytida to'lasangiz, qayd etiladigan qarz yo'q. Uning o'rniga to'lov kiriting va uning qatorida xarajat hisobvarag'ini yoki buyumni tanlang, qarang: [Hisobvaraqni tanlash](/banking/receipts-and-payments/#choosing-the-account). Manbada ushlab qolinadigan soliqli xarid bundan mustasno: u darhol to'langan bo'lsa ham, hisob-faktura bo'lishi shart.
:::

`Suppliers` va `Purchase Invoices` yorliqlarini yorliqlar ostidagi `Customize` tugmasi orqali yoqing.

## Xarid hisob-fakturasini kiritish

`Purchase Invoices` yorlig'ini oching va `New Purchase Invoice` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Issue date` | Ta'minotchining hisob-fakturasida yozilgan sana |
| `Due date` | `Immediate`, kunlar soni bilan `Net` yoki sana bilan `By` |
| `Reference` | Ta'minotchi hisob-fakturasining raqami |
| `Supplier` | Hisob-faktura kimdan kelgani |
| `Purchase Quote`, `Purchase Order` | Ixtiyoriy bog'lanishlar |
| `Description` | Ixtiyoriy |

Qatorlar:

| Ustun | Nima kiritiladi |
|---|---|
| `Item` | Inventar buyumi yoki inventarga kirmaydigan buyum, agar ulardan foydalansangiz. Inventarga kirmaydigan buyumlar xaridlar uchun ham yaraydi: muntazam sotib oladigan narsangiz uchun `Settings` yorlig'i → `Non-inventory Items` bo'limida shunday buyumga xarid hisobvarag'i va narx bering, shunda uni tanlashingiz bilan qator to'ldiriladi |
| `Account` | Xarid nima ekani: xarajat hisobvarag'i yoki `Fixed assets, at cost` kabi aktiv |
| `Description` | Ixtiyoriy tafsilot |
| `Qty`, `Unit price` | Miqdor va bir birlik narxi |
| `Discount` | Chegirma ustuni yoqilgan bo'lsa |
| `Tax Code` | Qatordagi soliq, agar uni hisobga olish huquqingiz bo'lsa |
| `Project`, `Division` | Agar ulardan foydalansangiz |

Qatorlar ostidagi parametrlar:

| Parametr | Vazifasi |
|---|---|
| `Amounts are tax inclusive` | Siz kiritgan narxlar soliqni o'z ichiga oladi |
| `Freight-in` | Tashish va shunga o'xshash xarajatlarni hisob-fakturadagi inventar buyumlarining tannarxiga qo'shadi. Qarang: [Inventar tannarxini hisoblash](/inventory/costing/). Agar tashish uchun hisobni tovar ta'minotchisi emas, boshqa kimdir bersa, qarang: [Boshqa birov hisob-faktura yozgan yuk tashish xarajatlari](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Bu ta'minotchiga to'lashda soliqni ushlab qolishingiz shart bo'lsa |
| `Also acts as goods receipt` | Inventar buyumlari uchun: tovar shu hisob-faktura bilan birga kelgan. Qarang: [Manager kuzatadigan miqdorlar](/inventory/quantities/) |
| `Closed invoice` | Hisob-fakturani hisob-faktura tanlanadigan ro'yxatlardan yashiradi |

`Create` tugmasini bosing.

::: warning Ta'minotchining raqamlari yoki o'zingizniki, ikkalasi emas
`Reference` maydoniga ta'minotchi hisob-fakturasining raqamini yozish mumkin yoki `Automatic reference` ni belgilab, hisob-fakturalarni Manager o'zi raqamlashiga qo'yib berish mumkin. Avtomatik raqamlash ishlatilgan eng katta raqamni olib, unga bir qo'shadi, shuning uchun ta'minotchining 884213 kabi birgina hisob-faktura raqami keyingi avtomatik raqamni 884214 qilib qo'yadi. Bitta usulni tanlang va unga amal qiling.
:::

Avval kiritganingizga o'xshash hisob uchun oldingi hisob-fakturani oching va `Clone` tugmasini bosing. Agar xarid buyurtmasi bergan bo'lsangiz, uni oching va `Copy to` → `New Purchase Invoice` dan foydalaning. Qarang: [Xarid takliflari, buyurtmalar va tovar tushumlari](/purchases/purchase-orders/).

::: tip Asl nusxani biriktiring
Saqlagandan keyin ko'rish ekranidan ta'minotchi hisob-fakturasining skaner nusxasini yoki suratini biriktiring. Uni har doim topa olasiz, buxgalteringiz esa sizdan so'ramasdan ko'ra oladi.
:::

## U hisobvaraqlaringizga qanday ta'sir qiladi

500 lik ta'mirlash va unga qo'shimcha 10% soliq uchun hisob:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Ta'mirlash va eksplutatsion xarajatlar | 500.00 | |
| To'lanadigan soliq | 50.00 | |
| Kreditorlik qarzlar (ta'minotchi) | | 550.00 |

Siz to'lagan soliq soliq organiga bo'lgan qarzingizni kamaytiradi, shuning uchun u `Tax payable` hisobvarag'ining debetiga yoziladi.

Agar qatorda inventar buyumi bo'lsa, summa xarajatga emas, `Inventory on hand` hisobvarag'iga o'tadi. U tovar sotilganda xarajatga aylanadi.

## Hisobvaraq sifatida nimani tanlash kerak

| Hisob nima uchun | Hisobvaraq |
|---|---|
| Joriy xarajat: ijara, elektr energiyasi, telefon, ta'mirlash | Xarajat hisobvarag'i |
| Zaxira sifatida hisobini yuritadigan, qayta sotiladigan tovarlar | Qatorda inventar buyumini tanlang |
| Uskunalar, transport vositalari, mebel | `Fixed assets, at cost`, so'ng aktiv. Avval aktivni `Fixed Assets` yorlig'ida yarating |
| Keyinchalik mijozga qayta hisoblaydigan narsangiz | `Billable expenses`, so'ng mijoz. Qarang: [Haq olinadigan vaqt va xarajatlar](/sales/billable-time/) |
| Kelgusi oylarni qamraydigan xarajat, masalan yillik sug'urta | «Oldindan to'langan xarajatlar» aktiv hisobvarag'i; u [jurnal qaydi](/accountants/journal-entries/) bilan oyma-oy xarajatga o'tkaziladi |

## Holatlar

Savdo hisob-fakturalaridagi bilan bir xil, faqat sizning tomoningizdan:

| Holat | Ma'nosi |
|---|---|
| `Coming due` | To'lanmagan, muddati hali kelmagan |
| `Overdue` | To'lanmagan, to'lov muddati o'tgan |
| `Paid in full` | To'lanadigan hech narsa qolmagan |
| `Overpaid` | Hisob-fakturaning jami summasidan ko'p to'lagansiz |

To'lash haqida [Ta'minotchilarga to'lash](/purchases/paying-suppliers/) qo'llanmasida yozilgan.

### «Ortiqcha to'langan» holatidagi hisob-faktura

Hisob-fakturadagi `Overpaid` holati unga uning jami summasidan ko'proq mablag' hisobga olinganini bildiradi. Hisob-fakturaga qo'llangan har bir operatsiyani ko'rish uchun uning `Balance due` summasini bosing. Sabab odatda quyidagilardan biri bo'ladi:

| Sabab | Tuzatish |
|---|---|
| To'lov noto'g'ri summa bilan kiritilgan | To'lovni tahrirlang |
| To'lov noto'g'ri hisob-fakturaga qo'llangan | To'lovni tahrirlang va to'g'ri hisob-fakturani tanlang |
| Haqiqatan ham ortiqcha to'lagansiz | To'lovni tahrirlang va ikki qatorga bo'ling: biri hisob-faktura tanlangan holda hisob-fakturaning jami summasi uchun, ikkinchisi ortiqcha summa uchun, bunda `Invoice` maydoni `Automatic` qiymatida qoladi. Ortiqcha summa ta'minotchining boshqa to'lanmagan hisob-fakturalariga, to'lov muddati eng eskisidan boshlab, yo'naltiriladi yoki keyingi hisob-faktura uchun kredit sifatida kutib turadi |
| Debet eslatmasi hisob-faktura to'langanidan keyin kelgan | Yo pulni qaytarib oling va kirim kvitansiyasini shu hisob-fakturaga qayd eting, yoki debet eslatmasini tahrirlab, uning `Purchase Invoice` maydonini tozalang, shunda kredit keyingi hisob-faktura uchun saqlab turiladi |

Ta'minotchiga qaysi birini istayotganingizni ayting: pulni qaytarishnimi yoki kreditni hisobingizda qoldirishnimi.

## Jami summangiz ta'minotchinikidan bir tiyinga farq qilganda

Manager chegirma va soliqni qatorma-qator hisoblaydi va har bir qatorni yaxlitlaydi. Ba'zi ta'minotchilar avval qatorlarni qo'shib chiqadi, so'ng chegirma yoki soliqni bir marta qo'llaydi. Ikki usul bir-ikki tiyinga farq qilishi mumkin.

::: example
3% chegirmali 11.55 va 24.59 lik ikki qator.

- Qatorma-qator: 11.20 + 23.85 = **35.05**
- Jami summaga: 36.14 × 0.97 = 35.0558, yaxlitlanganda **35.06**
:::

Hisob-fakturangiz ta'minotchiniki bilan mos kelishi shart, aks holda uning solishtirma dalolatnomasi sizning `Accounts payable` hisobvarag'ingiz bilan hech qachon to'g'ri kelmaydi. Bunday holda foizli chegirmadan foydalanmang. Buning o'rniga:

- chegirmali narxlarni `Unit price` maydoniga yozing va yetishmayotgan tiyinni ulardan biriga qo'shing, yoki
- `Discount` ustunini `Exact amount` ga o'tkazing va yig'indisi ta'minotchining raqamiga teng bo'ladigan chegirmalarni kiriting.

Tiyin qaysi qatorga qo'shilishining ahamiyati yo'q.

Agar farq soliqdan kelib chiqsa, `Amounts are tax inclusive` ni belgilang va ta'minotchi hisob-fakturasidagi soliqni o'z ichiga olgan narxlarni kiriting.

## Takroriy hisoblar

Ijara, obunalar va lizing to'lovlarini `Settings` → `Recurring Transactions` bo'limida takroriy xarid hisob-fakturalari sifatida sozlash mumkin. Qarang: [Takroriy operatsiyalar](/customize/recurring-transactions/).

## Ko'p hisoblarni tez kiritish

`Purchase Invoices` yorlig'idagi `Batch Create` tugmasi elektron jadvaldan qatorlarni nusxalab qo'yish imkonini beradi. Qarang: [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/).
