---
title: "Hesablararası köçürmələr"
description: "Pulu öz bank və kassa hesablarınız arasında elə köçürün ki, o, gəlir və ya xərc kimi görünməsin."
sourceHash: "5e8de1d3eefe"
---
Pulu hesablarınızın birindən digərinə köçürmək təşkilatı nə varlandırır, nə də kasıblaşdırır. O, bir hesabda gəlir, digərində isə xərc kimi görünməməlidir. Manager-də bunun üçün ayrıca sənəd var: hesablararası köçürmə.

Tipik köçürmələr:

- Kassadakı nağd pulun banka təhvil verilməsi
- Xırda xərclər kassasının doldurulması
- Pulun əmanət hesabına köçürülməsi
- Kredit kartı borcunun ödənilməsi
- Vəsaitin xarici valyutalı hesabla əsas hesabınız arasında köçürülməsi

## Köçürməni qeydə alın

`Inter Account Transfers` tabını `Customize` vasitəsilə aktiv edin. Onu açın və `New Inter Account Transfer` düyməsini basın.

| Xana | Nə daxil edilir |
|---|---|
| `Date` | Pulun köçürüldüyü gün |
| `Reference` | İstəyə bağlı |
| `Description` | İstəyə bağlı |
| `Paid from` | Pulun çıxdığı hesab |
| `Amount` | Nə qədər |
| `Received in` | Pulun daxil olduğu hesab |

Hesablardan hər hansı birinin gözləmədə olan əməliyyatları ola bilirsə, hər tərəfin öz `Cleared` xanası olur, çünki pul bir bankdan bazar ertəsi çıxıb digərinə çərşənbə günü çata bilər.

`Create` düyməsini basın. Bir hesab eyni məbləğ qədər azalır, digəri isə artır.

Köçürmə `Receipts` və ya `Payments` tablarında görünmür. Onu `Inter Account Transfers` tabında və iki hesabın hər birinin əməliyyatlarında görürsünüz.

Köçürmənin qeydə alınması heç bir pulu hərəkət etdirmir. Köçürməni yenə də bankda etməli və ya nağd pulu özünüz aparmalısınız.

## Valyutalar arasında köçürmələr

İki hesab müxtəlif valyutalardadırsa, `Received in` xanasının yanında ikinci `Amount` xanası görünür. Birinci hesabdan nə qədər çıxdığını və ikinciyə nə qədər daxil olduğunu yazın. Bankın sizə verdiyi məzənnə bu iki məbləğdən məlum olur.

Hər iki hesab bir-birindən fərqli xarici valyutalardadırsa, Manager-in köçürməni əsas valyutanızda qiymətləndirə bilməsi üçün `Exchange rate` xanası da görünür. Bax [Xarici valyuta ilə əməliyyatlar](/currencies/transactions/).

## Köçürmələr və idxal edilmiş bank çıxarışları

Hər iki hesab üçün çıxarışları idxal etdikdə köçürmə iki dəfə görünür: bir hesabın çıxarışında ödəmə, digərininkində isə mədaxil kimi. Birini xərc, digərini gəlir kimi kateqoriyalaşdırsaydınız, hər ikisi səhv olardı.

Hər ikisini `Inter Account Transfers` hesabına kateqoriyalaşdırın və hər birində digər bank hesabını seçin:

| İdxal edilmiş sətir | Hesab | Sonra seçin |
|---|---|---|
| Əsas hesabdan 2,000 məbləğində ödəmə | `Inter Account Transfers` | Əmanət hesabı |
| Əmanət hesabına 2,000 məbləğində mədaxil | `Inter Account Transfers` | Əsas hesab |

Bu ikisi bir-birini silir. `Inter Account Transfers` tranzit hesabdır: pul onun içindən keçir və sonda qalığı sıfır olmalıdır.

Çıxarışları iki hesabdan yalnız biri üçün idxal edirsinizsə, bunun əvəzinə köçürməni əl ilə hesablararası köçürmə kimi qeydə alın və idxal edilmiş sətri ötürün, əks halda digər hesab öz tərəfini heç vaxt almayacaq.

::: warning Hesablararası köçürmələr hesabında qalıq
`Summary` tabında `Inter Account Transfers` hesabında qalıq görünürsə, köçürmənin bir tərəfi çatışmır: ödəmə ora kateqoriyalaşdırılıb, ona uyğun mədaxil isə yox, yaxud məbləğlər fərqlənir. Əməliyyatları görmək və qarşılığı olmayanı tapmaq üçün qalığı basın.
:::

Bunu sizin əvəzinizə [bank qaydası](/banking/bank-rules/) edə bilər. Məsələn: təsvirdə `TRANSFER TO SAVINGS` var, hesab `Inter Account Transfers`.
