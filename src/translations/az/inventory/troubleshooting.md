---
title: "Mal-materiallarla bağlı problemlər və onların həlli"
navTitle: "Mal-materiallarla bağlı problemlər"
description: "Mənfi miqdarlar, sıfır satış maya dəyəri, «Mənfı qalıq malların dəyəri» hesabında qalıq və heç vaxt azalmayan miqdarlar."
sourceHash: "2d39c5898243"
---
Mal-materiallarla bağlı problemlərin çoxu üç səbəbdən birindən yaranır: səhv ardıcıllıqla daxil edilmiş sənədlər, «həmçinin … kimi daxil edilsin» işarə xanası və ya köhnəlmiş vahid maya dəyərləri. Bu səhifədə əlamətlər və hər birinin həlli sadalanır.

## «Anbarda olan qalığ say ilə» heç vaxt azalmır (və ya heç vaxt artmır)

**Əlamət.** Aylardır satırsınız, `Qty on hand` isə dəyişməyib. `Qty to deliver` böyükdür.

**Səbəb.** Satış fakturalarınızda `Also acts as delivery note` işarələnməyib və siz qaimə-faktura daxil etmirsiniz. Alış tərəfində eyni vəziyyət: `Qty to receive` böyükdür, çünki alış fakturalarında `Also acts as goods receipt` işarələnməyib.

**Həll.**

1. Gələcək üçün `Sales Invoices` və `Purchase Invoices` tablarında `Form Defaults` bölməsində xananı işarələyin.
2. Mövcud fakturalar üçün həmin tablarda `Batch Update` funksiyası ilə xananı hamısında birdən işarələyin. [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/) bölməsinə baxın.

[Manager-in izlədiyi miqdarlar](/inventory/quantities/) bölməsinə baxın.

## Satışın maya dəyəri sıfırdır və ya mənfəət həddən artıq yüksək görünür

**Əlamət.** `Inventory - cost` sıfırdır və ya həddən artıq aşağıdır. `Inventory Profit Margin` 100%-ə yaxın marja göstərir.

**Səbəb.** Mal-materialların vahid maya dəyəri yoxdur və ya vahid maya dəyərləri köhnəlib.

**Həll.** `Inventory Cost Correction` əməliyyatını işə salın: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, sonra `Apply Changes`. [Mal-materialların maya dəyərinin hesablanması](/inventory/costing/) bölməsinə baxın.

## «Əldə olan miqdar» və ya «Anbarda olan qalığ say ilə» mənfidir

**Əlamət.** Miqdar sıfırdan aşağıdır və qırmızı rənglə göstərilir.

**Səbəb.** Uçotunuza görə nə vaxtsa aldığınızdan və ya qəbul etdiyinizdən çox satmısınız və ya çatdırmısınız. Manager buna icazə verir, çünki real həyatda satış çox vaxt alışdan əvvəl daxil edilir. Adi səbəblər:

| Səbəb | Həll |
|---|---|
| Alış hələ daxil edilməyib | Onu daxil edin |
| Alışın tarixi satışdan sonradır | Tarixi düzəldin |
| Alış başqa mal-materialın adına daxil edilib | Alışı redaktə edin və düzgün mal-materialı seçin |
| Satış iki dəfə daxil edilib | Təkrarı silin |
| Manager-dən istifadəyə başlamazdan əvvəl ehtiyat var idi | Mal-material üçün ilkin qalıq daxil edin |
| Ölçü vahidləri uyğun gəlmir: qutu ilə alınıb, ədədlə satılıb | Ardıcıl olaraq bir vahiddən istifadə edin və ya istehsal sifarişi ilə çevirin |

Əməliyyatları tarix ardıcıllığı ilə görmək və miqdarın ilk dəfə harada mənfiyə düşdüyünü tapmaq üçün miqdarı basın.

::: note Hələ əlinizdə olmayan malların nağd satışı
Mədaxil malları həmişə dərhal rəfdən götürür. Anbarda olmayan bir şey üçün ödəniş qəbul etsəniz, mal-material mənfiyə düşür və alıcının hələ də gözlədiyini sizə xatırlatmaq üçün `Qty to deliver` sütununda heç nə görünmür. Nəyin borclu qaldığını özünüz qeyd edin. Yaxud satışı `Also acts as delivery note` işarələnməmiş satış fakturası və həmin faktura üzrə mədaxil kimi qeydə alın: onda mallar siz onları təhvil verənə qədər `Qty to deliver` sütununda görünür.
:::

