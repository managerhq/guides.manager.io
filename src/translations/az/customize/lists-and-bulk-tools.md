---
title: "Siyahılar və kütləvi alətlər"
description: "Sütunları seçin, yeni qeydlər üçün ilkin dəyərlər təyin edin, elektron cədvələ ixrac edin və bir çox qeydi eyni vaxtda yaradın, dəyişin və ya silin."
sourceHash: "38eaa623057d"
---
Hər siyahının aşağı sağ küncündəki dörd kiçik düymə çox iş görür: `Edit columns`, `Form Defaults`, `Batch Operations` və `Copy to clipboard`.

## Sütunları Tənzimlə

Hər siyahı ilk baxışda göstərdiyindən xeyli çox sütun göstərə bilər.

1. `Edit columns` düyməsini klikləyin.
2. Göstərilməli olan sütunları işarələyin. Sıralarını dəyişmək üçün onları sürüşdürün.
3. `Update` düyməsini klikləyin.

Fərdi xanalar da sütun kimi təklif olunur. Hər qeydin sonuncu dəfə nə vaxt dəyişdirildiyini göstərən `Timestamp` sütunu da belədir.

Seçim həmin tab üçün yadda saxlanılır.

## Axtarış

`Search` qutusu yazdığınız mətni ehtiva etməyən sətirləri gizlədir. O, göstərilən hər sütunun mətnində axtarır: adlar, sənəd nömrələri, təsvirlər, məbləğlər. Siyahının altındakı sətir neçə sətrin gizlədildiyini bildirir və axtarışı təmizləmək üçün keçid verir.

Uyğunluq necə müəyyən edilir:

- Nəticəni daraltmaq üçün bir neçə söz yazın. Sətir onların hamısını ehtiva etməlidir, sırası isə əhəmiyyətli deyil: həm «bob ware», həm də «ware bob» sorğusu «Bob's Hardware» sətrini tapır.
- Sözlərin hissələri də uyğun gəlir, böyük və kiçik hərflər isə fərqləndirilmir.
- Ədədlər və tarixlər mətn kimi müqayisə olunur. «55» sorğusu 55 nömrəli fakturanı da, 1,550.00 qalığını da tapır.
- Dırnaq işarələrinin xüsusi mənası yoxdur. Onları yazmayın.
- Axtarış yalnız açıq olan səhifədə deyil, bütün siyahıda aparılır.
- Yalnız göstərilən sütunlarda axtarılır. Başqa bir şeyə görə axtarmaq üçün əvvəlcə `Edit columns` ilə onun sütununu əlavə edin.
- Aşağıdakı sütun yekunları tapılmış sətirlərin yekununa dəyişir.

::: example
Alıcı 2015-ci ilin əvvəlində aldığı bir şey barədə soruşur. `Sales Invoices` tabında onun adını və «2015» sözünü birlikdə axtarın ki, yalnız həmin fakturaları görəsiniz.
:::

## Sıralama

Siyahını bir sütuna görə sıralamaq üçün həmin sütunun başlığını klikləyin. Sıranı tərsinə çevirmək üçün yenidən klikləyin.

Sıralama və axtarış birlikdə işləyir: əvvəlcə sıralayıb sonra axtarın və ya əksinə, hər ikisi qüvvədə qalır. `Copy to clipboard` və kütləvi əməliyyatlar siyahını sizin daraltdığınız şəkildə istifadə edir.

## Qeydlər arasında keçid

Siyahıdan bir qeydi `View` ilə açdığınız zaman baxış ekranının yuxarı sağ küncündəki oxlar siyahıya qayıtmadan sizi həmin siyahının birinci, əvvəlki, sonrakı və sonuncu qeydinə aparır. Oxların arasında harada olduğunuzu görürsünüz, məsələn 5 / 51.

Oxlar siyahını sizin onu tərk etdiyiniz vəziyyətdə, axtarışınız və sıralamanız daxil olmaqla izləyir. `Sales Invoices` tabında bir alıcını axtarın, ilk fakturanı açın və yalnız həmin alıcının fakturaları arasında keçid edin.

Daha dəqiq süzgəclər üçün [genişləndirilmiş sorğudan](/reports/custom-reports/) istifadə edin.

## Sənədin İlkin Formasını Yarat

`Form Defaults` həmin tabda yeni qeydin hansı dəyərlərlə başlayacağını təyin edir. Onu klikləyin, formanı yeni qeydin görünməli olduğu kimi doldurun və `Update` düyməsini klikləyin. `Reset` ilkin dəyərləri təmizləyir.

