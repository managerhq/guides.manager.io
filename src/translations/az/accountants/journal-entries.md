---
title: "Birbaşa müxabirləşmələr"
description: "Birbaşa müxabirləşmədən (jurnal yazılışından) nə vaxt istifadə etməli, nə vaxt etməməli, formanı necə doldurmalı və ətraflı nümunələrlə tez-tez rast gəlinən düzəlişlər."
---
Birbaşa müxabirləşmə, yəni jurnal yazılışı, Manager-də debet və kreditləri özünüz yazdığınız yeganə yerdir. O, başqa heç bir sənədin əhatə etmədiyi düzəlişlər üçündür.

## Nə vaxt istifadə etməli, nə vaxt yox

Məqsəd üçün ayrıca vərəq varsa, həmişə ondan istifadə edin. O sizə birbaşa müxabirləşmənin vermədiyi nömrələmə, vəziyyətlər, çıxarışlar və hesabatlar verir.

| Birbaşa müxabirləşmədən bunlar üçün istifadə etməyin | Əvəzində bundan istifadə edin |
|---|---|
| Alınmış və ya ödənilmiş pul | `Receipts`, `Payments` |
| Öz hesablarınız arasında pul köçürməsi | `Inter Account Transfers` |
| Nisyə satışlar və alışlar | `Sales Invoices`, `Purchase Invoices` |
| Əmək haqqı | `Payslips` |
| Köhnəlmə | `Depreciation Entries` |
| Mal itkiləri | `Inventory Write-offs` |
| Açılış qalıqları | `Settings` → `Starting Balances` |

Birbaşa müxabirləşmədən bunlar üçün istifadə edin:

- Dövrün sonunda hesablanmış xərclər və qabaqcadan ödənişlər
- Səhv hesaba yazılmış məbləğin düzəldilməsi, ilkin sənədi redaktə edə bilmədikdə
- Mənfəətin ortaqların kapital hesablarına bölüşdürülməsi
- Dividendin elan edilməsi
- Kreditə əlavə olunmuş faizin qeyd edilməsi
- Ümidsiz borcun silinməsi
- Balans hesabları arasında yenidən təsnifləşdirmə

## Formanı doldurun

`Journal Entries` vərəqini açın və `New Journal Entry` düyməsini basın.

| Xana | Nə daxil etməli |
|---|---|
| `Date` | Düzəlişin aid olduğu tarix |
| `Reference` | Nömrə. Manager-in müxabirləşmələri sizin üçün nömrələməsi üçün `Automatic reference` xanasını işarələyin |
| `Narration` | Müxabirləşmənin nə üçün aparıldığı. Onu iki il sonra oxuyacaq adam üçün yazın |
| `Currency` | Yalnız müxabirləşmə xarici valyutada olduqda |

Hər sətirdə bunlar var:

