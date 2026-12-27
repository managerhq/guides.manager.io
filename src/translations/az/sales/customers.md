---
title: "Alıcılar"
description: "Nisyə satış etdiyiniz şəxsləri və təşkilatları əlavə edin, hər birinin nə qədər borclu olduğunu görün və onlara hesabat göndərin."
sourceHash: "810b109ce1fd"
---
Manager-də alıcı sizin faktura göndərdiyiniz və sonradan ödəyən şəxsdir. Yerindəcə ödəyən şəxs üçün alıcı kartı lazım deyil: [mədaxil](/banking/receipts-and-payments/) qeyd edin və onun adını yazın.

`Customers` tabını `Customize` vasitəsilə aktivləşdirin.

## Alıcı əlavə edin

`Customers` tabını açın, `New Customer` düyməsini basın, formanı doldurun və `Create` düyməsini basın.

| Xana | Nə üçündür |
|---|---|
| `Name` | Alıcının sənədlərdə çap olunan adı |
| `Code` | Məcburi deyil. Alıcını seçərkən adın əvəzinə kodu yaza bilərsiniz |
| `Credit limit` | Alıcının sizə ola biləcək borcunun razı olduğunuz ən yüksək həddi. Manager limitdən nə qədər qaldığını göstərir. Limitdən artıq faktura yazmağınıza mane olmur |
| `Currency` | Xarici valyutalarınız varsa göstərilir. Bu halda həmin alıcı üçün bütün təkliflər, sifarişlər, fakturalar və kredit notlar bu valyutada olur |
| `Billing address` | Təkliflərdə, sifarişlərdə, fakturalarda və kredit notlarda avtomatik doldurulur |
| `Delivery address` | Qaimə-fakturalarda doldurulur. `Delivery Notes` tabından istifadə edirsinizsə göstərilir |
| `Email` | Sənədi alıcıya e-poçtla göndərəndə istifadə olunur |
| `Division` | Bölmələrdən istifadə edirsinizsə göstərilir |
| `Control account` | Alıcılar üçün əlavə nəzarət hesabları yaratmısınızsa göstərilir |
| `Autofill` → `Sales Invoice` → `Due date` | Bu alıcı üçün ödəniş şərtləriniz, məsələn, `Net` 30 `Days`. Alıcı üçün yeni fakturalar bu şərtlərlə açılır |
| `Autofill` → `Billable Time` → `Hourly rate` | Ödənişli iş vaxtından istifadə edirsinizsə göstərilir |
| `Inactive` | Alıcını siyahılardan gizlədir. Tarixçə saxlanılır |

::: tip Kodlar nəyə yarayır
`Code` eyni adlı iki alıcını bir-birindən fərqləndirir. Həm də iri bir alıcının hər şöbəsini və ya filialını öz fakturaları və öz qalığı olan ayrıca alıcı kimi yaratmağa imkan verir.
:::

Alıcı haqqında saxlamaq istədiyiniz başqa hər şey üçün, məsələn, çatdırılma marşrutu və ya satış regionu üçün [fərdi xana](/customize/custom-fields/) əlavə edin.

Yeni alıcının heç bir borcu olmur. Manager-dən istifadəyə başladığınız anda alıcının sizə artıq borcu var idisə, onun ödənilməmiş fakturalarını daxil edin: bax [İlkin qalıqlar](/accountants/starting-balances/).

## Alıcını silin

Alıcını yalnız ona heç nə istinad etmədiyi müddətdə silmək olar: `Edit`, sonra `Delete`. Alıcının fakturaları və ya başqa əməliyyatları olduqdan sonra Manager silməkdən imtina edir və ona nələrin istinad etdiyini sadalayır. Bunun əvəzinə `Inactive` xanasını işarələyin. Alıcı qayıtsa, işarəni götürün.

## Siyahını oxuyun

Sütunları seçmək üçün `Edit columns` düyməsindən istifadə edin. Ən faydalıları:

| Sütun | Mənası |
|---|---|
| `Accounts receivable` | Alıcının hazırda sizə olan borcu, öz valyutasında. Arxasındakı əməliyyatları görmək üçün üzərinə klikləyin |
| `Status` | Qalıq sıfırdırsa `Paid`, alıcı sizə borcludursa `Unpaid`, siz alıcıya borclusunuzsa `Overpaid` |
| `Available credit` | `Credit limit` çıxılsın `Accounts receivable`. Limit təyin edilməyibsə boş qalır |
| `Uninvoiced` | Alıcı üçün hələ faktura yazmadığınız ödənişli iş vaxtı və alıcı tərəfindən qarşılanan xərclər. Faktura yazmaq üçün klikləyin |
| `Qty to deliver` | Alıcıya faktura yazdığınız, lakin hələ çatdırmadığınız mallar |
| `Qty to invoice` | Alıcıya çatdırdığınız, lakin hələ faktura yazmadığınız mallar |
| `Withholding tax receivable` | Alıcının ödənişlərdən tutduğu və haqqında arayış gözlədiyiniz vergi |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Alıcının hər sənəd növündən neçəsi var. Onları görmək üçün rəqəmə klikləyin |

`Accounts receivable` sütununun cəmi mühasibat balansınızdakı `Accounts receivable` sətrinə bərabərdir.

## Kredit qalığı olan alıcı

`Overpaid` vəziyyəti və mənfi `Accounts receivable` o deməkdir ki, siz alıcıya borclusunuz. Bu, aşağıdakı hallarda baş verir:

- alıcı siz faktura yazmazdan əvvəl avans ödəyib,
- iki dəfə və ya artıq ödəyib, yaxud
- alıcı ödədikdən sonra siz kredit not yazmısınız.

Bu məbləğ alıcının növbəti fakturasına avtomatik hesablanır. Bunun əvəzinə pulu geri qaytarmaq üçün bax [Kredit notlar və pulun qaytarılması](/sales/credit-notes/).

## Alıcı üzrə hesabatlar

Alıcı üzrə hesabat alıcıya nə qədər borclu olduğunu xatırlatmaq üçün göndərdiyiniz icmaldır. İki növü var, hər ikisi `Reports` tabındadır:

| Hesabat | Nəyi göstərir | Nə vaxt istifadə etməli |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Hər ödənilməmiş fakturanı ödəmə günü və qalıq borcu ilə | Ödənişi tələb etmək üçün |
| `Customer Statements (Transactions)` | Dövr ərzindəki hər fakturanı, kredit notu və ödənişi, artan yekun qalıqla | Alıcı öz uçotunu sizinki ilə üzləşdirmək istəyəndə |

Hesabatın üzərinə, sonra `New Report` düyməsinə klikləyin, alıcını və tarixləri seçin və `Create` düyməsini basın. Hazır hesabatı `Print` ilə çap edə, `PDF` kimi saxlaya və ya `Email` ilə göndərə bilərsiniz.

Alıcı üzrə hesabatın hesablarınıza heç bir təsiri yoxdur. Əməliyyatlar üzrə hesabatda fakturalar debet (alıcının borcu artır), ödənişlər isə kredit (alıcının borcu azalır) kimi göstərilir.

::: note Nağd satışlar bu hesabatlarda görünmür
Alıcı üzrə hesabat alıcının `Accounts receivable` qalığından keçən əməliyyatları göstərir. Yalnız gəlir hesabına mədaxil kimi qeyd edilmiş satış bu qalığa heç vaxt toxunmayıb, ona görə də `Paid by` xanasında alıcını seçmiş olsanız belə, hesabatda görünmür.
:::

## Kim sizə borcludur və nə qədər gecikib

`Reports` → `Aged Receivables` ödənilməmiş fakturaları gecikmə müddətinə görə sadalayır. Ona hər həftə baxın. Bax [Bütün hesabatlar](/reports/all-reports/).

## Alıcı portalı

Server və bulud nəşrlərində alıcıya öz sənədlərinə onlayn baxmaq imkanı verə bilərsiniz.

### Portalı yaradın

`Settings` → `Customer Portals` bölməsinə keçin, `New Customer Portal` düyməsini basın, alıcını seçin və onun nələri görə biləcəyini işarələyin: satış təklifləri, satış sifarişləri, satış fakturaları, kredit notlar, qaimə-fakturalar.

### Alıcıya giriş verin

İstifadəçi adı və ya parol yoxdur. Portal uzun təsadüfi identifikatoru olan veb-ünvandır və bu ünvanı bilən hər kəs onu aça bilər.

1. `Settings` → `Customer Portals` bölməsində portalın yanındakı `View` düyməsini basın.
2. `Customer Portal` xanasında `Go to Customer Portal` keçidi göstərilir. Keçidin ünvanını kopyalayın.
3. Ünvanı alıcıya göndərin.

### Alıcı nə görür

- Sizdə qeydə alındığı kimi adı, faktura ünvanı, çatdırılma ünvanı və e-poçtu olan `Summary` səhifəsi.
- İşarələdiyiniz hər sənəd növü üçün siyahı. Faktura siyahısında hər fakturanın yekun məbləği, qalıq borcu və ödənilib-ödənilmədiyi göstərilir.
- Hər sənədi açmaq və çap etmək olur.

Portal yalnız oxumaq üçündür. Alıcı heç nəyi dəyişə bilməz, mədaxilləri, alıcı üzrə hesabatları və digər hesabatları görə bilməz. Portal cari məlumatlarınızı oxuyur, ona görə də yeni və ya dəyişdirilmiş faktura alıcı növbəti dəfə baxanda görünür.

### Bilməli olduqlarınız

- Alıcının brauzeri sizin Manager-ə çata bilməlidir. Bulud nəşrində bu həmişə belədir. Server nəşrində serveriniz internetdən əlçatan olmalıdır. Masaüstü nəşrdə keçid yalnız öz kompüterinizdə açılır.
- Alıcının nə gördüyünü dəyişmək üçün portalı redaktə edin və sənəd növlərini işarələyin və ya işarəni götürün.
- Portalı bağlamaq üçün onu redaktə edin və `Delete` düyməsini basın. Ünvan dərhal işləməz olur.

::: warning Keçidə açar kimi yanaşın
Ünvanı ələ keçirən hər kəs eyni sənədləri, üzərindəki qiymətlərinizlə birlikdə görür. Onu təxmin etmək mümkün deyil, amma başqasına ötürmək olar. Yalnız alıcıya lazım olan sənəd növlərini işarələyin və ünvan yad əllərə düşsə, portalı silin.
:::

## Həm də alıcı olan təchizatçı

Onu hər tabda bir dəfə yaradın. Alıcının `View` ekranında `Copy to` → `New Supplier` məlumatları köçürür. Onun iki qalığı ayrı-ayrı saxlanılır. Birini digəri ilə əvəzləşdirmək üçün bax [Təchizatçılara ödəmə](/purchases/paying-suppliers/).
