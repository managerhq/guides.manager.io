---
title: "Əmək haqqı vərəqələri"
description: "Əmək haqqı maddələrini quraşdırın, əmək haqqı vərəqəsi yaradın, işçiyə ödəyin və tutduğunuz məbləğləri köçürün. İzahlı nümunə ilə."
sourceHash: "594e5123bd7a"
---
Əmək haqqı vərəqəsi (Manager-də «Hesablanmış Əmək Haqqı» adlanır) işçinin ödəniş dövründə nə qədər qazandığını, ondan nə tutulduğunu və əlinə nə qədər çatdığını göstərir. Uçotunuzda o, əmək haqqı xərcini və işçiyə, vergi orqanına və başqalarına olan borcunuzu qeydə alır.

Əmək haqqı vərəqəsi pulu hərəkət etdirmir. İşçiyə ödəmək ayrıca addımdır.

::: note Manager vergini hesablamır
Manager ölkənizin gəlir vergisi cədvəllərini və sosial sığorta dərəcələrini bilmir. Tutulmaları özünüz hesablayırsınız və ya vergi orqanınızın kalkulyatorundan istifadə edirsiniz və məbləğləri daxil edirsiniz. Yuxarı paneldəki `Extensions` bölməsini yoxlayın: bəzi ölkələr üçün əmək haqqı əlavəsi var.
:::

## 1. Əmək haqqı maddələrini quraşdırın

Əmək haqqı maddələri tikinti bloklarıdır: əmək haqqı vərəqələrinizdə görünən qazanc, tutulma və işəgötürən ayırması növləri. Onları `Settings` → `Payslip Items` altında bir dəfə quraşdırın.

| Növ | Nədir | Nümunələr | Siz seçirsiniz |
|---|---|---|---|
| Qazanclar | İşçinin qazandığı | Maaş, saathesabı əmək haqqı, əlavə iş vaxtına görə ödəniş, mükafat, komisyon haqqı | «Əmək haqqı» kimi bir xərc hesabı |
| Tutulmalar | İşçinin əmək haqqından çıxılır | Tutulmuş gəlir vergisi, işçinin pensiya ayırması, borcun qaytarılması | Adətən «Ödəniləcək əmək haqqı vergisi» kimi bir öhdəlik hesabı |
| İşəgötürənin ayırmaları | İşçinin əmək haqqından əlavə olaraq sizin ödədiyiniz | İşəgötürənin pensiya ayırması, işəgötürənin sosial sığorta haqqı | Bir xərc hesabı və bir öhdəlik hesabı |

Əvvəlcə hesabları [hesablar planınızda](/accountants/chart-of-accounts/) yaradın. Adətən bunlar olur:

- Xərclər: «Əmək haqqı», «İşəgötürənin pensiya ayırmaları»
- Öhdəliklər: «Ödəniləcək əmək haqqı vergisi», «Ödəniləcək pensiya ayırmaları»

Hesabı olmayan maddə öz məbləğlərini `Suspense` hesabına göndərir.

Maddələr və hesablar barədə qərar verəndə kömək edən bir neçə məqam:

