---
title: "Aralıq hesab"
description: "Aralıq hesab nədir, məbləğlər ona nəyə görə düşür və onu necə sıfırlamaq olar."
sourceHash: "a7119c5a9774"
---
`Suspense` Manager-in məbləğin hara aid olduğunu bilmədiyi zaman onu qoyduğu yerdir. Mühasibatda belə hesaba aralıq hesab deyilir. O, uçotun tarazlığı pozulmadan yarımçıq işi yadda saxlamağa imkan verir.

O, `Summary` tabında, `Equity` altında, yalnız qalığı olanda görünür. **Tamamlanmış uçotda aralıq hesab sətri olmur.**

`Suspense` hesabını yaratmaq, adını dəyişmək, köçürmək və ya silmək olmur və o, hesablar planında göstərilmir. Formada boş hesab xanasında boz rənglə `Suspense` yazılıbsa, siz nəsə seçənədək məbləğ ora gedəcək.

## Məbləğlər aralıq hesaba nəyə görə düşür

| Səbəb | Necə düzəltməli |
|---|---|
| Mədaxil, ödəmə və ya faktura sətrində nə `Account`, nə də `Item` var | Sənədi açın və hesabı seçin |
| Hələ kateqoriyası müəyyən edilməmiş idxal olunmuş bank əməliyyatları | Kateqoriyalarını müəyyən edin: bax [Bank çıxarışlarının idxalı](/banking/import-bank-statements/) |
| Sətirdə nəzarət hesabı istifadə olunur, amma subhesab yoxdur, məsələn, alıcısız `Accounts receivable` və ya aktivsiz `Fixed assets, at cost` | Alıcını, təchizatçını, aktivi, işçini və ya digər subhesabı seçin |
| Debetləri və kreditləri fərqlənən jurnal yazılışı (Manager-də «Birbaşa Müxabirləşmə») | Yazılışı düzəldin |
| `Fixed total` işarələnmiş, sətirlərinin cəmi isə yekuna bərabər olmayan mədaxil və ya ödəmə | Sətirləri və ya yekunu düzəldin |
| Bank hesabı seçilməmiş mədaxil və ya ödəmə | Hesabı seçin |
| Hesabı təyin edilməmiş qeyri-mal-material maddəsi | Maddədə hesabı `Settings` → `Non-inventory Items` altında təyin edin |
| Hesabı təyin edilməmiş əmək haqqı maddəsi | Hesabı `Settings` → `Payslip Items` altında təyin edin |
| `Paid by` xanasında heç nə seçilməmiş xərc iddiası | İddianı açın və kimin ödədiyini seçin |

## Sıfırlayın

1. `Summary` tabında `Suspense` qalığına klikləyin.
2. Manager ona təsir edən hər əməliyyatı sadalayır.
3. Hər birini `Edit` düyməsi ilə açın və tamamlayın.

Sonuncusu düzələndə sətir yox olur.

::: warning Aralıq hesabı jurnal yazılışı ilə sıfırlamayın
Qalığı başqa yerə köçürən jurnal yazılışı sətri yox edir, hər xətalı əməliyyatı isə olduğu kimi saxlayır. Onda həm mühasibat balansı, həm də mənfəət və zərər hesabatı səhv olur və problemləri tapmaq xeyli çətinləşir. Əməliyyatların özlərini düzəldin.
:::

::: tip Çoxunu birdən
Onlarla əməliyyat eyni səbəbdən aralıq hesabdadırsa, məsələn, yüzlərlə idxal edilmiş bank sətri, onları bir-bir düzəltməyin. İdxal edilmiş sətirlər üçün [bank qaydalarından](/banking/bank-rules/), qalan hər şey üçün `Batch Update` funksiyasından istifadə edin. Bax: [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/).
:::

## Nə vaxtsa aralıq hesaba qəsdən yazılış aparmalıyammı?

Bəzən, qısa müddətə. Pul daxil olubsa və siz hələ onun nə üçün olduğunu bilmirsinizsə, onu hesabsız qeyd etmək təxmin etməkdən yaxşıdır: o, `Suspense` hesabında, unuda bilməyəcəyiniz yerdə duracaq. Öyrənən kimi qayıdıb düzəldin.

Ondan heç nə üçün daimi yer kimi istifadə etməyin və vergi bəyannaməsi və ya mühasibiniz üçün hesabat hazırlamazdan əvvəl onu sıfırlayın.
