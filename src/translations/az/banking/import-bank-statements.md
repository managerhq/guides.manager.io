---
title: "Bank çıxarışlarının idxalı"
description: "Bankınızdan çıxarış faylını yükləyin, onu idxal edin və sətirləri kateqoriyalaşdırılmış mədaxillərə və ödəmələrə çevirin."
sourceHash: "620e975c6a2b"
---
Hər mədaxili və ödəməni əl ilə daxil etmək əvəzinə, bankınızdan fayl yükləyib onların yaradılmasını Manager-ə həvalə edə bilərsiniz. Sonra hər birinin nə üçün olduğunu Manager-ə bildirirsiniz.

## 1. Bankınızdan fayl yükləyin

İnternet bankçılığınızda «ixrac» və ya «əməliyyatları yüklə» seçimini axtarın. Təklif olunursa, bu formatlardan birini seçin:

| Format | Fayl uzantısı | Qeydlər |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Etibarlıdır |
| QIF | `.qif` | Etibarlıdır |
| MT940 | `.sta`, `.swi`, `.940` | Etibarlıdır |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Etibarlıdır |
| IIF | `.iif` | Etibarlıdır |
| CSV | `.csv` | Faylda başlıq sətri varsa, işləyir. Aşağıya baxın |

PDF çıxarışları idxal edilə bilməz.

### CSV-dən istifadə edirsinizsə

CSV faylı sadə cədvəldir və banklar onu müxtəlif cür tərtib edir. Manager-ə bunlar lazımdır:

- Sütun başlıqlarından ibarət birinci sətir.
- Başlığı, məsələn, ``Date`` və ya ``Transaction Date`` olan tarix sütunu.
- Başlığı, məsələn, ``Amount`` olan məbləğ sütunu. Yaxud iki sütun: ``Debit`` və ``Credit``.
- İstəyə görə ``Description``, ``Payee`` və ``Reference``.

Bankınızın faylında başlıqlar fərqlidirsə, onu elektron cədvəl proqramında açın, başlıqların adını dəyişin və yenidən CSV kimi saxlayın.

CSV faylı 03/04-ün 3 aprel, yoxsa 4 mart olduğunu demir. Manager bunu fayldakı bütün tarixlərə əsasən müəyyən edir. Yalnız ayın ilk on iki gününü əhatə edən fayl ona heç bir ipucu vermir, buna görə belə faylı idxal etdikdən sonra tarixləri yoxlayın. CSV-dən yalnız bankınız digər formatların heç birini təklif etmirsə istifadə edin.

## 2. İdxal edin

1. `Bank and Cash Accounts` tabını açın.
2. `Import bank statement` düyməsini basın.
3. Bank hesabını və faylı seçin. `Next` düyməsini basın.
4. Manager xülasə göstərir: əvvəlki və sonrakı qalıq, neçə əməliyyatın idxal ediləcəyi və neçəsini artıq idxal edilmiş kimi tanıdığı.
5. `Import` düyməsini basın.

Hesabın içindən də başlaya bilərsiniz: onun `Cleared balance` rəqəmini, sonra `Import bank statement` düyməsini basın. Bu halda hesab artıq seçilmiş olur.

Daxil olan pul mədaxilə çevrilir. Çıxan pul ödəməyə çevrilir. Hər biri hesab göstərilmədən yaradılır, yəni **kateqoriyalaşdırılmamış** olur.

Hər birində çıxarışdakı tarix, təsvir və istinad nömrəsi olur və hər biri öz tarixində bankdan keçmiş sayılır. Kimin ödədiyi və ya kimə ödənildiyi boş qalır, çünki çıxarış adın alıcıya, təchizatçıya, yoxsa heç birinə aid olduğunu demir. `Paid by` və ya `Payee` xanasını bank qaydası ilə, yaxud əməliyyatı redaktə etməklə doldurun.

### Üst-üstə düşən çıxarışlar təhlükəsizdir

Fayldakı sətrin tarixi və məbləği həmin bank hesabında artıq olan bankdan keçmiş əməliyyatla eynidirsə, Manager onu artıq idxal edilmiş sayır və ötürür. Beləliklə, təkrar yazılar yaratmadan hər həftə «son 30 gün»ü yükləyə bilərsiniz.

