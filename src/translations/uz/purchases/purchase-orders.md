---
title: "Xarid takliflari, buyurtmalar va tovar tushumlari"
navTitle: "Buyurtmalar va tovar tushumlari"
description: "Ta'minotchilardan narx so'rang, buyurtma bering va tovar kelishini hisob-fakturadan alohida qayd eting."
sourceHash: "5aa6aea78fda"
---
Bu uch hujjat xarid hisob-fakturasining atrofida turadi. Ularning hech biri hisobvaraqlaringizga ta'sir qilmaydi.

| Hujjat | Nima deydi | Hisobvaraqlarga ta'sir qiladimi | Zaxira miqdorlariga ta'sir qiladimi |
|---|---|---|---|
| Xarid taklifi | «Bu qanchaga tushadi?» yoki «Ta'minotchi mana shuni taklif qildi» | Yo'q | Yo'q |
| Xarid buyurtmasi | «Biz shuni buyurtma qilyapmiz» | Yo'q | `Qty on order` |
| Xarid hisob-fakturasi | «Biz ta'minotchidan qarzdormiz» | Ha | Ha |
| Tovar tushumi | «Tovar yetib keldi» | Yo'q | Ha |

Faqat o'zingizga keragidan foydalaning. Tovarni joyida, peshtaxtadan sotib oladigan biznesga ularning hech biri kerak emas.

## Zanjir

Har birini `Copy to` yordamida keyingisiga nusxalash mumkin:

1. Xarid taklifi → `New Purchase Order`
2. Xarid buyurtmasi → `New Goods Receipt`, tovar kelganda
3. Xarid buyurtmasi → `New Purchase Invoice`, hisob kelganda

Yangi hujjat o'zi yaratilgan hujjat bilan bog'lanadi.

`Copy to` savdodan xaridga ham o'tkazadi. Agar tovarni faqat mijoz buyurtma berganidan keyin sotib olsangiz, sotish taklifini, sotish buyurtmasini yoki savdo hisob-fakturasini oching va `Copy to` → `New Purchase Order` dan foydalaning. Qatorlar ko'chib o'tadi, ta'minotchini esa o'zingiz tanlaysiz. Qatorlar bir nechta ta'minotchiga tegishli bo'lsa, har biri uchun bir martadan nusxalang va tegishli bo'lmagan qatorlarni o'chiring.

## Xarid takliflari

`Purchase Quotes` yorlig'ini yoqing. Undan ta'minotchilarning takliflarini qayd etish yoki so'rov yuborish uchun foydalaning.

Ta'minotchilarga yuborish uchun kerakli narsalaringiz narxsiz sanab o'tilgan hujjat tayyorlamoqchi bo'lsangiz, `Request for quotation` ni belgilang.

Ta'minotchi javob berganda, yo so'rovni tahrirlab, `Request for quotation` belgisini olib tashlang va uning narxlarini kiriting, yoki so'rovni o'z holicha qoldirib, uning taklifini ikkinchi xarid taklifi sifatida kiriting. Ikkinchi usulda ikkalasi ham saqlanib qoladi.

| Holat | Qachon |
|---|---|
| `Active` | Ochiq |
| `Accepted` | Undan xarid buyurtmasi yoki xarid hisob-fakturasi yaratilgan |
| `Cancelled` | Siz `Cancelled` ni belgilagansiz |

## Xarid buyurtmalari

`Purchase Orders` yorlig'ini yoqing. `New Purchase Order` tugmasini bosing, ta'minotchi va qatorlarni kiriting, so'ng uni `Email`, `PDF` yoki `Print` orqali ta'minotchiga yuboring.

| Ustun | Ma'nosi |
|---|---|
| `Order Amount` | Buyurtmaning qiymati |
| `Invoice Amount` | Unga bog'langan xarid hisob-fakturalarining jami summasi |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` yoki `Invoiced` |
| `Qty on order` | Inventar buyumlari uchun: hali hisob-faktura ham yozilmagan, qabul ham qilinmagan miqdor |
| `Status` | `Pending`, `Completed` yoki `Cancelled` |

Inventar buyumlari uchun xarid buyurtmasi o'sha buyumlarning `Qty on order` miqdorini oshiradi. Shu tufayli tovar kelayotganini bilasiz va adashib qayta buyurtma bermaysiz.

`Status` buyurtma hali e'tibor talab qiladimi-yo'qligini bildiradi:

- Undagi biror inventar buyumiga hisob-faktura ham yozilmagan, u qabul ham qilinmagan bo'lsa, `Pending` (ekrandagi nomida to'lov tilga olinsa ham, bu buyurtma hali kutilayotganini bildiradi).
- Undagi har bir inventar buyumiga hisob-faktura yozilgach yoki u qabul qilingach, qaysi biri oldin sodir bo'lsa, `Completed`.
- `Cancelled` ni belgilagan bo'lsangiz, `Cancelled`.

