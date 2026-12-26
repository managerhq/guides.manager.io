---
title: "Nomoddiy aktivlar va amortizatsiya"
navTitle: "Nomoddiy aktivlar"
description: "Dasturiy ta'minot, litsenziyalar, patentlar va gudvill. G'oya asosiy vositalardagi bilan bir xil, faqat qo'l bilan ushlab bo'lmaydigan narsalar uchun."
sourceHash: "d767ff305c8a"
---
Nomoddiy aktiv moddiy shakli bo'lmagan, bir yildan ko'p xizmat qiladigan qimmatli narsadir: sotib olingan dasturiy ta'minot, litsenziya, patent, tovar belgisi, franshiza to'lovi, biznesni sotib olishda yuzaga kelgan gudvill.

Asosiy vosita kabi, uning qiymati ham foydali xizmat muddatiga taqsimlanadi. Asosiy vositalarda bu taqsimlash ko'pincha eskirish deb ham yuritiladi, nomoddiy aktivlarda esa u faqat **amortizatsiya** deb ataladi. Qolgan hammasi bir xil ishlaydi.

| Asosiy vositalar | Nomoddiy aktivlar |
|---|---|
| `Fixed Assets` yorlig'i | `Intangible Assets` yorlig'i |
| `Depreciation Entries` yorlig'i | `Amortization Entries` yorlig'i |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Qadamlar

1. `Intangible Assets` va `Amortization Entries` yorliqlarini yorliqlar ostidagi `Customize` tugmasi orqali yoqing.
2. Aktivni yarating: `New Intangible Asset`, unda `Item name` va `Amortization rate` maydonlarini to'ldiring.
3. Xaridni to'lov yoki xarid hisob-fakturasi bilan qayd eting. Qatorda `Intangible assets, at cost` hisobvarag'ini, so'ng aktivni tanlang.
4. Har bir davr oxirida amortizatsiyani `New Amortization Entry` bilan qayd eting yoki uni `Reports` → `Amortization Calculation Worksheet` hisobotiga hisoblatib, hisobotda `New Amortization Entry` tugmasini bosing.
5. Aktiv sotilganda yoki endi hech qanday qiymati qolmaganda, uni tahrirlang, `Disposed intangible asset` ni belgilang va sanani kiriting. Agar sotgan bo'lsangiz, avval, xuddi asosiy vositadagi kabi, kirim kvitansiyasini `Intangible assets, at cost` → aktivga qayd eting.

Har bir qadamning tafsilotlari uchun [Asosiy vositalar va amortizatsiya](/assets/fixed-assets/) qo'llanmasini o'qing va nomlarni yuqoridagi jadval bo'yicha almashtiring.

Agar aktiv Manager bilan ishlashni boshlashingizdan oldin ham sizda bo'lgan bo'lsa, uning qiymatini va shu paytgacha hisoblangan amortizatsiyasini `Settings` yorlig'i → `Starting Balances` → `Intangible Assets` bo'limida kiriting.

::: note Xariddan kelib chiqmagan aktiv
Har bir nomoddiy aktiv ham bitta operatsiya bilan sotib olinmaydi. Siz sotib olgan biznes narxining bir qismi gudvill yoki mijozlar ro'yxati bo'lishi mumkin. Avval xarajat sifatida qayd etgan ishlanma xarajatlaringizni keyinchalik aktiv, masalan patent sifatida hisobga olish kerak bo'lib qolishi mumkin. Bunday hollarda summa [jurnal qaydi](/accountants/journal-entries/) bilan ko'chiriladi: debet `Intangible assets, at cost` → aktiv, kredit xarajat hozir turgan hisobvaraq. Bunga qachon ruxsat berilishini buxgalteriya hisobi standartlaringiz belgilaydi.
:::

## Nima nomoddiy aktiv hisoblanadi

| Odatda nomoddiy aktiv | Odatda xarajat |
|---|---|
| Ko'p yillik litsenziya bilan to'liq sotib olingan dasturiy ta'minot | Dasturiy ta'minotga oylik obunalar |
| Sotib olish uchun pul to'lagan patentingiz yoki tovar belgingiz | Yangilash yig'imlari |
| Bir necha yilni qamraydigan franshiza yoki litsenziya to'lovi | Yillik litsenziya to'lovlari |
| Biznesni sotib olishda to'langan gudvill | Reklama, o'qitish |

Nomoddiy aktivlar bo'yicha buxgalteriya va soliq qoidalari turlicha. Xarajatlaringizning qaysilari shunday aktiv deb tan olinishini buxgalteringizdan so'rang.
