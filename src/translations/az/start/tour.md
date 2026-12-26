---
title: "Proqramla tanışlıq"
description: "Ekranın hissələri və hər tabda eyni cür işləyən düymələr."
sourceHash: "026399421cb0"
---
Manager hər ekranda eyni görünür. Bir tabın necə işlədiyini öyrəndinizsə, hamısını bilirsiniz.

## Təşkilatlar ekranı

Bu, ilk ekrandır. Burada təşkilatlarınızın siyahısı göstərilir. Təşkilatı açmaq üçün adına klikləyin.

Yuxarı boyunca:

| Element | Nə üçündür |
|---|---|
| `Businesses` | Təşkilatların siyahısına qayıdış |
| `Users` | Sistemə daxil ola bilən şəxslər (server və bulud nəşrləri) |
| `Extensions` | Əlavə modullar, o cümlədən ayrı-ayrı ölkələr üçün hazır vergi sazlamaları |
| `Support` | Kömək ala biləcəyiniz yer |

Yuxarı paneldə dil dəyişdiricisi və qaranlıq rejim açarı da var. Server və bulud nəşrlərində orada adınız və `Logout` göstərilir.

## Təşkilatın daxilində

| Ekranın hissəsi | Orada nə var |
|---|---|
| Yuxarı sol | Təşkilatın adı və `Rename` |
| Yuxarı sağ | `Backup`, `History`, `Emails` və, əgər qoşmalarınız varsa, `Attachments` |
| Sol tərəf | Tablar (Manager-in özü onları «Xənalar» adlandırır). Tabın yanındakı rəqəm oradakı qeydlərin sayıdır |
| Tabların altı | Tabları aktivləşdirən və söndürən `Customize` |
| Sağ tərəf | Hazırda işlədiyiniz tab |
| Hər ekranın aşağısı | İstifadə etdiyiniz Manager versiyasının nömrəsi, boz rəngdə |

İşlədiyiniz tabın üstündəki sətirdə iki kiçik ikon yerləşir:

| İkon | Nə edir |
|---|---|
| Üç xətt | Kiçik ekranda daha çox yer qalsın deyə soldakı tabları ikonlara qədər kiçildir. Tabın adını görmək üçün kursoru ikonun üzərinə gətirin. Adları geri qaytarmaq üçün xətlərə yenidən klikləyin |
| Maska | Kimsə ekranınızı görə biləndə, məsələn, piştaxta qarşısındakı alıcı və ya masanızın yanındakı qonaq, `Summary` tabındakı və siyahılardakı rəqəmləri bulanıq edir. Ekranda belə bir bildiriş görünür: `Obscure mode is on. Financial figures are concealed.` Yalnız bir rəqəmi oxumaq üçün kursoru onun üzərinə gətirin. Formalar, baxış ekranları və hesabatlar bulanıq edilmir |

Hər iki seçim təşkilatda deyil, brauzerinizdə yadda saxlanılır.

## Tab bir siyahıdır

`Customers` kimi bir taba klikləyəndə siyahı açılır. Bütün siyahılar eyni cür işləyir.

| İdarəetmə elementi | Harada | Nə edir |
|---|---|---|
| `New Customer`, `New Receipt`, … | Yuxarı sağda, mavi | Yeni qeyd əlavə etmək üçün boş forma açır |
| `Search` | Yuxarı sağda | Yazdığınız mətnin olmadığı sətirləri gizlədir |
| `Edit` | Hər sətrin əvvəlində | Qeydi dəyişmək üçün formanı açır |
| `View` | Hər sətrin əvvəlində | Çapa və ya e-poçtla göndərilməyə hazır son sənədi göstərir |
| Sütun başlıqları | Siyahının yuxarısında | Çeşidləmək üçün klikləyin |
| Mavi rəngli rəqəmlər | Siyahının içində | Nədən ibarət olduqlarını görmək üçün klikləyin |
| `Edit columns` | Aşağı sağda | Siyahıda hansı sütunların və hansı ardıcıllıqla göstəriləcəyini seçin |
| `Form Defaults` | Aşağı sağda | Yeni qeydlərin hansı ilkin dəyərlərlə açılacağını təyin edin |
| `Batch Operations` | Aşağı sağda | Bir dəfəyə çoxlu qeyd yaradın, dəyişin və ya silin |
| `Copy to clipboard` | Aşağı sağda | Siyahını elektron cədvələ yapışdırmaq üçün kopyalayın |

