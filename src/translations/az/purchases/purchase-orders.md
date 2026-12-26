---
title: "Alış təklifləri, sifarişlər və mal-material mədaxilləri"
navTitle: "Sifarişlər və mal-material mədaxilləri"
description: "Təchizatçılardan qiymət soruşun, sifariş verin və malların gəlişini fakturadan ayrı qeydə alın."
sourceHash: "a1ae255f2e3c"
---
Bu üç sənəd alış fakturasının ətrafında dayanır. Onların heç biri hesablarınıza təsir etmir.

| Sənəd | Nə deyir | Hesablara təsir edir | Ehtiyat miqdarlarına təsir edir |
|---|---|---|---|
| Alış təklifi | «Bu neçəyə başa gələr?» və ya «Təchizatçı bunu təklif edib» | Xeyr | Xeyr |
| Alış sifarişi | «Bunu sifariş edirik» | Xeyr | `Qty on order` |
| Alış fakturası | «Təchizatçıya borcumuz var» | Bəli | Bəli |
| Mal-material mədaxili | «Mallar gəlib» | Xeyr | Bəli |

Yalnız sizə lazım olandan istifadə edin. Malı piştaxtadan alıb aparan təşkilata bunların heç biri lazım deyil.

## Zəncir

`Copy to` ilə hər biri növbətisinə kopyalana bilər:

1. Alış təklifi → `New Purchase Order`
2. Alış sifarişi → mallar gələndə `New Goods Receipt`
3. Alış sifarişi → faktura gələndə `New Purchase Invoice`

Yeni sənəd yarandığı sənədlə əlaqələndirilir.

`Copy to` satışdan alışa da keçir. Malı yalnız alıcı sifariş verdikdən sonra alırsınızsa, satış təklifini, satış sifarişini və ya satış fakturasını açın və `Copy to` → `New Purchase Order` seçin. Sətirlər köçürülür, təchizatçını isə siz seçirsiniz. Sətirlər bir neçə təchizatçıya aiddirsə, hər biri üçün bir dəfə kopyalayın və aidiyyəti olmayan sətirləri silin.

## Alış təklifləri

`Purchase Quotes` tabını aktivləşdirin. Ondan təchizatçıların təkliflərini qeydə almaq və ya sorğu göndərmək üçün istifadə edin.

İstədiklərinizi qiymətsiz sadalayan və təchizatçılara göndərilən sənəd hazırlamaq üçün `Request for quotation` xanasını işarələyin.

Təchizatçı cavab verəndə ya sorğunu redaktə edin, `Request for quotation` işarəsini götürün və onun qiymətlərini doldurun, ya da sorğunu olduğu kimi saxlayıb təchizatçının təklifini ikinci alış təklifi kimi daxil edin. İkinci üsulda hər ikisinin qeydi qalır.

| Status | Nə vaxt |
|---|---|
| `Active` | Açıqdır |
| `Accepted` | Ondan alış sifarişi və ya alış fakturası yaradılıb |
| `Cancelled` | `Cancelled` xanasını işarələmisiniz |

## Alış sifarişləri

`Purchase Orders` tabını aktivləşdirin. `New Purchase Order` düyməsini klikləyin, təchizatçını və sətirləri daxil edin, sonra sifarişi `Email`, `PDF` və ya `Print` ilə təchizatçıya göndərin.

| Sütun | Mənası |
|---|---|
| `Order Amount` | Sifarişin dəyəri |
| `Invoice Amount` | Sifarişlə əlaqələndirilmiş alış fakturalarının cəmi |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` və ya `Invoiced` |
| `Qty on order` | Mal-materiallar üçün: hələ gəlməli olan miqdar |
| `Delivery Status` | `Qty on order` sıfır olmayana qədər `Pending`, sonra `Delivered` |

Mal-materiallar üzrə alış sifarişi həmin mal-materialların `Qty on order` göstəricisini artırır. Beləcə malın yolda olduğunu bilirsiniz və səhvən təkrar sifariş vermirsiniz.

Alış sifarişinin sətirlərində `Project` göstərilə bilər. [Layihələr](/accountants/divisions-and-projects/) tabı faktura yazılmamış alış sifarişlərini öhdəlik götürülmüş xərclər kimi göstərir.

Yerinə yetirilməyəcək sifarişdə `Cancelled` xanasını işarələyin.

## Mal-material mədaxilləri

Mal-material mədaxili malların fiziki olaraq gəldiyini qeydə alır. Onda miqdarlar olur, qiymətlər olmur.

### Mal-material mədaxilləri mənə lazımdırmı?

| Vəziyyətiniz | Mal-material mədaxillərindən istifadə edilsin? |
|---|---|
| Anbar ehtiyatı saxlamırsınız | Xeyr |
| Mallar və faktura birlikdə və ya demək olar ki, eyni vaxtda gəlir | Xeyr. Alış fakturalarında `Also acts as goods receipt` xanasını işarələyin |
| Mallar fakturadan əvvəl və ya sonra gəlir və nəyin gəlmədiyini bilməlisiniz | Bəli |
| Bir neçə anbarınız var və malların hara getdiyini qeydə almalısınız | Bəli |

::: warning Mal-material alırsınızsa, ikisindən birini seçin
Mal-materiallar üzrə alış fakturası Manager-də malları sizin edir, lakin onları rəfinizə qoymur. Mal-material mədaxili daxil edilənə və ya fakturada `Also acts as goods receipt` işarələnənə qədər onlar `Qty to receive` göstəricisində gözləyir.

Mal-material mədaxillərindən istifadə etmək istəmirsinizsə, alış fakturaları üçün `Form Defaults` bölümündə `Also acts as goods receipt` xanasını işarələyin.
:::

### Mal-material mədaxili yaradın

`Goods Receipts` tabını aktivləşdirin. Alış sifarişindən və ya fakturadan kopyalayın, yaxud `New Goods Receipt` düyməsini klikləyin.

| Xana | Nə daxil edilir |
|---|---|
| `Date` | Malların gəldiyi tarix |
| `Reference` | Öz nömrəniz və ya təchizatçının təhvil-təslim qaiməsinin nömrəsi |
| `From` | Təchizatçı |
| `To` | Malların yerləşdirildiyi anbar |
| Sifariş və faktura əlaqələri | Alış sifarişi və alış fakturası |
| Sətirlər | `Item`, `Qty` |

O, `Qty on hand` göstəricisini artırır və `Qty to receive` göstəricisini azaldır. Bax: [Manager-in izlədiyi miqdarlar](/inventory/quantities/).

## Natamam çatdırılmalar

Təchizatçı sifariş edilmiş 100 ədəddən 80-ni göndərir.

1. 80 ədəd üçün mal-material mədaxili. `Qty on hand` 80 artır.
2. Təchizatçı 100-ün hamısına faktura yazırsa, qalanı gələnə qədər `Qty to receive` 20 göstərir.
3. Yalnız 80-ə faktura yazırsa, sifariş `Partially Invoiced` statusunu, `Qty on order` isə 20 göstərir.
