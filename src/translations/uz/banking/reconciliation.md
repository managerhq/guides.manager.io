---
title: "Bank solishtiruvi"
description: "Yozuvlaringiz bank ko'chirmasiga mos kelishini isbotlang, mos kelmasa, farqni toping."
sourceHash: "27eb22e19144"
---
Solishtirish Manager dasturidagi qoldiq xuddi shu sanadagi bank ko'chirmangizdagi qoldiqqa mos kelishini tekshirishni anglatadi. U tushib qolgan operatsiyalarni, takroriy yozuvlarni, noto'g'ri summalarni va noto'g'ri hisobga yozilgan operatsiyalarni aniqlaydi. Buni har bir hisob uchun, har safar ko'chirma kelganda bajaring.

## G'oya

Hisob-kitobingiz va bankning yozuvlari bitta hisobni tasvirlaydi, faqat bitta farq bilan: **vaqt**. Siz to'lovni uni amalga oshirgan kuningiz qayd etasiz. Bank esa uni o'zi amalga oshirgan kuni qayd etadi.

Manager buni har bir operatsiyadagi bankdan o'tgan sana orqali hal qiladi ([Bank va naqd pul hisobvaraqlari](/banking/bank-accounts/) qo'llanmasiga qarang):

- **Muayyan sanadagi bankdan o'tgan qoldiq** = bank shu sanagacha amalga oshirgan hamma narsa. Ko'chirmaga teng bo'lishi kerak bo'lgan son aynan shu.
- **Kutilayotgan** operatsiyalar hisob-kitobingizda bor, ammo ko'chirmada hali yo'q.

Quyidagi misolda mashq qiling. U hisob-kitobdagi bitta xato bilan boshlanadi. Uni tuzatgach, yuqoridagi «+ Qo'shish» tugmasi yordamida avval noto'g'ri terilgan summani, keyin esa bank hali amalga oshirmagan chekni sinab ko'ring.

<div data-widget="reconciliation"></div>

## Hisobni solishtirish

Yorliqlar ostidagi `Customize` tugmasi orqali `Bank Reconciliations` yorlig'ini yoqing.

1. `Bank Reconciliations` yorlig'ini oching va `New Bank Reconciliation` tugmasini bosing.
2. Quyidagilarni kiriting:
   - `Date`: bank ko'chirmasining yakuniy sanasi.
   - `Bank account`: hisob.
   - `Statement balance`: ko'chirmada ko'rsatilgan yakuniy qoldiq.
3. `Create` tugmasini bosing.

Manager ko'chirma qoldig'ini hisobdagi shu sanada yoki undan oldin bankdan o'tgan barcha operatsiyalar jami bilan taqqoslaydi.

| `Status` | Ma'nosi |
|---|---|
| `Reconciled` | Ikkalasi mos keladi. Ish tugadi |
| `Not reconciled` | Ular farq qiladi. `Discrepancy` ustuni farq qanchaligini ko'rsatadi |

Alohida qatorlarni bittalab belgilab chiqish yo'q. Agar jami summalar ko'chirma sanasida mos kelsa, hisob solishtirilgan bo'ladi.

Hisob-kitobni ko'rish uchun solishtiruv yonidagi `View` tugmasini bosing; uni hujjatlaringiz uchun chop etishingiz mumkin:

| Qator | Ma'nosi |
|---|---|
| `Closing balance as per bank statement` | Siz kiritgan son |
| `Pending deposit`, `Pending withdrawal` | Shu sanagacha hisob-kitobingizda bo'lgan, ammo bank hali amalga oshirmagan har bir operatsiya uchun bittadan qator |
| `Adjusted closing balance as per bank statement` | Shu kutilayotgan moddalar hisobga olingandan keyingi ko'chirma qoldig'i |
| `Closing balance as per balance sheet` | Hisobning shu sanadagi hisob-kitobingiz bo'yicha qoldig'i |
| `Discrepancy` | Oxirgi ikkitasi o'rtasidagi farq. Solishtirilgan bo'lsa, nolga teng |

## Farqni topish

`Discrepancy` summasini bosing. Manager sizni tekshiruv bosqichlaridan olib o'tadi:

