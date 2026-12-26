---
title: "Ro'yxatlar va ommaviy amallar"
description: "Ustunlarni tanlang, yangi yozuvlar uchun standart qiymatlarni belgilang, elektron jadvalga eksport qiling va bir yo'la ko'plab yozuvlarni yarating, o'zgartiring yoki o'chiring."
sourceHash: "38eaa623057d"
---
Har bir ro'yxatning pastki o'ng burchagidagi to'rtta kichik tugma katta ish bajaradi: `Edit columns` (ustunlarni tahrirlash, ekranda kirill yozuvida), `Form Defaults`, `Batch Operations` va `Copy to clipboard`.

## Ustunlarni tahrirlash

Har bir ro'yxat dastlab ko'rsatganidan ancha ko'p ustunni ko'rsata oladi.

1. `Edit columns` tugmasini bosing.
2. Ko'rsatiladigan ustunlarni belgilang. Tartibini o'zgartirish uchun ularni sudrab o'tkazing.
3. `Update` tugmasini bosing.

Maxsus maydonlar ham ustun sifatida taklif etiladi. Har bir yozuv oxirgi marta qachon o'zgartirilganini ko'rsatadigan `Timestamp` ustuni ham bor.

Tanlovingiz shu yorliq uchun saqlanadi.

## Izlash

`Search` maydoni siz yozgan matn uchramaydigan qatorlarni yashiradi. U ko'rsatilgan har bir ustunning matnidan izlaydi: nomlar, hujjat raqamlari, izohlar, summalar. Ro'yxat ostidagi qator nechta qator yashirilganini aytadi va izlashni tozalash havolasini beradi.

Mos kelish qoidalari:

- Natijani toraytirish uchun bir nechta so'z yozing. Qatorda ularning hammasi bo'lishi kerak, tartibi ahamiyatsiz: «bob ware» ham, «ware bob» ham «Bob's Hardware»ni topadi.
- So'zlarning qismlari ham mos keladi, katta-kichik harflarning farqi yo'q.
- Sonlar va sanalar matn sifatida solishtiriladi. «55» 55-sonli hisob-fakturani ham, 1,550.00 qoldiqni ham topadi.
- Qo'shtirnoqlarning maxsus ma'nosi yo'q. Ularni yozmang.
- Faqat siz turgan sahifa emas, butun ro'yxat bo'yicha izlanadi.
- Faqat ko'rsatilgan ustunlardan izlanadi. Boshqa narsa bo'yicha izlash uchun avval uning ustunini `Edit columns` orqali qo'shing.
- Pastdagi ustun jamlari topilgan qatorlarning jamiga o'zgaradi.

::: example
Mijoz 2015-yil boshida sotib olgan narsasi haqida so'rayapti. `Sales Invoices` yorlig'ida uning nomini va «2015»ni birga izlang, shunda faqat o'sha hisob-fakturalar ko'rinadi.
:::

## Saralash

Ro'yxatni biror ustun bo'yicha saralash uchun shu ustun sarlavhasini bosing. Tartibni teskari qilish uchun yana bir marta bosing.

Saralash va izlash birga ishlaydi: avval saralab, keyin izlang yoki aksincha, ikkalasi ham kuchda qoladi. `Copy to clipboard` va ommaviy amallar ro'yxatni siz toraytirgan holida ishlatadi.

## Yozuvlarni birma-bir ko'rib chiqish

Ro'yxatdagi yozuvni `View` tugmasi bilan ochganingizda, ko'rish ekranining yuqori o'ng burchagidagi strelkalar ro'yxatga qaytmasdan turib shu ro'yxatning birinchi, oldingi, keyingi va oxirgi yozuviga o'tkazadi. Strelkalar orasida qayerda turganingiz ko'rinadi, masalan, 5 / 51.

Strelkalar ro'yxatni siz undan chiqqan paytdagi holida, izlash va saralash tartibingiz bilan birga kuzatib boradi. `Sales Invoices` yorlig'ida mijozni izlang, birinchi hisob-fakturani oching va faqat shu mijozning hisob-fakturalarini birma-bir ko'rib chiqing.

