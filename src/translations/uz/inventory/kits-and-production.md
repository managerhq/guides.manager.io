---
title: "To'plamlar va ishlab chiqarish buyurtmalari"
description: "Bir nechta buyumni bitta to'plam qilib soting va materiallarni tayyor mahsulotga aylantiring."
sourceHash: "874ed90b192b"
---
Boshqa buyumlardan tashkil topgan buyumlar uchun ikkita imkoniyat bor. Ular bir jihati bilan farq qiladi: **to'plamning** o'zi hech qachon zaxirada turmaydi, **ishlab chiqarish buyurtmasi** esa zaxirada turadigan yangi buyum hosil qiladi.

| | Inventar to'plami | Ishlab chiqarish buyurtmasi |
|---|---|---|
| U nima | Bitta qator bilan sotiladigan to'plam | Biror narsa tayyorlanganini qayd etuvchi yozuv |
| O'z zaxira miqdori bormi | Yo'q | Ha: tayyor buyum |
| Tarkibiy qismlar zaxiradan qachon chiqadi | Sotish paytida | Ishlab chiqarish paytida |
| Nimaga mos | Sovg'a to'plamlari, boshlang'ich to'plamlar, sotilayotganda yig'iladigan to'plamlar | Ishlab chiqarish, omborga yig'ish, qayta qadoqlash |

## Inventar to'plamlari

### To'plam yaratish

`Settings` yorlig'i → `Inventory Kits` bo'limiga o'ting, `New Inventory Kit` tugmasini bosing (ekranda u ham «Yangi inventar buyumi» deb nomlangan).

| Maydon | Nima kiritiladi |
|---|---|
| `Item code`, `Item name` | To'plam hujjatlarda qanday ko'rinishi |
| `Unit Name` | Ixtiyoriy |
| `Bill of materials` | Bitta to'plamdagi inventar buyumlari va har birining miqdori |
| `Autofill` maydonlari | Standart tavsif, sotish narxi va soliq kodi |
| `Custom income account` | To'plam sotuvlari `Inventory - sales` hisobvarag'idan boshqa joyga borishi kerak bo'lsa |

### To'plamni sotish

Savdo hisob-fakturasi, buyurtma yoki taklifdagi `Item` maydonida to'plamni tanlang. Mijoz bitta narxli bitta qatorni ko'radi.

Ichkarida esa har bir tarkibiy qismning miqdori uning bitta to'plamdagi miqdorini sotilgan to'plamlar soniga ko'paytirgancha kamayadi va har bir tarkibiy qismning tannarxi sotilgan tovarlar tannarxiga o'tadi.

::: example
«Qahva uchun boshlang'ich to'plam» 1 ta qahva maydalagich va 2 xalta qahva donidan iborat bo'lib, 90 ga sotiladi. Siz 3 ta to'plam sotasiz.

- Daromad: 270.
- Zaxira: maydalagichlar 3 taga, qahva doni xaltalari 6 taga kamayadi.
- Sotilgan tovarlar tannarxi: 3 × maydalagichning birlik qiymati + 6 × qahva donining birlik qiymati.
:::

Yig'ish bosqichi yo'q va to'plamning o'zi uchun sanaydigan narsa ham yo'q.

## Ishlab chiqarish buyurtmalari

Ishlab chiqarish buyurtmasi shunday deydi: «shu sanada biz mana bu materiallarni ishlatdik va o'sha buyumdan shuncha tayyorladik».

### Sozlash

1. Materiallar va tayyor mahsulot uchun inventar buyumlarini yarating.
2. Yorliqlar ostidagi `Customize` tugmasi orqali `Production Orders` yorlig'ini yoqing.

### Ishlab chiqarishni qayd etish

`New Production Order` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Ishlab chiqarish qachon tugagani |
| `Reference` | Ixtiyoriy |
| `Inventory Location` | Bu qayerda bo'lgani. Materiallar shu ombor joyidan olinadi va tayyor mahsulot shu yerga qo'yiladi |
| `Description` | Ixtiyoriy |
| `Finished item`, `Qty` | Nima tayyorlaganingiz va nechta |
| `Bill of materials` | Har bir material va bir dona uchun emas, butun partiya uchun ishlatilgan **jami** miqdor |
| `Add non-inventory cost into production` | Material bo'lmagan xarajatlarni qo'shish uchun katakchani belgilang. Har bir qatorda `Account` va `Amount` maydonlari bor |

### U nima qiladi

- Har bir materialning miqdori kamayadi.
- Tayyor buyumning miqdori ko'payadi.
- Materiallarning o'sha sanadagi birlik qiymatlari bo'yicha tannarxi va siz qo'shgan xarajatlar birgalikda tayyor mahsulotning tannarxiga aylanadi.

