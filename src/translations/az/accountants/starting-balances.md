---
title: "İlkin qalıqlar"
description: "Mövcud təşkilatı Manager-ə necə gətirmək olar. Başlanğıc tarixinin seçilməsi və həmin gün nəyə sahib olduğunuzun və nə qədər borclu olduğunuzun daxil edilməsi."
sourceHash: "54928ee58f72"
---
Tamamilə yeni təşkilatın gətirəcəyi heç nə yoxdur: bu təlimatı ötürün. Artıq fəaliyyət göstərən təşkilatın isə Manager-dən istifadəyə başladığı gün bank qalıqları, ödənilməmiş fakturaları, mal ehtiyatı, avadanlığı və borcları olur. Bunlar onun ilkin qalıqlarıdır.

## Başlanğıc tarixini seçin

Elə bir gün seçin ki, ondan başlayaraq hər əməliyyat Manager-ə daxil ediləcək. Ən asanı maliyyə ilinin ilk günüdür, çünki rəqəmləri ötən ilin yekun mühasibat balansından götürə bilərsiniz. İstənilən ayın ilk günü də yarayır.

İlkin qalıqlarınız **bir gün əvvəlin sonuna** olan qalıqlardır.

Manager-də başlanğıc tarixi üçün xana yoxdur. İlkin qalıqlar sadəcə tarixi olan bütün əməliyyatlardan əvvələ qoyulur. Başlanğıc tarixinə ondan əvvəlki tarixlə adi əməliyyatlar daxil etməməklə əməl edirsiniz.

## İlkin qalıqlar harada daxil edilir

`Settings` → `Starting Balances` bölümünə keçin. Ekranda ilkin qalığı ola bilən hər hesab növü üçün bir bölüm sadalanır. Bölümü açın və `New Starting Balance` düyməsini basın.

| Bölüm | Nə daxil edirsiniz |
|---|---|
| `Bank and Cash Accounts` | Hesab və onun `Cleared balance` göstəricisi: başlanğıcda bank çıxarışındakı qalıq |
| `Sales Invoices` | Başlanğıcdan əvvəl qismən ödənilmiş faktura üçün: faktura və `Partial payment` |
| `Purchase Invoices` | Eynisi, təchizatçı fakturaları üçün |
| `Inventory Items` | Hər mal üçün miqdarlar və `Average cost` |
| `Fixed Assets` | Hər aktiv üçün `Acquisition cost` və `Accumulated depreciation` |
| `Intangible Assets` | İlkin dəyər və toplanmış amortizasiya |
| `Investments` | Miqdar və `Market price` |
| `Employees` | Qalığın `Debit` və ya `Credit` olması və məbləğ |
| `Capital Accounts` | `Debit` və ya `Credit` və məbləğ |
| `Special Accounts` | `Debit` və ya `Credit` və məbləğ |
| `Balance Sheet Accounts` | Özünüz yaratdığınız hesablar üçün: `Debit` və ya `Credit` və məbləğ |
| `Exchange Rates` | Başlanğıcda hər xarici valyutanın məzənnəsi |

Gəlir və xərc hesablarının ilkin qalığı olmur. Onlar sıfırdan başlayır.

::: tip Debet, yoxsa kredit?
Aktivlər debetdir. Öhdəliklər və kapital kreditdir. Deməli, götürdüyünüz kredit üzrə borcunuz kredit qalığıdır. İşçiyə borclu olduğunuz əmək haqqı kreditdir. İşçinin sizə borclu olduğu pul debetdir.
:::

## Bank hesabları

Başlanğıc tarixinizdən əvvəlki günün sonuna bank çıxarışında göstərilən qalığı `Cleared balance` xanasına daxil edin.

Yazdığınız çeklər və ya mədaxil etdiyiniz məbləğlər hələ çıxarışda əks olunmamışdısa, hər birini yazıldığı tarixlə adi ödəmə və ya mədaxil kimi daxil edin və gözləmədə saxlayın. Bax: [Bank üzləşdirməsi](/banking/reconciliation/).

Yoxlamaq üçün `Bank and Cash Accounts` tabına baxın. `Cleared balance` çıxarışa, `Actual balance` isə köhnə uçotunuzdakı qalığa bərabər olmalıdır; aradakı fərqi `Pending deposits` və `Pending withdrawals` təşkil edir.

## Alıcılar və təchizatçılar

Alıcı üçün vahid «ilkin qalıq» yoxdur. Manager hansı fakturaların ödənilmədiyini bilməlidir ki, ödənişlər onlarla uzlaşdırılsın, çıxarışlar və borcların müddətlər üzrə hesabatları düzgün olsun.

1. Başlanğıcda ödənilməmiş olan hər fakturanı `Sales Invoices` tabında **ilkin** verilmə tarixi, ödəmə müddəti və nömrəsi ilə yaradın.
2. Faktura qismən ödənilmişdisə, `Settings` → `Starting Balances` → `Sales Invoices` bölümünə keçin, `New Starting Balance` düyməsini basın, fakturanı seçin və artıq alınmış məbləği `Partial payment` xanasına daxil edin.

Təchizatçılar üçün eynisini `Purchase Invoices` ilə edin.

Sizə qabaqcadan ödəniş etmiş və ya pulunu geri qaytarmalı olduğunuz alıcı kredit notu kimi daxil edilir.

