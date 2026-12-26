---
title: "Kapital hesabları"
description: "Hər sahibin təşkilata nə qoyduğunu, ondan nə götürdüyünü və nə qazandığını izləyin."
sourceHash: "7187821dab87"
---
Kapital hesabı bir sahibin təşkilatdakı payını qeydə alır. Ondan fərdi sahibkarlar, ortaqlar və sahiblərin özlərinin idarə etdiyi oxşar təşkilatların üzvləri üçün istifadə edin.

::: owner
Qanun onları bir sayırsa belə, təşkilat və onun sahibi uçotda ayrıdır. Öz pulunuzu təşkilatın bank hesabına köçürəndə təşkilat onu qazanmayıb: bu pulu sizə borcludur. Özünüz üçün pul götürəndə təşkilat onu xərcləməyib: payınızın bir hissəsini sizə qaytarıb. Kapital hesabı bunların hər ikisinin qeydə alındığı yerdir.
:::

## Qurulma

1. `Customize` vasitəsilə `Capital Accounts` tabını aktivləşdirin.
2. `New Capital Account` düyməsini klikləyin və sahibin adını daxil edin. Hər sahib üçün bir hesab əlavə edin.

Bütün kapital hesabları mühasibat balansında kapital bölməsindəki `Capital Accounts` sətrində cəmlənir. Hər birinin qalığı `Capital Accounts` tabındadır.

Neçə hesab lazım olduğu təşkilatdan asılıdır: fərdi sahibkar üçün bir, ortaqlıqda hər ortaq üçün bir, trastın hər benefisiarı üçün bir, fondun hər üzvü üçün bir.

Balans sətrinin adını dəyişə bilərsiniz, məsələn fərdi sahibkar üçün «Sahibin kapitalı». Hesabı `Settings` → `Chart of Accounts` altında redaktə edin.

Sahib təşkilatdan çıxanda onun kapital hesabını silmək olmaz, çünki əməliyyatlar ona istinad edir. Onu redaktə edin və `Inactive` xanasını işarələyin.

## Sahiblə əməliyyatları qeydə alın

| Nə baş verib | Nə qeydə alınır | Sətir |
|---|---|---|
| Sahib təşkilata pul qoyur | Mədaxil | `Capital Accounts` → sahib |
| Sahib pul götürür | Ödəmə | `Capital Accounts` → sahib |
| Təşkilat sahibin şəxsi hesabını ödəyir | Ödəmə | `Capital Accounts` → sahib |
| Sahib biznes xərcini öz cibindən ödəyir | [Xərc iddiası](/purchases/expense-claims/), `Paid by` xanasında sahib göstərilməklə | Xərc hesabı |
| Sahib özü üçün anbardan mal götürür | [Mal-materialın silinməsi](/inventory/locations-and-write-offs/) | Hesab: `Capital Accounts` → sahib |
| Ödəmə qismən şəxsidir, məsələn telefon haqqı | İki sətirli ödəmə | Təşkilatın payı üçün xərc hesabı, qalanı üçün `Capital Accounts` → sahib |

Bunların heç biri gəlir və ya xərc deyil, ona görə də heç biri mənfəəti dəyişmir.

## Alt hesablar: qalığın nədən ibarət olduğunu görmək

Kapital hesabının qalığı tək bir rəqəmdir. Onun nədən ibarət olduğunu görmək üçün alt hesablardan istifadə edin. `Settings` → `Capital subaccounts` bölümünə keçin və, məsələn, bunları yaradın:

- Qoyulmuş vəsaitlər
- Şəxsi məqsədlər üçün götürülmüş vəsaitlər
- Mənfəət payı

Eyni alt hesablar bütün kapital hesablarına aiddir. `Capital Accounts` hesabına yazılış edəndə əvvəlcə sahibi, sonra alt hesabı seçirsiniz.

`Reports` → `Capital Accounts Summary` hər sahibin ilkin qalığını, alt hesablar üzrə hərəkətləri və son qalığını göstərir.

## Mənfəət

Mənfəət kapital hesablarına avtomatik əlavə edilmir. O, `Retained earnings` hesabında toplanır.

- **Fərdi sahibkar:** onu orada saxlaya bilərsiniz. Kapital `Capital Accounts` üstəgəl `Retained earnings` hesablarından ibarətdir və hər ikisi sizə məxsusdur.
- **Ortaqlıq:** ilin sonunda mənfəəti jurnal yazılışı (Manager-də «Birbaşa Müxabirləşmə») ilə ortaqlar arasında bölün. Beləcə mənfəət ildən-ilə `Retained earnings` hesabında yığılıb qalmır və onun nə qədərinin artıq hər ortağa məxsus olduğu görünür.

| Hesab | Debit | Kredit |
|---|--:|--:|
| Bölüşdürülməmiş mənfəət | 60,000.00 | |
| Kapital Hesabları → Ortaq A → Mənfəət payı | | 36,000.00 |
| Kapital Hesabları → Ortaq B → Mənfəət payı | | 24,000.00 |

Bax: [İlin sonu](/accountants/year-end/).

## Sahibin əmək haqqı

Bir çox ölkədə fərdi sahibkar və ya ortaq öz təşkilatının işçisi ola bilməz və onun götürdüyü pul əmək haqqı deyil, şəxsi məqsədlər üçün götürülmüş vəsaitdir. Onu sahibin kapital hesabına yazın. Əmək haqqı cədvəlində olan şirkət direktoru isə [işçidir](/payroll/employees/). Hansının sizə aid olduğunu mühasibinizdən soruşun.

## Şirkətlər

Şirkətin kapitalı adətən kapital hesablarından deyil, nizamnamə kapitalından və bölüşdürülməmiş mənfəətdən ibarətdir. Hesablar planında `Equity` altında «Nizamnamə kapitalı» hesabı yaradın. Direktorun və ya səhmdarın borc hesabı üçün [özəl hesabdan](/assets/special-accounts/) və ya öhdəlik hesabından istifadə edin.
