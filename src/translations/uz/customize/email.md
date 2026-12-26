---
title: "Elektron pochta"
description: "Hisob-fakturalar, bayonnomalar va ish haqi varaqalarini to'g'ridan to'g'ri Manager'dan yuboring. Pochta serverini sozlash va shablonlar yozish."
sourceHash: "ade6c2793dca"
---
Elektron pochta sozlangach, hujjatlar va hisobotlarda `Email` tugmasi paydo bo'ladi. U bosilganda hujjat PDF shaklida biriktirilgan, yuborishga tayyor xat ochiladi.

## Sozlash

`Settings` yorlig'i → `Email Settings` → `SMTP server` bo'limiga o'ting.

`Protocol` (protokol, ekranda kirill yozuvida) maydonida protokolni tanlang:

### SMTP

O'z pochta provayderingizning chiquvchi pochta serveridan foydalaning. Xatlar sizning o'z manzilingizdan ketadi.

| Maydon | Nima kiritiladi |
|---|---|
| Server | Provayderingizning chiquvchi pochta serveri, masalan `smtp.gmail.com` |
| `Port` | Provayderingiz ko'rsatganiga qarab 465, 587 yoki 25 |
| `Username` | Odatda to'liq elektron pochta manzilingiz |
| `Password` | Elektron pochta parolingiz yoki ilova paroli |
| `Email address` | Faqat foydalanuvchi nomingiz elektron pochta manzili bo'lmasa |

Pochta provayderingizning yordam sahifalarida bular «SMTP sozlamalari» sarlavhasi ostida keltiriladi.

Parametrlar:

- `Send a copy of every email to this address`: yuborilgan har bir xatning nusxasi o'z pochta qutingizda qoladi.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: faqat sertifikati o'zi imzolangan shaxsiy pochta serveringiz uchun. Gmail, Outlook va boshqa provayderlar uchun belgilamang.

Provayderingiz bir kunda yuboriladigan xatlar sonini cheklashi mumkin. Ko'p xat yuborsangiz yoki hisob-fakturalarni shaxsiy pochtangizdan ajratib qo'ymoqchi bo'lsangiz, Manager uchun alohida pochta qutisi yoki pochta uzatish (relay) xizmatidan foydalaning.

::: warning Gmail, Yahoo, Outlook va ikki bosqichli kirish
Ikki bosqichli tekshiruvdan foydalanadigan provayderlar bu yerda oddiy parolingizni qabul qilmaydi. Pochta akkauntingizning xavfsizlik sozlamalarida **ilova paroli** yarating va shundan foydalaning.
:::

### HTTP

Xatlarni o'z pochta serveringiz orqali emas, internet orqali ishlaydigan uzatish xizmati orqali yuboradi. Xizmat manzilini va javoblar sizga yetib kelishi uchun `Reply-to` manzilini kiriting. Manager `email.manager.io` manzilida bepul ochiq xizmat yuritadi. Tarmog'ingiz SMTP'ni to'sib qo'ygan bo'lsa yoki pochta qutisi sozlashni istamasangiz, bu qulay.

### Sinab ko'rish

`Update` tugmasini bosishdan oldin `Test email settings` tugmasidan foydalaning. Sinov muvaffaqiyatsiz chiqsa, xabarda odatda sababi aytiladi: parol noto'g'ri, port noto'g'ri yoki provayder kirishni rad etgan.

## Hujjatni yuborish

1. Hujjat yoki hisobotni `View` tugmasi bilan oching.
2. `Email` tugmasini bosing.
3. `To` maydoni mijoz, ta'minotchi yoki xodimning `Email` maydonidan to'ldiriladi. Bir necha kishiga yuborish uchun manzillarni vergul yoki nuqtali vergul bilan ajrating.
4. `Subject` maydonini va xat matnini tekshiring. Shu bitta xat uchun ikkalasini ham o'zgartirishingiz mumkin.
5. `Send` tugmasini bosing.

Hujjat PDF shaklida biriktiriladi. Xat yonida PDF'ning oldindan ko'rinishi ko'rsatiladi, shuning uchun qabul qiluvchi aynan nimani olishini ko'rib turasiz.

Xat formatlangan matn sifatida yuboriladi. Qator uzilishlari saqlanadi va oddiy Markdown ishlaydi: `**bold**` qalin shrift bilan yuboriladi.

### Qo'shimcha fayllarni birga yuborish