Aniqroq filtrlar uchun [kengaytirilgan so'rov](/reports/custom-reports/)dan foydalaning.

## Format standartlari

`Form Defaults` tugmasi shu yorliqdagi yangi yozuv qanday qiymatlar bilan boshlanishini belgilaydi. Uni bosing, shaklni yangi yozuv qanday ko'rinishi kerak bo'lsa, shunday to'ldiring va `Update` tugmasini bosing. `Reset` tugmasi standart qiymatlarni tozalaydi.

Eng foydali standart qiymatlar:

| Yorliq | Standart qiymat |
|---|---|
| `Sales Invoices` | `Automatic reference` belgilangan; odatdagi `Due date` shartlaringiz; to'lov rekvizitlari yozilgan pastki kolontitul; yetkazib berish qaydnomalaridan foydalanmasangiz, `Also acts as delivery note` |
| `Purchase Invoices` | Tovar tushumlaridan foydalanmasangiz, `Also acts as goods receipt` |
| `Sales Quotes` | `Automatic reference`; `Valid for` maydonidagi kunlar soni |
| `Receipts`, `Payments` | Asosiy bank hisobvarag'ingiz |
| Har qanday hujjat | `Custom theme`; maxsus maydonlarning qiymatlari |

Standart qiymatlar faqat yangi yozuvlarga ta'sir qiladi. Mavjud yozuvlarni o'zgartirish uchun `Batch Update` amalidan foydalaning.

Bilib qo'yish kerak bo'lgan jihatlar:

- `Form Defaults` tugmasi hujjatlardan tashqari yozuvlar ro'yxatlarida ham bor: `Customers`, `Suppliers`, `Inventory Items` va hokazo.
- Sanani standart qiymat qilib bo'lmaydi. Yangi yozuvlar bugungi sana bilan boshlanadi.
- `Clone` va `Copy to` asl hujjatning mazmunini ko'chiradi va bu mazmun standart qiymatlar o'rnini egallaydi.

### Hujjat raqamlari

Hujjatdagi `Reference` maydoniga istalgan matnni yozish mumkin: o'z raqamingiz, chek raqami, ta'minotchining hisob-faktura raqami. Buning o'rniga `Automatic reference` belgisini qo'ysangiz, `Create` tugmasini bosganingizda raqamni Manager o'zi to'ldiradi.

Avtomatik raqam shu turdagi hujjatlarda ishlatilgan eng katta raqamdan bittaga katta bo'ladi. Eng kattasini topish uchun Manager mavjud har bir raqamdagi faqat raqam belgilariga qaraydi, harflar va tinish belgilarini hisobga olmaydi.

::: warning Prefikslar va avtomatik raqamlar bir-biriga to'g'ri kelmaydi
Agar oxirgi hisob-fakturangiz «INV2018-45» deb qo'lda kiritilgan bo'lsa, Manager uni 201845 deb o'qiydi va keyingi avtomatik raqam 201846 bo'ladi. Avtomatik raqamlanadigan har qanday turdagi hujjatda oddiy raqamlardan foydalaning.
:::

Har bir hujjat turining o'z ketma-ketligi bor. Savdo hisob-fakturalarini avtomatik raqamlab, xarid hisob-fakturalariga ta'minotchilarning o'z raqamlarini qo'lda yozaverishingiz mumkin.

Ketma-ketlikni muayyan raqamdan boshlash uchun birinchi hujjatga shu raqamni yozing, ikkinchisidan boshlab esa `Automatic reference` belgisini qo'ying.

## Vaqtincha xotiraga nusxa olish

`Copy to clipboard` tugmasi ro'yxatni ko'rsatilgan holida, ustunlaringiz, izlash va saralash bilan birga nusxalaydi, shunda uni elektron jadvalga qo'yishingiz mumkin. Manager'dan eksport qilish usuli shu. U har bir ro'yxatda va har bir hisobotda ishlaydi.

## Ommaviy amallar

`Batch Operations` ochiluvchi ro'yxati quyidagilarni taklif etadi:

| Amal | Vazifasi |
|---|---|
| `Batch Create` | Elektron jadval qatorlaridan ko'plab yozuvlar yaratadi |
| `Batch Update` | Elektron jadval qatorlari asosida ko'plab mavjud yozuvlarni o'zgartiradi |
| `Batch Recode` | Ko'plab yozuvlarda bitta maydonga bir xil qiymat beradi. Kirim kvitansiyasi va to'lov qatorlarini boshqa hisobvaraqqa ko'chirish haqida [Kirim kvitansiyalari va to'lovlar](/banking/receipts-and-payments/) bo'limidagi `Find & recode` amaliga qarang |
| `Batch Delete` | Siz belgilagan yozuvlarni o'chiradi |
| `Batch View` | Chop etish uchun ko'plab hujjatlarni bitta sahifada ko'rsatadi |

::: warning Avval zaxira nusxa oling
Ommaviy amallar bir yo'la ko'p narsani o'zgartiradi va hammasini birdaniga bekor qilish imkoni yo'q. Katta ommaviy amaldan oldin [zaxira nusxa](/admin/backup/) oling.
:::

### To'plam holda yaratish

Undan mijozlarni, ta'minotchilarni, inventar buyumlarini, boshlang'ich hisob-fakturalarni yoki elektron jadvalingizdagi boshqa har qanday ma'lumotni import qilish uchun foydalaning.

