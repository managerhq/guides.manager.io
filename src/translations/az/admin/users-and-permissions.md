---
title: "İstifadəçilər və hüquqlar"
description: "Server və bulud nəşrlərində hər şəxsə öz giriş məlumatlarını verin və onun nəyi görə və nə edə biləcəyini müəyyən edin."
sourceHash: "51271923cc98"
---
Masaüstü nəşrdə hər şeyi edə bilən bir istifadəçi var və sistemə giriş tələb olunmur. Orada `Users` tabı yalnız çoxistifadəçili giriş üçün server və ya bulud nəşrinin lazım olduğunu bildirir.

**Server və bulud nəşrlərində** hər şəxsin öz istifadəçi adı və şifrəsi olur və hər birinin nəyi görə biləcəyini siz müəyyən edirsiniz.

## İki rol

| Rol | Nə edə bilir |
|---|---|
| `Administrator` | Bütün təşkilatları görür. Təşkilatları əlavə edir və silir. İstifadəçiləri əlavə edir, dəyişir və silir |
| `Restricted user` | Yalnız təyin etdiyiniz təşkilatları, hər birinin içində isə yalnız icazə verdiyiniz hissələri görür |

Administratorların sayını az saxlayın.

İstifadəçi adı «administrator» olan istifadəçi proqrama daxili olaraq qurulub. O, həmişə mövcuddur və həmişə administratordur. Özünüz əlavə etdiyiniz digər administratorların da səlahiyyətləri eynidir.

::: warning Administratorlar bütün təşkilatları görür
Bir serverdə və ya bulud hesabında bir-biri ilə əlaqəsi olmayan bir neçə müştərinin uçotunu aparırsınızsa, müştərinin əməkdaşlarını administrator etməyin: onlar digər müştərilərinizi də görərlər. Təşkilata cavabdeh şəxsə `Restricted user` rolunu verin, ona yalnız həmin təşkilatı təyin edin və bu təşkilat üçün `Full access` seçin.
:::

## İstifadəçi əlavə edin

1. Yuxarı paneldəki `Users` düyməsini klikləyin.
2. `New User` düyməsini klikləyin.

| Xana | Nə daxil etməli |
|---|---|
| `Name` | Şəxsin adı |
| `Email address` | Şifrəni e-poçt vasitəsilə sıfırlamaq üçün lazımdır |
| `Username` | Sistemə daxil olmaq üçün yazdıqları ad. Kiçik hərflərlə saxlanılır |
| `Password` | İlk şifrə. İstifadəçi onu dəyişə bilər |
| `Role` | `Administrator` və ya `Restricted user` |
| `Businesses` | Hüquqları məhdudlaşdırılmış istifadəçi üçün: hansı təşkilatları aça bilər |
| `Enforce multi-factor authentication` | Giriş zamanı autentifikator tətbiqindən kod tələb edir |

3. `Create` düyməsini klikləyin.

Təşkilat təyin edilmiş məhdud hüquqlu istifadəçi onu aça bilir, lakin siz hüquqlarını müəyyən edənə qədər içində heç nə görmür.

İstifadəçi mütləq bir nəfər olmalı deyil. Vəzifələri bölüşən komanda bir girişdən birgə istifadə edə bilər, lakin bu halda `History` dəyişikliyi onlardan hansının etdiyini göstərə bilmir.

## Hüquqları müəyyən edin

`Users` ekranında istifadəçinin adının altındakı təşkilatı klikləyin. Və ya təşkilatın içində `Settings` → `User Permissions` bölməsinə keçin.

`Access type` seçin:

| Giriş növü | Nə verir |
|---|---|
| `Full access` | Həmin təşkilatdakı hər şey, o cümlədən `Backup`, `History`, `Rename` və `Customize` |
| `Custom access` | Yalnız işarələdikləriniz |

`Custom access` seçimində ayrı-ayrı **tabları**, ayrı-ayrı **hesabatları** və ayrı-ayrı **sazlamaları** işarələyirsiniz. Hər tab üçün səviyyə seçirsiniz:

| Səviyyə | İstifadəçi nə edə bilir |
|---|---|
| `View` | Baxa bilir |
| `View, Create` | Baxa və əlavə edə bilir |
| `View, Create, Update` | Baxa, əlavə edə və dəyişə bilir |
| `View, Create, Update, Delete` | Həmin tabda hər şeyi edə bilir |

`Bank and Cash Accounts` tabına giriş verirsinizsə, istifadəçini konkret hesablarla da məhdudlaşdıra bilərsiniz.

### Hüquqları kim müəyyən edə bilər

Administratorlar və təşkilat üçün `Full access` hüququ olan hər bir məhdud hüquqlu istifadəçi. Belə istifadəçi təşkilatı tam idarə edir, o cümlədən onun digər istifadəçilərinin hüquqlarını `Settings` → `User Permissions` bölməsində müəyyən edir: `New User Permissions` düyməsini klikləyin və şəxsin istifadəçi adını `Username` xanasına dəqiq yazın. Onların edə bilmədiyi şey istifadəçi yaratmaq və istifadəçilərə təşkilat təyin etməkdir. Bunu yalnız administrator edə bilər.