Yozuvga biriktirilgan fayllarni ham shu xat bilan yuborish mumkin. Avval ularni hujjatning ko'rish ekranida biriktiring: [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/) bo'limiga qarang. Shundan so'ng xat ekranida PDF yonida har bir fayl belgilash katakchasi bilan ko'rsatiladi. Qo'shib yuboriladiganlarini belgilang.

::: example
Yoritish tizimini o'rnatish bo'yicha sotish taklifini elektron pochta orqali yuboryapsiz. Chizma va shartnoma shartlari taklifga biriktirilgan, shuning uchun ikkalasini ham belgilaysiz va mijoz uchta fayl oladi: taklif, chizma va shartlar.
:::

## Shablonlar

Har safar bir xil xatni qayta yozmaslik uchun har bir hujjat turiga standart mavzu va xat matnini belgilab qo'ying.

`Settings` → `Email Settings` → `Email Templates` bo'limiga o'ting. Sotish takliflari, buyurtmalari va hisob-fakturalari, kredit eslatmalari, yetkazib berish qaydnomalari, mijozlar bayonnomalari, xarid takliflari, buyurtmalari va hisob-fakturalari, debet eslatmalari, kirim kvitansiyalari, to'lovlar va ish haqi varaqalari uchun shablonlar bor. Har biri o'z yorlig'i yoqilganidan keyin ro'yxatda ko'rinadi.

Har bir shablonda `Subject` va `Message body` maydonlari bor. Shunga qaramay, har bir xatni yuborishdan oldin ikkalasini ham o'zgartirishingiz mumkin.

Xat yaratilayotganda bitta o'rinbosar belgi almashtiriladi: `{{reference}}`, ya'ni hujjatning raqami. Uni aynan shunday, qavslar ichida bo'sh joysiz yozing. U mavzuda ham, xat matnida ham ishlaydi.

::: example Savdo hisob-fakturasi shabloni
**Mavzu:** Northwind Traders kompaniyasidan {{reference}}-sonli hisob-faktura

**Xat matni:**
Hurmatli mijoz,

Hisob-fakturangiz xatga ilova qilindi. To'lov rekvizitlari hisob-fakturaning pastki qismida keltirilgan.

Hamkorligingiz uchun rahmat.
:::

Mijoz nomi yoki summa uchun o'rinbosar belgilar yo'q. Matnni umumiy tarzda yozing yoki yuborishdan oldin nomni qo'lda qo'shing.

Shabloni yo'q hujjatlar, masalan, moliyaviy hisobot, mavzu sifatida o'z sarlavhasi va bo'sh xat matni bilan ochiladi.

## Yuborilgan xatlar jurnali

Yuborilgan har bir xat qayd etiladi. Nima, kimga va qachon yuborilganini ko'rish uchun biznesning yuqori o'ng burchagidagi `Emails` havolasini oching. Agar xatlarni bir nechta foydalanuvchi yuborsa, ochiluvchi ro'yxat yordamida ro'yxatni foydalanuvchi bo'yicha saralab olish mumkin. `View` tugmasi xatni yuborilgan holida ko'rsatadi. Yuborilgan xatlarni tahrirlab bo'lmaydi.

Jurnal Manager xatni pochta serveriga topshirganini ko'rsatadi. Qabul qiluvchi uni ochgan-ochmaganini ko'rsatmaydi.

## Bir yo'la ko'p xat yuborish

Hisob-fakturalar uchun «hammasini yuborish» degan ommaviy tugma yo'q. Barcha mijozlarga bayonnoma yuborish uchun har bir bayonnomani ochib, alohida yuboring. Ommaviy chop etish uchun `Batch View` ko'plab hujjatlarni bitta sahifada ko'rsatadi: [Ro'yxatlar va ommaviy amallar](/customize/lists-and-bulk-tools/) bo'limiga qarang.

## Xatlar yetib bormasa

| Belgi | Nimani tekshirish kerak |
|---|---|
| Sinov kirish xatosi bilan tugaydi | Foydalanuvchi nomi, parol, ilova paroli |
| Sinov ulanish xatosi bilan tugaydi | Server nomi va port. Tarmog'ingiz yoki internet provayderingiz portni to'sgan bo'lishi mumkin: 587 ni sinab ko'ring |
| Yuborildi, lekin mijozlar olmayapti | Ularning spam jildi. Xatlarni o'z domeningizdagi manzildan o'z provayderingiz orqali yuborsangiz, ular eng ishonchli yetib boradi |
| `Email` tugmasi yo'q | Elektron pochta sozlamalari hali saqlanmagan |