Ən faydalı ilkin dəyərlər:

| Tab | İlkin dəyər |
|---|---|
| `Sales Invoices` | `Automatic reference` işarələnmiş; adi `Due date` şərtləriniz; ödəniş rekvizitləri olan altyazı; qaimə-fakturalardan istifadə etmirsinizsə, `Also acts as delivery note` |
| `Purchase Invoices` | Mal-material mədaxillərindən istifadə etmirsinizsə, `Also acts as goods receipt` |
| `Sales Quotes` | `Automatic reference`; `Valid for` günlərin sayı |
| `Receipts`, `Payments` | Əsas bank hesabınız |
| İstənilən sənəd | `Custom theme`; fərdi xanalar üçün dəyərlər |

İlkin dəyərlər yalnız yeni qeydlərə təsir edir. Mövcud qeydləri dəyişmək üçün `Batch Update` əməliyyatından istifadə edin.

Bilməli olduqlarınız:

- `Form Defaults` təkcə sənədlərin deyil, qeydlərin siyahılarında da var: `Customers`, `Suppliers`, `Inventory Items` və s.
- Tarix ilkin dəyər ola bilməz. Yeni qeydlər bugünkü tarixlə başlayır.
- `Clone` və `Copy to` orijinal sənədin məzmununu köçürür və bu məzmun ilkin dəyərlərin yerini tutur.

### Sənəd nömrələri

Sənəddəki `Reference` xanası istənilən mətni qəbul edir: öz nömrəniz, çek nömrəsi, təchizatçının faktura nömrəsi. Bunun əvəzinə `Automatic reference` seçimini işarələsəniz, `Create` düyməsini klikləyəndə nömrəni Manager özü doldurur.

Avtomatik nömrə həmin növ sənəddə artıq istifadə olunmuş ən böyük nömrədən bir vahid çoxdur. Ən böyüyünü tapmaq üçün Manager hər mövcud sənəd nömrəsində yalnız rəqəmlərə baxır, hərfləri və durğu işarələrini isə nəzərə almır.

::: warning Prefikslər və avtomatik nömrələr bir araya sığmır
Sonuncu fakturanız «INV2018-45» kimi yazılıbsa, Manager onu 201845 kimi oxuyur və növbəti avtomatik nömrə 201846 olur. Avtomatik nömrələdiyiniz hər növ sənəddə sadə ədədlərdən istifadə edin.
:::

Hər sənəd növünün öz ardıcıllığı var. Satış fakturalarını avtomatik nömrələyə, alış fakturalarında isə yenə də təchizatçıların öz nömrələrini yaza bilərsiniz.

Ardıcıllığı müəyyən bir nömrədən başlamaq üçün həmin nömrəni birinci sənəddə əl ilə yazın, ikinci sənəddən başlayaraq isə `Automatic reference` seçimini işarələyin.

## Buferə kopyalayın

`Copy to clipboard` siyahını göstərildiyi kimi, sütunlarınız, axtarışınız və sıralamanızla birlikdə kopyalayır ki, onu elektron cədvələ yerləşdirə biləsiniz. Manager-dən ixrac məhz belə edilir. Bu, hər siyahıda və hər hesabatda işləyir.

## Cəm halında olan əməliyyatlar

`Batch Operations` açılan siyahısı bunları təklif edir:

| Əməliyyat | Nə edir |
|---|---|
| `Batch Create` | Elektron cədvəlin sətirlərindən bir çox qeyd yaradır |
| `Batch Update` | Elektron cədvəlin sətirləri əsasında bir çox mövcud qeydi dəyişir |
| `Batch Recode` | Bir çox qeyddə bir xanaya eyni dəyəri verir. Mədaxil və ödəmə sətirlərini başqa hesaba köçürmək üçün [Mədaxillər və ödəmələr](/banking/receipts-and-payments/) təlimatındakı `Find & recode` alətinə baxın |
| `Batch Delete` | İşarələdiyiniz qeydləri silir |
| `Batch View` | Çap üçün bir çox sənədi bir səhifədə göstərir |

::: warning Əvvəlcə ehtiyat nüsxə çıxarın
Kütləvi əməliyyatlar birdəfəyə çox şeyi dəyişir və onları bir addımla geri qaytarmaq olmur. Böyük kütləvi əməliyyatdan əvvəl [ehtiyat nüsxə](/admin/backup/) çıxarın.
:::