Eyni yoxlama nadir hallarda təkrar olmayan sətri də ötürə bilər. Eyni məbləğli iki fərqli əməliyyat eyni gündə bankdan keçibsə və siz onlardan birini artıq əl ilə daxil etmisinizsə, Manager fayldakı sətirlərin bu ikisindən hansı olduğunu ayırd edə bilmir. `Import` düyməsini basmazdan əvvəl artıq idxal edilmiş kimi tanınan əməliyyatların sayını yoxlayın, sonra isə `Cleared balance` rəqəmini çıxarışla müqayisə edin.

### Qadağa tarixi

Tarixi [qadağa tarixində](/accountants/lock-date/) və ya ondan əvvəl olan sətirlər ötürülür.

## 3. Kateqoriyalaşdırın

İdxaldan sonra `Bank and Cash Accounts` tabında `Uncategorized Receipts` və `Uncategorized Payments` altında saylar göstərilir. Siz onlarla məşğul olana qədər məbləğləri `Suspense` hesabında qalır.

Sayı basın. Manager həmin hesab üzrə kateqoriyalaşdırılmamış əməliyyatların siyahısını göstərir.

Hər sətir üçün üç imkan var:

| Vəziyyət | Nə etməli |
|---|---|
| Bank qaydası uyğun gəlir | Manager qaydanın təklif etdiyi hesabı göstərir. Sətri işarələyin |
| Heç bir qayda uyğun gəlmir və bu növ əməliyyat yenə təkrarlanacaq | Sətirdən qayda yaradın. O, sizin əvəzinizə sətrin təsviri ilə doldurulur. Bax [Bank qaydaları](/banking/bank-rules/) |
| Birdəfəlik əməliyyat | Əməliyyatı `Edit` ilə açın və hesabı seçin |

Təklifləri düzgün olan sətirləri işarələdikdən sonra `Batch Update` düyməsini basın. Manager təklif olunan hesabları onların hamısına birdən tətbiq edir.

Eyni işi ödəmələr üçün təkrarlayın.

## 4. Xüsusi sətirlərlə məşğul olun

Bəzi sətirlər sadə gəlir və ya xərc deyil.

| Çıxarışdakı sətir | Necə kateqoriyalaşdırmalı |
|---|---|
| Alıcı fakturanı ödəyir | `Accounts receivable` → alıcı. Faktura seçimini avtomatik saxlayın və ya fakturanı özünüz seçin |
| Siz təchizatçının fakturasını ödəyirsiniz | `Accounts payable` → təchizatçı |
| Başqa bir hesabınıza və ya hesabınızdan köçürmə | `Inter Account Transfers`. Bax [Hesablararası köçürmələr](/banking/transfers/) |
| Ödənilmiş əmək haqqı | `Employee clearing account` → işçi |
| Sahibkarın götürdüyü və ya qoyduğu vəsait | `Capital Accounts` → sahibkar |
| Bir neçə fakturanı əhatə edən bir mədaxil | Mədaxili redaktə edin və hər faktura üçün bir sətir əlavə edin |

::: warning İki dəfə qeydə almayın
Alıcının ödənişi üçün mədaxili artıq əl ilə daxil etmisinizsə və sonra eyni ödəniş idxalda başqa tarixlə gəlirsə, o, sizdə iki dəfə olacaq. Müəyyən bir hesab üçün ya ödənişləri əl ilə daxil edin, ya da idxala arxalanın. Hər ikisini edirsinizsə, əl ilə daxil edilmiş əməliyyatın bankdan keçmə tarixinin və məbləğinin çıxarışla üst-üstə düşdüyünə əmin olun ki, Manager sətri artıq idxal edilmiş kimi tanısın.
:::

::: tip İdxal sizi yazmaqdan qurtarır, yoxlamaqdan yox
Nəyin idxal edildiyini və necə kateqoriyalaşdırıldığını nəzərdən keçirin. Qayda onu yazarkən ağlınıza gəlməyən əməliyyata da uyğun gələ bilər.
:::

## 5. Qalığı yoxlayın

Kateqoriyalaşdırdıqdan sonra hesab üzrə `Cleared balance` rəqəmini bank çıxarışınızdakı son qalıqla müqayisə edin. Onlar bərabər olmalıdır. Sonra bunu [bank üzləşdirməsi](/banking/reconciliation/) ilə rəsmi qeydə alın.

## İdxalı geri qaytarın

Səhv faylı və ya səhv hesaba idxal etmisinizsə, təşkilatın yuxarı sağ küncündə `History` bölməsini açın və idxalı oradan geri qaytarın. Yaxud onun yaratdığı əməliyyatları silmək üçün `Receipts` və `Payments` tablarında `Batch Delete` düyməsindən istifadə edin.
