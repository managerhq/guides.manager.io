---
title: "Xərc iddiaları"
description: "Kiminsə öz pulu ilə ödədiyi biznes xərclərini qeydə alın və həmin pulu ona qaytarın."
sourceHash: "c3de8b983313"
---
İşçi öz kartı ilə printer kağızı alır. Sahib işgüzar naharın pulunu öz cibindən nağd ödəyir. Təşkilat ödəniş etməyib, ona görə də qeydə alınacaq ödəmə yoxdur. Lakin xərc var və təşkilat indi həmin şəxsə borcludur.

Xərc iddiası bunların hər ikisini qeydə alır. Bu şəkildə pul xərcləyən şəxsə mühasibatlıqda təhtəlhesab şəxs deyilir və Manager-in bəzi ekranlarında məhz bu söz işlədilir.

Şəxsi kredit kartından ödənilmiş biznes xərci üçün də xərc iddiasından istifadə edin. Şəxsi kartı bank hesabı kimi yaratmayın.

Xərc iddiaları müavinətlər üçün də yarayır: şəxsi avtomobildən istifadəyə görə kilometr başına tarif və ya gündəlik yemək müavinəti. Heç bir mağazaya pul ödənilməyib, lakin biznesin xərci var və o, şəxsə borcludur. Müavinəti `Payee` və ya `Description` xanasında təsvir edin, məsələn «Yürüş müavinəti», sətirdə isə miqdarı və tarifi daxil edin.

`Customize` vasitəsilə `Expense Claims` tabını aktivləşdirin.

## Kim ödəyən ola bilər

| Ödəyən | Harada yaradılır | Təşkilatın ona borcu bu hesabda görünür |
|---|---|---|
| İşçi | `Employees` tabı | `Employee clearing account` |
| Sahib | `Capital Accounts` tabı | Onun kapital hesabı |
| Hər hansı başqa şəxs | `Settings` → `Expense Claim Payers` | `Expense claims` |

Bir şəxs bunların bir neçəsində yaradıla bilər. Məsələn, ortaq gündəlik iddiaları kapital hesabından kənarda saxlamaq üçün həm də təhtəlhesab şəxs kimi əlavə edilə bilər. Onda o, `Paid by` siyahısında iki dəfə görünür, buna görə də iki qeydə bir-birindən ayırd edə biləcəyiniz adlar verin.

## İddianı daxil edin

`Expense Claims` tabını açın və `New Expense Claim` düyməsini klikləyin.

| Xana | Nə daxil edilir |
|---|---|
| `Date` | Qəbzdəki tarix |
| `Reference` | Məcburi deyil |
| `Paid by` | Pulu ödəyən şəxs |
| `Payee` | Pulun ödənildiyi mağaza və ya təchizatçı |
| `Description` | Məcburi deyil |
| Sətirlər | `Account` (xərc), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Qəbzdəki məbləğlərə vergi daxildirsə, işarələyin; adətən belə olur |

Yadda saxladıqdan sonra qəbzin şəklini əlavə edin.

Xərc sonradan alıcının hesabına yazılacaqsa, hesab kimi `Billable expenses`, sonra isə alıcını seçin. Bax: [Ödənişli iş vaxtı və xərclər](/sales/billable-time/).

## İddia nə edir

İşçinin 10% vergi daxil olmaqla 66.00 məbləğində dəftərxana ləvazimatı üzrə iddiası:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Dəftərxana ləvazimatı | 60.00 | |
| Ödənilməli vergi | 6.00 | |
| İşçilərin əmək haqqı hesabı (işçi) | | 66.00 |

## Pulu şəxsə qaytarın

İddianın kreditinə yazıldığı eyni hesaba ödəmə qeydə alın:

| Ödəyən kim idi | Ödəmə sətri |
|---|---|
| İşçi | `Employee clearing account` → işçi. Yaxud məbləği onun növbəti əmək haqqı ödəməsinə əlavə edin: iddia artıq onun qalığındadır |
| Sahib | Çox vaxt heç nə. İddia, kapital qoyuluşu kimi, təşkilatın sahibə olan borcunu artırıb. Əgər pulu həqiqətən ödəyirsinizsə: `Capital Accounts` → sahib |
| Təhtəlhesab şəxs | `Expense claims` → ödəyən |

Təhtəlhesab şəxs kimi yaradılmış direktor və ya fərdi sahibkar pulu geri almaq istəməyə bilər. Onda iddianı [jurnal yazılışı](/accountants/journal-entries/) (Manager-də «Birbaşa Müxabirləşmə») ilə bağlayın: debet `Expense claims` → ödəyən, kredit direktorun borc hesabı və ya sahibin kapital hesabı.

## Xərc iddiası, yoxsa ödəmə?

| Kim ödəyib | Nədən istifadə edilir |
|---|---|
| Təşkilat: öz bank hesabından, kartından və ya kassasından | Ödəmə |
| Şəxs: öz pulundan | Xərc iddiası |
| Təchizatçı: borca verib | Alış fakturası |

`Reports` → `Expense Claims Summary` hər bir təhtəlhesab şəxs üzrə iddiaları, qaytarılan məbləğləri və qalan borcu göstərir. Buraya işçilərin iddiaları daxil deyil, onlar `Employees` tabında hər işçinin qalığındadır. Sahiblərin iddiaları da daxil deyil, onlar kapital hesablarındadır. Hamının iddialarını bir hesabatda görmək istəyirsinizsə, hamını təhtəlhesab şəxs kimi yaradın.
