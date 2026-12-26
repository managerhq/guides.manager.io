---
title: "Dəstlər və istehsal sifarişləri"
description: "Bir neçə mal-materialı bir komplekt kimi satın və materialları hazır məhsula çevirin."
sourceHash: "874ed90b192b"
---
Başqa mal-materiallardan ibarət mal-materiallar üçün iki funksiya var. Onlar bir cəhətdən fərqlənir: **dəstin** özü heç vaxt anbarda olmur, **istehsal sifarişi** isə anbarda olan yeni mal-material yaradır.

| | Mal-material dəsti | İstehsal sifarişi |
|---|---|---|
| Nədir | Bir sətirlə satılan komplekt | Nəyinsə hazırlanması barədə qeyd |
| Özünün anbar miqdarı var | Yox | Bəli: hazır məhsul |
| Komponentlər anbardan nə vaxt çıxır | Satış anında | İstehsal anında |
| Nə üçün yararlıdır | Hədiyyə dəstləri, başlanğıc dəstləri, satılanda yığılan komplektlər | İstehsal, anbar üçün yığma, yenidən qablaşdırma |

## Mal-material dəstləri

### Dəst yaradın

`Settings` → `Inventory Kits` bölməsinə keçin, `New Inventory Kit` düyməsini basın.

| Xana | Nə daxil etməli |
|---|---|
| `Item code`, `Item name` | Dəst sənədlərdə necə görünür |
| `Unit Name` | Məcburi deyil |
| `Bill of materials` | Bir dəstdəki mal-materiallar və hər birinin miqdarı |
| `Autofill` xanaları | Standart təsvir, satış qiyməti və vergi kodu |
| `Custom income account` | Dəst satışları `Inventory - sales` hesabından başqa yerə getməlidirsə |

### Dəst satın

Satış fakturasında, sifarişində və ya təklifində `Item` xanasında dəsti seçin. Alıcı bir qiyməti olan bir sətir görür.

Pərdə arxasında hər komponentin miqdarı onun bir dəstdəki miqdarının satılmış dəstlərin sayına hasili qədər azalır və hər komponentin maya dəyəri satışın maya dəyərinə keçir.

::: example
«Qəhvə başlanğıc dəsti» 1 qəhvəüyüdən və 2 paket qəhvə dənəsindən ibarətdir və 90-a satılır. Siz 3 dəst satırsınız.

- Gəlir: 270.
- Ehtiyat: qəhvəüyüdənlər 3 ədəd, qəhvə dənəsi paketləri 6 ədəd azalır.
- Satışın maya dəyəri: 3 × qəhvəüyüdənin vahid maya dəyəri + 6 × qəhvə dənəsinin vahid maya dəyəri.
:::

Yığma mərhələsi yoxdur və dəstin özü üçün sayılası heç nə yoxdur.

## İstehsal sifarişləri

İstehsal sifarişi belə deyir: «bu tarixdə bu materiallardan istifadə etdik və həmin mal-materialdan bu qədər hazırladıq».

### Quraşdırma

1. Materiallar və hazır məhsul üçün mal-materiallar yaradın.
2. `Customize` vasitəsilə `Production Orders` tabını işə salın.

### İstehsalı qeydə alın

`New Production Order` düyməsini basın.

| Xana | Nə daxil etməli |
|---|---|
| `Date` | İstehsalın başa çatdığı vaxt |
| `Reference` | Məcburi deyil |
| `Inventory Location` | Harada baş verib. Materiallar bu anbardan götürülür, hazır məhsul da bu anbara qoyulur |
| `Description` | Məcburi deyil |
| `Finished item`, `Qty` | Nə hazırladınız və neçə ədəd |
| `Bill of materials` | Hər material və onun bir vahid üçün yox, bütün partiya üçün istifadə olunmuş **ümumi** miqdarı |
| `Add non-inventory cost into production` | Material olmayan xərcləri əlavə etmək üçün işarələyin. Hər sətirdə `Account` və `Amount` olur |

### Nə edir

- Hər materialın miqdarı azalır.
- Hazır məhsulun miqdarı artır.
- Materialların həmin tarixdəki vahid maya dəyərləri ilə dəyəri və əlavə etdiyiniz xərclər birlikdə hazır məhsulun maya dəyəri olur.

