---
title: "Ombor joylari, ko'chirishlar va hisobdan chiqarishlar"
description: "Zaxirani bir nechta joyda kuzating, uni joylar orasida ko'chiring va yo'qolgan, shikastlangan yoki ishlatilgan zaxirani qayd eting."
sourceHash: "83c1ffe0bb75"
---
## Ombor joylari

Zaxirani bir nechta joyda, masalan omborda va do'konda, ikkita omborda yoki furgonda saqlasangiz, Manager har bir joydagi mavjud miqdorni kuzatib bora oladi.

### Ombor joylarini sozlash

`Settings` yorlig'i → `Inventory Locations` bo'limiga o'ting. Har doim bitta o'rnatilgan joy, ya'ni standart joy bo'ladi, uning nomini o'zgartirishingiz mumkin. Boshqalarini qo'shish uchun `New Inventory Location` tugmasini bosing. Har birida `Name` va ixtiyoriy `Code` maydoni bor.

Birinchi joylaringizni qo'shganingizda qo'lingizdagi hamma narsa standart joyda turgan bo'ladi. Nima qayerda ekanini sanab chiqing, so'ng [zaxirani ko'chirish](#inventory-transfers) orqali joyiga o'tkazing.

Biror joydan foydalanmay qo'ysangiz, uni tahrirlang va `Inactive` katakchasini belgilang. U ro'yxatlardan yo'qoladi, tarixi esa saqlanib qoladi.

### Ulardan foydalanish

Joylaringiz bittadan ko'p bo'lgach, tovarni amalda harakatlantiradigan hujjatlar qayerga yoki qayerdan ekanini so'raydi:

| Hujjat | Maydon |
|---|---|
| Tovar tushumi | `To` |
| Yetkazib berish qaydnomasi | `From` |
| `Also acts as delivery note` belgilangan savdo hisob-fakturasi | `Inventory Location` |
| `Also acts as goods receipt` belgilangan xarid hisob-fakturasi | `Inventory Location` |
| Inventar buyumi ko'rsatilgan kirim kvitansiyasi, to'lov yoki xarajat da'vosi | `Inventory Location` |
| Inventarni hisobdan chiqarish, ishlab chiqarish buyurtmasi | `Inventory Location` |

Maydonni bo'sh qoldirsangiz, standart joy ishlatiladi.

### Miqdorlarni joylar bo'yicha ko'rish

- `Inventory Items` yorlig'ida buyumning `Qty on hand` (qo'ldagi) ustunidagi miqdorini bosing.
- `Reports` → `Inventory Quantity by Location`.