### Cəm halında Yarat

Bu əməliyyatdan alıcıları, təchizatçıları, mal-materialları, açılış fakturalarını və ya elektron cədvəldə olan istənilən başqa məlumatı idxal etmək üçün istifadə edin.

1. Tabda `Batch Operations` → `Batch Create` seçin.
2. `Copy to clipboard` düyməsini klikləyin. Bu, Manager-in gözlədiyi **sütun başlıqlarını** kopyalayır.
3. Elektron cədvələ yerləşdirin. Hər xana üçün bir başlıq alırsınız.
4. Hər qeyd üçün bir sətir doldurun. Lazım olmayan sütunları boş saxlayın.
5. Başlıqları və sətirlərinizi seçin, kopyalayın və Manager-dəki qutuya yerləşdirin.
6. `Next` düyməsini klikləyin. Manager nəyi necə başa düşdüyünü göstərir.
7. Yoxlayın, sonra `Batch Create` düyməsini klikləyin.

Məsləhətlər:

- Sütun başqa bir qeydə istinad edirsə, məsələn fakturadakı alıcıya, həmin qeydin **adını və ya kodunu** yaza bilərsiniz.
- Sütunun nə gözlədiyinə əmin deyilsiniz? Bütün xanaları doldurmaqla bir qeydi əl ilə yaradın, sonra `Batch Update` əməliyyatını açıb onu kopyalayın. Həmin sətir sizin nümunənizdir.
- Başlıq sətrini Manager-in verdiyi kimi, dəyişmədən saxlayın.
- Əvvəlcə üç sətirlə sınayın.
- Tarixlər və ədədlər `Settings` → `Date & Number Format` altında təyin olunmuş formatda olmalıdır.

### Cəm halında Yenilə

Eyni dövrə, lakin mövcud məlumatlardan başlayır.

1. `Batch Update` seçin. Yalnız bəzi qeydləri dəyişmək istəyirsinizsə, əvvəlcə siyahını `Search` və ya təkmil sorğu ilə daraldın.
2. `Copy to clipboard` qeydləri bütün xanaları ilə, o cümlədən hər qeydi eyniləşdirən açar sütunu ilə birlikdə kopyalayır.
3. Elektron cədvələ yerləşdirin və lazım olanı dəyişin. **Açar sütununu dəyişməyin və silməyin**, bütün digər sütunları da, hətta dəyişmədiklərinizi də saxlayın. Dəyişmək istəmədiyiniz sətirləri silə bilərsiniz.
4. Hər şeyi geri kopyalayın, `Next`, yoxlayın, `Batch Update`.

Tipik istifadə halları: bütün mal-materiallar üçün yeni satış qiymətləri; bir çox alıcı üçün nəzarət hesabı (Manager-də «Müxabirləşmə üçün Xüsusi Hesab»); keçmiş bütün fakturalarda `Also acts as delivery note` seçiminin işarələnməsi.

`Batch Update` qeyd əlavə edə bilmir, çünki yeni sətrin açarı yoxdur. Bunun üçün `Batch Create` əməliyyatından istifadə edin.

### Cəm formada kodlaşdırma

Seçdiyiniz hər qeyddə bir xanaya bir dəyər verir. Tipik istifadə halı: iki hesabı birləşdirəndə əməliyyatların bir hesabdan digərinə köçürülməsi.

### Cəm halında Sil

Qeydləri işarələyin və təsdiqləyin. [Qadağa tarixi](/accountants/lock-date/) ilə qorunan qeydləri və digər qeydlərin asılı olduğu qeydləri silmək olmur.

Tipik istifadə halları: iki dəfə və ya səhv hesaba idxal edilmiş bank çıxarışının silinməsi və nümunə qeydlərin təmizlənməsi. Əvvəlcə `Search` qutusundan istifadə edin ki, siyahıda yalnız silmək istədiyiniz sətirlər qalsın.

### Hamısına Bax

Seçilmiş sənədləri bir səhifədə ardıcıl göstərir. Hamısını çap etmək üçün səhifəni çap edin: bir ayın fakturaları, bir əmək haqqı dövrünün əmək haqqı vərəqələri, günün qaimə-fakturaları. Hamısını bir PDF faylında almaq üçün çap edin və kompüterinizin «PDF kimi yadda saxla» printerini seçin.

