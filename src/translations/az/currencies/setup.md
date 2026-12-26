---
title: "Valyutaların qurulması"
description: "Əsas valyutanı təyin edin, xarici valyutaları əlavə edin və məzənnələri daxil edin."
sourceHash: "679d68fe80f9"
---
Valyuta sazlamaları `Settings` → `Currencies` bölməsindədir. Orada üç hissə var: `Base Currency`, `Foreign Currencies` və `Exchange Rates`.

## Əsas valyuta

Uçotunuzun və hesabatlarınızın aparıldığı valyuta. Adətən bu, fəaliyyət göstərdiyiniz və vergi ödədiyiniz ölkənin valyutasıdır.

`Base Currency` bölməsini açın və doldurun:

| Xana | Nümunə |
|---|---|
| `Code` | USD |
| `Name` | ABŞ dolları |
| Məbləğdən əvvəlki simvol | $ |
| Məbləğdən sonrakı simvol | (boş) |
| Onluq yerlərin sayı | 2 |

::: warning Bir dəfə təyin edin
Əsas valyutanı əməliyyatları daxil etməzdən əvvəl seçin və sonradan dəyişməyin. Kodu və ya onluq yerlərin sayını sonradan dəyişmək heç bir məbləği çevirmir.
:::

## Xarici valyutalar

`Foreign Currencies` bölməsini açın və işlədiyiniz hər valyuta üçün `New Foreign Currency` düyməsini basın. Xanalar əsas valyutadakı ilə eynidir.

Valyutadan istifadəni dayandırdıqda onu `Inactive` kimi işarələyin.

İlk xarici valyutanı əlavə etdikdə `Foreign exchange gains (losses)` hesabı yaranır və bank hesablarında, alıcılarda, təchizatçılarda, işçilərdə və özəl hesablarda valyuta xanaları görünür.

## Məzənnələr

`Exchange Rates` bölməsini açın və `New Exchange Rate` düyməsini basın.

| Xana | Nə daxil edilir |
|---|---|
| `Date` | Məzənnənin qüvvəyə mindiyi tarix |
| `Currency` | Xarici valyuta |
| `Exchange rate` | Xarici valyutanın bir vahidinin əsas valyutanın neçə vahidinə bərabər olduğu |

Formada, məsələn, `1 EUR = [ ] USD` yazılır. Məzənnə sizdə əks istiqamətdədirsə, xananın yanındakı düymə ilə onu çevirin ki, `1 USD = [ ] EUR` yazılsın.

### Məzənnələrdən necə istifadə olunur

- Məzənnə **öz tarixindən** həmin valyuta üçün daxil etdiyiniz **növbəti məzənnəyə qədər** qüvvədədir. Hər gün üçün məzənnəyə ehtiyac yoxdur.
- Sənədə məzənnə lazım olduqda Manager sənədin tarixinə və ya ondan əvvələ olan ən son məzənnəni götürür.
- Hesabat xarici qalığı qiymətləndirdikdə hesabat tarixinə və ya ondan əvvələ olan ən son məzənnəni götürür.

### Məzənnələri nə qədər tez-tez daxil etməli

| Vəziyyətiniz | Məzənnələri daxil edin |
|---|---|
| İldə bir neçə xarici valyuta əməliyyatı | Hər əməliyyatın tarixində və ilin sonunda |
| Müntəzəm xarici ticarət | Ən azı ayda bir dəfə, ayın sonunda |
| Nəticələrinizə əhəmiyyətli təsir edən xarici valyutalı bank qalıqları | Hər dəfə hesabat hazırladıqda |

Həmişə **ilin son günü** üçün məzənnə daxil edin ki, mühasibat balansı xarici qalıqları bağlanış məzənnəsi ilə qiymətləndirsin.

::: warning Məzənnə yoxdursa, 1 götürülür
Manager valyuta üçün ümumiyyətlə heç bir məzənnə tapmasa, 1-dən istifadə edir: bir avro bir dollar kimi hesablanır. Heç nə sizi xəbərdar etmir. Xarici qalıq kəskin şəkildə səhv görünürsə, valyutanın məzənnələrinin olub-olmadığını yoxlayın.
:::

### Məzənnələrin yüklənməsi

`Settings` → `Web Services` bölməsinə keçin və məzənnə xidmətini aktiv edin. Bundan sonra məzənnə xanalarının yanında yeniləmə düyməsi görünür və o, həmin tarix üçün məzənnəni yükləyir.

### Sənədlərdəki məzənnələrin yoxlanılması

Hər sənəd saxlanıldığı zamankı məzənnəni özündə saxlayır. `Exchange Rates` siyahısında hər məzənnənin dövrünə neçə əməliyyatın düşdüyünü göstərən `Transactions` sütunu var. Hər əməliyyatın öz məzənnəsini cədvəldəki məzənnə ilə müqayisə etmək və məzənnələri gec daxil etmisinizsə, onları kütləvi şəkildə yeniləmək üçün onu basın.

## Kimin və nəyin xarici valyutada olduğunu göstərin

Bunların hər birində `Currency` xanasında valyutanı seçin:

- [Bank və kassa hesabları](/banking/bank-accounts/)
- [Alıcılar](/sales/customers/)
- [Təchizatçılar](/purchases/suppliers/)
- [İşçilər](/payroll/employees/)
- [Özəl hesablar](/assets/special-accounts/)

Əsas valyuta üçün boş saxlayın.

::: warning Valyutanı ilk əməliyyatdan əvvəl seçin
Alıcının, təchizatçının və ya bank hesabının valyutasını onu yaratdığınız zaman təyin edin. Onu sonradan dəyişdikdə həmin qeyd üzrə mövcud olan hər məbləğ yeni valyutada olan məbləğ kimi yozulur.
:::

İki valyutada faktura yazılan alıcı üçün iki alıcı kartı lazımdır, hər valyutaya bir.

## İlkin qalıqlar

Xarici valyutalı qalıqlarla başlayırsınızsa, hər valyuta üçün məzənnəni `Settings` → `Starting Balances` → `Exchange Rates` altında daxil edin. O, xarici valyutalı ilkin qalıqları çevirir və siz tarixli məzənnə daxil edənə qədər istifadə olunan məzənnədir. Bax [İlkin qalıqlar](/accountants/starting-balances/).