| Sütun | Nə daxil etməli |
|---|---|
| `Account` | Hesab. Nəzarət hesabları alıcını, təchizatçını, işçini, aktivi və s. soruşur |
| `Description` | Sətir üçün məcburi olmayan təfərrüat |
| `Debit` və ya `Credit` | Məbləğ, yalnız bir tərəfdə |
| `Tax Code` | Yalnız sətir vergi hesabatlarında görünməlidirsə. Bax: [Vergi kodu olan sətirlər](#lines-with-a-tax-code) |
| `Project`, `Division` | Onlardan istifadə edirsinizsə və hesab buna imkan verirsə |

Daha çox sətir üçün `Add line` düyməsini basın. Müxabirləşmədə ən azı iki sətir olmalıdır.

**Debetlər kreditlərə bərabər olmalıdır.** Siz işləyərkən Manager fərqi `Out of balance` kimi göstərir. Siyahıda `Status` sütunu `Balanced` və ya `Unbalanced` göstərir. Tarazlaşmamış müxabirləşmədəki hər hansı fərq `Suspense` hesabına yazılır ki, bütövlükdə uçot yenə də taraz olsun.

Sətirlərin altındakı seçimlər:

- `Column` → `Item`, `Description`, `Qty`: mal-materialları hərəkət etdirən müxabirləşmələr üçün əlavə sütunlar, məsələn, [tapdığınız malın mədaxil edilməsi](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: vergi kodu olan sətirlərin vergi hesabatlarında satış, yoxsa alış sayılması.
- `Cash transaction for cash flow statement purposes`: müxabirləşmə pul vəsaitlərinin hərəkətini əks etdirirsə, işarələyin.

### Vergi kodu olan sətirlər

Birbaşa müxabirləşmədə vergi kodu olan məbləğ həmişə vergi **daxil** məbləğdir. Manager onu bölür: vergisiz hissə sətirdəki hesaba, vergi hissəsi isə eyni tərəfdə vergi hesabına gedir. Vergi kodu olmayan sətirlər tam məbləğlə yazılır.

Hər hansı sətirdə vergi kodu olanda `For tax purposes, this is` görünür. Verginin vergi hesabatlarınızın düzgün tərəfinə düşməsi üçün `sale or sale adjustment` və ya `purchase or purchase adjustment` seçin.

::: example Vergiyə cəlb olunmuş xərcin əsas vəsaitə köçürülməsi
Yeni yük maşını üçün rəf 10% vergi daxil 100.00-a başa gəlib və vergisi əvəzləşdirilməklə avtomobil xərci kimi qeyd edilib. Mühasibiniz qərara gəlir ki, vergi də daxil olmaqla bütün 100.00 yük maşınının dəyərinə aiddir və vergini əvəzləşdirmək olmaz.

| Hesab | Vergi kodu | Debet | Kredit |
|---|---|--:|--:|
| Əsas Vəsaitlər, ilkin dəyəri ilə → yük maşını | | 100.00 | |
| Avtomobil xərcləri | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Yük maşınının dəyəri 100.00 artır. Xərc 90.91 azalır, ilk dəfə ona yazılan məbləğ də elə bu idi, əvəzləşdirilmiş 9.09 vergi isə geri qaytarılır.
:::

## Ətraflı nümunələr

Məbləğlər nümunədir. Manager-in daxili hesablarından başqa hesab adları özünüz yaradacağınız hesablardır.

### Xərcin hesablanması

Dekabrda istifadə edilmiş 400 məbləğində elektrik enerjisinin hesabı yanvarda gələcək.

| Hesab | Debet | Kredit |
|---|--:|--:|
| Elektrik | 400.00 | |
| Hesablanmış xərclər | | 400.00 |

Tarix 31 dekabrdır. Hesab yanvarda gələndə alış fakturasını `Electricity` əvəzinə «Hesablanmış xərclər» hesabına daxil edin.

### Qabaqcadan ödənişin qeyd edilməsi

Oktyabrın 1-də bir illik sığorta üçün 1,200 ödəmisiniz və ödəməni «Qabaqcadan ödənilmiş xərclər» hesabına qeyd etmisiniz. 31 dekabra üç ay istifadə olunub.

| Hesab | Debet | Kredit |
|---|--:|--:|
| Sığorta | 300.00 | |
| Qabaqcadan ödənilmiş xərclər | | 300.00 |

### Ümidsiz borcun silinməsi

Alıcı 950 məbləğində 1042 nömrəli fakturanı heç vaxt ödəməyəcək.

| Hesab | Debet | Kredit |
|---|--:|--:|
| Ümidsiz borclar | 950.00 | |
| Debtor borcları → alıcı → 1042 nömrəli faktura | | 950.00 |

Bundan sonra faktura ödənilmiş kimi göstərilir. Gəlir ilk dəfə qeyd edildiyi yerdə qalır, ona görə satış rəqəmləriniz satışı yenə də göstərir, «Ümidsiz borclar» hesabındakı xərc isə onu kompensasiya edir.

Silinmə toplaya bilmədiyiniz pul üçündür. Qaytarılmış mallar, qiymət endirimləri və zəmanət üzrə geri qaytarmalar ümidsiz borc deyil, [kredit notlarıdır](/sales/credit-notes/).

**Fakturaya vergi daxil idisə**, müxabirləşmə vergi qaydalarınızdan asılıdır. Hansının tətbiq edildiyini mühasibinizdən soruşun. 350.00 üstəgəl 10% vergi, cəmi 385.00 olan fakturanı götürək.

*Sizə heç vaxt ödənilməsə də, vergi yenə ödənilməlidir.* Bütün 385.00 məbləğini vergi kodu olmadan silin. 35.00 vergi zərərinizin bir hissəsinə çevrilir.

| Hesab | Debet | Kredit |
|---|--:|--:|
| Ümidsiz borclar | 385.00 | |
| Debtor borcları → alıcı → faktura | | 385.00 |

*Vergini geri almaq olar.* Eyni məbləğləri daxil edin, «Ümidsiz borclar» sətrinə fakturanın vergi kodunu qoyun və `For tax purposes, this is` üçün `sale or sale adjustment` seçin. Manager «Ümidsiz borclar» hesabına 350.00 yazır və `Tax payable` hesabından 35.00 çıxır.

| Hesab | Vergi kodu | Debet | Kredit |
|---|---|--:|--:|
| Ümidsiz borclar | 10% | 385.00 | |
| Debtor borcları → alıcı → faktura | | | 385.00 |

**Alıcı sonda ödəyərsə**, silinməni silməyin. Bundan xəbər tutduğunuz gün əks müxabirləşmə aparın: alıcı və faktura üzrə debet `Accounts receivable`, kredit «Ümidsiz borclar», vergi kodundan istifadə etmişdinizsə, eyni kodla. Faktura yenidən ödənilməmiş olur və mədaxili ona adi qaydada qeyd edirsiniz.

### Alıcının sizə borcunun sizin ona borcunuzla əvəzləşdirilməsi

Bir müəssisə həm alıcınız, həm də təchizatçınızdır. Onlar sizə satış fakturası üzrə 1,000, siz isə onlara alış fakturası üzrə 200 borclusunuz. Birini digəri ilə əvəzləşdirməyə razılaşırsınız.

| Hesab | Debet | Kredit |
|---|--:|--:|
| Kreditor Borcları → təchizatçı → alış fakturası | 200.00 | |
| Debtor borcları → alıcı → satış fakturası | | 200.00 |

Məbləğ iki qalıqdan kiçiyidir. Alış fakturası ödənilmiş kimi göstərilir, satış fakturası üzrə isə alınmalı 800 qalır.

Bir neçə faktura varsa, hər iki sətirdə `Invoice` xanasını `Automatic` vəziyyətində saxlayın. Manager məbləği əvvəlcə ödəmə müddəti ən erkən olan fakturalara aid edir.

Birbaşa müxabirləşmə daxili qeyddir və qarşı tərəfə göndəriləsi heç nə yaratmır, ona görə əvəzləşdirməni onlarla yazılı razılaşdırın. Sənəd mübadiləsinə üstünlük verirsinizsə, onlara alıcı kimi [kredit notu](/sales/credit-notes/) verin və təchizatçı kimi onlar üçün [debet notu](/purchases/debit-notes/) daxil edin, hər birini əvəzləşdirilən məbləğdə.

### Kreditə faizin əlavə edilməsi

Bank kredit qalığınıza 85 faiz əlavə edib.

| Hesab | Debet | Kredit |
|---|--:|--:|
| Faiz xərcləri | 85.00 | |
| Bank krediti | | 85.00 |

### Mənfəətin ortaqlar arasında bölünməsi

İl üzrə 60,000 mənfəət iki ortaq arasında bərabər bölünür.

| Hesab | Debet | Kredit |
|---|--:|--:|
| Bölüşdürülməmiş mənfəət | 60,000.00 | |
| Kapital Hesabları → Ortaq A → Mənfəətdə Təsisçinin payı | | 30,000.00 |
| Kapital Hesabları → Ortaq B → Mənfəətdə Təsisçinin payı | | 30,000.00 |

Bax: [Kapital hesabları](/assets/capital-accounts/).

### Dividendin elan edilməsi

| Hesab | Debet | Kredit |
|---|--:|--:|
| Bölüşdürülməmiş mənfəət | 10,000.00 | |
| Ödəniləcək dividendlər | | 10,000.00 |

Onun sonradan ödənilməsi «Ödəniləcək dividendlər» hesabına yazılan ödəmədir.

## Təkrarlanan birbaşa müxabirləşmələr

Hər ay apardığınız müxabirləşmə üçün, məsələn, qabaqcadan ödənişin xərcə silinməsi, `Settings` → `Recurring Transactions` altında təkrarlanan birbaşa müxabirləşmə qurun. Bax: [Təkrarlanan əməliyyatlar](/customize/recurring-transactions/).

## Müxabirləşmənin əksinin aparılması

Manager-də «əksini apar» düyməsi yoxdur. Hesablanmış xərcin növbəti dövrdə əksini aparmaq üçün müxabirləşməni `View` düyməsi ilə açın, `Clone` düyməsini basın, tarixi dəyişin və debet və kredit məbləğlərinin yerlərini dəyişin.
