---
title: "Manager kuzatadigan miqdorlar"
navTitle: "Miqdor turlari"
description: "Qo'ldagi miqdor, egalikdagi miqdor, yetkazib beriladigan miqdor, faktura uchun miqdor, qabul qilib olinadigan miqdor, zaxiralangan miqdor va boshqalar. Har biri nimani anglatadi, uni nima o'zgartiradi va sinab ko'rish uchun simulyator."
sourceHash: "41f0388ef16c"
---
Ko'pchilik ombor tizimlari har bir buyum uchun bitta raqam yuritadi: nechta borligini. Manager bir nechta raqam yuritadi, chunki «bizda nechta bor?» degan savolning bittadan ko'p to'g'ri javobi bor.

Aytaylik, kecha mijozga 10 ta stul uchun hisob-faktura yozdingiz, stullar esa hali omboringizda kuryerni kutib turibdi. Sizda nechta stul bor? O'ntasi shu yerda turibdi. Ularning birortasi ham sizniki emas. Manager ikkala faktni ham ko'rsatadi.

## Ikki savol

**Egasi kim?** Egalik **hisob-fakturalar** bilan o'zgaradi. Xarid hisob-fakturasi tovarni sizniki qiladi. Savdo hisob-fakturasi uni mijozniki qiladi. Hisobvaraqlaringiz uchun aynan egalik muhim: balansingizdagi zaxira qiymati sizga tegishli narsalarning qiymatidir.

**U qayerda?** Joylashuv **tovar tushumlari va yetkazib berish qaydnomalari** bilan o'zgaradi. Tovar tushumi tovarni tokchangizga qo'yadi. Yetkazib berish qaydnomasi uni tokchadan oladi. Bu hujjatlarda pul bo'lmaydi va ular hisobvaraqlaringizga hech qachon tegmaydi.

Ikki savol orasidagi farq yana ikkita raqam beradi: sizga tegishli, lekin hali yetib kelmagan tovar va tokchangizda turgan, lekin endi sizniki bo'lmagan tovar.

Farq teskari tomonga ham bo'lishi mumkin, ya'ni tovar hisob-fakturadan oldin harakatlanganda: tokchangizda turgan, lekin hali sizniki bo'lmagan tovar va chiqib ketgan, lekin hali sizniki bo'lgan tovar. Bu yana ikkita raqam beradi.

## Miqdor ustunlari

Ularni ko'rsatish uchun `Inventory Items` yorlig'ida `Edit columns` (ustunlarni tahrirlash, ekranda kirill yozuvida) tugmasini bosing. Manager o'zbek tilida bu ustunlardan uchtasini bir xil nom bilan, «Mavjud miqdor» deb ko'rsatadi. Shuning uchun qo'llanmalarda ulardan keyin qavs ichida qaysi biri ekani yozilgan: qo'ldagi (jismonan sizda turgani), egalikdagi (sizga tegishlisi) yoki sotuvga bo'sh (yangi mijozga hali va'da qilsa bo'ladigani).

