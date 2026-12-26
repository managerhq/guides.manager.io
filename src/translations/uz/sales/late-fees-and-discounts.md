---
title: "Kechikkan to'lov uchun jarimalar va erta to'lov chegirmalari"
description: "Kech to'laydigan mijozlardan jarima undiring, erta to'laydiganlarni esa rag'batlantiring."
sourceHash: "6f0ed76f5a3a"
---
## Kechikkan to'lov uchun jarimalar

Kechikkan to'lov uchun jarima – muddati o'tgan hisob-fakturaga qo'shimcha to'lov. Manager'da bu alohida kichik hujjat bo'lib, u mijozning shu hisob-faktura bo'yicha qarziga qo'shiladi.

### Sozlash

1. Yorliqlar ostidagi `Customize` tugmasi orqali `Late Payment Fees` yorlig'ini yoqing.
2. Jarima hisoblanishi kerak bo'lgan har bir hisob-fakturada `Late payment fees` katakchasini belgilang va oylik foizni kiriting. U har bir yangi hisob-fakturada bo'lishi uchun uni savdo hisob-fakturalari uchun `Form Defaults` da belgilang.

### Jarimalarni hisoblash

Manager jarimalarni bildirmasdan qo'shmaydi. U qaysilarining muddati kelganini aniqlaydi va sizdan so'raydi.

1. `Late Payment Fees` yorlig'ini oching. Agar jarimalarning muddati kelgan bo'lsa, Manager kutilayotganlar soni ko'rsatilgan xabarnomani chiqaradi.
2. Kutilayotganlar ro'yxatini oching. Har bir qator – Manager hisoblagan jarimasi bilan birga muddati o'tgan hisob-faktura.
3. Undirmoqchi bo'lganlaringizni belgilang va `New Late Payment Fee` tugmasini bosing.

Jarima qanday hisoblanadi:

- Birinchi jarimaning muddati hisob-fakturaning to'lov muddatidan keyingi kuni keladi.
- Har bir keyingi jarimaning muddati avvalgisidan bir oy o'tgach keladi.
- Summa hisob-fakturaning o'sha paytdagi to'lanadigan qoldig'ini oylik foizga ko'paytirish orqali topiladi.

::: example Jarimalar ustma-ust hisoblanadi
100.00 lik hisob-faktura oyiga 1.5% jarima undiradi. Muddati kelganidan keyingi kuni Manager 1.50 jarima taklif qiladi va to'lanadigan qoldiq 101.50 bo'ladi. Bir oydan keyin u hamon to'lanmagan, shuning uchun keyingi jarima 101.50 ning 1.5% i, ya'ni 1.52. Har bir jarima avvalgi jarimalarni ham o'z ichiga olgan qarzdan hisoblanadi.
:::

Bilib qo'yishga arziydigan tafsilotlar:

- **Bir vaqtda har bir hisob-fakturaga bitta jarima.** Agar hisob-faktura bir necha oyga kechikkan bo'lsa, kutilayotganlar ro'yxatida faqat uning navbatdagi jarimasi ko'rinadi. Uni yarating, shunda ro'yxat keyingisini ko'rsatadi. Kutilayotgan hech narsa qolmaguncha takrorlang. Bu kerak, chunki har bir jarima o'zidan oldingisiga bog'liq.
- **Qisqa oylar.** «Bir oydan keyin» taqvimga amal qiladi. 31-oktabr sanali jarimadan keyin 30-noyabr, so'ng 30-dekabr keladi.
- **Vaqt hisob-fakturadagi eng oxirgi jarimadan boshlab hisoblanadi**, qo'lda kiritganingiz ham shunga kiradi. Bugungi sana bilan qo'lda kiritilgan jarima navbatdagi avtomatik jarimani bugundan bir oy keyinga suradi.
- **To'langan hisob-fakturaga boshqa hech narsa hisoblanmaydi.** To'lanadigan qoldiq nolga yetganda jarimalar to'xtaydi.
- `Closed invoice` deb belgilangan hisob-faktura bo'yicha boshqa jarima hosil bo'lmaydi.

::: tip Kamroq summaga kelishish
Agar eski hisob-faktura to'lanishi uchun kichikroq jarimaga kelishsangiz, `Late Payment Fees` yorlig'ida allaqachon hisoblangan jarimalarni o'chiring, kelishilgan summani qo'lda bitta jarima sifatida kiriting va boshqa jarima taklif qilinmasligi uchun hisob-fakturada `Late payment fees` belgisini olib tashlang.
:::

Jarimani qo'lda ham kiritishingiz mumkin: `New Late Payment Fee`, so'ng `Date`, `Customer`, `Sales Invoice` va `Amount`.