1. U siz kiritgan yakuniy qoldiqni va, agar bo'lsa, undan oldingi solishtiruvdagi yakuniy qoldiqni ko'rsatadi. Ularni to'g'ri terganingizga ishonch hosil qiling.
2. U hali kutilayotgan operatsiyalar ro'yxatini ko'rsatadi. Ulardan birortasi aslida ko'chirma sanasigacha bankka yetib borgan-bormaganini tekshiring. Agar shunday bo'lsa, `Edit` tugmasini bosing va bankdan o'tgan sanani kiriting.
3. U oldingi solishtiruvdan beri bankdan o'tgan operatsiyalar ro'yxatini, tushib qolgan qatorlar uchun `New Receipt` va `New Payment` tugmalari bilan birga ko'rsatadi. Bu operatsiyalarning sof harakati ikkala yakuniy qoldiq o'rtasidagi farqqa teng bo'lishi kerak.

Ro'yxatni ko'chirma bilan taqqoslang.

| Nimani topdingiz | Yechim |
|---|---|
| Ko'chirmada bor, Manager dasturida yo'q qator | Tushib qolgan kirim kvitansiyasi yoki to'lovni kiriting. Odatda bular bank haqlari va foizlar bo'ladi |
| Manager dasturida bor, ko'chirmada yo'q operatsiya | Agar u hali bankka yetib bormagan bo'lsa, uni tahrirlang va `Cleared` maydonida `On a later date` variantini sanasiz tanlang, shunda u kutilayotgan bo'ladi. Agar u umuman bo'lmasligi kerak bo'lsa, o'chiring |
| Bitta operatsiya ikki marta | Birini o'chiring |
| Summa boshqacha | Manager dasturidagi summani to'g'rilang |
| Summa to'g'ri, hisob noto'g'ri | Operatsiyani tahrirlang va to'g'ri bank hisobvarag'ini tanlang |
| Bankdan o'tgan sana ko'chirma sanasidan keyin yoki oldin, ko'chirmada esa boshqacha ko'rsatilgan | Bankdan o'tgan sanani to'g'rilang |

Foydali usullar:

- **Farq bitta operatsiya summasiga teng:** o'sha operatsiya tushib qolgan yoki ikki marta kiritilgan.
- **Farq operatsiya summasidan ikki baravar katta:** kirim kvitansiyasi to'lov sifatida kiritilgan yoki aksincha.
- **Farq 9 ga qoldiqsiz bo'linadi:** ikkita raqamning o'rni almashib qolgan, masalan 540 o'rniga 450 terilgan.
- **Ro'yxat uzun:** Manager davr o'rtasidagi biror sana uchun yakuniy qoldiqni kiritishni taklif qiladi. O'sha kunning qoldig'ini ko'chirmangizdan olib kiriting. Mos kelgan yarmi endi solishtirilgan, siz faqat ikkinchi yarmini tekshirasiz. Shuni takrorlasangiz, tez orada bir oy o'rniga bir necha kunni ko'rib chiqayotgan bo'lasiz.
- **Farq oldingi ko'chirmadan beri mavjud:** avval oldingi sanani solishtiring. Oxirgi marta mos kelgan sanadan boshlab oldinga qarab ishlang.

Sababni bartaraf etganingizdan so'ng holat o'zi `Reconciled` ga o'zgaradi. Solishtiruvni tahrirlashingiz shart emas.

## Yo'ldagi cheklar va tushumlar

28-iyunda yozilgan va bank 3-iyulda amalga oshirgan chek ikkala joyda ham to'g'ri:

- Hisob-kitobingizda pul 28-iyunda chiqib ketgan. Iyun oyining foyda va zarar hisoboti hamda 30-iyun holatidagi balans uni o'z ichiga oladi.
- 30-iyundagi ko'chirmada u ko'rinmaydi. Uning bankdan o'tgan sanasi 3-iyul, shuning uchun 30-iyundagi solishtiruv uni hisobga olmaydi.

Hisobda `Can have pending transactions` belgilangan bo'lishi kerakligining sababi shu: u har bir operatsiyaga o'z sanasidan alohida bo'lgan bankdan o'tgan sanani beradi.

## Qanchalik tez-tez

Har bir bank hisobvarag'i va kredit karta uchun kamida oyiga bir marta. Agar ko'chirmalarni har hafta import qilsangiz, `Cleared balance` summasini bankdagi qoldiq bilan taqqoslash har safar bir necha soniya oladi.

## Solishtirgandan keyin

`Bank and Cash Accounts` yorlig'idagi `Last Bank Reconciliation` ustunida sana ko'rsatiladi. Butun bir davr solishtirilib, tekshirib bo'lingach, [yopilish sanasi](/accountants/lock-date/)ni o'rnatishni o'ylab ko'ring.
