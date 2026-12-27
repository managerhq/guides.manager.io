---
title: "Sotish takliflari va buyurtmalari"
navTitle: "Takliflar va buyurtmalar"
description: "Taklif jo'nating, uni buyurtmaga, so'ng hisob-fakturaga aylantiring. Har bir hujjat nima uchun kerak va uning holati nimani bildiradi."
sourceHash: "543675053929"
---
Takliflar va buyurtmalar hisob-fakturadan oldin keladi. Ularning hech biri hisobvaraqlaringizga ta'sir qilmaydi: ular savdoni emas, niyatni qayd etadi.

| Hujjat | Nima deydi | Hisobvaraqlarga ta'siri | Ombordagi miqdorlarga ta'siri |
|---|---|---|---|
| Sotish taklifi | «Bu shuncha turadi» | Yo'q | Yo'q |
| Sotish buyurtmasi | «Mijoz sotib olishga rozi bo'ldi» | Yo'q | Tovarni zaxiralaydi |
| Savdo hisob-fakturasi | «Mijoz bizdan qarzdor» | Ha | Ha |
| Yetkazib berish qaydnomasi | «Tovar topshirildi» | Yo'q | Ha |

Faqat o'zingizga keraklilaridan foydalaning. Ko'p bizneslar to'g'ridan-to'g'ri hisob-fakturadan boshlaydi.

## Zanjir

Har bir hujjatni ko'rish ekranidagi `Copy to` tugmasi yordamida keyingisiga aylantirish mumkin. Manager mijoz va qatorlarni ko'chiradi hamda yangi hujjatni eskisiga bog'laydi.

1. Taklif yarating. Uni jo'nating.
2. Mijoz qabul qiladi: taklifni oching, `Copy to` → `New Sales Order`.
3. Hisob-faktura yozishga tayyorsiz: buyurtmani oching, `Copy to` → `New Sales Invoice`.
4. Tovarni jo'natasiz: hisob-fakturani yoki buyurtmani oching, `Copy to` → `New Delivery Note`.

Sanalar va raqamlar ko'chirilmaydi, shuning uchun har bir hujjat o'zinikini oladi. Qadamlarni o'tkazib yuborishingiz ham mumkin: taklifni to'g'ridan-to'g'ri hisob-fakturaga ko'chirsa bo'ladi.

## Sotish takliflari

`Sales Quotes` yorlig'ini yoqing. `New Sales Quote` tugmasini bosing.

Shakl hisob-fakturanikiga o'xshaydi, farqlari quyidagicha:

| Maydon | Ma'nosi |
|---|---|
| `Valid for` … `Days` | Taklif qancha vaqt kuchda bo'ladi. Shundan keyin taklif muddati tugagan deb ko'rsatiladi |
| `Cancelled` | Mijoz rad etgan yoki o'zingiz qaytarib olgan taklifni belgilash uchun katakchani belgilang |
| `Hide total amount` | Umumiy jamisiz, birlik narxlari sanab o'tilgan takliflar uchun |

Oddiy narx taklifidan tashqari qo'llanishlari:

- **Hali mijoz bo'lmagan shaxs uchun taklif.** `Customer` maydonini bo'sh qoldiring va nom hamda manzilni `Billing address` maydoniga yozing. Ular odatdagi joyda chop etiladi. Taklif bitimga aylansa, mijozni o'shanda yarating. Shunday qilmaguningizcha, taklifni buyurtma yoki hisob-fakturaga ko'chirganingizda nom o'tmaydi.
- **Bir nechta variantdan tanlash.** Har bir variantni alohida qatorda ko'rsating va `Hide total amount` katakchasini belgilang, shunda taklif mijoz faqat bittasini tanlaydigan muqobillarni qo'shib chiqmaydi.
- **Proforma hisob-faktura, tijorat taklifi yoki narxlar ro'yxati.** `Custom title` katakchasini belgilang va hujjat qanday nomlanishi kerakligini yozing.
- **Takroriy buyurtma uchun yangilangan narxlar.** Avvalgi hisob-fakturani oching va `Copy to` → `New Sales Quote` ni tanlang.

### Taklif holati

Holatni Manager o'zi aniqlaydi. Uni siz belgilamaysiz.

| Holat | Qachon |
|---|---|
| `Active` | Taklif ochiq va amal qilish muddati ichida |
| `Accepted` | Undan sotish buyurtmasi yoki savdo hisob-fakturasi yaratilgan |
| `Expired` | Amal qilish muddati buyurtma ham, hisob-faktura ham yaratilmasdan o'tib ketgan |
| `Cancelled` | Siz `Cancelled` katakchasini belgilagansiz |

Taklif faqat buyurtma yoki hisob-fakturaga bog'lanishi orqali `Accepted` holatiga o'tadi. Bog'lanishni `Copy to` yaratadi. Agar buyurtma yoki hisob-fakturani o'zingiz yozsangiz, uning `Sales Quote` maydonida taklifni tanlang.

`Active` va `Expired` holatidagi takliflar – qaror kutayotganlar. Ro'yxat haqiqatni aks ettirsin: mijoz rad javobini bersa, taklifni o'chirmang, `Cancelled` katakchasini belgilang, shunda nima taklif qilganingiz qaydi saqlanib qoladi.

## Sotish buyurtmalari

`Sales Orders` yorlig'ini yoqing. `New Sales Order` tugmasini bosing yoki taklifdan ko'chiring.

