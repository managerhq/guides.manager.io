---
title: "İnvestisiyalar"
description: "Təşkilatın sahib olduğu səhmləri və digər qiymətli kağızları qeydə alın və onları bazar dəyəri ilə göstərin."
sourceHash: "7a347889c95d"
---
`Investments` tabı təşkilatın sahib olduğu qiymətli kağızlar üçündür: səhmlər, fond payları, istiqrazlar. Manager hər birinin miqdarını izləyir və onları mühasibat balansında bazar dəyəri ilə göstərir.

Bu tab müddətli əmanətlər və ya yığım hesabları üçün deyil, onlar [bank hesablarıdır](/banking/bank-accounts/). Təşkilatın öz avadanlığı üçün də deyil, o, [əsas vəsaitdir](/assets/fixed-assets/).

## Qurulma

1. `Customize` vasitəsilə `Investments` tabını aktivləşdirin.
2. `New Investment` düyməsini klikləyin. `Name` xanasını doldurun, istəsəniz `Code` xanasına, məsələn, birja tikerini yazın.

İki hesab yaranır: `Investments` (aktiv) və `Investment gains (losses)` (gəlir).

## Alış

Ödəmə qeydə alın.

1. Miqdar sütununu aktivləşdirin: `Column` → `Qty` işarələyin.
2. Sətirdə `Investments` hesabını, sonra investisiyanı seçin.
3. Alınmış miqdarı `Qty` xanasına yazın və qiyməti daxil edin.

## Satış

Eyni qaydada mədaxil qeydə alın: `Investments` hesabı, investisiya, satılmış miqdar üçün `Qty` və qiymət. Miqdarı müsbət ədəd kimi daxil edin. Ödəmə sizdə olan vahidlərin sayını artırır, mədaxil isə azaldır.

## Broker haqqı və digər haqlar

Satış üzrə haqq aldığınız pulu azaldır. Onu mədaxilə ikinci sətir kimi, «Broker haqları» kimi bir xərc hesabına, **mənfi** məbləğlə əlavə edin.

::: example
Siz 10 səhmi 75.00-dən satırsınız və broker 15.00 tutur. Mədaxildə `Investments` hesabına 75.00-dən 10 səhm sətri və «Broker haqları» hesabına −15.00 sətri olur. Cəm, yəni 735.00, bank hesabınıza daxil olan məbləğdir.
:::

Alış üzrə haqq ödəmədə ikinci, müsbət sətirdir. Onun xərc hesabına yazılması, yoxsa `Investments` → investisiya hesabına yazılmaqla investisiyanın dəyərinə əlavə edilməsi vergi və uçot qaydalarınızdan asılıdır. Mühasibinizdən soruşun.

## Bazar qiymətləri

`Settings` → `Investment Market Prices` bölümünə keçin və `New Investment Market Price` düyməsini klikləyin. `Date` xanasında tarixi, `Investment` xanasında investisiyanı göstərin və bir vahidin qiymətini daxil edin. Qiymət xarici valyutada verilibsə, valyutanı seçin.

Qiymətləndirmənin yenilənməsini istədiyiniz hər dəfə qiymət əlavə edin: məsələn, hər ayın və ya ilin sonunda.

## İnvestisiyalar necə qiymətləndirilir

Mühasibat balansı hər investisiyanı **miqdar × hesabat tarixinə və ya ondan əvvələ olan ən son bazar qiyməti** ilə göstərir.

Bu dəyərlə ödədiyiniz məbləğ arasındakı fərq mənfəət və zərər hesabatında `Investment gains (losses)` hesabına yazılır. Xarici valyutalarda olduğu kimi, Manager bunu hesabat hər dəfə hazırlananda hesablayır. Siz heç vaxt yenidən qiymətləndirmə yazılışı etmirsiniz.

`Investments` tabı hər investisiya üçün `Qty`, `Market price` və `Market value` göstərir.

::: example
Siz 100 səhmi 20.00-dən alırsınız: dəyəri 2,000. İlin sonunda bazar qiyməti 23.00-dir.

- Mühasibat balansı: `Investments` 2,300.
- Mənfəət və zərər: `Investment gains (losses)` 300.

Növbəti il 100 səhmin hamısını 22.00-dən satırsınız və 2,200 alırsınız. Həmin il 100 zərər göstərir. İki il ərzində qazanc 200-dür, yəni həqiqətən qazandığınız məbləğ.
:::

`Reports` → `Realized investment gains (losses)` qazancın faktiki satışlardan yaranan hissəsini göstərir.

İnvestisiya üçün tarixi hesabat tarixində və ya ondan əvvəl olan bazar qiyməti mövcud olmayana qədər o, ödədiyiniz məbləğlə uçota alınır.

## Dividendlər və faizlər

«Dividend gəliri» kimi bir gəlir hesabına mədaxil qeydə alın. O, investisiyanın miqdarını və dəyərini dəyişmir.
