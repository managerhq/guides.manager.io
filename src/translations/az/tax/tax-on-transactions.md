---
title: "Əməliyyatlarda vergi"
description: "Sətrə vergi kodunun qoyulması, vergi daxil və vergi xaric məbləğlər və işarə qutusunun sənədlər arasında necə fərqləndiyi."
sourceHash: "faf4d62d41a2"
---
Ən azı bir [vergi kodunuz](/tax/tax-codes/) olan kimi əməliyyatlarınızın sətirlərində `Tax Code` sütunu görünür. Sətirdə kodu seçin və Manager həmin sətir üçün vergini hesablayacaq.

## Vergi daxil, yoxsa xaric

Qiymət vergidən **əvvəl** («100 üstəgəl vergi») və ya vergi **daxil olmaqla** («vergi daxil 110») göstərilə bilər. Hansı növ rəqəm yazdığınızı Manager-ə siz bildirirsiniz.

<div data-widget="tax"></div>

10% dərəcə ilə 110 məbləği üçün hesablama:

| Yazdığınız | Mənası | Vergi | Xalis | Yekun |
|---|---|--:|--:|--:|
| 110, vergi xaric | Vergidən əvvəl 110 | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, vergi daxil | Vergi daxil 110 | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Vergi hər sətir üzrə hesablanır və yuvarlaqlaşdırılır.

## İşarə qutusu müxtəlif sənədlərdə fərqlidir

Çoxları burada çaşır.

| Sənəd | Məbləğlər necə qəbul olunur | Dəyişmək üçün işarələyin |
|---|---|---|
| Satış təklifləri, sifarişləri və fakturaları; kredit notlar | Vergi **xaric** | `Amounts are tax inclusive` |
| Alış təklifləri, sifarişləri və fakturaları; debit notlar | Vergi **xaric** | `Amounts are tax inclusive` |
| Xərc iddiaları | Vergi **xaric** | `Amounts are tax inclusive` |
| Mədaxillər və ödəmələr | Vergi **daxil** | `Amounts are tax exclusive` |
| Jurnal yazılışları (Manager-də «Birbaşa Müxabirləşmələr») | Həmişə vergi **daxil** | – |

Məntiq belədir: faktura adətən vergidən əvvəlki qiymətlərdən qurulur. Mədaxil və ya ödəmə isə bankda faktiki hərəkət etmiş məbləğdən başlayır və bu məbləğə vergi daxildir.

Həmişə eyni üsulla işləyirsinizsə, işarə qutusunu həmin tab üçün `Form Defaults` vasitəsilə təyin edin.

::: warning Mal-material qiymətləri çevrilmir
Mal-materialda və ya qeyri-mal-material maddəsində saxlanmış satış və ya alış qiyməti olduğu kimi doldurulur. İşarə qutusunu işarələmək və ya işarəni götürmək onu yenidən hesablamır. Qiymətlərinizə verginin daxil olub-olmadığını qərarlaşdırın və işarə qutusunu buna uyğun qoyun.
:::

## Uçota nə yazılır

Xalis məbləğ sətirdəki hesaba gedir. Vergi isə vergi kodunun hesabına, adətən `Tax payable` hesabına gedir.

100 üstəgəl 10% vergi ilə satış:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Debtor borcları | 110.00 | |
| Satış | | 100.00 |
| Ödənilməli vergi | | 10.00 |

100 üstəgəl 10% vergi ilə alış:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Təmir | 100.00 | |
| Ödənilməli vergi | 10.00 | |
| Kreditor Borcları | | 110.00 |

Hər ikisindən sonra `Tax payable` sıfırdır: 10 yığmısınız və 10 ödəmisiniz.

## Vergi kodundan istifadə etməməli olduğunuz sətirlər

- **Fakturanın ödənilməsi.** `Accounts receivable` və ya `Accounts payable` hesabına yazılan mədaxil və ya ödəmə sətrində vergi kodu olmur. Vergi artıq fakturada nəzərə alınıb.
- **Satış və ya alış olmayan pul:** köçürmələr, kreditlər, sahibin pulu, əmək haqları.
- **Vergi orqanına ödəniş.** Bu, `Tax payable` hesabına vergi kodu olmadan yazılan ödəmədir.
- **Vergini əvəzləşdirə bilmədiyiniz alışlar.** Tam məbləği vergi kodu olmadan daxil edin ki, vergi maya dəyərinin bir hissəsi olsun.

## Qismən şəxsi xərclər

Alışın bir hissəsi sahibin şəxsi istifadəsi üçündürsə, həmin hissənin vergisini adətən əvəzləşdirmək olmur. Alışı iki sətrə bölün: vergi kodu ilə biznes payı və vergisi də daxil olmaqla, vergi kodu olmadan sahibə yazılan şəxsi pay.

::: example 10% vergi daxil 110-luq yanacaq, yarısı şəxsi
Məbləğlərə verginin daxil olduğu ödəmədə daxil edilib:

| Sətir | Hesab | Məbləğ | Vergi kodu |
|---|---|--:|---|
| Biznes payı | Avtomobil xərcləri | 55.00 | GST 10% |
| Şəxsi pay | Sahibin kapital hesabı, götürülən vəsait kimi | 55.00 | Yoxdur |

| Hesab | Debit | Kredit |
|---|--:|--:|
| Avtomobil xərcləri | 50.00 | |
| Ödənilməli vergi | 5.00 | |
| Kapital Hesabları (sahib) | 55.00 | |
| Pul vəsaitləri və onların ekvivalentləri | | 110.00 |

10 vergidən yalnız 5-i əvəzləşdirilir və vergi hesabatları 50 məbləğində alış göstərir.
:::

Eyni bölgü alış fakturasında və ya xərc iddiasında da işləyir. Hansı paya icazə verildiyini mühasibinizdən soruşun.

## Jurnal yazılışlarında vergi

Jurnal yazılışının sətri vergi hesabatlarında görünməlidirsə, ona vergi kodu verin. Məbləğ vergi daxil kimi qəbul olunur və Manager vergini ondan ayırır. Sətrin satış, yoxsa alış sayıldığını bildirmək üçün `For tax purposes, this is` xanasından istifadə edin.

## Bir sənəddə müxtəlif dərəcələr

Hər sətrin öz vergi kodu var, ona görə bir fakturada standart, güzəştli və sıfır dərəcəli sətirlər birlikdə ola bilər.

## Çap olunmuş sənədlərdə vergi sütunu

Hər sətrin vergisini çap etmək üçün sənəddə `Show tax amount column` seçimini işarələyin. Hər vergi kodu üzrə yekunlar aşağıda çap olunur.

## Kassa metodu ilə vergi

Vergini faktura yazanda deyil, ödəniş alanda bəyan edirsinizsə, hər şeyi yenə də eyni qaydada daxil edirsiniz. Vergi hesabatlarında `Accounting method` olaraq `Cash basis` seçin. Bax [Vergi hesabatları](/tax/tax-reports/).
