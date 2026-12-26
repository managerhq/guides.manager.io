---
title: "Manager kuzatadigan miqdorlar"
navTitle: "Miqdor turlari"
description: "Qo'ldagi miqdor, egalikdagi miqdor, yetkazib beriladigan miqdor, qabul qilib olinadigan miqdor, zaxiralangan miqdor va boshqalar. Har biri nimani anglatadi, uni nima o'zgartiradi va sinab ko'rish uchun simulyator."
sourceHash: "7a78d14c9cc2"
---
Ko'pchilik ombor tizimlari har bir buyum uchun bitta raqam yuritadi: nechta borligini. Manager bir nechta raqam yuritadi, chunki «bizda nechta bor?» degan savolning bittadan ko'p to'g'ri javobi bor.

Aytaylik, kecha mijozga 10 ta stul uchun hisob-faktura yozdingiz, stullar esa hali omboringizda kuryerni kutib turibdi. Sizda nechta stul bor? O'ntasi shu yerda turibdi. Ularning birortasi ham sizniki emas. Manager ikkala faktni ham ko'rsatadi.

## Ikki savol

**Egasi kim?** Egalik **hisob-fakturalar** bilan o'zgaradi. Xarid hisob-fakturasi tovarni sizniki qiladi. Savdo hisob-fakturasi uni mijozniki qiladi. Hisobvaraqlaringiz uchun aynan egalik muhim: balansingizdagi zaxira qiymati sizga tegishli narsalarning qiymatidir.

**U qayerda?** Joylashuv **tovar tushumlari va yetkazib berish qaydnomalari** bilan o'zgaradi. Tovar tushumi tovarni tokchangizga qo'yadi. Yetkazib berish qaydnomasi uni tokchadan oladi. Bu hujjatlarda pul bo'lmaydi va ular hisobvaraqlaringizga hech qachon tegmaydi.

Ikki savol orasidagi farq yana ikkita raqam beradi: sizga tegishli, lekin hali yetib kelmagan tovar va tokchangizda turgan, lekin endi sizniki bo'lmagan tovar.

## Miqdor ustunlari

Ularni ko'rsatish uchun `Inventory Items` yorlig'ida `Edit columns` (ustunlarni tahrirlash, ekranda kirill yozuvida) tugmasini bosing. Manager o'zbek tilida bu ustunlardan uchtasini bir xil nom bilan, «Mavjud miqdor» deb ko'rsatadi. Shuning uchun qo'llanmalarda ulardan keyin qavs ichida qaysi biri ekani yozilgan: qo'ldagi (jismonan sizda turgani), egalikdagi (sizga tegishlisi) yoki sotuvga bo'sh (yangi mijozga hali va'da qilsa bo'ladigani).

