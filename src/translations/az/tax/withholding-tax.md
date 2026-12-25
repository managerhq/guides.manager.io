---
title: "Ödəmə mənbəyində tutulan vergi"
description: "Alıcılar sizə borclu olduqları məbləğin bir hissəsini tutub dövlətə ödəməli olduqda və ya siz təchizatçılara münasibətdə eyni şeyi etməli olduqda."
---
Bəzi ölkələrdə fakturanı ödəyən tərəf məbləğin müəyyən faizini tutmalı və onu təchizatçının adından vergi orqanına ödəməlidir. Təchizatçı daha az pul alır və bu vergini əvəzləşdirmək üçün arayış əldə edir.
Bu, [vergi kodları](/tax/tax-codes/) ilə uçota alınan satış vergisindən, ƏDV-dən və ya GST-dən fərqlidir. Olduğunuz yerdə ödəmə mənbəyində tutulan vergi (Manager-də «Mənbədən Vergi») yoxdursa, bu səhifəni ötürün.

O həm də işçilərin əmək haqqından tutulan vergidən fərqlidir; həmin vergi [hesablanmış əmək haqqındakı](/payroll/payslips/) tutulmadır.

Manager hər iki istiqaməti dəstəkləyir.

| İstiqamət | Kim tutur | Sazlama |
|---|---|---|
| Alınacaq | Alıcılarınız sizə ödədikləri məbləğdən tutur | `Withholding tax receivable` |
| Ödəniləcək | Siz təchizatçılara ödədiyiniz məbləğdən tutursunuz | `Withholding tax payable` |

## Aktivləşdirmək

`Settings` → `Withholding tax` bölməsinə keçin və birini və ya hər ikisini işarələyin. Hər biri öz balans hesabını və fakturalara `Withholding tax` işarə qutusunu əlavə edir.

Mənbədən vergi yalnız fakturalarda qeyd olunur. Mədaxildə və ya ödəmədə belə işarə qutusu yoxdur, ona görə mənbədən vergi tutulan satış, hətta yerindəcə ödənilsə belə, satış fakturası kimi daxil edilməlidir.

## Alıcılar sizdən vergi tutanda

### Fakturada

Satış fakturasında `Withholding tax` seçimini işarələyin və faizlə `Rate` və ya `Amount` daxil edin.

`Rate` fakturanın yekun məbləğinə, o cümlədən ondakı satış vergisinə, ƏDV-yə və ya GST-yə tətbiq olunur. Sizdə qayda fərqlidirsə, məsələn vergidən əvvəlki məbləğin faizi və ya müxtəlif sətirlər üçün müxtəlif dərəcələrdirsə, rəqəmi özünüz hesablayın və `Amount` kimi daxil edin.

Fakturanın yekun məbləği dəyişmir. Tutulan hissə alıcının sizə olan borcundan çıxılır və yenə də alıcı üzrə aparılan ayrıca qalığa keçirilir: `Withholding tax receivable`.

::: example
1,000 məbləğində faktura. Alıcı 10% tutmalıdır.

| Hesab | Debet | Kredit |
|---|--:|--:|
| Debtor borcları (alıcı) | 900.00 | |
| Mənbədən Vergisi üzrə Debitor Borc (alıcı) | 100.00 | |
| Satış | | 1,000.00 |

Alıcı sizə 900 ödəyir və faktura tam ödənilmiş olur.
:::

`Customers` vərəqində `Withholding tax receivable` sütunu var; o, hər alıcının tutduğu və hələ arayışla təsdiqləmədiyi məbləği göstərir.

[Kredit notda](/sales/credit-notes/) da eyni `Withholding tax` işarə qutusu var. Vergi tutulmuş fakturanı kredit notla azaldanda ondan istifadə edin ki, tutulan məbləğ də azalsın.

### Arayış gələndə

Alıcı sizə 100-ü vergi orqanına ödədiyini təsdiq edən arayış verir.

Ən sürətli yol `Customers` vərəqindəndir: `Withholding tax receivable` sütununda alıcının rəqəmini, sonra `New Receipt` düyməsini klikləyin. Alıcı artıq doldurulmuş olur. `Date`, `Amount` və `Description` sahələrini doldurun; təsvir kimi, məsələn, arayışın nömrəsini yazın.

