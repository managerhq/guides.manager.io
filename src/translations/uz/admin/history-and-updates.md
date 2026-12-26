---
title: "Tarix, yangilanishlar va texnik xizmat"
navTitle: "Tarix va yangilanishlar"
description: "Kim nimani qachon o'zgartirganini ko'ring, Manager'ni yangilab boring va versiya raqamlarini tushunib oling."
sourceHash: "0a3f02673854"
---
## Tarix

Manager biznesda qilingan har bir o'zgarishni qayd etadi: yaratilgan, o'zgartirilgan yoki o'chirilgan har bir yozuvni.

Biznesni oching va yuqori o'ng burchakdagi `History` tugmasini bosing. Buning uchun biznesga to'liq kirish huquqingiz bo'lishi kerak.

| Ustun | Nimani ko'rsatadi |
|---|---|
| `Timestamp` | Qachon |
| `User` | Kim. Desktop nashrida bitta foydalanuvchi bor |
| `Description` | Qaysi yozuv |
| `Action` | Yaratilgan, yangilangan yoki o'chirilgan |

Foydalanuvchi, yozuv turi yoki amal bo'yicha filtrlang. Yozuvning oldingi va keyingi qiymatlarini ko'rish uchun qatordagi `View` tugmasini bosing: eski qiymatlar ustidan chizilgan bo'ladi.

Faqat bitta yozuvning tarixini ko'rish uchun yozuvni `View` tugmasi bilan oching va ekran pastidagi kichik `History` tugmasini bosing. U «bu hisob-faktura qachon yaratilgan va shundan beri uni kim o'zgartirgan?» degan savolga qidirmasdan javob beradi.

Elektron xat yuborish buxgalteriya yozuvlaringizni o'zgartirmaydi, shuning uchun u `History` ro'yxatida yo'q. Yuborilgan xatlarning o'z ro'yxati bor: quyiga qarang.

Qo'llanilishi:

- **Nimadir o'zgargan va sababini bilmaysiz.** Yozuvni `History` ro'yxatidan toping va uni kim o'zgartirganini hamda avval qanday bo'lganini ko'ring.
- **Nimadir o'chirilgan.** `History` unda nima bo'lganini ko'rsatadi, shunda uni qaytadan kirita olasiz.
- **O'zgarishni ortga qaytarish kerak.** Tarix sahifasining pastidagi `Undo` tugmasi u yerda ko'rsatilgan o'zgarishlarni avvalgi qiymatlariga qaytaradi. Agar bitta amal bir nechta yozuvni o'zgartirgan bo'lsa, ular birga qaytariladi. Bekor qilishning o'zini bekor qilib bo'lmaydi, shuning uchun avval sahifada nimalar sanalganini o'qib chiqing.
- **Ko'zdan kechirish.** Egasi yoki buxgalter oxirgi marta qaraganidan beri nimalar kiritilganini ko'zdan kechirishi mumkin.

::: warning Bekor qilishdan oldin
- `Undo` tugmasi faqat eng so'nggi o'zgarish bilan cheklanmaydi. Ro'yxatdagi istalgan yozuvni istalgan tartibda bekor qilishingiz mumkin.
- U faqat yozuv hali o'sha o'zgarishdan keyingi holatida turgan bo'lsa ishlaydi. Agar yozuv shundan keyin yana o'zgartirilgan bo'lsa, hech narsa sodir bo'lmaydi: avval keyingi o'zgarishni bekor qiling yoki yozuvni qo'lda tahrirlang.
- Bekor qilgan yozuvingiz `History` ro'yxatidan yo'qoladi.
- Yozuvlar bir-biriga ishora qiladi. Masalan, asosiy vositaning yaratilishini bekor qilish uni sotib olgan xarid hisob-fakturasiga ta'sir qiladi. Qaytarayotgan yozuvingizga boshqa yozuvlar bog'liq bo'lsa, avval [zaxira nusxa](/admin/backup/) oling.
:::

Tarix biznes faylining bir qismi, shuning uchun u zaxira nusxalar bilan birga ko'chadi.

## Elektron xatlar va biriktirilgan fayllar

`History` tugmasi yonida:

- `Emails` biznesdan yuborilgan har bir elektron xatni holati bilan birga sanab beradi.
- `Attachments` istalgan yozuvga biriktirilgan har bir faylni sanab beradi. U kamida bitta fayl biriktirilgandan keyin paydo bo'ladi.

## Manager'ni yangilash

Manager muntazam takomillashtiriladi va yangi versiyalar tez-tez chiqadi. Sizga ularning har biri kerak emas. Biror relizda o'zingizga kerakli narsa bo'lganda yoki dolzarb holatda qolish uchun har bir-ikki oyda yangilang.

