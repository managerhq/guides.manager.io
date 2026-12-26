---
title: "Təchizatçılara ödəmə"
description: "Təchizatçı fakturalarının ödənilməsini, qismən ödəmələri, avans ödəmələrini və qarşılıqlı əvəzləşdirməni qeydə alın."
sourceHash: "f6985db32757"
---
Təchizatçının fakturasını ödəyəndə `Accounts payable` hesabına ödəmə qeydə alırsınız. Xərc alış fakturasını daxil etdiyiniz zaman artıq nəzərə alınıb, ona görə də ödəmə yenidən xərc hesabına yazılmamalıdır.

## Qısa yol

1. Alış fakturasını `View` ilə açın.
2. `Copy to` → `New Payment` klikləyin.
3. Manager təchizatçını, hesabı, fakturanı və ödəniləcək qalığı özü doldurur. `Date` xanasında tarixi göstərin və `Paid from` xanasında hesabı seçin.
4. `Create` düyməsini klikləyin.

## Uzun yol

Yeni ödəmədə:

1. `Payee`: `Supplier`, sonra təchizatçını seçin.
2. Sətirdə `Account`: `Accounts payable`. Sonra `Supplier` xanasında təchizatçını, `Invoice` xanasında isə fakturanı seçin və ya onu `Automatic` vəziyyətində saxlayın.
3. Məbləği daxil edin.

## Ödəmə nə edir

| Hesab | Debit | Kredit |
|---|--:|--:|
| Kreditor Borcları (təchizatçı) | 550.00 | |
| Pul vəsaitləri və onların ekvivalentləri (bank hesabı) | | 550.00 |

## Bir ödəmədə bir neçə faktura

Hər faktura üçün bir sətir əlavə edin və ya `Invoice` xanası `Automatic` olan bir sətirdən istifadə edin. Avtomatik uyğunlaşdırma alıcılarda olduğu kimi işləyir: pul təchizatçının ödənilməmiş fakturalarına ödəmə tarixi sırası ilə yönəldilir. Qayda və özünüz sınaya biləcəyiniz nümunə üçün bax: [Ödənişin alınması](/sales/getting-paid/).

Bir təchizatçıya olan bütün borcunuzu hər fakturanı ayrıca göstərməklə ödəmək üçün: `Reports` → `Supplier Statements (Unpaid Invoices)` açın, təchizatçının hesabatına baxın və `Copy to` → `New Payment` klikləyin. Ödəmədə hər ödənilməmiş faktura üçün bir sətir olur. Ödəmədiyiniz sətirləri silin, `Paid from` xanasında hesabı seçin və `Create` düyməsini klikləyin.

## Qismən ödəmələr

Ödədiyiniz məbləği daxil edin. Qalan hissə fakturada `Balance due` kimi qalır.

## Avans ödəmə

Bəzi təchizatçılar malı çatdırmazdan əvvəl depozit istəyirlər.

1. `Accounts payable` → təchizatçı hesabına faktura göstərmədən ödəmə qeydə alın.
2. Təchizatçının statusu `Overpaid` olur: o sizə ya mal, ya da pul borcludur.
3. Onun fakturası gələndə və siz onu daxil edəndə depozit avtomatik olaraq həmin fakturaya tətbiq edilir.

Depozit üzrə:

- Depozit anbar malı üçün olsa belə, `Item` seçməyin. Hələ heç nə alınmayıb. Malları alış fakturası qeydə alır.
- `Tax Code` xanasını boş saxlayın; yalnız vergi qaydalarınız depozitin özünü vergiyə cəlb edirsə doldurun. Əmin deyilsinizsə, mühasibinizdən soruşun.

Eyni yanaşma otel depozitinə, kommunal xidmət təşkilatına avans ödəməyə və ya kirayəçinin mülk sahibinə ödədiyi girova da uyğundur, bir şərtlə ki, təchizatçı sonradan sizə faktura yazsın. Depoziti yalnız alış fakturası sərf edir. Xərc hesabına edilən adi ödəmə onu toxunulmamış saxlayır.

