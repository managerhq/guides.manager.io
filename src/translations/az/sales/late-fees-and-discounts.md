---
title: "Gec ödəməyə görə cərimələr və vaxtından əvvəl ödənişə görə endirimlər"
description: "Gec ödəyən alıcılara cərimə hesablayın, vaxtından əvvəl ödəyənləri isə mükafatlandırın."
sourceHash: "6f0ed76f5a3a"
---
## Gec ödəməyə görə cərimələr

Gec ödəməyə görə cərimə vaxtı keçmiş fakturaya əlavə olunan haqdır. Manager-də bu, alıcının həmin faktura üzrə borcunu artıran ayrıca kiçik sənəddir.

### Quraşdırın

1. `Late Payment Fees` tabını `Customize` vasitəsilə aktivləşdirin.
2. Cərimə hesablanmalı olan hər fakturada `Late payment fees` xanasını işarələyin və aylıq faizi daxil edin. Hər yeni fakturada aktiv olması üçün onu satış fakturaları üzrə `Form Defaults` bölməsində təyin edin.

### Cərimələri hesablayın

Manager cərimələri səssizcə əlavə etmir. Hansıların vaxtının çatdığını hesablayır və sizdən soruşur.

1. `Late Payment Fees` tabını açın. Vaxtı çatmış cərimələr varsa, Manager gözləyən cərimələrin sayını göstərən bildiriş çıxarır.
2. Gözləyənlərin siyahısını açın. Hər sətir vaxtı keçmiş bir fakturadır və Manager-in hesabladığı cərimə ilə göstərilir.
3. Hesablamaq istədiklərinizi işarələyin və `New Late Payment Fee` düyməsini basın.

Cərimə necə hesablanır:

- İlk cərimənin vaxtı fakturanın ödəmə günündən sonrakı gün çatır.
- Hər sonrakı cərimənin vaxtı əvvəlkindən bir ay sonra çatır.
- Məbləğ fakturanın həmin andakı qalıq borcunun aylıq faizə hasilinə bərabərdir.

::: example Cərimələr mürəkkəb faizlə artır
100.00 məbləğində faktura üzrə ayda 1.5% cərimə hesablanır. Ödəmə günündən sonrakı gün Manager 1.50 cərimə təklif edir və qalıq borc 101.50 olur. Bir ay sonra faktura hələ də ödənilməyib, ona görə də növbəti cərimə 101.50-nin 1.5%-i, yəni 1.52 olur. Hər cərimə əvvəlki cərimələr də daxil olmaqla borc məbləğindən hesablanır.
:::

Bilməyə dəyər təfərrüatlar:

- **Hər faktura üçün eyni vaxtda bir cərimə.** Faktura bir neçə ay gecikibsə, gözləyənlərin siyahısında yalnız onun növbəti cəriməsi göstərilir. Onu yaradın, siyahı sonrakını göstərəcək. Gözləyən heç nə qalmayana qədər təkrarlayın. Bu ona görə lazımdır ki, hər cərimə özündən əvvəlkindən asılıdır.
- **Qısa aylar.** «Bir ay sonra» təqvimə əsaslanır. 31 oktyabr tarixli cərimədən sonra 30 noyabr, sonra 30 dekabr gəlir.
- **Müddət faktura üzrə ən son cərimədən hesablanır**, əl ilə daxil etdiyiniz cərimə də buraya daxildir. Bu günün tarixi ilə əl ilə daxil edilmiş cərimə növbəti avtomatik cəriməni bu gündən bir ay sonraya çəkir.
- **Ödənilmiş fakturaya daha heç nə hesablanmır.** Qalıq borc sıfıra çatanda cərimələr dayanır.
- `Closed invoice` kimi işarələnmiş faktura üzrə artıq cərimə yaranmır.

::: tip Daha az məbləğə razılaşma
Köhnə fakturanın ödənilməsi üçün daha kiçik cəriməyə razılaşırsınızsa, `Late Payment Fees` tabında artıq hesablanmış cərimələri silin, razılaşdırılmış məbləği əl ilə bir cərimə kimi daxil edin və fakturada `Late payment fees` işarəsini götürün ki, daha yeni cərimə təklif olunmasın.
:::