Sotish buyurtmasi mijoz o'z zimmasiga majburiyat olganini qayd etadi. U buyurtma bilan hisob-faktura o'rtasida vaqt oralig'i bo'lganda eng foydali: tovar hali ishlab chiqarilishi yoki sotib olinishi kerak bo'lganda yoki bosqichma-bosqich yetkazib berilganda.

### Buyurtma ustunlari

| Ustun | Ma'nosi |
|---|---|
| `Order Amount` | Buyurtmaning qiymati |
| `Invoice Amount` | Unga bog'langan hisob-fakturalarning jami summasi |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` yoki `Invoiced` |
| `Qty reserved` | Inventar buyumlari uchun: hali hisob-faktura ham yozilmagan, yetkazib ham berilmagan miqdor |
| `Status` | `Pending`, `Completed` yoki `Cancelled` |

`Status` buyurtma hali e'tibor talab qiladimi-yo'qligini bildiradi:

- Undagi biror inventar buyumiga hisob-faktura ham yozilmagan, u yetkazib ham berilmagan bo'lsa, `Pending` (ekrandagi nomida to'lov tilga olinsa ham, bu buyurtma hali kutilayotganini bildiradi).
- Undagi har bir inventar buyumiga hisob-faktura yozilgach yoki u yetkazib berilgach, qaysi biri oldin sodir bo'lsa, `Completed`.
- `Cancelled` katakchasini belgilagan bo'lsangiz, `Cancelled`.

Ikkisidan biri yetarli, chunki shundan boshlab Manager tovarni buyurtma bo'yicha emas, mijoz bo'yicha kuzatadi. Hisob-faktura yozilgan, lekin hali yetkazib berilmagan tovar `Qty to deliver` ustunida ko'rinadi. Yetkazib berilgan, lekin hali hisob-faktura yozilmagan tovar `Qty to invoice` ustunida ko'rinadi. Ikkalasi ham `Customers` va `Inventory Items` yorliqlaridagi ustunlardir. Demak, `Completed` holatidagi buyurtma bo'yicha hali yetkazib berish yoki hisob-faktura qolgan bo'lishi mumkin va uni aynan o'sha yerdan qidirish kerak. Buning sabablari uchun [Nega bunday ishlaydi](/inventory/quantities/#why-it-works-this-way) bo'limiga qarang.

Inventar buyumlari bo'lmagan buyurtma unga bog'langan hisob-fakturalar yig'indisi `Order Amount` ga yetgach `Completed` bo'ladi. Agar buyurtmada inventar buyumlari ham, boshqa qatorlar ham bo'lsa, `Status` faqat inventar buyumlariga qaraydi, shuning uchun `Invoice Status` ni ham tekshiring.

Buyurtma holatlari to'lov haqida hech narsa demaydi: u hisob-fakturada kuzatiladi.

Amalga oshmaydigan buyurtmada `Cancelled` katakchasini belgilang.

### Buyurtmalar va ombor zaxirasi

Inventar buyumlari bo'yicha sotish buyurtmasi ularni zaxiralaydi. Buyumning `Qty reserved` ko'rsatkichi oshadi, `Qty available` (sotuvga bo'sh) esa kamayadi, shunda javondagi tovar allaqachon va'da qilinganini ko'rasiz. Buyurtma bo'yicha hisob-faktura yozganingizda yoki tovarni yetkazib berganingizda zaxira bo'shatiladi va tovar `Qty to deliver` yoki `Qty to invoice` ga o'tadi. [Manager kuzatadigan miqdorlar](/inventory/quantities/) qo'llanmasiga qarang.

### Buyurtmaning bir qismiga hisob-faktura yozish

Buyurtmani hisob-fakturaga ko'chiring va hozircha haq olinmaydigan qatorlarni olib tashlang yoki kamaytiring. Buyurtmada `Partially Invoiced` ko'rinadi. Qolgani uchun keyinroq takrorlang. Har bir hisob-faktura buyurtmaga bog'lanishini saqlab qolishi kerak: bu hisob-fakturadagi `Sales Order` maydoni.

`Invoice Status` qatorlarni emas, summalarni solishtiradi. Bog'langan hisob-fakturalarning yig'indisi kamida `Order Amount` ga yetgach, buyurtma `Invoiced` bo'ladi. Agar oxir-oqibat buyurtmada ko'rsatilganidan kamroq summaga hisob-faktura yozsangiz, masalan, narx o'zgargandan keyin, buyurtmani shunga moslab tahrirlamaguningizcha u `Partially Invoiced` holatida qoladi. Noldan yozilgan va buyurtmaga bog'lanmagan hisob-faktura umuman hisobga olinmaydi.

### Bosqichma-bosqich yetkazib berish

Hozir jo'natayotgan narsangiz uchun buyurtmani yetkazib berish qaydnomasiga ko'chiring. Keyinroq har bir yetkazib berish qaydnomasini hisob-fakturaga ko'chiring yoki oxirida butun buyurtmaga bitta hisob-faktura yozing. Ungacha yetkazib berganingiz mijozning `Qty to invoice` ustunida ko'rinadi.

## Maslahatlar

- Taklif, buyurtma va hisob-fakturalarga alohida raqamlar ketma-ketligini bering. Har bir yorliqda `Form Defaults` ichida `Automatic reference` ni yoqing.
- Qayta ko'rib chiqmoqchi bo'lgan taklif: `Clone` tugmasini bosing, nusxani o'zgartiring va asl nusxada `Cancelled` katakchasini belgilang.
- Takliflar va buyurtmalar takrorlanishi mumkin. [Takroriy operatsiyalar](/customize/recurring-transactions/) qo'llanmasiga qarang.