| Ustun | Ma'nosi | Qanday hisoblanadi |
|---|---|---|
| `Qty on hand` (qo'ldagi) | Amalda sizning qo'lingizda turgani | Qabul qilingan tovardan yetkazib berilgan tovar ayiriladi |
| `Qty to receive` | Sizga hisob-faktura yozilgan, lekin tovar hali kelmagan | Xarid hisob-fakturalaridan tovar tushumlari ayiriladi |
| `Qty awaiting invoice` | Tovar kelgan, lekin ta'minotchi sizga hali hisob-faktura yozmagan | Tovar tushumlaridan xarid hisob-fakturalari ayiriladi |
| `Qty to deliver` | Siz hisob-faktura yozgansiz, lekin tovarni hali topshirmagansiz | Savdo hisob-fakturalaridan yetkazib berish qaydnomalari ayiriladi |
| `Qty to invoice` | Siz tovarni topshirgansiz, lekin hali hisob-faktura yozmagansiz | Yetkazib berish qaydnomalaridan savdo hisob-fakturalari ayiriladi |
| `Qty owned` (egalikdagi) | Sizga tegishli bo'lgani | `Qty on hand` (qo'ldagi) + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Hali hisob-faktura yozilmagan va yetkazib berilmagan sotish buyurtmalari bo'yicha va'da qilingani | Sotish buyurtmalaridan |
| `Qty available` (sotuvga bo'sh) | Yangi mijozga hali va'da qila oladiganingiz | `Qty on hand` (qo'ldagi) − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Hali hisob-faktura yozilmagan va qabul qilinmagan xarid buyurtmalaridagi miqdor | Xarid buyurtmalaridan |
| `Qty to be available` | Yo'ldagi hamma narsa yetib kelgach sota oladiganingiz | `Qty available` (sotuvga bo'sh) + `Qty to receive` + `Qty on order` |
| `Qty desired` | Saqlab turmoqchi bo'lgan zaxira darajangiz | Buyumda belgilangan qayta buyurtma nuqtasi |
| `Qty to order` | Istalgan darajaga qaytish uchun nechta sotib olish kerakligi | `Qty desired` − `Qty to be available`, agar bu noldan katta bo'lsa |

`Qty to deliver` va `Qty to invoice` har bir mijoz bo'yicha yuritiladigan bitta qoldiqning ikki tomonidir: savdo hisob-fakturalaridan yetkazib berish qaydnomalari ayiriladi. Mijozga yetkazib berganingizdan ko'proq hisob-faktura yozilgan bo'lsa, farq `Qty to deliver` bo'ladi. Hisob-faktura yozganingizdan ko'proq yetkazib bergan bo'lsangiz, u `Qty to invoice` bo'ladi. Bitta mijozda bir buyum bo'yicha ikkalasi bir vaqtda bo'lmaydi.

`Qty to receive` va `Qty awaiting invoice` har bir ta'minotchi bo'yicha xuddi shunday ishlaydi.

Qoldiq har bir mijoz va har bir ta'minotchi bo'yicha alohida yuritilgani uchun biri boshqasini qoplamaydi. Agar bir mijozga 10 ta stul yetkazib berishingiz kerak bo'lsa va boshqasiga hisob-faktura yozmasdan 4 ta stul yetkazib bergan bo'lsangiz, buyumda `Qty to deliver` 10, `Qty to invoice` esa 4 ko'rinadi.

Hisob-faktura doim birinchi keladigan holat uchun eslab qolish kerak bo'lgani:

**Egalikdagi miqdor = Qo'ldagi miqdor + Qabul qilib olinadigan miqdor − Yetkazib beriladigan miqdor**

To'liq ko'rinishi, tovar hisob-fakturadan oldin ham harakatlanadigan holat uchun:

**Egalikdagi miqdor = Qo'ldagi miqdor + Qabul qilib olinadigan miqdor − Faktura kutilayotgan miqdor − Yetkazib beriladigan miqdor + Faktura uchun miqdor**

## Sinab ko'ring

Bitta buyum uchun hujjatlarni qayd eting va raqamlarni kuzating.

Misol eng muhim to'rtta hujjat va to'rtta miqdor bilan boshlanadi. Xarid hisob-fakturasi, tovar tushumi, savdo hisob-fakturasi va yetkazib berish qaydnomasini bosing, so'ng ularni tartibsiz sinab ko'ring: hisob-faktura yozishdan oldin yetkazib bering yoki ta'minotchi sizga hisob-faktura yozishidan oldin tovarni qabul qiling. `Qty to invoice` va `Qty awaiting invoice` misolda birinchi marta kerak bo'lganda paydo bo'ladi.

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

### Tovar hisob-fakturadan oldin harakatlanganda

Yuqoridagi jadval hisob-faktura birinchi keladi deb faraz qiladi. Tovar birinchi harakatlansa, juftlikdagi ikkinchi miqdor o'zgaradi:

| Hujjat | Nima o'zgaradi |
|---|---|
| Hali hisob-faktura yozilmagan tovar uchun yetkazib berish qaydnomasi | `Qty to invoice` +q, `Qty to deliver` esa o'zgarmaydi |
| Allaqachon yetkazib berilgan tovar uchun savdo hisob-fakturasi | `Qty to invoice` −q, `Qty to deliver` esa o'zgarmaydi |
| Hali hisob-faktura yozilmagan tovar uchun tovar tushumi | `Qty awaiting invoice` +q, `Qty to receive` esa o'zgarmaydi |
| Allaqachon qabul qilingan tovar uchun xarid hisob-fakturasi | `Qty awaiting invoice` −q, `Qty to receive` esa o'zgarmaydi |

Egalikdagi va qo'ldagi miqdorlar yuqoridagi jadvaldagidek o'zgaradi.

Manager hisob-fakturalar bilan tovar harakatlarini hujjatma-hujjat emas, mijoz va buyum yoki ta'minotchi va buyum bo'yicha solishtiradi. Savdo hisob-fakturasida yetkazib berish qaydnomasi ko'rsatilishi shart emas, ularning hech biri sotish buyurtmasiga bog'lanishi ham shart emas.

Bitta hujjat ikkalasini ham qisman bajarishi mumkin. Agar mijozga hali sizda turgan 6 ta stul uchun hisob-faktura yozilgan bo'lsa va siz 10 ta yetkazib bersangiz, `Qty to deliver` 6 taga kamayadi, `Qty to invoice` esa 4 taga oshadi.

### Buyurtmalar qanday yopiladi

Buyurtma qatori hisob-faktura yozilishi **yoki** yetkazib berilishi bilan, qaysi biri oldin sodir bo'lsa, zaxiralangan yoki buyurtmadagi miqdor sifatida hisoblanmay qo'yadi. Shundan boshlab miqdor buyurtma bo'yicha emas, mijoz yoki ta'minotchi bo'yicha kuzatiladi yoki shunchaki yo'qoladi:

| Avval nima sodir bo'ldi | Miqdor qayerga o'tadi |
|---|---|
| Savdo hisob-fakturasi | `Qty to deliver`, yetkazib bermaguningizcha |
| Yetkazib berish qaydnomasi | `Qty to invoice`, hisob-faktura yozmaguningizcha |
| Xarid hisob-fakturasi | `Qty to receive`, tovar kelmaguncha |
| Tovar tushumi | `Qty awaiting invoice`, ta'minotchi sizga hisob-faktura yozmaguncha |

Shuning uchun buyurtmani yopishga ikkisidan biri yetarli. Qaysi yarmi hali oldinda bo'lmasin, uni eslatib turadigan miqdor bor.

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

Xuddi shu savdo, lekin tovar birinchi chiqib ketadi. 1–4-qadamlar yuqoridagidek.

| Qadam | Hujjat | Qo'lda | Yetkazib beriladi | Faktura yoziladi | Egalikda | Zaxiralangan |
|---|---|--:|--:|--:|--:|--:|
| 4 | 8 talik sotish buyurtmasi | 20 | 0 | 0 | 20 | 8 |
| 5 | Buyurtmaga bog'langan 8 talik yetkazib berish qaydnomasi | 12 | 0 | 8 | 20 | 0 |
| 6 | 8 talik savdo hisob-fakturasi | 12 | 0 | 0 | 12 | 0 |

5-qadamdan keyin stullar chiqib ketgan, buyurtma endi hech narsani zaxiralamaydi, siz esa hali ham 20 tasiga egasiz: `Qty to invoice` ustunidagi sakkiztasi hisob-faktura yozmaguningizcha sizniki.

## Tafsilotlarga o'tish

Har bir miqdor havoladir.

| Bosing | Nimani ko'rasiz |
|---|---|
| `Qty on hand` (qo'ldagi) | Har bir ombor joyidagi miqdor, so'ng operatsiyalar |
| `Qty owned` (egalikdagi) | Buyum bo'yicha har bir operatsiya, o'sib boruvchi jami bilan |
| `Qty to deliver` | Qaysi mijozlar kutayotgani |
| `Qty to invoice` | Qaysi mijozlarda siz hali hisob-faktura yozmagan tovar borligi |
| `Qty to receive` | Qaysi ta'minotchilar hali yetkazib bermagani |
| `Qty awaiting invoice` | Qaysi ta'minotchilar sizga hali hisob-faktura yozmagani |
| `Qty reserved` | Sotish buyurtmalari |
| `Qty on order` | Xarid buyurtmalari |

## Qayta buyurtma berish

Buyumda `Reorder point` katakchasini belgilang va `Qty desired` maydonini kiriting. Ro'yxatga `Qty to order` ustunini qo'shing. Shu ustun bo'yicha saralang, shunda yo'ldagi zaxira ham, allaqachon va'da qilingan zaxira ham hisobga olingan xarid ro'yxati tayyor bo'ladi.

## Nega bunday ishlaydi

Manager hisob yuritishidagi uchta tanlovning sababini bilib qo'ygan ma'qul.

### Buyurtmaga ikkisidan faqat biri kerak

Buyurtma hisob-faktura ham yozilmaguncha, tovar ham yetkazib berilmaguncha ochiq turishi kerakdek tuyulishi mumkin. Manager uni ikkisidan birinchisidan keyin qo'yib yuboradi. Sabablari:

- **Hamma ham ikkala hujjatdan foydalanmaydi.** Agar `Also acts as delivery note` ni belgilasangiz yoki yetkazib berishni umuman kuzatmasangiz, ikkalasini kutadigan qoida har bir buyurtmani abadiy ochiq qoldirgan bo'lardi.
- **Buyurtmaga faqat bitta hujjat bog'lanishi kerak.** Ikkinchi yarmi mijoz va buyum bo'yicha topiladi, shuning uchun unda hech kim buyurtmani tanlamagan bo'lsa ham u hisobga olinadi.
- **Hech narsa yo'qolmaydi.** Hali oldinda turgan yarmi unutilmaydi, u ko'chiriladi: savdoda `Qty to deliver` yoki `Qty to invoice` ga, xaridda `Qty to receive` yoki `Qty awaiting invoice` ga. Bu raqamlar ikkinchi hujjat kiritilmaguncha turadi.

Demak, buyurtma bitta savolga javob beradi: unda hali hech kim hech narsa qilmagan narsa bormi? Mijozga hali nima berishingiz kerakligi yoki mijoz sizga hali nima berishi kerakligi mijoz haqidagi savoldir va Manager unga aynan o'sha yerda javob beradi.

### Hisob-fakturalar va yetkazib berishlar birma-bir emas, buyum bo'yicha solishtiriladi

Bir xil turdagi o'nta stul bir-birining o'rnini bosadi. Agar mijozga 10 tasini uch qatnovda yetkazib bergan bo'lsangiz va oy oxirida ularga bitta hisob-faktura yozsangiz, hisob-fakturaning qaysi qatori qaysi qatnovga to'g'ri kelishi ahamiyatsiz: 10 ta yetkazib berilgan va 10 taga hisob-faktura yozilgan bo'lsa, hech narsa ochiq qolmaydi.

Shuning uchun savdo hisob-fakturasida uning yetkazib berish qaydnomalari ko'rsatilishi shart emas, ko'plab kichik yetkazib berishlar uchun yalpi hisob-faktura yozish ham qo'shimcha qadamlarsiz ishlaydi.

### Har bir mijoz va har bir ta'minotchi alohida hisoblanadi

Bir mijozga yetkazib berishingiz kerak bo'lgan tovar boshqa birovga yetkazib bergan tovaringiz bilan qoplanmaydi. Agar ikkalasi qo'shib yuborilsa, bir mijozga hali berilishi kerak bo'lgan 10 ta stul va boshqasiga hisob-fakturasiz yetkazib berilgan 10 ta stul qilinadigan ish yo'qdek ko'rinar edi, holbuki qilinadigan ish ikkita. Ta'minotchilar uchun ham xuddi shunday.

## Qo'ldagi miqdor manfiy bo'lsa

Manager `Qty on hand` (qo'ldagi) noldan pastga tushishiga yo'l qo'yadi va uni qizil rangda ko'rsatadi. Bu siz kiritgan ma'lumotlarga ko'ra kelganidan ko'proq tovar chiqib ketganini bildiradi. Odatdagi sabablar: kiritilmagan tovar tushumi, savdodan keyin kiritilgan xarid yoki `Also acts as goods receipt` belgilanmagan xarid hisob-fakturasi. [Inventar muammolari](/inventory/troubleshooting/) qo'llanmasiga qarang.