- **Maddələr işçinin gördüyüdür. Hesablar sizin gördüyünüzdür.** Bir neçə maddə bir hesabı paylaşa bilər. «Adi əmək haqqı», «Məzuniyyət haqqı» və «Əlavə iş vaxtı» hamısı «Əmək haqqı» hesabına gedə bilər, onları mənfəət və zərər hesabatında ayrı görmək istəyirsinizsə, hər biri öz hesabına gedə bilər. Vergi orqanınızın bəzi ödəniş növləri barədə ayrıca hesabat tələb edib-etmədiyini yoxlayın.
- **Tutulmanın hesabını pulun kimə çatdığını soruşaraq seçin.** Vergi vergi orqanına, həmkarlar ittifaqı haqları ittifaqa gedir, deməli, bunlar öhdəlik hesablarıdır. Təşkilatın özündə qalan tutulma, məsələn, işçiyə verilmiş borcun qaytarılması, həmin borcun saxlanıldığı aktiv hesabına gedir. [İşçilərə avanslar və borclar](/payroll/employees/#advances-and-loans-to-staff) bölməsinə baxın.
- **İşəgötürənin ayırması həm xərc, həm də borcdur.** Onu işçinin əmək haqqından əlavə olaraq ödəyirsiniz, deməli, bu, xərcdir. Hələ köçürməmisiniz, deməli, bu, həm də öhdəlikdir. Buna görə işəgötürən ayırması maddəsinin iki hesabı olur. İşəgötürənin və işçinin pensiya ayırmaları bir öhdəlik hesabını paylaşa bilər, çünki hər ikisi eyni fonda gedir.
- **Köhnə maddələr.** Artıq istifadə etmədiyiniz maddədə `Inactive` xanasını işarələyin. O, keçmiş əmək haqqı vərəqələrində qalır.

## 2. Əmək haqqı vərəqəsi yaradın

`Customize` vasitəsilə `Payslips` tabını işə salın. `New Payslip` düyməsini basın.

| Xana | Nə daxil etməli |
|---|---|
| `Date` | Ödəniş tarixi və ya ödəniş dövrünün son günü |
| `Reference` | Məcburi deyil |
| `Employee` | Kimin üçündür |
| `Description` | Məsələn, «Mart ayı üçün əmək haqqı» |
| `Earnings` sətirləri | `Item`, məcburi olmayan `Description`, `Units` və tarif (məsələn, saatlar × saatlıq tarif; maaş üçün 1 × məbləğ) |
| `Deductions` sətirləri | `Item`, `Amount` |
| `Contributions` sətirləri | `Item`, `Amount` |
| `Show totals for the period` | Əmək haqqı vərəqəsində ilin əvvəlindən bəri yekunları çap edir. Yekunların başladığı tarixi daxil edin |

`Create` düyməsini basın. Əmək haqqı vərəqəsində `Gross pay`, `Deduction`, `Net pay` və `Contribution` göstərilir.

- **Ümumi ödəniş** = qazancların cəmi
- **Xalis ödəniş** = ümumi ödəniş − tutulmalar. İşçinin əlinə çatan məbləğ budur.
- **İşəgötürənin ayırmaları** xalis ödənişi dəyişmir.

## 3. İzahlı nümunə

Maria ayda 3,000 qazanır. Siz 450 gəlir vergisi və onun pensiyası üçün 150 tutursunuz. Əlavə olaraq onun pensiyasına 240 ayırırsınız.

| | Məbləğ |
|---|--:|
| Qazanc: Maaş | 3,000.00 |
| Tutulma: Gəlir vergisi | 450.00 |
| Tutulma: Pensiya (işçi) | 150.00 |
| **Xalis ödəniş** | **2,400.00** |
| İşəgötürənin ayırması: Pensiya (işəgötürən) | 240.00 |

Əmək haqqı vərəqəsi hesablarınıza belə təsir edir:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Əmək haqqı | 3,000.00 | |
| İşəgötürənin pensiya ayırmaları | 240.00 | |
| Ödəniləcək əmək haqqı vergisi | | 450.00 |
| Ödəniləcək pensiya ayırmaları | | 390.00 |
| İşçilərin əmək haqqı hesabı (Maria) | | 2,400.00 |

Ay üzrə əmək haqqı xərciniz 3,240-dır. Siz Mariaya 2,400, vergi orqanına 450 və pensiya fonduna 390 borclusunuz.

## 4. İşçiyə ödəyin

Ödəməni başlamağın üç yolu var. Hamısı eyni yazılışla nəticələnir.

| Vəziyyət | Belə edin |
|---|---|
| Bir işçi üçün bir əmək haqqı vərəqəsi | Əmək haqqı vərəqəsini açın və `Copy to` → `New Payment` düyməsini basın. Sətir `Employee clearing account`, işçi və xalis ödənişlə doldurulur. `Paid from` xanasında bank hesabını seçin |
| Əmək haqqı günü hamıya birdən | `Employees` tabında `Amount to pay` bölməsini açın və `New Payment` düyməsini basın. Ödəmədə borclu olduğunuz hər işçi üçün borc məbləği ilə bir sətir olur. `Payee` xanasına «Əmək haqqı» kimi bir şey yazın |
| Əl ilə | `Payments` → `New Payment`. `Paid from`: bank hesabınız. Sətir: `Account` `Employee clearing account`, sonra işçi. Məbləğ: ödədiyiniz məbləğ |

İşçiyə birdən çox əmək haqqı vərəqəsi üzrə və ya əlavə olaraq xərclərin əvəzi üzrə borclusunuzsa, onun bütün qalığını bir sətirlə ödəyin. Qalığın nədən ibarət olduğunu görmək üçün `Employees` tabında onu basın.

Ödəmənin qeydə alınması heç bir pul göndərmir. Bank köçürmələrini də edin, çekləri də yazın və ya əmək haqqı zərflərini də doldurun.

| Hesab | Debit | Kredit |
|---|--:|--:|
| İşçilərin əmək haqqı hesabı (Maria) | 2,400.00 | |
| Pul vəsaitləri və onların ekvivalentləri | | 2,400.00 |

Marianın qalığı yenidən sıfırdır.

::: warning Ödənilmiş əmək haqqını xərc kimi qeydə almayın
Xərc əmək haqqı vərəqəsi ilə qeydə alınıb. Ödəmə də «Əmək haqqı» hesabına getsə, əmək haqqı xərciniz ikiqat olur və `Employee clearing account` artmaqda davam edir. İşçilərə ödəmələr `Employee clearing account` hesabına gedir.
:::

## 5. Tutulmaları köçürün

Vergi orqanına ödəyəndə «Ödəniləcək əmək haqqı vergisi» hesabına ödəmə qeydə alın. Pensiya fonduna ödəyəndə «Ödəniləcək pensiya ayırmaları» hesabına ödəmə qeydə alın. Hər ödəmədən sonra bu hesablar sıfıra qayıtmalıdır.

## Təkrarlanan əmək haqqı vərəqələri

Əmək haqqı vərəqəsi hər ay eyni olan maaşlı işçilər üçün `Settings` → `Recurring Transactions` altında təkrarlanan əmək haqqı vərəqəsi quraşdırın. [Təkrarlanan əməliyyatlar](/customize/recurring-transactions/) bölməsinə baxın.

## Əmək haqqı vərəqələrinin göndərilməsi

Əmək haqqı vərəqəsinin baxış ekranında `Print`, `PDF` və ya `Email` düyməsindən istifadə edin. Bütün əmək haqqı vərəqələrini birdən çap etmək üçün `Payslips` tabında `Batch View` funksiyasından istifadə edin.

## Layihələr və bölmələr

Qazanc sətirlərində `Project` və `Division` ola bilər, beləliklə, əmək haqqı xərcini işə və ya şöbəyə aid etmək olar.

## Tez-tez verilən suallar

**İşçiyə səhv məbləğ ödənilib.** Əmək haqqı vərəqəsini redaktə edin. Onun qalığı fərqi göstərir və siz onu növbəti ödəmə ilə bağlayırsınız.

**Məzuniyyət haqqı, xəstəlik vərəqəsi üzrə ödəniş, əlavələr.** Əmək haqqı vərəqələrində və `Payslip Summary` hesabatında ayrıca görmək istədiyiniz hər növ üçün bir qazanc maddəsi yaradın.

**Vergiyə cəlb olunan, lakin nağd ödənilməyən güzəştlər.** Onları qazanc maddəsi kimi əlavə edin və eyni məbləği tutulma maddəsi ilə çıxın ki, xalis ödəniş dəyişməsin, vergi üçün yekunlar isə düzgün olsun.

**Podratçılar.** Sizə faktura yazan podratçı işçi deyil, təchizatçıdır.
