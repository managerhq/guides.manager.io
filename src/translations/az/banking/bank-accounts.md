---
title: "Bank və kassa hesabları"
description: "Bank hesablarınızı, kassalarınızı və kredit kartlarınızı əlavə edin və Manager-in hər biri üzrə göstərdiyi qalıqları anlayın."
sourceHash: "cf1b30d7cb99"
---
Manager-də bank və ya kassa hesabı təşkilatın pul saxladığı istənilən yerdir: cari hesab, əmanət hesabı, kassa, xırda xərclər kassası, PayPal kimi ödəniş xidməti və ya kredit kartı. Manager onların hamısı ilə eyni qaydada işləyir.

`Bank and Cash Accounts` tabını hələ aktiv etməmisinizsə, onu `Customize` vasitəsilə aktiv edin.

## Hesab əlavə edin

1. `Bank and Cash Accounts` tabını açın və `New Bank or Cash Account` düyməsini basın.
2. Formanı doldurun və `Create` düyməsini basın.

| Xana | Nə daxil edilir |
|---|---|
| `Name` | Hesabı necə adlandırdığınız, məsələn, «ANZ biznes hesabı» və ya «Mağaza kassası» |
| `Code` | İstəyə bağlı qısa kod |
| `Currency` | Yalnız xarici valyutalarınız olduqda göstərilir. Əsas valyutanız üçün boş saxlayın |
| `Division` | Yalnız bölmələrdən istifadə etdikdə göstərilir |
| `Control account` | Yalnız bank hesabları üçün xüsusi nəzarət hesabları yaratdıqda göstərilir. Kredit kartını öhdəlik kimi göstərmək üçün ondan istifadə edin: bax [Nəzarət hesabları](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | IBAN-ı qeyd etmək üçün işarələyin |
| `Can have pending transactions` | Ödəmənin bank onu icra etməzdən əvvəl qeydə alına bildiyi hesablar üçün işarələyin. Aşağıda izah olunur |
| `Credit limit` | Overdraft və ya kart limitini qeyd etmək üçün işarələyin |
| `Inactive` | Bağlanmış hesabı siyahılarda gizlədir |

Yeni hesabın qalığı sıfırdır. Hesabda artıq olan pulu daxil etmək üçün `Settings` → `Starting Balances` → `Bank and Cash Accounts` bölməsinə keçin. Bax [İlkin qalıqlar](/accountants/starting-balances/).

::: note Yalnız təşkilata məxsus hesabları əlavə edin
Təşkilat üçün yalnız hərdənbir istifadə olunan şəxsi bank hesabını və ya şəxsi kartı əlavə etməyin. Onunla alınanları bunun əvəzinə [xərc iddiası](/purchases/expense-claims/) kimi qeydə alın.
:::

İlk hesabınızı əlavə etdikdə hesablar planınızda iki hesab yaranır: mühasibat balansında bütün bank və kassa hesablarınızın cəmini göstərən `Cash & cash equivalents` və [Hesablararası köçürmələr](/banking/transfers/) təlimatında izah olunan `Inter Account Transfers`.

## Pul daxil olur, pul çıxır

Bank və ya kassa hesabındakı hərəkətlər üç tabda qeydə alınır:

| Tab | Nəyi qeydə alır |
|---|---|
| `Receipts` | Alınmış pul |
| `Payments` | Ödənilmiş pul |
| `Inter Account Transfers` | Hesablarınızın birindən digərinə köçürülmüş pul |

Bax [Mədaxillər və ödəmələr](/banking/receipts-and-payments/).

## Sütunlar

| Sütun | Mənası |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Hələ hesab seçilməmiş idxal edilmiş əməliyyatlar. Onlarla məşğul olmaq üçün rəqəmi basın |
| `Cleared balance` | Bankın icra etdiyi əməliyyatların cəmi. Bu, bank çıxarışınızla üst-üstə düşməlidir |
| `Pending deposits` | Alınmış kimi qeydə aldığınız, lakin bankın hələ icra etmədiyi pul |
| `Pending withdrawals` | Qeydə aldığınız, lakin bankın hələ icra etmədiyi ödəmələr |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Hər şey bankdan keçdikdən sonra hesabda olacaq məbləğ. Uçotunuzdakı qalıq budur |
| `Last Bank Reconciliation` | Hesab üzrə ən son üzləşdirmənin tarixi |

Hansı sütunların göstəriləcəyini seçmək üçün `Edit columns` düyməsindən istifadə edin.

## Gözləmədə olan və bankdan keçmiş əməliyyatlar

Bəzi əməliyyatlar vaxt aparır. Ayın 28-də çek yazırsınız, təchizatçı isə onu ayın 4-də banka təqdim edir. Cümə günü kartla ödənişlər qəbul edirsiniz, pul isə hesabınıza bazar ertəsi çatır.

Hesabda `Can have pending transactions` işarələnibsə, həmin hesab üzrə hər mədaxilin, ödəmənin və köçürmənin `Cleared` xanası olur:

| Seçim | Mənası |
|---|---|
| `On the same date` | Bank onu əməliyyat tarixində icra edib |
| `On a later date` | Əməliyyatın bank çıxarışında göründüyü tarixi daxil edin. Hələ gözləyirsinizsə, tarixi boş saxlayın: bu halda əməliyyatın vəziyyəti `Pending` olur |

Uçotunuzda əməliyyat öz tarixindən sayılır. Bank çıxarışı ilə tutuşdurmaq üçün isə o, bankdan keçdiyi tarixdən sayılır. [Bank üzləşdirməsi](/banking/reconciliation/) məhz bu fərqə əsaslanır.

Kassa üçün `Can have pending transactions` seçimini işarələməyin. Nağd pul heç vaxt gözləmədə olmur. Yalnız çıxarışları idxal etməklə doldurduğunuz bank hesabı üçün də onu işarəsiz saxlaya bilərsiniz: idxal edilmiş əməliyyatlar həmişə öz tarixində bankdan keçmiş sayılır.

### Gözləmədə olan əməliyyat bankdan keçdikdə

`Bank and Cash Accounts` tabında hesab üzrə `Pending deposits` və ya `Pending withdrawals` altındakı rəqəmi basın. Manager hələ gözləmədə olan əməliyyatların siyahısını göstərir. Banka çatmış əməliyyatın yanında `Edit` düyməsini basın və çıxarışdakı tarixi daxil edin.

## Kassa hesabları

Nağd pul saxladığınız hər yer üçün kassa hesabı yaradın: «Mağaza kassası», «Xırda xərclər kassası». Nağd satışları kassaya mədaxil kimi, günlük pulun banka təhvil verilməsini isə kassadan bank hesabına hesablararası köçürmə kimi qeydə alın.

Nağd pulu müntəzəm sayın və Manager-dəki qalıqla müqayisə edin. Fərq varsa, «Kassa artıqlığı və əskikliyi» kimi bir hesab üzrə ödəmə (kassada əskiklik) və ya mədaxil (kassada artıqlıq) qeydə alın.

## Kredit kartları

Təşkilata məxsus kredit kartı mənfi qalıqlı bank hesabıdır. Alışlar kartdan ödəmələrdir, buna görə qalıq azalır. Geri qaytarılan məbləğlər və kart borcunun ödənilməsi onu yenidən artırır.

1. Kartı bank hesabı kimi əlavə edin. Kartın limitini qeyd etmək üçün `Credit limit` seçimini işarələyin.
2. Hər alışı kartdan ödəmə kimi qeydə alın.
3. Kart borcunun ödənilməsini bank hesabınızdan karta hesablararası köçürmə kimi qeydə alın.

Manager-dən istifadəyə başladığınız vaxt kart üzrə artıq borcunuz var idisə, onun ilkin qalığını mənfi məbləğ kimi daxil edin.

Kartı mühasibat balansında iki üsulla göstərə bilərsiniz. Hər ikisi düzgündür.

| Kart harada göstərilir | Necə | Nə üçün əlverişlidir |
|---|---|---|
| `Cash & cash equivalents` daxilində, onu azaldaraq | Heç nə etməyin. Bu, standart variantdır | Kart borcu ödənildikdən sonra nə qədər pulunuzun qalacağını bir baxışda görmək üçün |
| Öhdəlik kimi | Öhdəliklər altında bank hesabları üçün, məsələn, «Kredit kartları» adlı xüsusi nəzarət hesabı yaradın və onu kartın `Control account` xanasında seçin. Bax [Nəzarət hesabları](/accountants/control-accounts/) | Nəyiniz olduğunu və nə qədər borcunuz olduğunu ayrı-ayrı görmək üçün. Kart borcunu hər ay tam ödəmirsinizsə, daha yaxşıdır |

`Bank and Cash Accounts` tabında kartın qalığı hər iki halda mənfidir. `Summary` tabında öhdəliklər altında eyni qalıq müsbət borc məbləği kimi göstərilir.

## Əl ilə daxil etmək əvəzinə çıxarışları idxal edin

Bankınız çıxarışları yükləməyə imkan verirsə, hər mədaxili və ödəməni əl ilə daxil etmək əvəzinə, onları idxal edib sətirləri kateqoriyalaşdıra bilərsiniz. Bax [Bank çıxarışlarının idxalı](/banking/import-bank-statements/).
