---
title: "Savdo hisob-fakturalari"
description: "Hisob-faktura yarating, shakldagi har bir parametrni tushunib oling va hisob-faktura holatlarini o'qishni o'rganing."
sourceHash: "dc61139d94e2"
---
Savdo hisob-fakturasi mijozga sizga qancha va qaysi muddatgacha qarzdor ekanini bildiradi. Hisobingizda u berilgan sanasida ikki ish qiladi: daromadni qayd etadi va mijoz sizdan qarzdor ekanini qayd etadi.

::: note Joyida to'landimi? Sizga hisob-faktura kerak emas
Hisob-faktura keyinroq to'laydigan mijoz uchun. Agar mijoz savdo paytida to'lasa, uning o'rniga kirim kvitansiyasini qayd eting va uning qatorida sotish hisobvarag'ingizni yoki buyumni tanlang, qarang: [Naqd savdo](/banking/receipts-and-payments/#a-cash-sale). Manbada ushlab qolinadigan soliqli savdo bundan mustasno: u darhol to'langan bo'lsa ham, hisob-faktura bo'lishi shart.
:::

Yorliqlar ostidagi `Customize` tugmasi orqali `Customers` va `Sales Invoices` yorliqlarini yoqing.

## Hisob-faktura yaratish

`Sales Invoices` yorlig'ini oching va `New Sales Invoice` tugmasini bosing.

### Shaklning yuqori qismi

| Maydon | Nima kiritiladi |
|---|---|
| `Issue date` | Hisob-faktura sanasi. Daromad shu sanadan hisoblanadi |
| `Due date` | `Immediate`, berilgan sanadan keyingi kunlar soni bilan `Net` yoki aniq sana bilan `By` |
| `Reference` | Hisob-faktura raqami. `Automatic reference` katakchasini belgilasangiz, Manager ishlatilgan eng katta raqamdan keyingi raqamni qo'yadi. Mavjud raqamlarning faqat sonlari o'qiladi, shuning uchun avtomatik raqamlashda INV- kabi old qo'shimchalardan saqlaning: [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/#reference-numbers) qo'llanmasiga qarang |
| `Customer` | Kimga hisob-faktura yozyapsiz. Uning to'lov shartlari va to'lov manzili to'ldiriladi |
| `Sales Quote`, `Sales Order` | Ushbu hisob-faktura kelib chiqqan taklif yoki buyurtmaga ixtiyoriy bog'lanishlar. Mijozni tanlaganingizdan keyin ko'rinadi |
| `Billing address` | Mijoz kartasidan olinadi. Uni shu hisob-faktura uchun o'zgartirishingiz mumkin |
| `Exchange rate` | Faqat xorijiy valyutadagi mijozlar uchun |
| `Description` | Butun hisob-faktura uchun ixtiyoriy sarlavha |

### Qatorlar

| Ustun | Nima kiritiladi |
|---|---|
| `Item` | Inventar buyumi, inventarga kirmaydigan buyum yoki to'plam. Uni tanlasangiz, izoh, narx, hisobvaraq va soliq kodi to'ldiriladi |
| `Account` | Qator uchun daromad hisobvarag'i. Buyum tanlagan bo'lsangiz, to'ldirilgan bo'ladi |
| `Description` | Nima uchun haq olyapsiz |
| `Qty` | Miqdor |
| `Unit price` | Bir birlik narxi |
| `Discount` | Chegirma ustunini yoqsangiz ko'rinadi. Foiz yoki summa |
| `Tax Code` | Soliq kodlaringiz paydo bo'lgach ko'rinadi |
| `Project`, `Division` | Ulardan foydalansangiz ko'rinadi |

Qator jamisi = `Qty` × `Unit price` − `Discount`. Yana qator qo'shish uchun `Add line` tugmasini bosing.

`Discount` ustuniga kiritilgan chegirma alohida hisobvaraqqa o'tkazilmaydi. U qatorni kichraytiradi, shuning uchun xuddi pastroq narx yozganingizdek kamroq daromad qayd etiladi. Agar berilgan chegirmalarni hisobvaraqlaringizda alohida raqam sifatida ko'rmoqchi bo'lsangiz, buning o'rniga alohida qator qo'shing: «Berilgan chegirmalar» kabi hisobvaraqni tanlang, chegirmani tavsiflang va uni manfiy `Unit price` sifatida kiriting.

Buyumlar shart emas. Oddiy biznes uchun izoh yozing, sotish hisobvarag'ingizni tanlang va narxni kiriting. Buyumlar bir xil narsalarni qayta-qayta sotganingizda yozish mehnatini tejaydi: quyidagi [Inventarga kirmaydigan buyumlar](#non-inventory-items) bo'limiga qarang.

### Parametrlar

Qatorlar ostida belgilash katakchalari ro'yxati bor. Ularning har biri shu hisob-faktura uchun bitta imkoniyatni yoqadi.

| Parametr | Vazifasi |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Shu ustunlarni ko'rsatadi |
| `Amounts are tax inclusive` | Siz yozgan narxlar soliqni allaqachon o'z ichiga oladi. Belgilanmasa, soliq ustiga qo'shiladi |
| `Rounding` | Hisob-fakturaning jami summasini yaxlitlaydi. Farq `Rounding expense` hisobvarag'iga o'tadi |
| `Withholding tax` | Sizga to'layotganda soliqni ushlab qolishi shart bo'lgan mijozlar uchun. [Manbada ushlab qolinadigan soliq](/tax/withholding-tax/) qo'llanmasiga qarang |
| `Early payment discount` | Ma'lum kunlar ichida to'lansa, chegirma taklif qiladi |
| `Late payment fees` | Kech to'lansa, oylik foiz undiradi. [Kechikkan to'lov uchun jarimalar va erta to'lov chegirmalari](/sales/late-fees-and-discounts/) qo'llanmasiga qarang |
| `Total amount in base currency` | Xorijiy valyutadagi hisob-fakturalarda jami summani o'z valyutangizda ham chop etadi |
| `Custom title` | Yuqoridagi «Hisob-faktura» so'zini almashtiradi, masalan, «Soliq hisob-fakturasi» ga |
| `Custom theme` | Boshqa ko'rinishdan foydalanadi. [Mavzular va pastki kolontitullar](/customize/themes-and-footers/) qo'llanmasiga qarang |
| `Hide` → `Due date`, `Balance due` | Ularni chop etilgan hisob-fakturada ko'rsatmaydi |
| `Show item images`, `Show tax amount column` | Ularni chop etilgan hisob-fakturaga qo'shadi |
| `Also acts as delivery note` | Inventar buyumlari bor hisob-fakturalar uchun: tovar shu hisob-faktura bilan omboringizdan chiqib ketadi. [Manager kuzatadigan miqdorlar](/inventory/quantities/) qo'llanmasiga qarang |
| `Footers` | Pastdagi matn, masalan, bank rekvizitlari |
| `Closed invoice` | Mavjud hisob-fakturalarda. Hisob-fakturani hisob-faktura tanlanadigan ro'yxatlardan yashiradi |

`Create` tugmasini bosing. Tayyor hisob-fakturani ko'rasiz.

::: tip Bir marta sozlab qo'ying
Agar har bir hisob-fakturada bir xil parametrlarni belgilasangiz, ularni standart qiymat sifatida saqlang. `Sales Invoices` ro'yxatida `Form Defaults` tugmasini bosing, shaklni yangi hisob-faktura qanday boshlanishi kerak bo'lsa, shunday to'ldiring va `Update` tugmasini bosing. Odatda avtomatik raqamlash, to'lov shartlari va pastki kolontitullar shunday sozlanadi. [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/) qo'llanmasiga qarang.
:::

## Mavjud hujjatdan boshlash

Hisob-fakturani noldan yozishga kamdan-kam ehtiyoj tug'iladi.

| Boshlanish nuqtasi | Qanday |
|---|---|
| Xuddi shu narsa uchun avvalgi hisob-faktura | Uni oching va `Clone` tugmasini bosing |
| Taklif, buyurtma yoki yetkazib berish qaydnomasi | Uni oching, `Copy to` → `New Sales Invoice`. [Takliflar va buyurtmalar](/sales/quotes-and-orders/) qo'llanmasiga qarang |
| Qayta sotayotgan tovaringiz bo'yicha xarid hisob-fakturasi | Uni oching, `Copy to` → `New Sales Invoice`. Qatorlar sizning sotish narxlaringiz bilan o'tadi. Mijozni tanlang |
| Haq olinadigan vaqt va xarajatlar | `Customers` yorlig'idagi `Uninvoiced` ustunidan. [Haq olinadigan vaqt va xarajatlar](/sales/billable-time/) qo'llanmasiga qarang |

::: tip Eski narxni yangilash
Nusxalangan yoki ko'chirilgan hisob-faktura o'zi kelib chiqqan hujjatning narxlarini olib o'tadi. Agar o'shandan beri buyum narxini o'zgartirgan bo'lsangiz, qatordagi `Item` maydonini tozalang va o'sha buyumni qaytadan tanlang. Manager buyumning joriy narxini, shu bilan birga uning odatiy izohi, miqdori va soliq kodini ham to'ldiradi, shuning uchun keyin ularni tekshirib chiqing. Bu buyumlar bor har qanday shaklda ishlaydi.
:::

## Jo'natish

Hisob-fakturaning ko'rish ekranidan:

- `Print` uni chop etadi.
- `PDF` uni yuklab oladi.
- `Email` uni PDF ilova sifatida jo'natadi, buning uchun [elektron pochta](/customize/email/) sozlangan bo'lishi kerak.

## Hisob-fakturaning hisobvaraqlaringizga ta'siri

1,000 va unga qo'shimcha 10% soliq bo'lgan hisob-faktura:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Debitorlik qarzlar (mijoz) | 1,100.00 | |
| Sotish | | 1,000.00 |
| To'lanadigan soliq | | 100.00 |

Agar qatorlarda inventar buyumlari bo'lsa, o'sha tovarlarning tannarxi shu sanada `Inventory on hand` dan `Inventory - cost` ga o'tadi. [Inventar tannarxini hisoblash](/inventory/costing/) qo'llanmasiga qarang.

## Holatlar

`Status` ustuni har bir hisob-faktura qaysi bosqichda ekanini bildiradi.

| Holat | Ma'nosi |
|---|---|
| `Coming due` | To'lanmagan, to'lov muddati hali o'tmagan |
| `Overdue` | To'lanmagan, to'lov muddati o'tib ketgan |
| `Paid in full` | To'lanadigan hech narsa qolmagan |
| `Overpaid` | Hisob-faktura bo'yicha uning jami summasidan ko'proq pul olingan |

`Balance due` hali to'lanmagan summani ko'rsatadi. Hisob-fakturaga qo'llangan to'lovlar va kreditlarni ko'rish uchun uni bosing. `Days to Due Date` va `Days overdue` shoshilinchligi bo'yicha saralashga yordam beradi.

To'lovni qayd etish [To'lovni qabul qilish](/sales/getting-paid/) qo'llanmasida yoritilgan.