1. Yorliqda `Batch Operations` → `Batch Create` amalini tanlang.
2. `Copy to clipboard` tugmasini bosing. Bu Manager kutayotgan **ustun sarlavhalarini** nusxalaydi.
3. Elektron jadvalga qo'ying. Har bir maydon uchun bittadan sarlavha hosil bo'ladi.
4. Har bir yozuv uchun bitta qator to'ldiring. Kerak bo'lmagan ustunlarni bo'sh qoldiring.
5. Sarlavhalar va qatorlaringizni belgilab, nusxalang va Manager'dagi maydonga qo'ying.
6. `Next` tugmasini bosing. Manager nimani tushunganini ko'rsatadi.
7. Tekshiring, so'ng `Batch Create` tugmasini bosing.

Maslahatlar:

- Ustun boshqa yozuvga ishora qilsa, masalan, hisob-fakturadagi mijozga, o'sha yozuvning **nomi yoki kodini** yozishingiz mumkin.
- Ustun nimani kutayotganiga ishonchingiz komil emasmi? Bitta yozuvni hamma maydonini to'ldirib qo'lda yarating, so'ng `Batch Update` amalini ochib, uni nusxalab oling. Shu qator sizga namuna bo'ladi.
- Sarlavhalar qatorini Manager qanday bergan bo'lsa, aynan shunday qoldiring.
- Avval uchta qator bilan sinab ko'ring.
- Sanalar va sonlar `Settings` yorlig'i → `Date & Number Format` ostida belgilangan formatda bo'lishi kerak.

### To'plam holatda yangilash

Xuddi shu aylanma yo'l, faqat mavjud ma'lumotlardan boshlanadi.

1. `Batch Update` amalini tanlang. Faqat ayrim yozuvlar kerak bo'lsa, avval ro'yxatni `Search` maydoni yoki kengaytirilgan so'rov bilan toraytiring.
2. `Copy to clipboard` tugmasi yozuvlarni barcha maydonlari bilan, jumladan, har bir yozuvni aniqlaydigan kalit ustuni bilan nusxalaydi.
3. Elektron jadvalga qo'ying va keraklisini o'zgartiring. **Kalit ustunini o'zgartirmang va o'chirmang**, qolgan barcha ustunlarni ham, hatto o'zgartirmayotganlaringizni ham saqlab qoling. O'zgartirishni istamagan qatorlaringizni o'chirishingiz mumkin.
4. Hammasini nusxalab qaytaring, `Next` tugmasini bosing, ko'rib chiqing, so'ng `Batch Update` tugmasini bosing.

Odatdagi qo'llanishlari: barcha buyumlar uchun yangi sotish narxlari; ko'plab mijozlar uchun nazorat hisobvarag'i; o'tgan barcha hisob-fakturalarda `Also acts as delivery note` belgisini qo'yish.

`Batch Update` amali yozuv qo'sha olmaydi, chunki yangi qatorning kaliti yo'q. Buning uchun `Batch Create` amalidan foydalaning.

### Paketli qayta kodlash

Siz tanlagan har bir yozuvda bitta maydonga bitta qiymat beradi. Odatdagi qo'llanishi: ikkita hisobvaraqni birlashtirayotganda operatsiyalarni bir hisobvaraqdan boshqasiga ko'chirish.

### To'plam holda o'chirish

Yozuvlarni belgilang va tasdiqlang. [Yopilish sanasi](/accountants/lock-date/) bilan himoyalangan yozuvlarni hamda boshqa yozuvlar bog'liq bo'lgan yozuvlarni o'chirib bo'lmaydi.

Odatdagi qo'llanishlari: ikki marta yoki noto'g'ri hisobvaraqqa import qilingan bank ko'chirmasini olib tashlash hamda namunaviy yozuvlarni tozalash. Avval `Search` maydonidan foydalaning, shunda ro'yxatda faqat o'chirmoqchi bo'lgan qatorlaringiz qoladi.

### Batch ko'rish

Tanlangan hujjatlarni bitta sahifada ketma-ket ko'rsatadi. Hammasini chop etish uchun sahifani chop eting: bir oylik hisob-fakturalar, bir ish haqi davrining ish haqi varaqalari, kunlik yetkazib berish qaydnomalari. Hammasini bitta PDF qilib olish uchun chop etishda kompyuteringizdagi «PDF sifatida saqlash» printerini tanlang.

::: example
Mijoz to'lamay qo'ydi. `Sales Invoices` yorlig'ida uning nomini izlang, `Batch View` amalini tanlang, muddati o'tgan hisob-fakturalarni belgilang va eslatmangizga qo'shib yuborish uchun nusxalarning bir to'plamini chop eting.
:::