| Ustun | Ma'nosi | Qanday hisoblanadi |
|---|---|---|
| `Qty on hand` (qo'ldagi) | Amalda sizning qo'lingizda turgani | Qabul qilingan tovardan yetkazib berilgan tovar ayiriladi |
| `Qty to receive` | Sizga hisob-faktura yozilgan, lekin tovar hali kelmagan | Xarid hisob-fakturalaridan tovar tushumlari ayiriladi |
| `Qty to deliver` | Siz hisob-faktura yozgansiz, lekin tovarni hali topshirmagansiz | Savdo hisob-fakturalaridan yetkazib berish qaydnomalari ayiriladi |
| `Qty owned` (egalikdagi) | Sizga tegishli bo'lgani | `Qty on hand` (qo'ldagi) + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Hali hisob-faktura yozilmagan va yetkazib berilmagan sotish buyurtmalari bo'yicha va'da qilingani | Sotish buyurtmalaridan |
| `Qty available` (sotuvga bo'sh) | Yangi mijozga hali va'da qila oladiganingiz | `Qty on hand` (qo'ldagi) − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Hali hisob-faktura yozilmagan va qabul qilinmagan xarid buyurtmalaridagi miqdor | Xarid buyurtmalaridan |
| `Qty to be available` | Yo'ldagi hamma narsa yetib kelgach sota oladiganingiz | `Qty available` (sotuvga bo'sh) + `Qty to receive` + `Qty on order` |
| `Qty desired` | Saqlab turmoqchi bo'lgan zaxira darajangiz | Buyumda belgilangan qayta buyurtma nuqtasi |
| `Qty to order` | Istalgan darajaga qaytish uchun nechta sotib olish kerakligi | `Qty desired` − `Qty to be available`, agar bu noldan katta bo'lsa |

Eslab qolish kerak bo'lgani:

**Egalikdagi miqdor = Qo'ldagi miqdor + Qabul qilib olinadigan miqdor − Yetkazib beriladigan miqdor**

## Sinab ko'ring

Bitta buyum uchun hujjatlarni qayd eting va raqamlarni kuzating.

Misol eng muhim to'rtta hujjat va to'rtta miqdor bilan boshlanadi. Xarid hisob-fakturasi, tovar tushumi, savdo hisob-fakturasi va yetkazib berish qaydnomasini bosing, so'ng ularni tartibsiz sinab ko'ring: hisob-faktura yozishdan oldin yetkazib bering yoki tovar kelishidan oldin hisob-faktura kiriting.

Bu tushunarli bo'lgach, misolning yuqorisidagi «+ Qo'shish» tugmasi yordamida avval zaxirani bir qadamda harakatlantiradigan hisob-fakturalarni, keyin buyurtmalarni, so'ng qayta buyurtma berishni qo'shing.

<div data-widget="inventory-qty"></div>

## Har bir hujjat nimani o'zgartiradi

`q` qatordagi miqdorni bildiradi. Chiziqcha o'zgarish yo'qligini anglatadi.

| Hujjat | Egalikda | Qo'lda | Qabul qilinadi | Yetkazib beriladi | Zaxiralangan | Buyurtmada |
|---|---|---|---|---|---|---|
| Xarid buyurtmasi | – | – | – | – | – | +q |
| Xarid hisob-fakturasi | +q | – | +q | – | – | −q, buyurtmaga bog'langan bo'lsa |
| `Also acts as goods receipt` belgilangan xarid hisob-fakturasi | +q | +q | – | – | – | −q, bog'langan bo'lsa |
| Tovar tushumi | – | +q | −q | – | – | −q, bog'langan va hali hisob-faktura yozilmagan bo'lsa |
| Debet eslatmasi (ta'minotchiga qaytarish) | −q | – | −q | – | – | – |
| `Also acts as goods receipt` belgilangan debet eslatmasi | −q | −q | – | – | – | – |
| Sotish buyurtmasi | – | – | – | – | +q | – |
| Savdo hisob-fakturasi | −q | – | – | +q | −q, buyurtmaga bog'langan bo'lsa | – |
| `Also acts as delivery note` belgilangan savdo hisob-fakturasi | −q | −q | – | – | −q, bog'langan bo'lsa | – |
| Yetkazib berish qaydnomasi | – | −q | – | −q | −q, bog'langan va hali hisob-faktura yozilmagan bo'lsa | – |
| Kredit eslatmasi (mijozdan qaytarish) | +q | – | – | −q | – | – |
| `Also acts as delivery note` belgilangan kredit eslatmasi | +q | +q | – | – | – | – |
| Qatorida buyum ko'rsatilgan kirim kvitansiyasi (naqd savdo) | −q | −q | – | – | – | – |
| Buyum ko'rsatilgan to'lov yoki xarajat da'vosi (naqd xarid) | +q | +q | – | – | – | – |
| Inventarni hisobdan chiqarish | −q | −q | – | – | – | – |
| Zaxirani ko'chirish | – | Bir joyda −q, boshqasida +q | – | – | – | – |
| Ishlab chiqarish buyurtmasi | Tayyor buyum +, materiallar − | Xuddi shunday | – | – | – | – |

Naqd savdo va naqd xaridlar tovarni darhol harakatlantiradi: mijoz tovarni o'zi olib chiqib ketganda «yetkazib beriladi» bosqichi bo'lmaydi.

### Buyurtmalar qanday yopiladi

Buyurtma qatori hisob-faktura yozilishi **yoki** yetkazib berilishi bilan, qaysi biri oldin sodir bo'lsa, zaxiralangan yoki buyurtmadagi miqdor sifatida hisoblanmay qo'yadi. Shundan boshlab miqdor `Qty to deliver` yoki `Qty to receive` ustunida kuzatiladi yoki shunchaki yo'qoladi.

Bu ishlashi uchun hisob-faktura yoki yetkazib berish qaydnomasi buyurtmaga bog'langan bo'lishi kerak. Uni buyurtmadan `Copy to` orqali yaratsangiz yoki uning shaklida buyurtmani tanlasangiz, u bog'langan bo'ladi.

## Hammasini hal qiladigan katakcha

Savdo hisob-fakturasida: `Also acts as delivery note`.
Xarid hisob-fakturasida: `Also acts as goods receipt`.

| | Katakcha belgilangan | Katakcha belgilanmagan |
|---|---|---|
| Savdo hisob-fakturasi | Tovar `Qty on hand` (qo'ldagi) ustunidan hozirning o'zida chiqadi | Tovar qo'lingizda qoladi va yetkazib berish qaydnomasini kiritmaguningizcha `Qty to deliver` ustunida ko'rinadi |
| Xarid hisob-fakturasi | Tovar `Qty on hand` (qo'ldagi) ustuniga hozirning o'zida qo'shiladi | Tovar tushumini kiritmaguningizcha tovar `Qty to receive` ustunida ko'rinadi |

Bu biznes yoki buyum uchun sozlama emas, har bir hujjatdagi tanlovdir. Manager `Delivery Notes` yoki `Goods Receipts` yorliqlari yoqilgan-yoqilmaganiga qaramaydi.

::: warning Inventardagi eng ko'p uchraydigan xato
Agar katakchani hech qachon belgilamasangiz va yetkazib berish qaydnomalarini ham, tovar tushumlarini ham hech qachon kiritmasangiz, `Qty on hand` (qo'ldagi) boshlang'ich holatida qolaveradi, `Qty to deliver` va `Qty to receive` esa cheksiz o'sib boradi. `Qty owned` (egalikdagi) baribir to'g'ri bo'ladi.

Qaysi usulda ishlashingizni hal qiling, so'ng uni `Form Defaults` bo'limida belgilang:

- **Tovar hisob-faktura bilan birga harakatlanadi:** savdo hisob-fakturalari va xarid hisob-fakturalari uchun `Form Defaults` bo'limida ikkala katakchani ham belgilang.
- **Tovar alohida harakatlanadi:** katakchalarni belgilanmagan holda qoldiring va `Delivery Notes` hamda `Goods Receipts` yorliqlaridan foydalaning.
:::

## Batafsil misol

Siz stul sotasiz. Zaxirada hech narsa yo'q.

| Qadam | Hujjat | Qo'lda | Qabul qilinadi | Yetkazib beriladi | Egalikda | Zaxiralangan | Buyurtmada |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | 20 talik xarid buyurtmasi | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Buyurtmaga bog'langan 20 talik xarid hisob-fakturasi | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | 20 talik tovar tushumi | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | 8 talik sotish buyurtmasi | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Buyurtmaga bog'langan 8 talik savdo hisob-fakturasi | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | 8 talik yetkazib berish qaydnomasi | 12 | 0 | 0 | 12 | 0 | 0 |

4-qadamdan keyin `Qty available` (sotuvga bo'sh) 12 ga teng: yigirmatasi tokchada, sakkiztasi va'da qilingan. 5-qadamdan keyin u hali ham 12: yigirmatasi tokchada, sakkiztasi mijozga tegishli.

## Tafsilotlarga o'tish

Har bir miqdor havoladir.

| Bosing | Nimani ko'rasiz |
|---|---|
| `Qty on hand` (qo'ldagi) | Har bir ombor joyidagi miqdor, so'ng operatsiyalar |
| `Qty owned` (egalikdagi) | Buyum bo'yicha har bir operatsiya, o'sib boruvchi jami bilan |
| `Qty to deliver` | Qaysi mijozlar kutayotgani |
| `Qty to receive` | Qaysi ta'minotchilar hali yetkazib bermagani |
| `Qty reserved` | Sotish buyurtmalari |
| `Qty on order` | Xarid buyurtmalari |

## Qayta buyurtma berish

Buyumda `Reorder point` katakchasini belgilang va `Qty desired` maydonini kiriting. Ro'yxatga `Qty to order` ustunini qo'shing. Shu ustun bo'yicha saralang, shunda yo'ldagi zaxira ham, allaqachon va'da qilingan zaxira ham hisobga olingan xarid ro'yxati tayyor bo'ladi.

## Qo'ldagi miqdor manfiy bo'lsa

Manager `Qty on hand` (qo'ldagi) noldan pastga tushishiga yo'l qo'yadi va uni qizil rangda ko'rsatadi. Bu siz kiritgan ma'lumotlarga ko'ra kelganidan ko'proq tovar chiqib ketganini bildiradi. Odatdagi sabablar: kiritilmagan tovar tushumi, savdodan keyin kiritilgan xarid yoki `Also acts as goods receipt` belgilanmagan xarid hisob-fakturasi. [Inventar muammolari](/inventory/troubleshooting/) qo'llanmasiga qarang.