::: warning Köhnə fakturalar və bu ilin mənfəəti
Başlanğıc tarixinizdən əvvəlki tarixlə yazılmış faktura gəlirini həmin əvvəlki tarixdə daşıyır. `Summary` tabınız bütün dövrü göstərirsə, həmin gəlir mənfəət rəqəminə daxil olur. Onu kənarda saxlamaq üçün Xülasə dövrünü cari maliyyə ilinizə təyin edin: `Summary` tabında `Edit` düyməsini basın, `Show balances for specified period` xanasını işarələyin və tarixləri təyin edin. Bax: [Xülasə tabı](/reports/summary/).
:::

## Mal-materiallar

Hər mal üçün `Settings` → `Starting Balances` → `Inventory Items` bölümündə:

1. `Inventory Item` xanasında malı seçin.
2. `Qty on hand` xanasını işarələyin və hər yer üzrə miqdarı daxil edin.
3. Aldığınız mallar hələ gəlməmişdisə, `Qty to receive` xanasını işarələyin və onları təchizatçılar üzrə daxil edin. Satdığınız malları hələ təhvil verməmişdinizsə, `Qty to deliver` xanasını işarələyin və onları alıcılar üzrə daxil edin.
4. Vahid üçün `Average cost` göstəricisini daxil edin. Manager `Qty owned` və `Total cost` göstəricilərini göstərir.

Sonra mal üçün vahidin maya dəyərini əlavə edin ki, ilk satışlarınız maya dəyəri götürsün: bax [Mal-materialların maya dəyərinin hesablanması](/inventory/costing/).

::: warning Köhnə fakturalar da mal ehtiyatını dəyişir
İlkin tarixi ilə daxil etdiyiniz ödənilməmiş faktura yenə də öz mal-materiallarını hesaba alır. Köhnə satış fakturası öz vahidlərini ehtiyatdan çıxarır, köhnə alış fakturası isə öz vahidlərini ilkin qalığın üstünə əlavə edərək ehtiyata daxil edir. Ona görə mal üzrə ilkin miqdar həmin fakturalardan **əvvəlki** miqdardır:

- köhnə ödənilməmiş satış fakturalarındakı vahidləri saydığınız miqdarın üstünə gəlin və
- köhnə ödənilməmiş alış fakturalarındakı vahidləri çıxın.

Mallar artıq təhvil verilmiş və ya qəbul edilmişdisə, köhnə fakturada `Also acts as delivery note` və ya `Also acts as goods receipt` xanasını işarələyin. Sonra yoxlayın ki, `Inventory Items` tabındakı `Qty on hand` başlanğıc tarixinizdə rəfdə həqiqətən olan miqdara bərabərdir.
:::

## Əsas vəsaitlər

Əvvəlcə hər aktivi `Fixed Assets` tabında yaradın. Sonra `Starting Balances` → `Fixed Assets` altında onun ilkin `Acquisition cost` göstəricisini və başlanğıc tarixinədək olan `Accumulated depreciation` məbləğini daxil edin. Fərq onun balans dəyəridir.

## Mühasibat balansındakı qalan hər şey

Kreditlər, vergi borcu, hesablanmış xərclər, qabaqcadan ödənişlər: hesabı hesablar planında yaradın, sonra onun qalığını `Balance Sheet Accounts` altında daxil edin.

`Tax payable` üçün ən sadə yol başlanğıcda vergi orqanına olan borcunuzu həmin hesabda kredit kimi daxil etməkdir.

## Necə tarazlaşır

Hər ilkin qalıq öz qarşı tərəfini avtomatik olaraq `Retained earnings` hesabına yazır. Heç vaxt tarazlaşdırıcı rəqəm daxil etmirsiniz və işin yarısında olanda heç nə «tarazlıqdan çıxmır».

Hər şeyi daxil etdikdən sonra `Retained earnings` başlanğıcdakı aktivlər çıxılsın öhdəliklər çıxılsın sahiblərin kapitalına bərabər olur, elə belə də olmalıdır.

## İşinizi yoxlayın

1. `Reports` → `Balance Sheet` bölümünü açın və başlanğıc tarixinizdən bir gün əvvələ hesabat yaradın.
2. Onu köhnə sisteminizdəki yekun mühasibat balansı ilə sətir-sətir müqayisə edin.
3. `Accounts receivable` yekununu ödənilməmiş alıcı fakturalarının köhnə siyahısı ilə, `Accounts payable` yekununu isə ödənilməmiş təchizatçı fakturaları ilə müqayisə edin.

`Retained earnings` köhnə sistemdəkindən fərqlənirsə, nəsə çatışmır və ya səhv tərəfə daxil edilib, yaxud köhnə mühasibat balansı taraz deyildi. Səbəbi tapın və həmin ilkin qalığı düzəldin. Rəqəmləri zorla uyğunlaşdırmaq üçün `Retained earnings` hesabına düzəliş yazılışı aparmayın: bu, xətanı gizlədir və başqa bir hesabı səhv qoyur.

## Köhnə sisteminiz sınaq balansını ixrac edə bilirsə

Ondan yoxlama siyahısı kimi istifadə edin. Oradakı hər balans sətri yuxarıdakı bölümlərdən biri vasitəsilə Manager-ə düşməlidir. İlin sonuna olan sınaq balansındakı mənfəət və zərər sətirləri artıq bölüşdürülməmiş mənfəətin içindədir və daxil edilmir.

İlin ortasında başlayırsınızsa və bu ilin indiyədək olan gəlir və xərclərini Manager-də görmək istəyirsinizsə, ya ilin əvvəlindən bəri olan əməliyyatları daxil edin, ya da başlanğıc tarixinizdən bir gün əvvəlki tarixlə bir jurnal yazılışı (Manager-də «Birbaşa Müxabirləşmə») aparın: orada hər gəlir və xərc hesabının ilin əvvəlindən bəri yekunu `Retained earnings` hesabı ilə tarazlaşdırılır.
