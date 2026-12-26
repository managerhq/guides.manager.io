---
title: "Məzənnə fərqindən qazanc və zərərlər"
description: "«Məfənnə fərqlərindən yaranan mənfəətlər (zərərlər)» hesabındakı rəqəmin haradan gəldiyi, reallaşdırılmış və reallaşdırılmamış qazancın fərqi və onu necə yoxlamaq olar."
sourceHash: "4ab156596423"
---
Xarici valyutada qalıqlarınız varsa, mənfəət və zərər hesabatınızda `Foreign exchange gains (losses)` adlı sətir olur. Siz ona heç vaxt yazılış etmirsiniz. Bu səhifə Manager-in həmin rəqəmi necə aldığını izah edir.

## Hesablama

Hər dəfə müəyyən tarixə hesabat hazırlandıqda Manager xarici valyutalı hər bank hesabı, alıcı, təchizatçı, işçi və özəl hesab üçün bunları edir:

1. Hesabat tarixinə qədər **xarici valyutadakı** qalığı cəmləyir.
2. Hər əməliyyatın daxil edildiyi məzənnədən istifadə edərək həmin qalığın **əsas valyutada** hansı məbləğlə uçota alındığını cəmləyir.
3. Xarici valyutadakı qalığı **bağlanış məzənnəsi** ilə çevirir: bu, hesabat tarixinə və ya ondan əvvələ olan ən son məzənnədir.
4. 3-cü və 2-ci addımlar arasındakı fərq qazanc və ya zərərdir.

Mühasibat balansı qalığı bağlanış məzənnəsi ilə hesablanmış dəyərdə göstərir. Qazanc və ya zərər `Foreign exchange gains (losses)` hesabına gedir.

Dövr üzrə mənfəət və zərər hesabatı həmin rəqəmin dövrün başlanmasından bir gün əvvəl ilə dövrün bitdiyi gün arasındakı **dəyişməsini** göstərir.

::: example
Avro bank hesabında 5,000 EUR var. Avrolar məzənnə 1.08 olanda daxil olub, buna görə uçotda onlar 5,400 USD kimi göstərilir.

| Hesabat tarixi | Bağlanış məzənnəsi | Mühasibat balansındakı dəyər | Bu tarixə qazanc (zərər) |
|---|--:|--:|--:|
| 31 mart | 1.10 | 5,500 | 100 |
| 30 aprel | 1.07 | 5,350 | (50) |

Aprel üzrə mənfəət və zərər hesabatı 150 zərər göstərir: +100-dən −50-yə hərəkət.
:::

## Reallaşdırılmış və reallaşdırılmamış

| | Mənası |
|---|---|
| **Reallaşdırılmamış** | Qalıq hələ açıqdır. Qazanc kağız üzərində mövcuddur və növbəti məzənnə ilə dəyişəcək |
| **Reallaşdırılmış** | Qalıq ödənilib və ya çevrilib. Qazanc qətidir |

Mənfəət və zərər hesabatı bu ikisini **ayırmır**. `Foreign exchange gains (losses)` ümumi məbləğdir.

Reallaşdırılmış hissəni görmək üçün `Reports` → `Realized Currency Gains and Losses` hesabatından istifadə edin. O, hesablaşmaları `Acquisition cost`, `Settlement amount` və `Realized Gain` göstəriciləri ilə sadalayır. Reallaşdırılmamış hissə mənfəət və zərər hesabatındakı rəqəmlə bu hesabatın yekunu arasındakı fərqdir.

::: accountant
Reallaşdırılmış qazanc hesabatı bütün qalıqları hesab üzrə deyil, **valyuta üzrə** bir hovuzda birləşdirir və hovuzun hər azalmasını hovuzun orta məzənnəsi ilə qiymətləndirir. Buna görə eyni xarici valyutadakı iki hesab arasında köçürmə reallaşdırma sayılmır. Vergi qaydalarınız başqa üsul, məsələn, fakturalar üzrə «ilk mədaxil, ilk məxaric» üsulunu tələb edirsə, onu Manager-dən kənarda hesablayın.
:::

## Ən vacib məzənnə: bağlanış məzənnəsi

Hər xarici valyutalı qalığın mühasibat balansındakı dəyəri hesabat tarixinə və ya ondan əvvələ olan ən son məzənnədən asılıdır. Son avro məzənnəniz yanvara aiddirsə və siz iyun mühasibat balansını hazırlayırsınızsa, avrolar yanvar məzənnəsi ilə qiymətləndirilir.

Dövrün sonuna hesabatlar hazırlamazdan əvvəl dövrün son tarixi üçün məzənnəni daxil edin. Bax [Valyutaların qurulması](/currencies/setup/).

Ümumiyyətlə heç bir məzənnə yoxdursa, Manager ilkin məzənnəyə, o da yoxdursa, 1-ə qayıdır.

## Mən heç nə dəyişmədiyim halda rəqəm niyə dəyişir

Çünki o, hər dəfə yenidən hesablanır. Yeni məzənnə əlavə etdikdə tarixi həmin gündə və ya ondan sonra olan hər hesabat üçün bağlanış məzənnəsi dəyişir. Bu, belə nəzərdə tutulub: qalıqlar cari dəyərdə məhz bu yolla qalır.

Keçmiş dövrün hesabatları yalnız tarixi həmin dövrün daxilində və ya ondan əvvəl olan məzənnə əlavə etsəniz, yaxud redaktə etsəniz və ya həmin dövrdəki əməliyyatları redaktə etsəniz dəyişir. Bunun qarşısını almaq üçün [qadağa tarixindən](/accountants/lock-date/) istifadə edin.

## Qalığın yoxlanılması

1. `Summary` tabında nəzarət hesabını, məsələn, `Accounts receivable` hesabını basın.
2. Xarici alıcının qalığını basın.
3. Əməliyyatlar siyahısında hər məbləğ alıcının valyutasında və əsas valyutada, yenidən qiymətləndirmə isə ayrıca sətir kimi göstərilir.

Xarici valyutada qalığın sıfır, əsas valyutada qalığın isə sıfırdan fərqli olması normaldır: həmin əsas valyuta məbləği bağlanmış əməliyyatlar üzrə reallaşdırılmış qazanc və ya zərərdir.

## Tez-tez rast gəlinən problemlər

| Əlamət | Ehtimal olunan səbəb |
|---|---|
| Nəhəng qazanc və ya zərər | Valyuta üçün məzənnə yoxdur (buna görə 1 götürülüb), məzənnə tərsinə daxil edilib və ya sənəd səhv məzənnə ilə saxlanılıb |
| Tam ödənilmiş fakturada hələ də kiçik qalıq görünür | Mədaxildə valyuta məbləği olmayıb, buna görə cədvəldəki məzənnə istifadə olunub. Mədaxili redaktə edin və xarici valyutadakı məbləği daxil edin |
| Xarici valyutalı bank hesabının Manager-dəki qalığı bankdakından fərqlənir | **Xarici** valyutada müqayisə edin. Əsas valyutadakı dəyər heç vaxt bankın göstərdiyi heç bir rəqəmlə üst-üstə düşməyəcək |
| Əsas valyutada olduğunu düşündüyünüz hesabda qazanclar görünür | Onun `Currency` xanası doldurulub. Qeydi yoxlayın |

## Yenidən qiymətləndirmə üzrə jurnal yazılışı etməliyəmmi?

Xeyr. Jurnal yazılışını (Manager-də «Birbaşa Müxabirləşmə») «hər ehtimala qarşı» da etməyin: Manager yenə də öz yenidən qiymətləndirməsini tətbiq edəcək və qazanc iki dəfə hesablanacaq.