Cəriməni əl ilə də daxil edə bilərsiniz: `New Late Payment Fee`, sonra `Date`, `Customer`, `Sales Invoice` və `Amount`.

### Nə baş verir

| Hesab | Debit | Kredit |
|---|--:|--:|
| Debtor borcları (alıcı, həmin faktura üzrə) | 15.00 | |
| Gec ödəməyə görə hesablanmış cərimələr (gəlir) | | 15.00 |

Fakturanın qalıq borcu cərimə qədər artır. `Late payment fees` gəlir hesabını hesablar planınıza Manager özü əlavə edir. `Settings` → `Chart of Accounts` bölməsində onun adını dəyişə və ya onu başqa qrupa keçirə bilərsiniz.

## Vaxtından əvvəl ödənişə görə endirimlər

Vaxtından əvvəl ödənişə görə endirim bir təklifdir: filan gün ərzində ödəyin və daha az ödəyin.

### Təklif edin

Fakturada `Early payment discount` xanasını işarələyin. Endirimi faiz və ya məbləğ kimi, günlərin sayını isə `If paid within` xanasına daxil edin.

Təklif fakturada çap olunur. Hesablarınızda hələ heç nə dəyişmir, çünki alıcının ondan istifadə edib-etməyəcəyini bilmirsiniz.

Günlər fakturanın tarixindən sayılır. Faiz fakturanın vergi daxil yekun məbləğindən hesablanır.

Bu, sətirlərdəki `Discount` sütunu ilə eyni şey deyil. Sətir endirimi qiyməti hər kəs üçün və dərhal aşağı salır. Vaxtından əvvəl ödənişə görə endirim isə şərtlidir və bütün fakturanı əhatə edir.

### Alıcı endirimdən istifadə edəndə

Alıcı azaldılmış məbləği vaxtında ödəyir. Mədaxili faktiki aldığınız məbləğə qeyd edin.

İndi fakturada kiçik bir qalıq qalıb: endirim. Manager fakturanın endirim müddəti ərzində ödənildiyini görür və onu `Credit Notes` tabında gözləyən endirim kimi göstərir. Gözləyənlərin siyahısını açın, fakturanı işarələyin və `New Credit Note` düyməsini basın. Kredit not qalan borcu bağlayır və gəlirinizi endirim qədər azaldır.

Endirimə haqq qazanmaq üçün alıcı son tarixədək endirimdən başqa hər şeyi ödəmiş olmalıdır. Daha kiçik qismən ödəniş bu hüququ vermir.

::: example
300.00 üstəgəl 10% vergi məbləğində fakturanın yekunu 330.00-dır və 10 gün ərzində ödənilərsə 5% endirim təklif edir. Endirim 16.50-dir.

Alıcı 8-ci gün 313.50 ödəyir. Siz fakturaya qarşı 313.50 məbləğində mədaxil qeyd edirsiniz və 16.50 borc qalır. Manager fakturanı gözləyən endirim kimi göstərir. `New Credit Note` bunu yaradır:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Satış | 15.00 | |
| Ödənilməli vergi | 1.50 | |
| Debtor borcları (alıcı, həmin faktura üzrə) | | 16.50 |

Fakturanın vəziyyəti indi `Paid in full` olur.
:::

Kredit notun tarixi onu yaratdığınız gündür. O, faktura sətirlərindəki ilə eyni hesablardan və vergi kodlarından istifadə edir və endirimi onların arasında mütənasib bölür, beləliklə həm gəlir, həm də vergi azalır.

::: warning Endirimdən vergi
Əksər ölkələrdə vaxtından əvvəl ödənişə görə endirim vergiyə cəlb olunan qiyməti azaldır; kredit not da məhz bunu edir. Bəzilərində isə vergi tam qiymətdən ödənilməli olaraq qalır. Bu sizə aiddirsə, kredit notu redaktə edin və vergi kodunu onun sətirlərindən silin ki, bütün endirim gəlirdən çıxılsın. Hansı qaydanın tətbiq olunduğunu mühasibinizdən soruşun.
:::

### Alıcı gec ödəyəndə

Alıcı tam məbləği borcludur. Buna baxmayaraq azaldılmış məbləği ödəyibsə, faktura qismən ödənilməmiş qalır. Fərqi tələb edin və ya onun üçün əl ilə kredit not yazın.
