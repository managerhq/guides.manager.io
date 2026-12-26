---
title: "Foydalanuvchilar va ruxsatlar"
description: "Server va bulut nashrlarida har bir kishiga o'z loginini bering va u nimani ko'rishi hamda nima qila olishini belgilang."
sourceHash: "51271923cc98"
---
Desktop nashrida bitta foydalanuvchi bor, u hamma narsani qila oladi va login yo'q. U yerdagi `Users` yorlig'i faqat ko'p foydalanuvchili kirish uchun server yoki bulut nashri kerakligini bildiradi.

**Server va bulut nashrlarida** har bir kishining o'z foydalanuvchi nomi va paroli bo'ladi, har biri nimani ko'ra olishini esa siz belgilaysiz.

## Ikki rol

| Rol | Nima qila oladi |
|---|---|
| `Administrator` | Har bir biznesni ko'radi. Bizneslarni qo'shadi va olib tashlaydi. Foydalanuvchilarni qo'shadi, o'zgartiradi va o'chiradi |
| `Restricted user` | Faqat siz biriktirgan bizneslarni, har birining ichida esa faqat siz ruxsat bergan narsalarni ko'radi |

Administratorlar sonini kam saqlang.

Foydalanuvchi nomi «administrator» bo'lgan foydalanuvchi o'rnatilgan. U doim mavjud va doim administrator. O'zingiz qo'shadigan boshqa administratorlar ham xuddi shunday vakolatlarga ega.

::: warning Administratorlar har bir biznesni ko'radi
Agar bir-biriga aloqasi yo'q bir nechta mijozning buxgalteriyasini bitta serverda yoki bulut hisobida yuritsangiz, mijozning xodimlarini administrator qilmang: ular boshqa mijozlaringizni ko'rib qoladi. Biznes uchun mas'ul kishini `Restricted user` qiling, faqat o'sha biznesni biriktiring va unga `Full access` bering.
:::

## Foydalanuvchi qo'shish

1. Yuqori paneldagi `Users` tugmasini bosing.
2. `New User` tugmasini bosing.

