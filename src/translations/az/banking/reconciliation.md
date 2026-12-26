---
title: "Bank üzləşdirməsi"
description: "Qeydlərinizin bank çıxarışı ilə üst-üstə düşdüyünü sübut edin, düşmədikdə isə fərqi tapın."
sourceHash: "27eb22e19144"
---
Üzləşdirmə Manager-dəki qalığın eyni tarixə bank çıxarışınızdakı qalıqla üst-üstə düşdüyünü yoxlamaq deməkdir; Manager ekranda bunu «tutuşdurma» adlandırır. O, çatışmayan əməliyyatları, təkrar yazıları, səhv məbləğləri və səhv hesaba yazılmış əməliyyatları üzə çıxarır. Bunu hər hesab üçün, hər dəfə çıxarış gəldikdə edin.

## Əsas fikir

Uçotunuz və bankın qeydləri eyni hesabı təsvir edir, bir fərqlə: **vaxt**. Siz ödəməni onu etdiyiniz gün qeydə alırsınız. Bank isə onu icra olunduğu gün qeydə alır.

Manager bunu hər əməliyyatdakı bankdan keçmə tarixi ilə həll edir (bax [Bank və kassa hesabları](/banking/bank-accounts/)):

- **Müəyyən tarixə bankdan keçmiş qalıq** = bankın həmin tarixə qədər icra etdiyi hər şey. Çıxarışa bərabər olmalı olan rəqəm budur.
- **Gözləmədə olan** əməliyyatlar uçotunuzda var, lakin hələ çıxarışda yoxdur.

Aşağıdakı nümunədə məşq edin. O, uçotda bir səhvlə başlayır. Onu düzəltdikdən sonra yuxarıdakı «+ Əlavə et» düyməsi ilə səhv yazılmış məbləği, sonra isə bankın hələ icra etmədiyi çeki sınayın.

<div data-widget="reconciliation"></div>

## Hesabı üzləşdirin

`Bank Reconciliations` tabını `Customize` vasitəsilə aktiv edin.

1. `Bank Reconciliations` tabını açın və `New Bank Reconciliation` düyməsini basın.
2. Daxil edin:
   - `Date`: bank çıxarışının son tarixi.
   - `Bank account`: hesab.
   - `Statement balance`: çıxarışda çap olunmuş son qalıq.
3. `Create` düyməsini basın.

Manager çıxarış qalığını hesabda həmin tarixdə və ya ondan əvvəl bankdan keçmiş bütün əməliyyatların cəmi ilə müqayisə edir.

| `Status` | Mənası |
|---|---|
| `Reconciled` | İkisi üst-üstə düşür. İş bitib |
| `Not reconciled` | Onlar fərqlənir. `Discrepancy` sütunu fərqin nə qədər olduğunu göstərir |

Ayrı-ayrı sətirləri bir-bir işarələmək lazım deyil. Çıxarış tarixində cəmlər üst-üstə düşürsə, hesab üzləşdirilmişdir.

Hesablamanı görmək üçün üzləşdirmədə `View` düyməsini basın; onu arxivləriniz üçün çap edə bilərsiniz:

| Sətir | Mənası |
|---|---|
| `Closing balance as per bank statement` | Daxil etdiyiniz rəqəm |
| `Pending deposit`, `Pending withdrawal` | Həmin tarixə uçotunuzda olan, lakin bankın hələ icra etmədiyi hər əməliyyat üçün bir sətir |
| `Adjusted closing balance as per bank statement` | Həmin gözləmədə olan əməliyyatlar nəzərə alındıqdan sonra çıxarış qalığı |
| `Closing balance as per balance sheet` | Həmin tarixə uçotunuzda hesabın qalığı |
| `Discrepancy` | Son ikisi arasındakı fərq. Üzləşdirildikdə sıfırdır |

## Uyğunsuzluğu tapın

`Discrepancy` məbləğini basın. Manager sizi yoxlamanın addımlarından keçirir:

1. O, daxil etdiyiniz son qalığı və əgər varsa, bundan əvvəlki üzləşdirmənin son qalığını göstərir. Onları düzgün yazdığınıza əmin olun.
2. O, hələ gözləmədə olan əməliyyatları sadalayır. Onlardan hər hansı birinin çıxarış tarixinə əslində banka çatıb-çatmadığını yoxlayın. Çatıbsa, `Edit` düyməsini basın və bankdan keçmə tarixini daxil edin.
3. O, əvvəlki üzləşdirmədən bəri bankdan keçmiş əməliyyatları sadalayır; çatışmayan sətirlər üçün `New Receipt` və `New Payment` düymələri var. Bu əməliyyatların xalis hərəkəti iki son qalıq arasındakı fərqə bərabər olmalıdır.

Siyahını çıxarışla müqayisə edin.

| Nə tapırsınız | Düzəliş |
|---|---|
| Çıxarışda olan, lakin Manager-də olmayan sətir | Çatışmayan mədaxili və ya ödəməni daxil edin. Adətən bunlar bank haqları və faizlər olur |
| Manager-də olan, lakin çıxarışda olmayan əməliyyat | Hələ banka çatmayıbsa, onu redaktə edin və `Cleared` xanasında tarixsiz `On a later date` seçin ki, gözləmədə olsun. Ümumiyyətlə olmamalıdırsa, silin |
| Eyni əməliyyat iki dəfə | Birini silin |
| Fərqli məbləğ | Manager-dəki məbləği düzəldin |
| Məbləğ düzgün, hesab səhv | Əməliyyatı redaktə edin və düzgün bank hesabını seçin |
| Çıxarış başqa şey göstərdiyi halda bankdan keçmə tarixi çıxarış tarixindən sonradır və ya əvvəldir | Bankdan keçmə tarixini düzəldin |

Faydalı üsullar:

- **Uyğunsuzluq bir əməliyyatın məbləğinə bərabərdir:** həmin əməliyyat çatışmır və ya təkrarlanıb.
- **Uyğunsuzluq bir əməliyyatın məbləğinin iki mislidir:** mədaxil ödəmə kimi daxil edilib və ya əksinə.
- **Uyğunsuzluq 9-a bölünür:** iki rəqəmin yeri dəyişik düşüb, məsələn, 540 əvəzinə 450 yazılıb.
- **Siyahı uzundur:** Manager dövrün ortasındakı bir tarix üçün son qalığı daxil etməyi təklif edir. Həmin günün qalığını çıxarışınızdan oxuyun və daxil edin. Üst-üstə düşən yarı artıq üzləşdirilmişdir və siz yalnız digər yarını yoxlayırsınız. Bunu təkrarlasanız, tezliklə bir ay əvəzinə bir neçə günə baxmalı olacaqsınız.
- **Uyğunsuzluq əvvəlki çıxarışdan bəri mövcuddur:** əvvəlcə daha erkən tarixi üzləşdirin. Üzləşmiş son tarixdən irəliyə doğru işləyin.

Səbəbi aradan qaldırdıqdan sonra vəziyyət özü `Reconciled` olur. Üzləşdirməni redaktə etməyiniz lazım deyil.

## Yolda olan çeklər və mədaxillər

28 iyunda yazılmış və bankın 3 iyulda icra etdiyi çek hər iki yerdə düzgündür:

- Uçotunuzda pul 28 iyunda çıxıb. İyunun mənfəət və zərər hesabatı və 30 iyun tarixinə mühasibat balansı onu əhatə edir.
- 30 iyun tarixli çıxarışda o görünmür. Onun bankdan keçmə tarixi 3 iyuldur, buna görə 30 iyun üzləşdirməsi onu nəzərə almır.

Məhz buna görə hesabda `Can have pending transactions` işarələnməlidir: bu, hər əməliyyata öz tarixindən ayrı bankdan keçmə tarixi verir.

## Nə qədər tez-tez

Ən azı ayda bir dəfə, hər bank hesabı və kredit kartı üçün. Çıxarışları hər həftə idxal edirsinizsə, `Cleared balance` rəqəmini bankdakı qalıqla tutuşdurmaq hər dəfə cəmi bir neçə saniyə çəkir.

## Üzləşdirmədən sonra

`Bank and Cash Accounts` tabında tarix `Last Bank Reconciliation` sütununda göstərilir. Bütöv bir dövr üzləşdirilib yoxlanıldıqdan sonra [qadağa tarixini](/accountants/lock-date/) təyin etməyi nəzərdən keçirin.