Və ya `Customize` vasitəsilə `Withholding Tax Receipts` vərəqini aktivləşdirin və `New Withholding Tax Receipt` düyməsini klikləyin. Bu vərəqdə qeyd etdiyiniz bütün arayışlar sadalanır.

| Hesab | Debet | Kredit |
|---|--:|--:|
| Mənbədən Vergi | 100.00 | |
| Mənbədən Vergisi üzrə Debitor Borc (alıcı) | | 100.00 |

`Withholding tax` aktivdir: sizin adınızdan artıq ödənilmiş və öz vergi borcunuzla əvəzləşdirə biləcəyiniz vergi. Bu hesab ilk mənbədən vergi mədaxilini qeyd etdikdən sonra görünür.

### Əvəzləşdirməni vergi bəyannamənizdə istifadə edəndə

Əvəzləşdirmə Manager-də deyil, vergi bəyannaməsində tələb olunur. Bundan sonra əvəzləşdirdiyiniz məbləği `Withholding tax` hesabını kreditləşdirən [birbaşa müxabirləşmə](/accountants/journal-entries/) ilə silin. Nəyin debetləşdiriləcəyi bu məbləğin kimin vergisini ödədiyindən asılıdır:

| Vergi | Debet |
|---|---|
| Təşkilatın vergisidir, məsələn mənfəət vergisi | Onun azaltdığı vergi xərci və ya vergi öhdəliyi hesabı |
| Mülkiyyətçinin şəxsi gəlir vergisidir, məsələn fərdi sahibkarda və ya ortaqlıqda | Mülkiyyətçinin kapital hesabı, götürülən vəsait kimi |

| Hesab | Debet | Kredit |
|---|--:|--:|
| Mənfəət vergisi xərci | 100.00 | |
| Mənbədən Vergi | | 100.00 |

Hansının tətbiq olunduğunu mühasibiniz deyəcək.

## Siz təchizatçılardan vergi tutanda

### Alış fakturasında

Alış fakturasını tam dəyəri ilə, adi hesabları və vergi kodları ilə daxil edin. Sonra `Withholding tax` seçimini işarələyin və dərəcəni və ya məbləği daxil edin. Tutulan vergi sizin xərciniz deyil: xərc tam məbləğdə qalır, yalnız təchizatçıya borcunuz azalır.

::: example
Təchizatçının 2,000 məbləğində fakturası. Siz 5% tutmalısınız.

| Hesab | Debet | Kredit |
|---|--:|--:|
| Məsləhət xidməti haqları | 2,000.00 | |
| Kreditor Borcları (təchizatçı) | | 1,900.00 |
| Ödənilməli Mənbədən Vergi (təchizatçı) | | 100.00 |

Təchizatçıya 1,900 ödəyirsiniz.
:::

`Suppliers` vərəqində `Withholding tax payable` sütunu var.

### Verginin vergi orqanına ödənilməsi

`Suppliers` vərəqində `Withholding tax payable` sütununda təchizatçının rəqəmini, sonra `New Payment` düyməsini klikləyin. Ödəmə `Withholding tax payable` üçün sətirlə açılır, təchizatçı və borc məbləği artıq doldurulmuş olur. Bank hesabını seçin və yadda saxlayın.

`Payments` vərəqindən də başlaya bilərsiniz: sətirdə `Withholding tax payable` hesabını, sonra təchizatçını seçin.

| Hesab | Debet | Kredit |
|---|--:|--:|
| Ödənilməli Mənbədən Vergi (təchizatçı) | 100.00 | |
| Pul vəsaitləri və onların ekvivalentləri | | 100.00 |

Bu, təchizatçıya olan borcunuzu dəyişmir. Qalan 1,900-ü ona adi qaydada ödəyin.

Təchizatçılara arayış verməlisinizsə və ya onları bəyannamədə sadalamalısınızsa, `Withholding tax payable` sütunundakı hər rəqəmin arxasındakı ekran həmin təchizatçı üzrə tutulmuş və ödənilmiş hər məbləği göstərir.

## Yerli qaydalara görə yoxlanmalı olanlar

Dərəcələr, hansı ödənişlərin əhatə olunduğu, faizin satış vergisindən əvvəl, yoxsa sonra tətbiq edildiyi və arayışların necə göründüyü ölkənizdən asılıdır. Mühasibinizdən və ya vergi orqanından soruşun və hesablama fakturanın sadə faizi olmayanda `Rate` əvəzinə `Amount` daxil edin.