Son dördü [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/) təlimatında izah olunur.

## Forma qeyd yaradır və ya dəyişir

Formalarda xanalar yuxarıdan aşağı düzülür, düymələr isə aşağıda yerləşir.

| Düymə | Nə edir |
|---|---|
| `Create` | Yeni qeydi yadda saxlayır |
| `Create & add another` | Qeydi yadda saxlayır və növbətisi üçün boş forma açır |
| `Update` | Mövcud qeyddəki dəyişiklikləri yadda saxlayır |
| `Delete` | Qeydi silir. Manager əvvəlcə soruşur: `Are you sure?` |

Formalar haqqında bilməli olduqlarınız:

- **İşarə xanaları əlavə xanaları üzə çıxarır.** Bir çox əlavə imkan işarə xanası şəklindədir. Onu işarələyin və həmin imkana aid xanalar görünəcək. Təlimatda təsvir olunan xananı tapa bilmirsinizsə, həmin adda işarə xanası axtarın.
- **Xanalar yalnız istifadə oluna biləndə görünür.** `Tax Code` yalnız vergi kodu yaratdıqdan sonra görünür. `Currency` yalnız xarici valyuta əlavə etdikdən sonra görünür. `Division` yalnız bölmə yaratdıqdan sonra görünür.
- **Sətirlər.** Faktura kimi sənədlərin sətirləri olur. Daha bir sətir üçün `Add line` üzərinə klikləyin.
- **İstifadədə olan bir şeyi silmək olmur.** Fakturaları olan alıcını silməyə cəhd etsəniz, Manager bundan imtina edir və həmin fakturaların siyahısını göstərir.

## Baxış ekranı son sənədi göstərir

Sənədi alıcınızın görəcəyi şəkildə görmək üçün sətirdəki `View` düyməsinə klikləyin. Yuxarıdakı düymələr:

| Düymə | Nə edir |
|---|---|
| `Edit` | Formaya qayıdır |
| `Clone` | Eyni növdə və eyni məzmunda yeni sənəd başlayır |
| `Copy to` | Bu sənədin əsasında başqa növdə sənəd başlayır. Məsələn, satış təklifi satış sifarişinə, sonra satış fakturasına çevrilir |
| `Print` | Sənədi çap edir |
| `PDF` | Sənədi PDF faylı kimi endirir |
| `Email` | Sənədi PDF şəklində e-poçtla göndərir. [E-poçtu](/customize/email/) sazladıqdan sonra görünür |

Manager sənədi daxil etdiyiniz məlumat qədər sadə saxlayır. Heç bir sətirdə istifadə olunmayan sütun göstərilmir: sətirlərində `Qty` olmayan faktura miqdar və vahid qiyməti sütunları olmadan çap edilir.

İstənilən qeydin baxış ekranından ona fayl, məsələn, təchizatçı fakturasının skanını qoşa bilərsiniz. Baxış ekranının aşağısındakı kiçik `History` düyməsi həmin qeyddə edilmiş bütün dəyişikliklərin siyahısını göstərir. Bax: [Tarixçə və yeniləmələr](/admin/history-and-updates/).

## Mavi rəqəmlər keçiddir

Manager-də demək olar ki, hər yekun məbləğə klikləmək olar. `Summary` tabında qalığa klikləyin və onu təşkil edən əməliyyatları görün. `Customers` tabında alıcının `Accounts receivable` məbləğinə klikləyin və onun fakturalarını və ödənişlərini görün. Buna təfərrüata keçid deyilir və «bu rəqəm haradan gəlir?» sualına cavab tapmağın ən sürətli yoludur.

## Sazlamalar

`Settings` tabı əlifba sırası ilə düzülmüş lövhəciklər toplusudur. Artıq istifadə etdikləriniz yuxarıdadır. Hələ istifadə etmədikləriniz solğun göstərilir və xətdən aşağıda yerləşir. Bəzi lövhəciklər yalnız aid olduqları tabı aktivləşdirdikdən sonra görünür: məsələn, `Inventory Kits` üçün `Inventory Items` tabı lazımdır. Tam siyahı [Bütün sazlamalar](/reference/settings/) təlimatındadır.

## Kömək almaq

- Bu səhifənin yuxarısındakı axtarış xanası ilə təlimatlarda axtarış edin.
- [Forumda](https://forum.manager.io) soruşun.
