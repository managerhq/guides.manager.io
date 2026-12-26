---
title: "Haqiqiy ish uchun sozlash"
navTitle: "Sozlash nazorat ro'yxati"
description: "Manager'da haqiqiy biznesni sozlash uchun nazorat ro'yxati, qayta ishlashni eng kam talab qiladigan tartibda."
sourceHash: "f716d3b98d47"
---
Bu ro'yxatni bir marta boshidan oxirigacha bajarib chiqing. Ko'p qadamlar bir daqiqa vaqt oladi. Har birida uni tushuntiradigan qo'llanmaga havola bor.

## Biror narsa kiritishdan oldin

| Qadam | Qayerda | Qo'llanma |
|---|---|---|
| Biznes nomi, manzili va logotipini kiriting | `Settings` yorlig'i → `Business Details` | [O'rnatish va biznes yaratish](/start/install/) |
| Asosiy valyutani belgilang | `Settings` → `Currencies` → `Base Currency` | [Valyutalarni sozlash](/currencies/setup/) |
| Sana va raqam formatlarini belgilang | `Settings` → `Date & Number Format` | |
| Kerakli yorliqlarni yoqing | `Customize` (yorliqlar ostidagi tugma) | [Yorliqlarni tanlang](/start/tabs/) |
| Mamlakatingiz uchun soliq sozlamasi mavjud bo'lsa, uni o'rnating | Yuqori paneldagi `Extensions` | [Kengaytmalar](/customize/extensions/) |

## Asosni quring

| Qadam | Qayerda | Qo'llanma |
|---|---|---|
| Daromad va xarajat hisobvaraqlarini yarating | `Settings` → `Chart of Accounts` | [Hisobvaraqlar rejasi](/accountants/chart-of-accounts/) |
| Soliq hisoblasangiz yoki hisobga olsangiz, soliq kodlarini yarating | `Settings` → `Tax Codes` | [Soliq kodlari](/tax/tax-codes/) |
| Bank va naqd pul hisobvaraqlarini qo'shing | `Bank and Cash Accounts` | [Bank va naqd pul hisobvaraqlari](/banking/bank-accounts/) |
| Mulkdorlarni qo'shing | `Capital Accounts` | [Kapital hisobvaraqlari](/assets/capital-accounts/) |
| Mijozlar va ta'minotchilarni qo'shing | `Customers`, `Suppliers` | [Mijozlar](/sales/customers/), [Ta'minotchilar](/purchases/suppliers/) |
| Tovar zaxirangiz bo'lsa, inventar buyumlarini qo'shing | `Inventory Items` | [Inventar asoslari](/inventory/basics/) |
| Xodimlaringiz bo'lsa, xodimlarni va ish haqi varaqasi bandlarini qo'shing | `Employees`, `Settings` → `Payslip Items` | [Xodimlar](/payroll/employees/) |
| Asosiy vositalarni qo'shing | `Fixed Assets` | [Asosiy vositalar va amortizatsiya](/assets/fixed-assets/) |

## Boshlang'ich holatingizni kiriting

Agar biznes butunlay yangi bo'lsa, buni o'tkazib yuboring.

Boshlanish sanasini tanlang, odatda bu moliyaviy yilning yoki oyning birinchi kuni bo'ladi. Keyin biznesning undan bir kun oldingi mol-mulki va qarzlarini kiriting.

| Qadam | Qayerda |
|---|---|
| Bankdagi qoldiqlar | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Mijozlarning to'lanmagan hisob-fakturalari | Har birini `Sales Invoices` yorlig'ida asl sanasi bilan kiriting |
| Ta'minotchilarning to'lanmagan hisob-fakturalari | Har birini `Purchase Invoices` yorlig'ida asl sanasi bilan kiriting |
| Tovar zaxirasi miqdori va tannarxi | `Settings` → `Starting Balances` → `Inventory Items` |
| Asosiy vositalar: tannarxi va shu paytgacha hisoblangan amortizatsiya | `Settings` → `Starting Balances` → `Fixed Assets` |
| Qarzlar, mulkdorlarning qoldiqlari va boshqa balans hisobvaraqlari | `Settings` → `Starting Balances` |

To'liq ko'rsatmalar [Boshlang'ich qoldiqlar](/accountants/starting-balances/) qo'llanmasida berilgan.

## Hujjatlar to'g'ri ko'rinsin

| Qadam | Qayerda | Qo'llanma |
|---|---|---|
| Hisob-fakturalarning avtomatik raqamlanishini va standart to'lov shartlarini yoqing | `Sales Invoices` yorlig'idagi `Form Defaults` | [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/) |
| Hisob-fakturalarga to'lov bo'yicha ko'rsatmalarni qo'shing | `Settings` → `Footers` | [Mavzular va pastki kolontitullar](/customize/themes-and-footers/) |
| Elektron pochtani sozlang | `Settings` → `Email Settings` | [Elektron pochta](/customize/email/) |

## Ishingizni himoyalang

| Qadam | Qo'llanma |
|---|---|
| Zaxira nusxa yarating va uni qanchalik tez-tez yaratishingizni hal qiling | [Zaxira nusxa olish va tiklash](/admin/backup/) |
| Server yoki cloud nashrida foydalanuvchilarni qo'shing va har biriga nima qilishga ruxsat berilishini belgilang | [Foydalanuvchilar va ruxsatlar](/admin/users-and-permissions/) |

## Tekshiring

`Summary` yorlig'ini oching.

- `Cash & cash equivalents` boshlanish sanasidagi haqiqiy bank qoldiqlaringiz yig'indisiga, undan keyin kiritganlaringizni qo'shib yoki ayirib hisoblaganda, tengmi?
- `Accounts receivable` va `Accounts payable` mijozlarning sizga bo'lgan qarziga va sizning ta'minotchilarga bo'lgan qarzingizga mos keladimi?
- `Suspense` qatori bormi? Bo'lsa, uni bosing va ichidagilarni tuzating. [«Noma'lum» hisobvarag'i](/accountants/suspense/) qo'llanmasiga qarang.