## Hisob-fakturani o'zgartirish yoki bekor qilish

- **Xato, mijoz u bo'yicha hali harakat qilmagan:** `Edit` tugmasi bilan hisob-fakturani oching va tuzating.
- **Hisob-faktura allaqachon mijozda:** hisob-fakturaga tegmang va [kredit eslatmasi](/sales/credit-notes/) bering, shunda sizning yozuvlaringizda ham, unikida ham bir xil hujjatlar ko'rinadi.
- **Adashib yaratilgan:** `Edit`, so'ng `Delete`. Unga qarshi to'lov qayd etilgan hisob-fakturani to'lov o'zgartirilmaguncha o'chirib bo'lmaydi.

Agar hisob-faktura sanasi yopilgan davrga to'g'ri kelsa, [Yopilish sanasi](/accountants/lock-date/) qo'llanmasiga qarang.

## Inventarga kirmaydigan buyumlar

Agar bir xil xizmatlar uchun qayta-qayta hisob-faktura yozsangiz, ularni `Settings` yorlig'i → `Non-inventory Items` bo'limida bir marta yarating. Har birida nom, standart izoh, sotish narxi, daromad hisobvarag'i va soliq kodi bor. Buyumni qatorda tanlasangiz, ularning hammasi to'ldiriladi.