## «Mənfı qalıq malların dəyəri» hesabında qalıq

**Əlamət.** `Summary` tabında `Negative inventory clearing` adlı hesabda qalıq görünür.

**Bu nədir.** Mal-materialın əldə olan miqdarı sıfır və ya mənfi olanda rəfdə `Inventory on hand` hesabının qiymətləndirə biləcəyi heç nə olmur. Mal-materiala hələ də bağlı qalan hər hansı maya dəyəri məbləği bunun əvəzinə `Negative inventory clearing` hesabında göstərilir ki, `Inventory on hand` həmişə yalnız həqiqətən sizə məxsus ehtiyatın dəyərini göstərsin.

Oradakı qalıq o deməkdir ki, bu mal-materialların miqdarı sıfır və ya ondan azdır və onların maya dəyərləri hələ bağlanmayıb.

**Həll.**

1. Qalığı basın. Manager aidiyyəti olan mal-materialları sadalayır.
2. Səbəbi aradan qaldırın: adətən yuxarıdakı cədvəldə olduğu kimi, çatışmayan və ya gecikmiş alış.
3. `Inventory Cost Correction` əməliyyatını işə salmaq üçün `Recalculate` düyməsini basın.

Mal-materialın yenidən ehtiyatı olanda və onun maya dəyərləri yenidən hesablananda qalıq özü sıfırlanır.

Artıq saxlamadığınız mal-material üzrə kiçik məbləğ qalırsa, həmin ekranda `New Journal Entry` düyməsi var. O, seçilmiş qalıqları `Inventory - cost` hesabına keçirən yazılış hazırlayır.

## «Mal-Material» tabındakı «Ümumi məbləğ» balansla uyğun gəlmir

**Yoxlayın.**

- `Negative inventory clearing`: oradakı məbləğlər `Inventory on hand` hesabında deyil.
- Xüsusi nəzarət hesabları: başqa nəzarət hesabına təyin edilmiş mal-materiallar balansın başqa sətrində olur.
- Tarixlər: tab bugünkü vəziyyəti göstərir; balansınız başqa tarixə ola bilər.

`Reports` → `Inventory Value Summary` hər mal-material üzrə ilkin dəyəri, hərəkətləri və son dəyəri üzləşdirir.

## Mal-materialın orta maya dəyəri səhv görünür

Hər əməliyyatı məbləği ilə birlikdə sadalamaq üçün mal-materialın `Total cost` və ya `Qty owned` rəqəmini basın.

| Nə görürsünüz | Mənası |
|---|---|
| Miqdarı olan, məbləği olmayan və ya məbləği olan, miqdarı olmayan alış | Səhv daxil edilmiş sətir. Sənədi redaktə edin |
| Qəribə dəyəri olan xarici valyutada alış | Həmin fakturadakı məzənnə səhvdir |
| Qiymətləri vergi daxil olan və vergi kodu olmayan alış fakturası | Vergi maya dəyərinə daxil edilib |
| Yaxın tarixlərdə çox fərqli vahid maya dəyərləri ilə qiymətləndirilmiş satışlar | Vahid maya dəyərləri əl ilə daxil edilib və ya korreksiyanın vaxtı keçib. `Inventory Cost Correction` əməliyyatını işə salın |

## Köhnə alışı dəyişdim, satışın maya dəyərində isə heç nə dəyişmədi

Vahid maya dəyərləri yalnız `Inventory Cost Correction` əməliyyatını işə salanda yenilənir. Onu işə salın.

Dövr bağlanıbsa, oradakı vahid maya dəyərləri dəyişdirilməyəcək. [Qadağa tarixi](/accountants/lock-date/) bölməsinə baxın.

## Mal-materialı silə bilmirəm

O, ən azı bir sənəddə istifadə olunub. Manager onları sadalayır. Əvəzində mal-materialda `Inactive` xanasını işarələyin: o, siyahılardan itir, tarixçəsi isə qalır.