::: example
Siz 40 kg mevadan (birlik qiymati 2.00), 30 kg shakardan (birlik qiymati 1.00) va 100 ta bankadan (birlik qiymati 0.50) 100 banka murabbo tayyorlaysiz. 60 lik mehnat xarajatini qo'shasiz.

| | Miqdor | Birlik qiymati | Tannarx |
|---|--:|--:|--:|
| Meva | 40 | 2.00 | 80.00 |
| Shakar | 30 | 1.00 | 30.00 |
| Bankalar | 100 | 0.50 | 50.00 |
| Mehnat (qo'shilgan xarajat) | | | 60.00 |
| **100 banka murabbo** | | | **220.00** |

Har bir banka murabbo 2.20 ga tushadi.
:::

### Mehnat va ustama xarajatlarni qo'shish

`Add non-inventory cost into production` katakchasi summani boshqa hisobvaraqdan chiqarib, tayyor mahsulot tannarxiga o'tkazadi. Misolda 60 siz tanlagan hisobvaraq, odatda ish haqi xarajatlari hisobvarag'i kreditiga yoziladi va `Inventory on hand` hisobvarag'ining bir qismiga aylanadi. Shunda bu ish haqi xarajati foyda va zarar bayonnomasiga to'langan paytda ish haqi sifatida emas, murabbo sotilganda sotilgan tovarlar tannarxi sifatida tushadi.

### Keyin inventar qiymatini tuzatishni ishga tushiring

Tayyor buyumning tannarxi uning materiallarining birlik qiymatlariga bog'liq, tayyor buyumning o'z birlik qiymatini esa `Inventory Cost Correction` amali belgilaydi. Ishlab chiqarish buyurtmalarini kiritgandan keyin uni ishga tushiring. U bitta ishlab chiqarish buyurtmasining mahsuloti boshqasining materiali bo'ladigan zanjirlarni ham to'g'ri hisoblaydi. [Inventar tannarxini hisoblash](/inventory/costing/) qo'llanmasiga qarang.

### Zaxiradagi buyumni ta'mirlash va yaxshilash

Ishlab chiqarish buyurtmasi qo'lingizda bor buyumning sonini ko'paytirmagan holda uning tannarxiga xarajat ham qo'sha oladi. Buyumni `Finished item` sifatida, `Qty` maydonini 0 qilib kiriting. Ishlatilgan ehtiyot qismlarni `Bill of materials` ro'yxatida ko'rsating va mehnat xarajatini `Add non-inventory cost into production` orqali qo'shing.

Ehtiyot qismlar zaxiradan chiqadi. Ularning tannarxi va mehnat xarajati tayyor buyumning qiymatiga qo'shiladi. Uning miqdori o'zgarmaydi, shuning uchun o'rtacha tannarxi oshadi.

::: example
Avtosalon sotuvdagi har bir avtomobilni inventar buyumi sifatida, ehtiyot qismlarni ham inventar buyumlari sifatida yuritadi. Ishlatilgan avtomobilni sotishdan oldin ustaxona zaxiradan ikkita yangi shina o'rnatadi va 80 lik mehnat sarflaydi. Ishlab chiqarish buyurtmasida avtomobil miqdori 0 bo'lgan tayyor buyum sifatida, ikkita shina materiallar ro'yxatida va 80 qo'shilgan xarajat sifatida ko'rsatiladi. Shinalar zaxiradan chiqadi, avtomobilning tannarxi esa shinalar tannarxi va 80 ga oshadi. Avtomobil sotilganda shu to'liq tannarx sotilgan tovarlar tannarxiga aylanadi.
:::

### Bilib qo'yish kerak bo'lgan narsalar

- Ishlab chiqarish bir bosqichda qayd etiladi. Alohida «tugallanmagan ishlab chiqarish» bosqichi yo'q: ishlab chiqarish buyurtmasini mahsulot tayyor bo'lganda kiriting.
- Amalda ishlatilgan materiallar retseptdagidan farq qilsa, amalda ishlatilganini kiriting.
- Qayta qadoqlash uchun, masalan 25 kg lik qopni 1 kg lik xaltalarga bo'lish uchun, ishlab chiqarish buyurtmasidan foydalaning: material 1 qop, tayyor buyum esa 25 xalta bo'ladi.

## Qaysi biridan foydalanay?

- Tayyor mahsulotni tokchada saqlaysiz va nechta borligini bilmoqchisiz: ishlab chiqarish buyurtmasi.
- To'plamni faqat buyurtma berilganda yig'asiz: to'plam.