### U nima qiladi

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Debitorlik qarzlar (mijoz, shu hisob-faktura bo'yicha) | 15.00 | |
| Kechiktirilgan to'lov uchun jarima (daromad) | | 15.00 |

Hisob-fakturaning to'lanadigan qoldig'i jarima summasiga oshadi. `Late payment fees` daromad hisobvarag'ini hisobvaraqlar rejangizga Manager qo'shadi. Uning nomini o'zgartirishingiz yoki `Settings` yorlig'i → `Chart of Accounts` bo'limida boshqa guruhga ko'chirishingiz mumkin.

## Erta to'lov chegirmalari

Erta to'lov chegirmasi – bu taklif: shuncha kun ichida to'lang va kamroq to'lang.

### Chegirmani taklif qilish

Hisob-fakturada `Early payment discount` katakchasini belgilang. Chegirmani foiz yoki summa sifatida, kunlar sonini esa `If paid within` maydoniga kiriting.

Taklif hisob-fakturada chop etiladi. Hisobvaraqlaringizda hozircha hech narsa o'zgarmaydi, chunki mijoz undan foydalanadimi-yo'qmi, bilmaysiz.

Kunlar hisob-faktura berilgan sanadan boshlab sanaladi. Foiz hisob-fakturaning soliqni o'z ichiga olgan jami summasidan olinadi.

Bu qatorlardagi `Discount` ustuni bilan bir xil narsa emas. Qator chegirmasi narxni hamma uchun va darhol pasaytiradi. Erta to'lov chegirmasi esa shartli va butun hisob-fakturani qamraydi.

### Mijoz chegirmadan foydalanganda

Mijoz kamaytirilgan summani o'z vaqtida to'laydi. Kvitansiyani haqiqatda olgan summangizga qayd eting.

Endi hisob-fakturada kichik qoldiq bor: bu chegirma. Manager hisob-faktura chegirma muddati ichida to'langanini payqaydi va uni `Credit Notes` yorlig'ida kutilayotgan chegirma sifatida ko'rsatadi. Kutilayotganlar ro'yxatini oching, hisob-fakturani belgilang va `New Credit Note` tugmasini bosing. Kredit eslatmasi qolgan qoldiqni yopadi va daromadingizni chegirma summasiga kamaytiradi.

Chegirmaga ega bo'lish uchun mijoz belgilangan muddatgacha chegirmadan tashqari hamma summani to'lagan bo'lishi kerak. Undan kichikroq qisman to'lov chegirma huquqini bermaydi.

::: example
300.00 va unga qo'shimcha 10% soliq bo'lgan hisob-fakturaning jami summasi 330.00, unda 10 kun ichida to'lansa 5% chegirma taklif qilingan. Chegirma 16.50 ga teng.

Mijoz 8-kuni 313.50 to'laydi. Siz hisob-faktura bo'yicha 313.50 lik kvitansiya qayd etasiz, 16.50 qarz qoladi. Manager hisob-fakturani kutilayotgan chegirma sifatida ko'rsatadi. `New Credit Note` quyidagini yaratadi:

| Hisobvaraq | Debet | Kredit |
|---|--:|--:|
| Sotish | 15.00 | |
| To'lanadigan soliq | 1.50 | |
| Debitorlik qarzlar (mijoz, shu hisob-faktura bo'yicha) | | 16.50 |

Endi hisob-fakturaning holati `Paid in full`.
:::

Kredit eslatmasiga uni yaratgan kuningiz sanasi qo'yiladi. U hisob-faktura qatorlaridagi bilan bir xil hisobvaraqlar va soliq kodlaridan foydalanadi va chegirmani ular o'rtasida mutanosib taqsimlaydi, shuning uchun daromad ham, soliq ham kamayadi.

::: warning Chegirmadagi soliq
Ko'p joylarda erta to'lov chegirmasi soliq solinadigan narxni kamaytiradi, kredit eslatmasi ham aynan shuni qiladi. Ayrim joylarda esa soliq to'liq narxdan to'lanishi kerak bo'lib qoladi. Agar bu sizga tegishli bo'lsa, kredit eslatmasini tahrirlang va uning qatorlaridan soliq kodini olib tashlang, shunda butun chegirma daromaddan ayiriladi. Qaysi qoida amal qilishini buxgalteringizdan so'rang.
:::

### Mijoz kech to'laganda

U to'liq summani to'lashi kerak. Agar u baribir kamaytirilgan summani to'lagan bo'lsa, hisob-faktura qisman to'lanmagan holda qoladi. Farqni undiring yoki unga qo'lda kredit eslatmasi bering.
