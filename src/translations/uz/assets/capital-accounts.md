---
title: "Kapital hisobvaraqlari"
description: "Har bir mulkdor biznesga qancha mablag' kiritgani, qancha olgani va qancha foyda topganini kuzatib boring."
sourceHash: "7187821dab87"
---
Kapital hisobvarag'i bitta mulkdorning biznesdagi ulushini qayd etadi (Manager ekranida bu hisoblar «Asosiy hisob» deb ataladi). Undan yakka tartibdagi tadbirkorlar, sheriklar va mulkdorlarning o'zi boshqaradigan shunga o'xshash bizneslarning ishtirokchilari uchun foydalaning.

::: owner
Qonun ularni bir deb hisoblasa ham, buxgalteriya hisobida biznes va uning egasi alohida. O'z pulingizni biznesning bank hisobvarag'iga o'tkazganingizda, biznes uni ishlab topmagan: u bu pulni sizdan qarzdor. O'zingiz uchun pul olganingizda, biznes uni sarflamagan: u ulushingizning bir qismini sizga qaytargan. Kapital hisobvarag'i aynan shu ikkalasi qayd etiladigan joydir.
:::

## Sozlash

1. `Capital Accounts` yorlig'ini yorliqlar ostidagi `Customize` tugmasi orqali yoqing.
2. `New Capital Account` tugmasini bosing va mulkdorning ismini kiriting. Har bir mulkdor uchun bittadan qo'shing.

Barcha kapital hisobvaraqlari qo'shilib, buxgalteriya balansining xususiy kapital bo'limidagi `Capital Accounts` qatorini tashkil qiladi. Har birining qoldig'i `Capital Accounts` yorlig'ida ko'rinadi.

Nechta kerakligi biznesga bog'liq: yakka tartibdagi tadbirkor uchun bitta, shirkatdagi har bir sherik uchun bittadan, trastning har bir benefitsiari uchun bittadan, fondning har bir a'zosi uchun bittadan.

Balansdagi qator nomini o'zgartirishingiz mumkin, masalan yakka tartibdagi tadbirkor uchun «Mulkdorning kapitali» deb. Hisobvaraqni `Settings` yorlig'i → `Chart of Accounts` bo'limida tahrirlang.

Mulkdor biznesdan chiqqanda, uning kapital hisobvarag'ini o'chirib bo'lmaydi, chunki operatsiyalar unga havola qiladi. Uni tahrirlang va `Inactive` ni belgilang.

## Mulkdor bilan bog'liq operatsiyalarni qayd etish

| Nima bo'ldi | Nima qayd etiladi | Qator |
|---|---|---|
| Mulkdor biznesga pul kiritadi | Kirim kvitansiyasi | `Capital Accounts` → mulkdor |
| Mulkdor pul oladi | To'lov | `Capital Accounts` → mulkdor |
| Biznes mulkdorning shaxsiy hisobini to'laydi | To'lov | `Capital Accounts` → mulkdor |
| Mulkdor biznes xarajatini o'z cho'ntagidan to'laydi | [Xarajat da'vosi](/purchases/expense-claims/), `Paid by` maydonida mulkdor ko'rsatiladi | Xarajat hisobvarag'i |
| Mulkdor zaxiradagi tovarni o'zi uchun oladi | [Ombor joylari, ko'chirishlar va hisobdan chiqarishlar](/inventory/locations-and-write-offs/) | Hisobvaraq: `Capital Accounts` → mulkdor |
| To'lovning bir qismi shaxsiy, masalan telefon uchun hisob | Ikki qatorli to'lov | Biznesga tegishli qism uchun xarajat hisobvarag'i, qolgani uchun `Capital Accounts` → mulkdor |

Bularning hech biri daromad ham, xarajat ham emas, shuning uchun hech biri foydani o'zgartirmaydi.

## Subhisoblar: qoldiq nimalardan iboratligini ko'rish

Kapital hisobvarag'ining qoldig'i bitta raqam. U qanday tarkib topganini ko'rish uchun subhisoblardan foydalaning. `Settings` → `Capital subaccounts` bo'limiga o'ting va, masalan, quyidagilarni yarating:

- Kiritilgan mablag'lar
- Mulkdor olgan mablag'lar
- Foyda ulushi

Bir xil subhisoblar har bir kapital hisobvarag'iga tegishli bo'ladi. Shundan keyin `Capital Accounts` ga yozuv kiritayotganda mulkdorni va subhisobni tanlaysiz.

`Reports` → `Capital Accounts Summary` hisoboti har bir mulkdorning boshlang'ich qoldig'ini, subhisoblar bo'yicha harakatlarni va yakuniy qoldig'ini ko'rsatadi.

## Foyda

Foyda kapital hisobvaraqlariga avtomatik qo'shilmaydi. U `Retained earnings` hisobvarag'ida to'planib boradi.

- **Yakka tartibdagi tadbirkor:** uni o'sha yerda qoldirishingiz mumkin. Xususiy kapital `Capital Accounts` va `Retained earnings` yig'indisiga teng, ikkalasi ham sizniki.
- **Shirkat:** yil oxirida foydani jurnal qaydi bilan sheriklar o'rtasida taqsimlang. Shunda foyda yildan-yilga `Retained earnings` hisobvarag'ida yig'ilib qolmaydi va uning qancha qismi endi har bir sherikka tegishli ekani ko'rinadi.

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Taqsimlanmagan foyda | 60,000.00 | |
| Asosiy hisob → A sherik → Foyda ulushi | | 36,000.00 |
| Asosiy hisob → B sherik → Foyda ulushi | | 24,000.00 |

Qarang: [Yil yakuni](/accountants/year-end/).

## Mulkdorning ish haqi

Ko'p mamlakatlarda yakka tartibdagi tadbirkor yoki sherik o'z biznesining xodimi bo'la olmaydi va u olgan pul ish haqi emas, balki mulkdor o'zi uchun olgan mablag' hisoblanadi. Uni mulkdorning kapital hisobvarag'iga qayd eting. Ish haqi qaydnomasida turgan kompaniya direktori esa [xodim](/payroll/employees/) hisoblanadi. Sizga qaysi biri tegishli ekanini buxgalteringizdan so'rang.

## Kompaniyalar

Kompaniyaning xususiy kapitali odatda kapital hisobvaraqlaridan emas, ustav kapitali va taqsimlanmagan foydadan iborat. Hisobvaraqlar rejasida `Equity` guruhi ostida «Ustav kapitali» hisobvarag'ini yarating. Direktor yoki aksiyadorning qarz hisobvarag'i uchun [maxsus hisobvaraq](/assets/special-accounts/) yoki majburiyat hisobvarag'idan foydalaning.