Inventarga kirmaydigan buyumning ombor miqdori ham, tannarxi ham yo'q. Omborda saqlaydigan tovarlaringiz uchun [inventar buyumlaridan](/inventory/basics/) foydalaning.

## Takroriy hisob-fakturalar

Har oy bir xil summaga hisob-faktura yozadigan mijozingiz uchun `Settings` → `Recurring Transactions` bo'limida takroriy savdo hisob-fakturasini sozlang yoki mavjud hisob-fakturani ochib, `Copy to` → `New Recurring Sales Invoice` dan foydalaning. [Takroriy operatsiyalar](/customize/recurring-transactions/) qo'llanmasiga qarang.

## Foydali hisobotlar

| Hisobot | Nimani ko'rsatadi |
|---|---|
| `Aged Receivables` | To'lanmagan hisob-fakturalar, eskiligi bo'yicha |
| `Sales Invoice Totals by Customer` | Davr ichida kimga eng ko'p sotgansiz |
| `Sales Invoice Totals by Item` | Nimani eng ko'p sotgansiz |
| `Sales Invoice Totals by Custom Field` | O'zingiz yaratgan maydon, masalan, sotuvchi bo'yicha guruhlangan savdolar |

Jami summalar bo'yicha uchta hisobot faqat savdo hisob-fakturalarini hisobga oladi. Hisob-fakturasiz, kvitansiya sifatida qayd etilgan savdo ularga kirmaydi, shuning uchun ularning jami summalari sotish hisobvaraqlaringizdagidan kam bo'lishi mumkin.

`Sales Invoice Totals by Custom Field` hisoboti hisob-fakturadagi, hisob-faktura qatoridagi, mijozdagi, inventar buyumidagi yoki inventarga kirmaydigan buyumdagi maxsus maydon bo'yicha guruhlashi mumkin. Bu ko'pchilik savollarga javob beradi: sotuvchi bo'yicha savdolar (hisob-fakturadagi maydon), mamlakat bo'yicha (mijozdagi maydon), brend bo'yicha (buyumdagi maydon). Maydon bo'sh bo'lgan savdolar hisobotga kiritilmaydi. [Maxsus maydonlar](/customize/custom-fields/) qo'llanmasiga qarang.
