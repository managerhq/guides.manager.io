---
title: "Xarici valyuta ilə əməliyyatlar"
description: "Xarici valyuta ilə bağlı fakturalar, mədaxillər, ödəmələr və köçürmələr, o cümlədən xarici fakturanın əsas valyutalı bank hesabından ödənilməsi."
sourceHash: "0b6732fe6993"
---
Xarici valyuta ilə əməliyyatın daxil edilməsi hər hansı başqa əməliyyatın daxil edilməsi ilə eynidir, sadəcə bir-iki əlavə xana olur. Hansı xanaların görünəcəyi əməliyyatda iştirak edənlərin valyutalarından asılıdır.

## Hər iki tərəfdə eyni valyuta

Avro alıcısı avro bank hesabınıza ödəyir. Avro təchizatçısına həmin hesabdan ödənilir.

Sənəd avro ilədir. Yuxarıda `Exchange rate` xanası görünür.

- Onu boş saxlasanız, Manager `Exchange Rates` cədvəlinizdən sənədin tarixinə və ya ondan əvvələ olan ən son məzənnəni doldurur.
- Yaxud faktiki məzənnəni yazın.

Məzənnə sənəddə saxlanılır və onunla qalır. Cədvəli sonradan dəyişmək saxlanılmış sənədləri dəyişmir.

Eyni şey fakturalara da aiddir: avro alıcısına satış fakturası avro ilədir və onun `Exchange rate` xanası var.

## Müxtəlif valyutalar: valyuta məbləği xanası

Çox vaxt iki tərəf müxtəlif valyutalarda olur. Avro alıcısı ödəyir, pul isə dollar bank hesabınıza dollarla daxil olur.

Sətrin hesabı valyutası sənədin valyutasından fərqlənən birinə aiddirsə, həmin sətirdə digər valyutanın kodu ilə adlandırılmış əlavə xana görünür. Gəlin onu **valyuta məbləği** adlandıraq.

Bu halda hər iki məbləği daxil edirsiniz, yəni məhz bank çıxarışınızda və fakturada olan məlumatı:

| Xana | Daxil edin |
|---|---|
| Sətrin məbləği | Bank hesabında hərəkət edən məbləğ, bank hesabının valyutasında |
| Valyuta məbləği | Bunun bağladığı məbləğ, alıcının və ya təchizatçının valyutasında |

Məzənnə bu iki məbləğdən məlum olur. Onu heç vaxt özünüz hesablamalı olmursunuz.

Bu xana `Accounts receivable`, `Accounts payable`, `Employee clearing account` hesablarına, özəl hesablara və bank hesablarına aid sətirlərdə görünür.

### Nümunə: dollar hesabına ödənilən avro fakturası

Avro alıcısına 1,000 EUR məbləğində faktura yazmısınız. Bankınız hesabınıza 1,150 USD mədaxil edir.

Mədaxildə:

- `Received in`: USD bank hesabı.
- Sətir: `Accounts receivable` → alıcı → faktura.
- Məbləğ: 1,150.00.
- Valyuta məbləği (EUR): 1,000.00.

Faktura avro ilə tam ödənilib. Bank hesabınız 1,150 dollar artıb.

### Nümunə: avro təchizatçısına dollar hesabından ödəmə

Təchizatçının fakturası 2,000 EUR-dur. Bankınız hesabınızdan 2,240 USD silir.

Ödəmədə:

- `Paid from`: USD bank hesabı.
- Sətir: `Accounts payable` → təchizatçı → faktura.
- Məbləğ: 2,240.00.
- Valyuta məbləği (EUR): 2,000.00.

### Nümunə: əsas valyutalı alıcı xarici valyutalı hesaba ödəyir

Dollar alıcısı fakturasının 500 USD-sini avro hesabınıza ödəyir və hesaba 455 EUR mədaxil olunur.

- `Received in`: EUR bank hesabı. Məbləğ: 455.00.
- Valyuta məbləği (USD): 500.00.

### Valyuta məbləğini boş saxlasanız

Manager sənədin tarixinə `Exchange Rates` cədvəlindən istifadə edərək çevirir. Nəticə nadir hallarda faktura ilə tam üst-üstə düşür və fakturada kiçik qalıq qalır. Valyuta məbləğini bildiyiniz hər halda daxil edin.

## Öz hesablarınız arasında köçürmələr

Müxtəlif valyutalardakı hesablar arasında [hesablararası köçürmədə](/banking/transfers/) `Received in` xanasının yanında ikinci `Amount` xanası görünür. Bir hesabdan nə qədər çıxdığını və digərinə nə qədər daxil olduğunu yazın.

| Hesablar | Nə daxil edirsiniz |
|---|---|
| Əsas valyuta ↔ xarici valyuta | Hər iki məbləğ. Məzənnə onlardan məlum olur |
| Xarici valyuta ↔ başqa xarici valyuta | Hər iki məbləğ, üstəlik pulun çıxdığı hesabın valyutası üçün `Exchange rate`, beləliklə, köçürmə əsas valyutada qiymətləndirilə bilsin |

## Bank haqları və bankın marjası

Bankınızın məzənnəsi adətən bazar məzənnəsindən pis olur və bank haqq da tuta bilər. Həqiqətən baş verəni qeydə alın: hesabınıza faktiki daxil olan və ya ondan çıxan məbləği. Bankın marjası heç bir əlavə iş görmədən `Foreign exchange gains (losses)` hesabına düşür. Çıxarışda ayrıca göstərilən haqq ayrıca ödəmədir, yaxud eyni ödəmədə bank xərcləri hesabına ikinci sətirdir.

## Jurnal yazılışları və xərc iddiaları

Bu ikisinin (jurnal yazılışı Manager-də «Birbaşa Müxabirləşmə» adlanır) öz `Currency` xanası var. Xarici valyutanı seçin və sənəddəki bütün məbləğlər həmin valyutada olacaq, sənədin `Exchange rate` xanasındakı məzənnə ilə çevriləcək.

## Xarici valyuta ilə alınmış mal-material və əsas vəsaitlər

Mal-material ehtiyatları və əsas vəsaitlər həmişə əsas valyutada uçota alınır. Xarici valyutalı alış fakturası öz məzənnəsi ilə çevrilir və həmin əsas valyuta dəyəri malın və ya aktivin maya dəyəri olur. O, sonradan yenidən qiymətləndirilmir. Belə fakturadakı məzənnənin düzgün olduğuna əmin olun, çünki maya dəyərinizi o müəyyən edir.

## Xarici valyutalı fakturanın əsas valyutadakı yekunla çap edilməsi

Xarici alıcıya satış fakturasında yekunu öz valyutanızda da çap etmək üçün `Total amount in base currency` seçimini işarələyin. Bəzi vergi orqanları bunu tələb edir.