Ikkisidan biri yetarli, chunki shundan boshlab Manager tovarni buyurtma bo'yicha emas, ta'minotchi bo'yicha kuzatadi. Hisob-faktura yozilgan, lekin hali qabul qilinmagan tovar `Qty to receive` ustunida ko'rinadi. Qabul qilingan, lekin hali hisob-faktura yozilmagan tovar `Qty awaiting invoice` ustunida ko'rinadi. Ikkalasi ham `Suppliers` va `Inventory Items` yorliqlaridagi ustunlardir. Demak, `Completed` holatidagi buyurtma bo'yicha hali tovar yoki hisob-faktura kelishi mumkin va uni aynan o'sha yerdan qidirish kerak. Buning sabablari uchun [Nega bunday ishlaydi](/inventory/quantities/#why-it-works-this-way) bo'limiga qarang.

Inventar buyumlari bo'lmagan buyurtma unga bog'langan hisob-fakturalar yig'indisi `Order Amount` ga yetgach `Completed` bo'ladi. Agar buyurtmada inventar buyumlari ham, boshqa qatorlar ham bo'lsa, `Status` faqat inventar buyumlariga qaraydi, shuning uchun `Invoice Status` ni ham tekshiring.

Xarid buyurtmasi qatorlarida `Project` ko'rsatilishi mumkin. [Loyihalar](/accountants/divisions-and-projects/) yorlig'i hisob-fakturasi berilmagan xarid buyurtmalarini zimmaga olingan xarajatlar sifatida ko'rsatadi.

Bajarilmaydigan buyurtmada `Cancelled` ni belgilang.

## Tovar tushumlari

Tovar tushumi tovar amalda yetib kelganini qayd etadi. Unda miqdorlar bor, narxlar esa yo'q.

### Menga tovar tushumlari kerakmi?

| Sizning holatingiz | Tovar tushumlaridan foydalanish kerakmi? |
|---|---|
| Tovar zaxirasi saqlamaysiz | Yo'q |
| Tovar va hisob-faktura birga yoki deyarli birga keladi | Yo'q. Xarid hisob-fakturalarida `Also acts as goods receipt` ni belgilang |
| Tovar hisob-fakturadan oldin yoki keyin keladi va nima hali kelmaganini bilishingiz kerak | Ha |
| Bir nechta ombor joyingiz bor va tovar qayerga tushganini qayd etishingiz kerak | Ha |

::: warning Inventar buyumlari sotib olsangiz, ikkisidan birini tanlang
Inventar buyumlari uchun xarid hisob-fakturasi tovarni Manager dasturida sizniki qiladi, lekin uni tokchangizga qo'ymaydi. Tovar tushumi kiritilmaguncha yoki hisob-fakturada `Also acts as goods receipt` belgilanmaguncha, tovar `Qty to receive` ustunida kutib turadi.

Agar tovar tushumlaridan foydalanishni istamasangiz, xarid hisob-fakturalari uchun `Form Defaults` bo'limida `Also acts as goods receipt` ni belgilang.
:::

### Tovar tushumini yaratish

`Goods Receipts` yorlig'ini yoqing. Xarid buyurtmasidan yoki hisob-fakturadan nusxalang yoki `New Goods Receipt` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Date` | Tovar kelgan sana |
| `Reference` | O'zingizning raqamingiz yoki ta'minotchining yuk xati raqami |
| `From` | Ta'minotchi |
| `To` | Tovar joylashtirilgan ombor joyi |
| Buyurtma va hisob-faktura bilan bog'lanishlar | Xarid buyurtmasi va xarid hisob-fakturasi |
| Qatorlar | `Item`, `Qty` |

U `Qty on hand` (qo'ldagi) miqdorini oshiradi. Agar ta'minotchi tovarga allaqachon hisob-faktura yozgan bo'lsa, `Qty to receive` miqdorini kamaytiradi. Aks holda `Qty awaiting invoice` miqdorini oshiradi, u xarid hisob-fakturasini kiritganingizda yana kamayadi. Qarang: [Manager kuzatadigan miqdorlar](/inventory/quantities/).

## To'liq bo'lmagan yetkazib berish

Ta'minotchi buyurtma qilingan 100 tadan 80 tasini yuboradi.

1. 80 ta uchun tovar tushumi. `Qty on hand` (qo'ldagi) 80 taga oshadi, `Qty awaiting invoice` esa hisob-faktura kiritilmaguncha 80 ni ko'rsatadi.
2. Agar u 100 taning hammasiga hisob-faktura bersa, qolgani kelmaguncha `Qty to receive` 20 ni ko'rsatadi.
3. Agar u faqat 80 taga hisob-faktura bersa, buyurtma `Partially Invoiced` holatini, `Qty on order` esa 20 ni ko'rsatadi.