Hüquqlar təşkilatın içində, istifadəçi adına bağlı saxlanılır. Onları istifadəçiyə təşkilat verilməzdən əvvəl hazırlaya bilərsiniz. Administrator təşkilatı təyin edəndə onlar qüvvəyə minir.

`Custom access` hüququ olan istifadəçi `User Permissions` bölməsini aça bilmir. Tam hüquqlu istifadəçi öz giriş növünü `Custom access` ilə əvəz etsə, onu geri qaytara bilməz. Bunu administrator etməlidir.

### Nümunələr

| Şəxs | Hüquqlar |
|---|---|
| Faktura yazan satış köməkçisi | `Customers`: Baxmaq, Yarat, Yenilə. `Sales Invoices` və `Sales Quotes`: Baxmaq, Yarat, Yenilə. Başqa heç nə |
| Anbar işçisi | `Inventory Items`: Baxmaq. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Baxmaq, Yarat |
| İstehsalat rəhbəri | `Inventory Items`: Baxmaq. `Production Orders`: Baxmaq, Yarat |
| Ödənişlərin dalınca düşən debitor borclarına nəzarətçi | `Customers` və `Sales Invoices`: Baxmaq. `Receipts`: Baxmaq, Yarat. `Credit Notes` və `Late Payment Fees`: Baxmaq, Yarat, Yenilə. «Ödəmə Müddətinə görə Debitor Borcları» hesabatı. `Summary` yoxdur |
| İşçilərin qeydlərini aparan şəxs | Yalnız `Employees` |
| Mühasib-uçotçu | Tabların əksəriyyəti: Baxmaq, Yarat, Yenilə, Sil. Hesabatlar. `Settings` → `Lock Date` yoxdur |
| Mühasibiniz | `Full access` |
| Yalnız baxmaq istəyən sahib | `Summary` və hesabatlar: Baxmaq |

`Update` olmadan `View, Create` səviyyəsi daxil edildikdən sonra dəyişdirilməməli olan qeydlərə, məsələn mədaxillərə uyğundur: şəxs qeyd əlavə edə bilir, lakin onu düzəltmək üçün başqasına müraciət etməlidir. `Capital Accounts` və `Payslips` kimi həssas tabları sahiblərin ixtiyarında saxlamaq olar.

Taba girişi olmayan şəxs həmin tabı görmür. `Summary` tabına və hesabatlara girişi olmayan şəxs mənfəətinizi görə bilmir.

## İstifadəçinin nə gördüyünü yoxlayın

`Users` ekranındakı `Impersonate` düyməsi sizi həmin istifadəçi kimi sistemə daxil edir və siz onun gördüklərini olduğu kimi görürsünüz. Öz hesabınıza qayıtmaq üçün sistemdən çıxın.

## Sistemə giriş

İstifadəçilər serverinizin və ya bulud hesabınızın ünvanına gedir, istifadəçi adını daxil edir, `Next` düyməsini klikləyir, sonra şifrəni daxil edib `Login` düyməsini klikləyir.

### Çoxfaktorlu autentifikasiya

`Enforce multi-factor authentication` seçimi işarələnibsə, istifadəçiyə növbəti girişdə QR kod göstərilir. O, bu kodu telefonundakı autentifikator tətbiqi ilə skan edir. Bundan sonra sistemə daxil olmaq üçün tətbiqdəki altırəqəmli kod da tələb olunur.

Bunu ən azı administratorlar üçün aktivləşdirin.

### Şifrələr

- İstifadəçilər öz şifrələrini yuxarı paneldəki adlarını klikləyərək dəyişirlər.
- Administrator `Users` ekranında istənilən istifadəçi üçün yeni şifrə təyin edə bilər.
- Server nəşrində server e-poçt göndərmək üçün sazlanıbsa, giriş ekranında `Forgot password?` keçidi görünür. Bax: [Server nəşri](/admin/server-edition/).

## Kimsə işdən çıxanda

`Users` ekranında onun istifadəçisini silin və ya şifrəsini dəyişin. Daxil etdikləri yerində qalır və `History` həmin qeydlərin yanında yenə də onun adını göstərir.

## Kim nə edib

Hər təşkilatın yuxarı sağındakı `History` hər yaratmanı, dəyişikliyi və silməni istifadəçinin adı və vaxtı ilə birlikdə qeyd edir. Bax: [Əməliyyatların tarixi, yeniləmələr və texniki xidmət](/admin/history-and-updates/).

## Giriş ekranında loqotipiniz

`Users` ekranında `New User` düyməsinin yanındakı şəkil düyməsi giriş səhifəsində göstərilən loqotipi yükləməyə imkan verir. Fayl 1 MB-dan kiçik PNG olmalıdır.

Bütün quraşdırma üçün bir giriş loqotipi olur. Onu hər təşkilatın hər istifadəçisi görür, buna görə müştərilərinə xidmət göstərən mühasibat şirkəti orada öz loqotipini göstərə bilər. Onun təşkilatın sənədlərində çap olunan loqotiplə heç bir əlaqəsi yoxdur; həmin loqotip `Settings` → `Business Details` bölməsində təyin edilir.

## Öz fakturalarına baxan alıcılar

Bu, başqa funksiyadır: alıcı portalı. Bax: [Alıcılar](/sales/customers/).
