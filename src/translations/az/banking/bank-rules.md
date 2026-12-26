---
title: "Bank qaydaları"
description: "Manager-ə idxal edilmiş bank əməliyyatlarını təsvirlərindəki sözlərə görə sizin əvəzinizə kateqoriyalaşdırmağı öyrədin."
sourceHash: "aab639849be3"
---
Bank qaydası belə deyir: «idxal edilmiş əməliyyat bu cür görünürsə, onu belə kateqoriyalaşdır». Bir neçə ay qayda yaratdıqdan sonra hər idxalın böyük hissəsi öz-özünə kateqoriyalaşır.

Qaydalar yalnız idxal edilmiş, kateqoriyalaşdırılmamış əməliyyatlara tətbiq olunur. Onlar əl ilə daxil etdiyiniz və ya artıq kateqoriyalaşdırdığınız əməliyyatları heç vaxt dəyişmir.

## Qayda yaradın

Ən asan yol kateqoriyalaşdırılmamış əməliyyatlar siyahısından başlamaqdır: uyğun qaydası olmayan əməliyyatın yanındakı düymə ilə qayda yaradın. Manager təsviri sizin əvəzinizə doldurur.

Həmçinin `Settings` → `Bank Rules` bölməsinə keçə bilərsiniz. Orada iki siyahı var: daxil olan pul üçün `Receipt Rules` və çıxan pul üçün `Payment Rules`. `New Receipt Rule` və ya `New Payment Rule` düyməsini basın.

### Şərtlər

Qaydanın uyğun gəlməsi üçün bütün şərtlər ödənməlidir.

| Şərt | Mənası |
|---|---|
| `If bank account is:` | Qayda yalnız bu hesaba tətbiq olunur. İstənilən hesab üçün boş saxlayın |
| `... and amount is` | `Any amount`, yaxud müəyyən rəqəmlə `Exactly`, `More than` və ya `Less than` |
| `... and description contains` | Bir və ya bir neçə söz, yaxud ifadə. Əməliyyatın təsvirində onların hər biri olmalıdır. Böyük və kiçik hərflərin fərqi yoxdur |

Qaydada ən azı bir təsvir sözü olmalıdır. Heç bir sözü olmayan qayda heç vaxt uyğun gəlmir.

### Nəticə

| Xana | Mənası |
|---|---|
| `Paid by` və ya `Payee` | Əməliyyata yazılacaq alıcı, təchizatçı və ya başqa ad |
| Sətirlər | Bir və ya bir neçə sətir; hər birində `Account` və ya `Item`, istəyə görə isə `Description`, `Tax Code` və `Division` |

Əməliyyatı bölmək üçün birdən çox sətir əlavə edin. Hər sətir üçün ya `Exact amount`, ya da `Percentage` göstərilir. Faizlər dəqiq məbləğlər çıxıldıqdan sonra qalan hissəyə tətbiq olunur.

## Nümunələr

**İcarəyə verənə icarə haqqı**

- Təsvirdə var: `ACME PROPERTY`
- Sətir: hesab `Rent`

**Həmişə kiçik olan bank haqları**

- Təsvirdə var: `FEE`
- Məbləğ: `Less than` 50
- Sətir: hesab `Bank charges`

**30%-i şəxsi olan telefon hesabı**

- Təsvirdə var: `TELCO MOBILE`
- 1-ci sətir: hesab `Telephone`, `Percentage` 70
- 2-ci sətir: hesab `Capital Accounts` → sahibkar → şəxsi ehtiyaclar üçün götürülən vəsait, `Percentage` 30

**Köçürmə ilə ödəyən daimi alıcı**

- Təsvirdə var: `BLUE HARBOUR CAFE`
- Kim ödəyib: alıcı Blue Harbour Café
- Sətir: hesab `Accounts receivable` → Blue Harbour Café

Bundan sonra Manager pulu həmin alıcının ən köhnə ödənilməmiş fakturasına aid edir. Bax [Ödənişin alınması](/sales/getting-paid/).

## Birdən çox qayda uyğun gəldikdə

Manager ən konkret olanını seçir: təsvir sözlərinin ümumi uzunluğu ən böyük olan qaydanı. Beləliklə, `FUEL STATION MAIN ST` üçün qayda `FUEL` üçün qaydadan üstün olur.

## Qaydaları tətbiq edin

1. `Bank and Cash Accounts` tabında `Uncategorized Receipts` və ya `Uncategorized Payments` altındakı rəqəmi basın.
2. Uyğun qaydası olan sətirlərdə təklif olunan hesab göstərilir.
3. Qayda səhv olduğuna görə təklif səhvdirsə, sətirdə `Edit Bank Rule` düyməsini basın və qaydanı düzəldin.
4. Razı olduğunuz sətirləri və ya hamısını işarələyin.
5. `Batch Update` düyməsini basın.

`Edit` vasitəsilə əl ilə kateqoriyalaşdırdığınız əməliyyatlar siyahıdan dərhal çıxır, buna görə işarələdikləriniz adətən yalnız qaydaların uyğun gəldiyi əməliyyatlar olur.

## Yaxşı qaydalar üçün məsləhətlər

- **Unikal olan ən qısa mətndən istifadə edin.** Bank təsvirlərində çox vaxt dəyişən tarixlər və istinad nömrələri olur. `NETFLIX.COM 0412 REF 88213` deyil, `NETFLIX` yazın.
- **Fərqləndirmək üçün məbləğ şərtindən istifadə edin:** onunla eyni vəsait alana gedən iki fərqli ödənişi, məsələn, aylıq və illik abunəni ayırmaq olar.
- **Adı qaydaya yazın.** İdxal edilmiş əməliyyatlar alıcı və ya təchizatçı göstərilmədən gəlir. `Paid by` və ya `Payee` xanasını doldurmağın ən asan yolu qaydadır.
- **Birdəfəlik əməliyyatlar üçün qayda yaratmayın.** Bir daha təkrarlanmayacaq əməliyyatı `Edit` ilə kateqoriyalaşdırmaq heç vaxt ikinci dəfə istifadə etməyəcəyiniz qayda yaratmaqdan tezdir.
- **Təklifləri tətbiq etməzdən əvvəl yoxlayın.** `SHELL` sözünə uyğun gələn qayda «SHELLEY CONSULTING» üçün də uyğun gələcək.
- **Təmizlik aparın.** Artıq işləmədiyiniz təchizatçılar üçün qaydaları qeyri-aktiv kimi işarələyin.