Joylar faqat `Qty on hand` (qo'ldagi) ustuniga taalluqli. Egalik va tannarx butun buyum bo'yicha kuzatiladi: buyum qayerda bo'lishidan qat'i nazar, o'rtacha tannarx bir xil.

## Zaxirani ko'chirish

Ko'chirish zaxirani bir joydan boshqasiga o'tkazadi. U sizga qancha tegishli ekanini ham, uning qiymatini ham o'zgartirmaydi va hisobvaraqlaringizga tegmaydi.

Yorliqlar ostidagi `Customize` tugmasi orqali `Inventory Transfers` yorlig'ini yoqing. `New Inventory Transfer` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Tovar qachon ko'chirilgani |
| `Reference` | Ixtiyoriy |
| `From` | Tovar chiqib ketgan joy |
| `To` | Tovar borgan joy |
| Qatorlar | `Item`, `Qty` |

`Qty on hand` (qo'ldagi) bir joyda kamayadi va ikkinchisida ko'payadi. Jami miqdor o'zgarmaydi.

Ko'chirish u yerda amalda turgan narsani ko'chiradi, u hali sizniki bo'ladimi yoki uni mijozga allaqachon hisob-faktura qilib yozgan bo'lasizmi, farqi yo'q.

## Inventarni hisobdan chiqarish

Hisobdan chiqarish savdodan boshqa sabab bilan yo'q bo'lgan zaxirani olib tashlaydi:

- shikastlangan, muddati o'tgan yoki o'g'irlangan tovar,
- zaxirani sanashda aniqlangan kamomad,
- biznesning o'zi ishlatgan yoki namuna sifatida tekin berilgan tovar.

`Inventory Write-offs` yorlig'ini yoqing. `New Write-off` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Yo'qotish qachon sodir bo'lgani yoki aniqlangani |
| `Reference` | Ixtiyoriy |
| `Inventory Location` | Zaxira qayerda bo'lgani |
| `Description` | Sababi |
| Qatorlar | `Inventory Item`, `Qty` |
| `Account` | Tannarx yoziladigan xarajat hisobvarag'i. Oddiy yo'qotishlar uchun standart qiymatda qoldiring |
| `Tax Code` | Soliq qoidalaringiz o'z ehtiyoji uchun olingan tovarga soliq hisoblashni talab qilsa |
| `Project`, `Division` | Ulardan foydalansangiz |

### U nima qiladi

`Qty on hand` (qo'ldagi) va `Qty owned` (egalikdagi) kamayadi. Buyumlarning o'sha sanadagi birlik qiymati bo'yicha tannarxi `Inventory on hand` hisobvarag'idan chiqariladi.

Birlik qiymati 6.00 bo'lgan 3 donani hisobdan chiqarish:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Inventarda hisobdan chiqariladigan buyumlar | 18.00 | |
| Qo'ldagi mol-mulk | | 18.00 |

### Boshqa hisobvaraqni tanlash

| Vaziyat | Hisobvaraq |
|---|---|
| Tekin berilgan namunalar | Marketing xarajatlari hisobvarag'i |
| Ofisda ishlatilgan tovar | Tegishli xarajat hisobvarag'i |
| Biznes uchun uskunaga aylantirilgan zaxira | `Fixed assets, at cost`, so'ng aktivning o'zi |
| Mulkdor olgan tovar | `Capital Accounts` → mulkdor, shaxsiy ehtiyoj uchun olingan mablag' sifatida |

## Topilgan zaxira: kirim qilish

Ba'zan sizda yozuvlaringizdagidan ko'proq tovar bo'ladi: sanashda ortiqcha donalar chiqadi, ta'minotchi hisob-fakturada ko'rsatganidan ko'proq yetkazgan bo'ladi yoki hisobdan chiqargan tovaringiz yana topiladi. Ortiqchani kirim qilish uchun alohida yorliq yo'q. Jurnal qaydidan foydalaning.

1. `Journal Entries` → `New Journal Entry`.
2. `Column` → `Item` va `Column` → `Qty` katakchalarini belgilang.
3. Birinchi qatorda inventar buyumini tanlang. Hisobvaraq `Inventory on hand` bo'lib qoladi. Topilgan miqdorni `Qty` maydoniga, shu donalarning qiymatini esa `Debit` maydoniga kiriting.
4. Ikkinchi qatorda xuddi shu summani zaxira tuzatishlari uchun ishlatadigan hisobvarag'ingiz kreditiga yozing. Odatda hisobdan chiqarishlaringiz boradigan hisobvaraq tanlanadi, shunda sanash natijasidagi ortiqcha va kamomadlar bir joyda o'zaro qoplanadi.

Manager qiymatni siz uchun hisoblab bermaydi. Uni o'zingiz tanlaysiz:

| Vaziyat | Qaysi qiymat olinadi |
|---|---|
| Sanashda topilgan ortiqcha donalar | Miqdor × buyumning joriy `Average cost` qiymati. O'rtacha qiymat o'zgarmaydi |
| Avval hisobdan chiqarilib, keyin topilgan tovar | Dastlabki hisobdan chiqarish summasi, shunda u aniq teskari yozuv bilan bekor qilinadi |
| Uzoq vaqtdan beri sotib olinmagan buyum | Miqdor × ta'minotchining joriy narxi, agar buxgalteriya hisobi qoidalaringiz bunga yo'l qo'ysa |

O'rtacha tannarxi 196.06 bo'lgan 2 ta chiroqni kirim qilish:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Qo'ldagi mol-mulk (Stol chirog'i, Miqdor 2) | 392.12 | |
| Inventarda hisobdan chiqariladigan buyumlar | | 392.12 |

Bitta jurnal qaydi bilan bir nechta buyumni kirim qilish mumkin: har biri uchun debet qatori va jami summa uchun bitta kredit qatori qo'shing.

## Zaxirani sanash

Zaxirangizni muntazam sanab turing: kamida yil oxirida.

1. `Inventory Items` ro'yxatiga `Qty on hand` (qo'ldagi) ustunini qo'shing va uni sanash varag'i sifatida elektron jadvalga joylash uchun `Copy to clipboard` tugmasini bosing.
2. Sanang.
3. Sanoq natijasi Manager'dagi raqamdan **kam** chiqqan har bir buyum uchun farqni hisobdan chiqaring.
4. Sanoq natijasi **ko'p** chiqqan har bir buyum uchun avval sababini aniqlang. Odatda xarid yoki tovar tushumi kiritilmagan yoki savdo ikki marta kiritilgan bo'ladi. Shuni tuzating. Sabab topilmasa, ortiqchani kirim qiling. [Topilgan zaxira: kirim qilish](#stock-you-find-writing-on) bo'limiga qarang.
5. `Inventory Cost Correction` amalini ishga tushiring.

Ko'p hisobdan chiqarish qatorlarini bir yo'la kiritish uchun `Batch Create` funksiyasidan foydalaning. [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/) qo'llanmasiga qarang.