::: example
Bir alıcı ödəməyi dayandırıb. `Sales Invoices` tabında onun adını axtarın, `Batch View` seçin, vaxtı keçmiş fakturaları işarələyin və xatırlatma ilə birlikdə göndərmək üçün surətləri bir dəst kimi çap edin.
:::

## Klonla və Kopyala

Sənədin baxış ekranında:

- `Clone` eyni növdən, eyni məzmunlu yeni sənəd başlayır.
- `Copy to` ondan başqa növ sənəd başlayır: təklifdən sifariş, sifarişdən faktura, fakturadan kredit not, fakturadan mədaxil, istənilən sənəddən təkrarlanan əməliyyat.

`Create` düyməsini klikləyənə qədər heç biri heç nə yadda saxlamır, buna görə yeni sənədi əvvəlcə dəyişə bilərsiniz.

Klon sənəd nömrəsindən başqa hər şeyi kopyalayır. Nömrə boş qalır və ya formanın ilkin dəyəri belədirsə, `Automatic reference` kimi başlayır, buna görə klon heç vaxt orijinalın nömrəsini təkrarlamır. Yadda saxlamazdan əvvəl tarixi yoxlayın.

`Copy to` yalnız tabı aktivləşdirilmiş sənəd növlərini göstərir. Mal-materiallar satış sənədindən alış sənədinə və ya əksinə kopyalananda yeni sənəddəki qiymətləri və hesabları yoxlayın.

Hesabatlarda da `Clone` var. O, hesabatın rəqəmlərini deyil, sazlamalarını kopyalayır: ötən dövrün hesabatını klonlayın və tarixləri dəyişin.

## Ədəd xanalarında hesablama

Formalardakı `Qty`, `Unit price` və `Amount` kimi ədəd xanaları ədədin yerinə hesablama ifadəsini də qəbul edir. `3*12.5`, `1200/12` və ya `(40+25)*2` yazın, Manager nəticədən istifadə edəcək. `+`, `-`, `*`, `/` işarələrindən və mötərizələrdən istifadə edin, bərabərlik işarəsi isə yazmayın.

Formadakı yekunlar siz yazdıqca yenilənir. Hesablama tamamlanmayıbsa və ya düzgün deyilsə, siz onu düzəldənə qədər xana xəta kimi işarələnir. Yalnız nəticə yadda saxlanılır: sonradan qeydi redaktə edəndə hesablamanı deyil, ədədi görürsünüz.

## Qoşmalar

Sənədin, eləcə də alıcılar, təchizatçılar və mal-materiallar kimi qeydlərin baxış ekranında fayl qoşa bilərsiniz: skan edilmiş hesab, imzalanmış müqavilə, qəbzin şəkli.

- Fayl əlavə etmək üçün baxış ekranının aşağısındakı `New Attachment` düyməsini klikləyib faylı seçin və ya faylı həmin xanaya sürüşdürün.
- Qoşmanı açmaq üçün onun adını klikləyin. Onu qeyddən silmək kompüterinizdəki orijinal fayla toxunmur.
- Təşkilatın yuxarı sağ küncündəki `Attachments` keçidi hər qoşulmuş faylı aid olduğu qeydlə birlikdə göstərir. Faylın adını dəyişmək üçün oradakı `Edit` düyməsindən istifadə edin.
- Sənədi [e-poçtla](/customize/email/) göndərəndə onun qoşmalarını da birlikdə göndərə bilərsiniz.

Qoşulmuş fayllar təşkilatın qalan məlumatlarından ayrı saxlanılır. [Ehtiyat nüsxə](/admin/backup/) çıxaranda `Attachments` seçimini işarələyin, əks halda onlar nüsxəyə düşmür.

## Qovluqlar

Bəzi fayllar heç bir konkret əməliyyata aid deyil: ilin vergi bəyannaməsi, icarə müqaviləsi, sığorta şəhadətnaməsi. Qovluq belə faylları qoşmaq üçün yerdir.

`Customize` vasitəsilə `Folders` tabını aktivləşdirin, `New Folder` düyməsini klikləyin və `Description` xanasında ona ad verin, məsələn «2025-ci ilin vergi sənədləri». Sonra qovluğu `View` ilə açın və istənilən başqa qeyddə olduğu kimi faylları qoşun.

Qovluğun hesablarınıza heç bir təsiri yoxdur. Hər qovluq haqqında əlavə məlumat qeyd etmək üçün qovluqlara yerləşdirilmiş [fərdi xana](/customize/custom-fields/) əlavə edin və onu sütun kimi göstərin.