## Erkən ödəməyə görə endirimlər

Təchizatçı 10 gün ərzində ödəsəniz 5% endirim təklif edir. Siz bundan istifadə edirsiniz. Endirim qiymətin azalmasıdır və bunu Manager-ə bildirmək lazımdır, yoxsa fakturanın 5%-i ödənilməmiş qalar.

300.00 üstəgəl 10% vergi ilə faktura 330.00 edir. Siz 313.50 ödəyirsiniz. Endirim 16.50-dir.

**Debit notla.** Təchizatçı üçün [debit not](/purchases/debit-notes/) daxil edin, `Purchase Invoice` xanasında fakturanı seçin:

- Sətir: fakturadakı eyni xərc hesabı və ya nə qədər qənaət etdiyinizi görmək istəyirsinizsə, «Alınmış endirimlər» kimi ayrıca hesab. `Unit price` 16.50, eyni `Tax Code` və `Amounts are tax inclusive` işarələnmiş.

Fakturanın qalığı 313.50-yə düşür. Həmin məbləği ödəyin.

| Hesab | Debit | Kredit |
|---|--:|--:|
| Kreditor Borcları (təchizatçı) | 16.50 | |
| Xərc hesabı | | 15.00 |
| Ödənilməli vergi | | 1.50 |

**Debit notsuz.** Endirimi ödəmənin özünə, mənfi məbləğli ikinci sətir kimi yazın:

| Sətir | Hesab | Vergi kodu | Məbləğ |
|---|---|---|--:|
| 1 | `Accounts payable` → təchizatçı → faktura | | 330.00 |
| 2 | Xərc hesabı | 10% | −16.50 |

Ödəmənin cəmi 313.50 olur, faktura tam ödənilir və yazılışlar eynidir.

Fakturada müxtəlif vergi dərəcəli sətirlər olubsa, hər dərəcə üçün ayrıca endirim sətrindən istifadə edin.

::: warning Endirim vergini azaldırmı?
Əksər ölkələrdə erkən ödəməyə görə endirim qiyməti azaldır, deməli, yuxarıdakı kimi, əvəzləşdirə biləcəyiniz vergini də azaldır. Bəzilərində isə azaltmır. Onda endirim sətrində vergi kodu göstərməyin. Yerli qaydanı yoxlayın.
:::

## Təchizatçı sizə kredit verir

Təchizatçı ona olan borcunuzu azaldırsa, [debit not](/purchases/debit-notes/) daxil edin. Pulu geri göndərirsə, təchizatçıdan `Accounts payable` hesabına mədaxil qeydə alın.

## Alıcı qalığı ilə əvəzləşdirmə

Eyni tərəf həm alıcı, həm də təchizatçıdırsa və iki qalığı qarşılıqlı əvəzləşdirmək barədə razılaşmısınızsa, jurnal yazılışından (Manager-də «Birbaşa Müxabirləşmə») istifadə edin:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Kreditor Borcları → təchizatçı | 300.00 | |
| Debtor borcları → alıcı | | 300.00 |

## Ödəmələrin planlaşdırılması

`Reports` → `Aged Payables` ödənilməmiş fakturaları müddətlərinə görə göstərir. `Purchase Invoices` tabında siyahını `Due date` və ya `Days overdue` sütunu üzrə sıralayın.

## Bank idxalı ilə gələn ödəmələr

İnternet bankçılıqdan ödəyib bank çıxarışını idxal edirsinizsə, ödəmə kateqoriyasız gəlir. Onu `Accounts payable` → təchizatçı kateqoriyasına aid edin. Müntəzəm ödədiyiniz təchizatçılar üçün bunu [bank qaydası](/banking/bank-rules/) edə bilər.