### Versiya raqamlari

Versiya raqami sana va yig'ma raqamidan iborat: `26.5.15.3605` 2026-yil 15-mayda chiqarilgan versiyadir. Relizlar ro'yxati va har birida nima o'zgargani [www.manager.io/releases](https://www.manager.io/releases/) sahifasida.

Siz ishlatayotgan versiya har bir ekranning pastida kulrang rangda ko'rsatiladi. Desktop nashrida u `Help` → `About` menyusida ham bor. Yordam so'raganingizda uni ko'rsating.

### Desktop nashri

1. Har bir biznesdan [zaxira nusxa](/admin/backup/) oling.
2. Joriy versiyani [www.manager.io/download](https://www.manager.io/download/) sahifasidan yuklab oling.
3. Uni eskisining ustidan o'rnating. Avval hech narsani o'chirib tashlamang. macOS'da yangi Manager'ni Applications jildiga sudrab olib boring va eski nusxani almashtirishiga ruxsat bering.

O'rnatish ma'lumotlaringizga tegmaydi. Har bir biznes uni birinchi marta ochganingizda avtomatik ravishda yangi versiyaga moslanadi.

### Server nashri

Qarang: [Server nashri](/admin/server-edition/).

### Bulut nashri

Doim eng so'nggi versiyada ishlaydi. Hech narsa qilish shart emas.

::: warning Ortga qaytib bo'lmaydi
Biznesni yangiroq versiya bir marta ochganidan keyin eskiroq versiya uni ochmaydi. Bu ikki kompyuter ishtirok etganda muhim: agar buxgalteringiz dasturni yangilab, biznesingizni sizga qaytarib yuborsa, uni import qilishdan oldin siz ham yangilashingiz kerak. Bulut nashri doim eng so'nggi versiyada bo'ladi, shuning uchun bulutdan olingan zaxira nusxani import qilishdan oldin desktop nashringizni yangilang.

Agar qachondir eskiroq versiyaga qaytishga majbur bo'lsangiz, yagona yo'l yangilashdan oldin olingan zaxira nusxani tiklashdir.
:::

## Til va ko'rinish

- Yuqori paneldagi til almashtirgich Manager ekranlarining tilini siz uchun o'zgartiradi. U ma'lumotlaringizni ham, o'z so'zlaringiz bilan chop etiladigan matnni ham o'zgartirmaydi. Manager yetmishga yaqin tilda mavjud.
- Tungi rejim almashtirgichi uning yonida.

### Til o'zgarganda nima tarjima qilinadi va nima qilinmaydi

Manager o'z so'zlarini tarjima qiladi: yorliq nomlari, maydon nomlari, tugmalar, hisobot sarlavhalari va o'rnatilgan hisobvaraqlarning nomlari. Siz yozgan hech narsani tarjima qilmaydi: o'zingiz yaratgan hisobvaraqlar va guruhlar, buyum nomlari, izohlar, maxsus maydon nomlari, hujjatlarning pastki kolontitul matnlari.

Chop etiladigan hujjatlardagi o'rnatilgan yozuvlar o'sha paytda siz ishlayotgan tilga mos bo'ladi. Bitta mijoz uchun fransuz tilida hisob-faktura tayyorlash uchun fransuz tiliga o'ting, hisob-fakturani oching va chop eting yoki elektron pochta orqali yuboring, so'ng tilni qaytaring.

Agar ikki tilda ishlasangiz:

- O'z hisobvaraqlaringizni ikkala tilda nomlang, masalan «Donaciones | Donations». O'rnatilgan hisobvaraqlar siz uchun tarjima qilinadi.
- Izohlar, to'lov shartlari va pastki kolontitul matnlarini hujjatni o'qiydigan odamning tilida yozing.
- Biror hujjatni yuborishdan oldin tillarni almashtirib, hujjatlaringizni har bir tilda ko'rib chiqing.

Arab, divexi, ivrit, kurd, pushtu, fors yoki urdu tillarida butun ekran va hujjatlaringiz o'ngdan chapga yoziladi.

## Diskdagi joyni bo'shatish

`Businesses` ekranida har bir biznes yonida uning fayl hajmi ko'rsatiladi. Hajmni bossangiz, `Vacuum` (faylni siqish, ekranda kirill yozuvida) amaliga o'tasiz: u faylni qayta quradi va o'chirilgan yozuvlardan qolgan joyni bo'shatadi. U kamdan-kam kerak bo'ladi.

## Yopilish sanasi

Yakunlangan davrlar o'zgartirilishining oldini olish uchun qarang: [Yopilish sanasi](/accountants/lock-date/).