| Maydon | Nima kiritiladi |
|---|---|
| `Name` | Kishining ismi |
| `Email address` | Parolni elektron pochta orqali tiklash uchun kerak |
| `Username` | Tizimga kirishda yoziladigan nom. U kichik harflarda saqlanadi |
| `Password` | Birinchi parol. Foydalanuvchi uni o'zgartirishi mumkin |
| `Role` | `Administrator` yoki `Restricted user` |
| `Businesses` | Cheklangan foydalanuvchi (ekranda «Ta'qiqlangan foydalanuvchi») uchun: u qaysi bizneslarni ocha olishi |
| `Enforce multi-factor authentication` | Tizimga kirishda autentifikator ilovasidan kod talab qiladi |

3. `Create` tugmasini bosing.

Biznes biriktirilgan cheklangan foydalanuvchi uni ocha oladi, lekin ruxsatlarini belgilamaguningizcha ichida hech narsani ko'rmaydi.

Foydalanuvchi bitta odam bo'lishi shart emas. Vazifalarni bo'lishadigan jamoa bitta logindan birga foydalanishi mumkin, lekin unda `History` o'zgarishni ularning qaysi biri qilganini ayta olmaydi.

## Ruxsatlarni belgilash

`Users` ekranida foydalanuvchi nomi ostidagi biznesni bosing. Yoki biznes ichida `Settings` yorlig'i → `User Permissions` bo'limiga o'ting.

`Access type` qiymatini tanlang:

| Kirish turi | Nima beradi |
|---|---|
| `Full access` | O'sha biznesdagi hamma narsa, jumladan `Backup`, `History`, `Rename` va `Customize` (yorliqlar ostidagi tugma) |
| `Custom access` | Faqat siz belgilagan narsalar |

`Custom access` tanlanganda alohida **yorliqlarni**, alohida **hisobotlarni** va alohida **sozlamalarni** belgilaysiz. Har bir yorliq uchun daraja tanlaysiz:

| Daraja | Foydalanuvchi nima qila oladi |
|---|---|
| `View` | Ko'radi |
| `View, Create` | Ko'radi va qo'shadi |
| `View, Create, Update` | Ko'radi, qo'shadi va o'zgartiradi |
| `View, Create, Update, Delete` | O'sha yorliqdagi hamma narsa |

Agar `Bank and Cash Accounts` yorlig'iga kirish huquqi bersangiz, foydalanuvchini muayyan hisoblar bilan cheklashingiz ham mumkin.

### Ruxsatlarni kim belgilay oladi

Administratorlar va biznesga `Full access` huquqi bor har qanday cheklangan foydalanuvchi. Bunday foydalanuvchi biznesni to'liq boshqaradi, jumladan uning boshqa foydalanuvchilari ruxsatlarini ham, `Settings` → `User Permissions` bo'limida: `New User Permissions` tugmasini bosing va kishining `Username` qiymatini aniq yozing. U qila olmaydigan narsa foydalanuvchi yaratish yoki ularga biznes biriktirishdir. Buni faqat administrator qila oladi.

Ruxsatlar biznes ichida, foydalanuvchi nomiga bog'lab saqlanadi. Ularni foydalanuvchiga biznes berilishidan oldin tayyorlab qo'yishingiz mumkin. Ular administrator biznesni biriktirganda kuchga kiradi.

`Custom access` huquqli foydalanuvchi `User Permissions` bo'limini ocha olmaydi. Agar to'liq huquqli foydalanuvchi o'z kirish turini `Custom access` qilib o'zgartirsa, uni qaytarib o'zgartira olmaydi. Buni administrator qilishi kerak.

### Misollar

| Kishi | Ruxsatlar |
|---|---|
| Hisob-fakturalar yozadigan savdo yordamchisi | `Customers`: Ko'rinishi, Yaratish, Yangilash. `Sales Invoices` va `Sales Quotes`: Ko'rinishi, Yaratish, Yangilash. Boshqa hech narsa |
| Ombor ishchisi | `Inventory Items`: Ko'rinishi. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Ko'rinishi, Yaratish |
| Ishlab chiqarish menejeri | `Inventory Items`: Ko'rinishi. `Production Orders`: Ko'rinishi, Yaratish |
| To'lovlarni undiradigan debitorlik qarzi nazoratchisi | `Customers` va `Sales Invoices`: Ko'rinishi. `Receipts`: Ko'rinishi, Yaratish. `Credit Notes` va `Late Payment Fees`: Ko'rinishi, Yaratish, Yangilash. Debitorlik qarzlarining muddatlar bo'yicha hisoboti. `Summary` yo'q |
| Xodimlar hujjatlarini yuritadigan kishi | Faqat `Employees` |
| Hisobchi | Ko'pchilik yorliqlar: Ko'rinishi, Yaratish, Yangilash, O'chirish. Hisobotlar. `Settings` → `Lock Date` yo'q |
| Buxgalteringiz | `Full access` |
| Faqat ko'rib turishni istaydigan egasi | `Summary` va hisobotlar: Ko'rinishi |

`Update` darajasisiz `View, Create` kiritilgandan keyin o'zgartirilmasligi kerak bo'lgan yozuvlarga, masalan, kirim kvitansiyalariga mos keladi: kishi yangisini qo'sha oladi, lekin tuzatish uchun boshqa birovdan so'rashi kerak. `Capital Accounts` va `Payslips` kabi nozik yorliqlarni egalarga qoldirish mumkin.

Yorliqqa kirish huquqi yo'q kishi o'sha yorliqni ko'rmaydi. `Summary` va hisobotlarga kirish huquqi yo'q kishi foydangizni ko'ra olmaydi.

## Foydalanuvchi nimani ko'rishini tekshirish

`Users` ekranidagi `Impersonate` tugmasi sizni o'sha foydalanuvchi sifatida tizimga kiritadi, shunda u aynan nimani ko'rishini ko'rasiz. O'z hisobingizga qaytish uchun tizimdan chiqing.

## Tizimga kirish

Foydalanuvchilar serveringiz yoki bulut hisobingiz manziliga o'tadi, foydalanuvchi nomini kiritadi, `Next` tugmasini bosadi, so'ng parolini kiritib, `Login` tugmasini bosadi.

### Ko'p faktorli autentifikatsiya

`Enforce multi-factor authentication` katakchasi belgilangan bo'lsa, foydalanuvchiga keyingi kirishida QR kod ko'rsatiladi. U kodni telefonidagi autentifikator ilovasi bilan skanerlaydi. Shundan boshlab tizimga kirish uchun ilovadagi olti xonali kod ham kerak bo'ladi.

Uni hech bo'lmaganda administratorlar uchun yoqing.

### Parollar

- Foydalanuvchilar o'z parolini yuqori paneldagi o'z ismini bosib o'zgartiradi.
- Administrator `Users` ekranida istalgan kishiga yangi parol o'rnatishi mumkin.
- Server nashrida, agar server elektron xat yuboradigan qilib sozlangan bo'lsa, kirish ekranida `Forgot password?` havolasi paydo bo'ladi. Qarang: [Server nashri](/admin/server-edition/).

## Kimdir ishdan ketganda

`Users` ekranida uning foydalanuvchisini o'chiring yoki parolini o'zgartiring. U kiritgan narsalar qoladi va `History` ular yonida hamon uning ismini ko'rsatadi.

## Kim nima qilgan

Har bir biznesning yuqori o'ng burchagidagi `History` har bir yaratish, o'zgartirish va o'chirishni foydalanuvchi ismi va vaqti bilan qayd etadi. Qarang: [Tarix, yangilanishlar va texnik xizmat](/admin/history-and-updates/).

## Kirish ekranidagi logotipingiz

`Users` ekranida `New User` yonidagi rasm tugmasi kirish sahifasida ko'rsatiladigan logotipni yuklash imkonini beradi. Fayl 1 MB dan kichik PNG bo'lishi kerak.

Butun o'rnatma uchun bitta kirish logotipi bo'ladi. Uni har bir biznesning har bir foydalanuvchisi ko'radi, shuning uchun mijozlarini o'z serverida yuritadigan buxgalteriya firmasi u yerda o'z logotipini ko'rsatishi mumkin. Uning biznes hujjatlarida chop etiladigan logotipga hech qanday aloqasi yo'q: u `Settings` → `Business Details` bo'limida o'rnatiladi.

## Mijozlar o'z hisob-fakturalarini ko'rishi

Bu boshqa funksiya: mijozlar portali. Qarang: [Mijozlar](/sales/customers/).