## «Nusxa» va «Nushasi kimga»

Hujjatning ko'rish ekranida:

- `Clone` tugmasi xuddi shu turdagi, mazmuni bir xil yangi hujjatni boshlaydi.
- `Copy to` tugmasi shu hujjat asosida boshqa turdagi hujjatni boshlaydi: taklifdan buyurtma, buyurtmadan hisob-faktura, hisob-fakturadan kredit eslatmasi, hisob-fakturadan kirim kvitansiyasi, har qanday hujjatdan takroriy operatsiya.

`Create` tugmasini bosmaguningizcha ularning hech biri hech narsani saqlamaydi, shuning uchun avval yangi hujjatni o'zgartirishingiz mumkin.

Nusxa hujjat raqamidan boshqa hamma narsani ko'chiradi. Raqam bo'sh holda boshlanadi yoki shakl standartingiz shunday bo'lsa, `Automatic reference` belgilangan holda boshlanadi, shuning uchun nusxa hech qachon asl hujjatning raqamini takrorlamaydi. Saqlashdan oldin sanani tekshiring.

`Copy to` faqat yorlig'i yoqilgan hujjat turlarini ko'rsatadi. Buyumlar sotish hujjatidan xarid hujjatiga yoki aksincha ko'chirilganda, yangi hujjatdagi narxlar va hisobvaraqlarni tekshiring.

Hisobotlarda ham `Clone` tugmasi bor. U hisobotning raqamlarini emas, sozlamalarini nusxalaydi: o'tgan davr hisobotidan nusxa oling va sanalarini o'zgartiring.

## Sonli maydonlarda arifmetika

Shakllardagi `Qty`, `Unit price` va `Amount` kabi sonli maydonlar son o'rniga hisob ifodasini qabul qiladi. `3*12.5`, `1200/12` yoki `(40+25)*2` deb yozsangiz, Manager natijasini ishlatadi. `+`, `-`, `*`, `/` belgilari va qavslardan foydalaning, tenglik belgisini qo'ymang.

Shakldagi jamlar siz yozayotgan paytda yangilanib boradi. Ifoda tugallanmagan yoki noto'g'ri bo'lsa, siz uni tuzatmaguningizcha maydon xato deb belgilanadi. Faqat natija saqlanadi: yozuvni keyinroq tahrirlaganingizda ifodani emas, sonni ko'rasiz.

## Biriktirilgan fayllar

Hujjatning, shuningdek, mijozlar, ta'minotchilar va inventar buyumlari kabi yozuvlarning ko'rish ekranida fayl biriktirish mumkin: skanerlangan hisob, imzolangan shartnoma, kvitansiya surati.

- Fayl qo'shish uchun ko'rish ekranining pastidagi `New Attachment` tugmasini bosib, faylni tanlang yoki faylni o'sha joyga sudrab olib keling.
- Biriktirilgan faylni ochish uchun uning nomini bosing. Uni yozuvdan olib tashlash kompyuteringizdagi asl faylga ta'sir qilmaydi.
- Biznesning yuqori o'ng burchagidagi `Attachments` havolasi har bir biriktirilgan faylni u tegishli bo'lgan yozuv bilan birga ko'rsatadi. Fayl nomini o'zgartirish uchun u yerdagi `Edit` tugmasidan foydalaning.
- Hujjatni [elektron pochta orqali yuborganingizda](/customize/email/), unga biriktirilgan fayllarni ham birga yuborishingiz mumkin.

Biriktirilgan fayllar biznesingizning qolgan ma'lumotlaridan alohida saqlanadi. [Zaxira nusxa](/admin/backup/) olayotganda `Attachments` belgisini qo'ying, aks holda ular nusxaga kirmay qoladi.

## Jildlar

Ba'zi fayllar hech bir alohida operatsiyaga tegishli emas: yillik soliq deklaratsiyasi, ijara shartnomasi, sug'urta polisi. Jild ularni biriktirib qo'yadigan joydir.

Yorliqlar ostidagi `Customize` tugmasi orqali `Folders` yorlig'ini yoqing, `New Folder` tugmasini bosing va `Description` maydoniga nom yozing, masalan, «2025-yil soliq hujjatlari». So'ng jildni `View` tugmasi bilan oching va boshqa har qanday yozuvdagi kabi fayllarni biriktiring.

Jild hisobvaraqlaringizga hech qanday ta'sir qilmaydi. Har bir jild haqida ko'proq ma'lumot yozib qo'yish uchun jildlarga joylashtirilgan [maxsus maydon](/customize/custom-fields/) qo'shing va uni ustun sifatida ko'rsating.
