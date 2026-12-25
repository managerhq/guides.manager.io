---
title: "Manager uçotu sizin əvəzinizə necə aparır"
navTitle: "Manager uçotu necə aparır"
description: "Siz baş verənləri mədaxil, ödəmə və ya faktura kimi qeydə alırsınız. Manager bunu ikili yazılışa çevirir. Bu ikisinin necə bağlandığı burada izah olunur."
---
Köhnə mühasibat sistemləri və əksər dərsliklər jurnaldan başlayır: yazılış tərtib edirsiniz, sonra onu baş kitaba köçürürsünüz. Manager əksinə işləyir. Siz təşkilatda onsuz da mövcud olan sənəd növündən istifadə edərək **nə baş verdiyini** qeydə alırsınız, yazılışı isə Manager özü çıxarır.

## Siz sənədləri qeydə alırsınız

| Nə baş verdi | Manager-ə nə daxil edirsiniz | Tab |
|---|---|---|
| Bank və ya kassa hesabına pul daxil oldu | Mədaxil | `Receipts` |
| Bank və ya kassa hesabından pul çıxdı | Ödəmə | `Payments` |
| Öz hesablarınız arasında pul köçürdünüz | Hesablararası köçürmə | `Inter Account Transfers` |
| Sonradan ödəyəcək alıcıya faktura yazdınız | Satış fakturası | `Sales Invoices` |
| Təchizatçı sizə faktura yazdı və siz sonradan ödəyəcəksiniz | Alış fakturası | `Purchase Invoices` |
| Alıcıya pul qaytardınız və ya onun borcunu azaltdınız | Kredit not | `Credit Notes` |
| Təchizatçı sizin borcunuzu azaltdı | Debit not | `Debit Notes` |
| Kimsə təşkilatın xərcini öz cibindən ödədi | Xərc iddiası | `Expense Claims` |
| İşçinin əmək haqqını hesabladınız | Hesablanmış əmək haqqı | `Payslips` |
| Başqa heç yerə uyğun gəlməyən hər şey | Birbaşa müxabirləşmə | `Journal Entries` |

Hər tab yalnız sizə lazım olanda aktivləşdirilir. Nağd satış edən və mal ehtiyatı olmayan təşkilat `Bank and Cash Accounts`, `Receipts` və `Payments` tablarından başqa heç nədən istifadə etməyə bilər. Bax: [Tablarınızı seçin](/start/tabs/).

## Yazılışları Manager tərtib edir

Hər sənədin sabit bir sxemi var. Bir neçə nümunə, hər biri vergisiz 100 məbləğində:

**Bank hesabından icarə haqqı üzrə ödəmə**

| Hesab | Debet | Kredit |
|---|--:|--:|
| İcarə | 100.00 | |
| Pul vəsaitləri və onların ekvivalentləri | | 100.00 |

**Məsləhət xidməti üzrə satış fakturası**

| Hesab | Debet | Kredit |
|---|--:|--:|
| Debtor borcları | 100.00 | |
| Məsləhət xidmətlərindən gəlir | | 100.00 |

**Həmin alıcıdan fakturanı ödəyən mədaxil**

| Hesab | Debet | Kredit |
|---|--:|--:|
| Pul vəsaitləri və onların ekvivalentləri | 100.00 | |
| Debtor borcları | | 100.00 |

Sənədlərdə siz yalnız “hansı bank hesabı”, “hansı alıcı” və “hansı gəlir və ya xərc hesabı” olduğunu seçdiniz. Digər tərəf sənədin növündən özü məlum oldu.

Tam siyahı [Hər əməliyyat hansı yazılışları yaradır](/reference/postings/) bələdçisindədir.

## Baş kitab həmişə aktualdır

Manager baş kitab yazılışlarını saxlamır. Hər dəfə rəqəm göstərəndə onları sənədlərinizdən yenidən hesablayır. Bundan üç faydalı nəticə çıxır:

- **“Köçürmə” addımı yoxdur.** Sənəd yadda saxladığınız andan hesabatlara təsir edir.
- **Redaktə hər şeyi düzəldir.** Köhnə fakturada məbləği, tarixi və ya hesabı dəyişsəniz, bütün hesabatlar bu dəyişikliyi əks etdirir. Nəyi isə ləğv edib yenidən daxil etməyə ehtiyac yoxdur.
- **Silmək həqiqətən silir.** Silinmiş sənəd hesablarda heç bir iz qoymur.

Məhz bu sərbəstliyə görə Manager-də [qadağa tarixi](/accountants/lock-date/) də var: dövr yekunlaşdıqdan sonra onu bağlayırsınız ki, heç kim təsadüfən dəyişməsin.

## İstənilən rəqəmin arxasındakı yazılışlara baxın

`Summary` tabında hər qalıq bir keçiddir. `Accounts receivable` yanındakı rəqəmə klikləyin və Manager kimin borclu olduğunu göstərəcək. Alıcının qalığına klikləyin və o, bu qalığı təşkil edən fakturaları və mədaxilləri sadalayacaq. Xərc hesabının yanındakı rəqəmə klikləyin və oradakı bütün əməliyyatları `Debit` və `Credit` sütunları ilə görəcəksiniz.

Hansısa rəqəm səhv görünəndə səbəbini belə tapırsınız: ona klikləyin və sənədə çatanadək klikləməyə davam edin.

## Heç vaxt özünüz yaratmalı olmadığınız hesablar

Bəzi hesablar hansısa imkandan istifadə etməyə başlayanda öz-özünə yaranır:

| Siz əlavə edəndə | Manager bu hesabı əlavə edir |
|---|---|
| Bank və ya kassa hesabı | `Cash & cash equivalents` |
| Alıcı | `Accounts receivable` |
| Təchizatçı | `Accounts payable` |
| Mal-material | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| İşçi | `Employee clearing account` |
| Əsas vəsait | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Vergi kodu | `Tax payable` |

Hər biri balansda çoxlu kiçik qalığın cəmini göstərən tək bir sətirdir. `Accounts receivable` bütün alıcıların borcunun cəmidir; hər alıcı üzrə məbləğ `Customers` tabındadır. Mühasiblər bunlara **nəzarət hesabları** deyir. Onların adını dəyişə və onları bölə bilərsiniz, amma həmin imkan istifadədə olduğu müddətdə silə bilməzsiniz. Ətraflı: [Nəzarət hesabları](/accountants/control-accounts/).

Gəlir və xərc hesablarını isə özünüz qurursunuz. Bax: [Hesablar planı](/accountants/chart-of-accounts/).

## Manager nəyi hara yazacağını bilməyəndə

Sətri hesab seçmədən yadda saxlasanız, məbləğ `Suspense` adlı hesaba düşür. O, `Summary` tabında yalnız içində nə isə olanda görünür. Ona görüləcək işlərin siyahısı kimi baxın: qalığa klikləyin, hər əməliyyatı açın və düzgün hesabı seçin. Tamamlanmış uçotda `Suspense` hesabının qalığı olmur. Bax: [“Müxbirləşmələrə daxil olmayan Məbləğlər” hesabı](/accountants/suspense/).