::: example
40 kq meyvədən (vahid maya dəyəri 2.00), 30 kq şəkərdən (vahid maya dəyəri 1.00) və 100 bankadan (vahid maya dəyəri 0.50) 100 banka mürəbbə hazırlayırsınız. 60 əmək xərci əlavə edirsiniz.

| | Miqdar | Vahid maya dəyəri | Maya dəyəri |
|---|--:|--:|--:|
| Meyvə | 40 | 2.00 | 80.00 |
| Şəkər | 30 | 1.00 | 30.00 |
| Bankalar | 100 | 0.50 | 50.00 |
| Əmək (əlavə edilmiş xərc) | | | 60.00 |
| **100 banka mürəbbə** | | | **220.00** |

Hər banka mürəbbə 2.20-yə başa gəlir.
:::

### Əmək və qaimə xərclərinin əlavə edilməsi

`Add non-inventory cost into production` məbləği başqa hesabdan çıxarıb hazır məhsulun maya dəyərinə keçirir. Nümunədə 60 seçdiyiniz hesabın, adətən əmək haqqı xərcləri hesabınızın kreditinə yazılır və `Inventory on hand` hesabının bir hissəsi olur. Həmin əmək haqqı xərci mənfəət və zərər hesabatına ödənildiyi vaxt əmək haqqı kimi yox, mürəbbə satılanda satışın maya dəyəri kimi düşür.

### Sonra «İnventar Xərclərinin Korreksiyası»nı işə salın

Hazır məhsulun maya dəyəri onun materiallarının vahid maya dəyərlərindən asılıdır, hazır məhsulun öz vahid maya dəyərini isə `Inventory Cost Correction` təyin edir. İstehsal sifarişlərini daxil etdikdən sonra onu işə salın. O, bir istehsal sifarişinin məhsulu başqasının materialı olan zəncirləri də emal edir. [Mal-materialların maya dəyərinin hesablanması](/inventory/costing/) bölməsinə baxın.

### Anbardakı mal-materialın təmiri və yaxşılaşdırılması

İstehsal sifarişi artıq əlinizdə olan mal-materialın maya dəyərinə, ondan əlavə ədəd hazırlamadan, xərc də əlavə edə bilər. Mal-materialı `Finished item` kimi daxil edin, `Qty` isə 0 olsun. İstifadə olunmuş hissələri `Bill of materials` siyahısına yazın və əməyi `Add non-inventory cost into production` ilə əlavə edin.

Hissələr anbardan çıxır. Onların maya dəyəri və əmək hazır məhsulun dəyərinə əlavə olunur. Onun miqdarı dəyişmir, ona görə də orta maya dəyəri artır.

::: example
Avtomobil satıcısı satışdakı hər avtomobili mal-material kimi, ehtiyat hissələrini də mal-material kimi saxlayır. İşlənmiş avtomobili satmazdan əvvəl emalatxana anbardan iki yeni təkər taxır və 80 əmək xərci çəkir. İstehsal sifarişində avtomobil miqdarı 0 olan hazır məhsul kimi göstərilir, materialların siyahısında iki təkər, əlavə xərc kimi isə 80 yazılır. Təkərlər anbardan çıxır, avtomobilin maya dəyəri isə təkərlərin maya dəyəri üstəgəl 80 qədər artır. Avtomobil satılanda bu tam maya dəyəri satışın maya dəyəri olur.
:::

### Bilməli olduğunuz şeylər

- İstehsal bir addımda qeydə alınır. Ayrıca «bitməmiş istehsal» mərhələsi yoxdur: istehsal sifarişini mallar hazır olanda daxil edin.
- Faktiki istifadə olunmuş materiallar reseptdən fərqlənirsə, faktiki istifadə olunanı daxil edin.
- Yenidən qablaşdırmaq, məsələn, 25 kq-lıq kisəni 1 kq-lıq paketlərə bölmək üçün istehsal sifarişindən istifadə edin: material 1 kisə, hazır məhsul isə 25 paketdir.

## Hansından istifadə etməliyəm?

- Hazır məhsulu rəfdə saxlayırsınız və neçə ədəd olduğunu bilmək istəyirsiniz: istehsal sifarişi.
- Komplekti yalnız sifariş veriləndə yığırsınız: dəst.
