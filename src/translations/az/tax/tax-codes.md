---
title: "Vergi kodları"
description: "Satış vergisini, ƏDV-ni və ya GST-ni sazlayın. Dərəcələr, mürəkkəb vergilər, əks hesablama və verginin toplandığı hesab."
sourceHash: "c373a0837853"
---
Satış vergisi, ƏDV və ya GST tutursunuzsa, yaxud aldıqlarınıza görə ödədiyiniz vergini əvəzləşdirə bilirsinizsə, bunu Manager-ə vergi kodları vasitəsilə bildirirsiniz. Vergi kodu əməliyyatın sətrinə qoyduğunuz adlandırılmış dərəcədir. Bundan sonra Manager vergini hesablayır və vergi orqanına borcunuzun cari yekununu aparır.

Belə heç bir vergi üzrə qeydiyyatda deyilsinizsə, bu bölməni ötürün. Vergi kodları olmayanda vergi xanaları görünmür.

::: tip Əvvəlcə hazır sazlamanın olub-olmadığını yoxlayın
Yuxarı paneldə `Extensions` bölməsini açın. Bir çox ölkə üçün düzgün vergi kodlarını, bəzən isə vergi bəyannaməsi hesabatlarını da sizin üçün yaradan paket var. Bax [Əlavələr](/customize/extensions/).
:::

## Vergi uçotunuzda necə işləyir

Alıcılardan tutduğunuz vergi sizin gəliriniz deyil. Onu dövlət üçün yığırsınız. Təchizatçılara ödədiyiniz vergi də, əgər onu əvəzləşdirə bilirsinizsə, sizin xərciniz deyil. Hər ikisi bir balans hesabına, `Tax payable` hesabına gedir:

- Satışlardan vergi borcunuzu artırır.
- Alışlardan vergi onu azaldır.
- Qalıq vergi orqanına ödəməli olduğunuz və ya onun sizə qaytarmalı olduğu məbləğdir.

## Vergi kodu yaratmaq

`Settings` → `Tax Codes` bölməsinə keçin və `New Tax Code` düyməsini klikləyin.

| Xana | Nə daxil edilir |
|---|---|
| `Name` | Kodu seçəndə görəcəyiniz ad, məsələn «GST 10%» və ya «ƏDV 20% standart» |
| `Label` | Məcburi deyil. Sənədlərdə adın əvəzinə çap olunan yazı |
| Vergi dərəcəsi | `Zero (0%)`, `Pass-through (100%)` və ya `Custom %` |
| `Rate` | `Custom %` üçün: faiz |
| `Account` | Verginin getdiyi hesab. Ayrı hesablara ehtiyacınız yoxdursa, `Tax payable` olaraq saxlayın |
| `Reverse charged` | Aşağıya baxın |
| `Custom sales invoice title`, `Custom credit note title` | Məsələn, bu koddan istifadə edən fakturaların başlığı «Vergi hesab-fakturası» olmalıdırsa |
| `Inactive` | Artıq istifadə etmədiyiniz kodu gizlədir |

### Mənə hansı kodlar lazımdır?

Vergi bəyannamənizin ayrıca göstərməyi tələb etdiyi hər vergi rejimi üçün bir kod yaradın. Tipik dəst:

| Kod | Dərəcə | Nə üçün |
|---|---|---|
| Standart dərəcə | Ölkənizin dərəcəsi | Əksər satışlar və alışlar |
| Güzəştli dərəcə | Daha aşağı dərəcə | Güzəştli dərəcə ilə vergiyə cəlb olunan mallar və xidmətlər |
| Sıfır dərəcə | `Zero (0%)` | 0% dərəcə ilə vergiyə cəlb olunanlar, məsələn ixrac. Yenə də hesabatda göstərilir |
| Azad | `Zero (0%)` | Vergidən azad edilən təqdimetmələr, əgər bəyannaməniz onların yekununu tələb edirsə |

Sıfır dərəcəli kod vergi hesablamır, lakin əməliyyat vergi hesabatlarında görünür. Ümumiyyətlə vergi kodu olmayan sətir isə vergi hesabatlarına düşmür. «0% dərəcə ilə vergiyə cəlb olunur» ilə «vergiyə heç bir aidiyyəti yoxdur» arasındakı fərq məhz budur.

## Bir kodda bir neçə dərəcə

Bəzi yerlərdə eyni satışdan iki vergi tutulur, məsələn federal vergi və ştat vergisi. `Custom %`, sonra `Multiple rates` seçin və hər komponent üçün `Name`, `Rate` və `Account` göstərməklə bir sətir əlavə edin. Dərəcələr toplanır, hesabatlar isə hər komponenti ayrıca göstərir.

Hər komponent sətrin məbləğindən ayrılıqda hesablanır. Bir vergi digərinin üstündən tutulursa, həmin komponent üçün effektiv dərəcəni daxil edin.

Komponentlər müxtəlif orqanlara və ya müxtəlif tarixlərdə ödənilirsə, hər komponentə öz öhdəlik hesabını verin. Onda `Summary` hər orqana nə qədər borclu olduğunuzu göstərir və hər birinə onun öz hesabına yazılan ödəmə ilə ödəyirsiniz.

::: example Ştat, qraflıq və nəqliyyat vergisi
Satışdan ştat 4%, qraflıq 1.5%, nəqliyyat dairəsi isə 0.75% vergi tutur. Bir kodun, «Satış vergisi 6.25%» kodunun üç komponenti var və onlar «Ödənilməli ştat satış vergisi», «Ödənilməli qraflıq satış vergisi» və «Ödənilməli nəqliyyat vergisi» hesablarına yazılır.

Qraflıqdan kənara çatdırılan satışlara qraflıq vergisi tətbiq olunmur. Onlar üçün yalnız ştat və nəqliyyat komponentləri olan, eyni iki hesaba yazılan ikinci kod, «Satış vergisi 4.75%» yaradın.
:::

Tətbiq oluna bilən hər komponent kombinasiyası üçün bir kod yaradın. Bir komponentin dərəcəsi dəyişəndə yeni dərəcə ilə yeni kodlar yaradın və eyni hesabları saxlayın.

## Tam (100%)

`Pass-through (100%)` seçiləndə sətrin bütün məbləği vergidir. Ondan vergini xalis məbləğ olmadan ayrıca ödədiyiniz hallarda istifadə edin, məsələn gömrüyə və ya yükdaşıma agentinə ödənilən idxal ƏDV-si.

## Əks hesablama

Əks hesablama (reverse charge) zamanı siz bir şeyi vergi tutulmadan alırsınız və vergini özünüz, sanki həm satıcı, həm də alıcı kimi hesablamalı olursunuz. Bu, xaricdən alınan xidmətlərdə geniş yayılıb.

`Custom %` kodunda `Reverse charged` seçimini işarələyin. Onda Manager vergini hesablayır və onu iki dəfə yazır: bir dəfə ödənilməli vergi, bir dəfə də əvəzləşdirilən vergi kimi. `Tax payable` hesabında bu ikisi bir-birini silir, təchizatçıya ödədiyiniz məbləğ dəyişmir və hər iki rəqəm vergi hesabatlarınızda görünür.

::: example Xaricdən 1,000-ə alınmış proqram təminatı, 5% əks hesablama ilə
| Hesab | Debit | Kredit |
|---|--:|--:|
| Kompüter xərcləri | 1,000.00 | |
| Ödənilməli vergi | 50.00 | |
| Ödənilməli vergi | | 50.00 |
| Kreditor Borcları | | 1,000.00 |

Təchizatçıya 1,000 ödəyirsiniz. 50 isə bu kod üzrə həm satışlardan vergi, həm də alışlardan vergi kimi hesabatda göstərilir.
:::

Sıfır dərəcəli kod da eyni qalığı verərdi, lakin vergi bəyannamələri adətən hər iki rəqəmi tələb edir. Əks hesablama kodu məhz bunun üçündür.

## Sabit dərəcə sxemləri

Sabit dərəcə sxemində alıcılardan standart dərəcə ilə vergi tutursunuz, vergi orqanına isə daha aşağı faiz ödəyirsiniz və alışlardan vergini əvəzləşdirmirsiniz. Fərq gəlir kimi sizdə qalır.

Bunu iki komponentli `Multiple rates` kodu kimi sazlayın:

| Komponent | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Alıcının gördüyü vergi | Məsələn, «GST» | 10 | Vergi hesabınız |
| Sizdə qalan hissə | Boş saxlayın | -3 | Eyni vergi hesabı |

Alıcıdan 10% tutulur. Vergi hesabında yalnız 7% qalır. Qalan 3% sətirdəki gəlir hesabına əlavə olunur.

::: example Bu kodla 100 məbləğində satış
| Hesab | Debit | Kredit |
|---|--:|--:|
| Debtor borcları | 110.00 | |
| Satış | | 103.00 |
| Ödənilməli vergi | | 7.00 |
:::

Hər iki komponent vergidən əvvəlki məbləğdən hesablanır. Sxeminiz faizi vergi daxil yekun məbləğin payı kimi müəyyən edirsə, əvvəlcə onu çevirin. Belə sxemdə alışlarda vergi kodundan istifadə etməyin: onları vergi maya dəyərinə daxil olmaqla qeyd edin.

## Ayrı vergi hesabları

Standart olaraq hər kod `Tax payable` hesabına yazılır. Ayrı qalıqlara ehtiyacınız varsa, məsələn iki orqana ödənilən iki müxtəlif vergi üçün, [hesablar planınızda](/accountants/chart-of-accounts/) öhdəlik hesabları yaradın və onları vergi kodundakı `Account` xanasında seçin.

## Vergi kodlarının özü dolmasını təmin etmək

Hər sətirdə vergi kodunu əl ilə seçmək nadir hallarda arzuolunandır.

| İlkin dəyər harada təyin edilir | Harada | Təsiri |
|---|---|---|
| Hesabda | `Settings` → `Chart of Accounts` → hesab → `Autofill` → `Tax Code` | Sətirdə hesabı seçəndə kod doldurulur |
| Mal-materialda və ya qeyri-mal-material maddəsində | Maddə → `Autofill` → `Tax Code` | Maddəni seçəndə kod doldurulur |

## Dərəcənin dəyişdirilməsi

Dövlət dərəcəni dəyişəndə yeni dərəcə üçün **yeni vergi kodu yaradın**, köhnəsini isə `Inactive` kimi işarələyin. Mövcud kodda dərəcəni redaktə etməyin: bu, həmin koddan istifadə etmiş bütün keçmiş əməliyyatlarda vergini yenidən hesablayardı.

Aktiv olmayan kod sətirdə vergi kodu seçəndə artıq təklif olunmur. Keçmiş əməliyyatlar onu saxlayır və kod yenidən istifadəyə qayıdarsa, `Inactive` işarəsini götürə bilərsiniz. İstifadə olunmuş kodu silmək olmur. Köhnə kodun adını dəyişmək, məsələn «GST 10% (2025-ə qədər)» etmək, köhnə hesabatları oxumağı asanlaşdırır.

## Növbəti

- [Əməliyyatlarda vergi](/tax/tax-on-transactions/): vergi daxil və vergi xaric məbləğlər.
- [Vergi hesabatları](/tax/tax-reports/): bəyannaməniz üçün rəqəmlər və verginin ödənilməsi.
