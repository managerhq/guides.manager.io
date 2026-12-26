---
title: "Təkrarlanan əməliyyatlar"
description: "Təkrarlanan satış və alış fakturalarını, əmək haqqı vərəqələrini və jurnal yazılışlarını sazlayın və hər dövr onları bir neçə kliklə yaradın."
sourceHash: "1a0ba54e5fab"
---
Bəzi əməliyyatlar hər ay eyni olur: icarə haqqı, abunə xidməti üzrə faktura, əmək haqqı, kredit üzrə ödəniş. Təkrarlanan əməliyyat qrafiki olan şablondur. Vaxtı çatanda Manager sizə xatırladır və sənədi sizin üçün yaradır.

## Nə təkrarlana bilər

Satış təklifləri, satış sifarişləri, satış fakturaları, alış sifarişləri, alış fakturaları, mədaxillər, ödəmələr, hesablararası köçürmələr, əmək haqqı vərəqələri və jurnal yazılışları (Manager-də «Birbaşa Müxabirləşmələr»). Hər biri öz tabı aktivləşdirildikdən sonra əlçatan olur.

## Yaratmaq

**Mövcud sənəddən** (ən asan yol): sənədi `View` ilə açın, `Copy to` düyməsini klikləyin və `New Recurring Sales Invoice` və ya uyğun bəndi seçin. Manager məzmunu kopyalayır, siz isə qrafiki əlavə edirsiniz.

**Sıfırdan:** `Settings` → `Recurring Transactions` bölməsinə keçin, növü seçin və `New Recurring …` düyməsini klikləyin.

### Qrafik

| Xana | Mənası |
|---|---|
| Növbəti yazılma tarixi | Növbəti sənədin hansı tarixlə yazılacağı |
| `Every` | Nə qədər tez-tez: ayların, həftələrin və ya günlərin sayı. İllik üçün 12 ay göstərin |
| Ayın günü | Aylıq qrafiklər üçün: hər ay eyni gün və ya ayın son günü |
| Bitmə | `Until further notice` və ya müəyyən bir tarixdə |

Formanın qalan hissəsi adi sənəddəki kimidir: alıcı və ya təchizatçı, sətirlər, məbləğlər, vergi kodları. Təkrarlanan satış fakturalarında əlavə olaraq günlərlə ödəniş müddəti də var.

## Onlar necə yaradılır

Təkrarlanan əməliyyatlar **xəbərsiz yaradılmır**. Manager sizin təsdiqinizi gözləyir ki, xəbəriniz olmadan heç nə uçota yazılmasın və ya alıcıya göndərilməsin.

1. Şablonun növbəti tarixi çatanda müvafiq tabın yanında say görünür, tabın özündə isə gözləyən təkrarlanan əməliyyatların olduğu barədə bildiriş çıxır.
2. Gözləyənlərin siyahısını görmək üçün bildirişi klikləyin.
3. Yaradılmalı olanları işarələyin və `Batch Create` düyməsini klikləyin.

Hər sənəd:

- qrafik üzrə öz tarixi ilə yazılır,
- növbəti avtomatik sənəd nömrəsini alır və
- həmin andan adi sənəd olur. Onu redaktə etmək şablonu dəyişmir.

Bundan sonra şablonun növbəti tarixi bir interval irəli çəkilir.

::: tip Geridə qalanları çatdırmaq
Manager-i üç ay açmamısınızsa, aylıq şablon üç dövr geridə qalıb. Hər `Batch Create` bir dövrü yaradır, ona görə gözləyən heç nə qalmayana qədər təkrarlayın.
:::

## Dəyişmək və ya dayandırmaq

`Settings` → `Recurring Transactions` bölməsinə keçin, şablonu açın və redaktə edin. Dəyişikliklər həmin andan sonra yaradılan sənədlərə tətbiq olunur. Onu dayandırmaq üçün bitmə tarixi təyin edin və ya şablonu silin. Artıq yaradılmış sənədlərə bu təsir etmir.

Bir dövrü ötürmək üçün, məsələn alıcı abunəliyi bir aylıq dayandıranda, şablonu redaktə edin və növbəti yazılma tarixini sənəd istədiyiniz növbəti tarixə çəkin.

Yalnız bir sənədi dəyişmək üçün əvvəlcə onu yaradın, sonra sənədi redaktə edin.

## Bir qədər dəyişən əməliyyatlar

Məbləğ hər dəfə dəyişirsə, məsələn elektrik enerjisi hesabında olduğu kimi, təkrarlanan əməliyyat yenə də işi yüngülləşdirir: sənədi gözləyənlərin siyahısından yaradın, sonra sənəddə məbləği düzəldin.

## İdeyalar

| Təkrarlanan | Nə üçün |
|---|---|
| Satış fakturası | İcarəçilərdən alınan icarə haqqı, abunə xidmətləri, abunəliklər, texniki xidmət müqavilələri |
| Alış fakturası | İcarə haqqı, lizinq, sığorta haqqının hissələri, proqram təminatı abunəlikləri |
| Ödəmə | Kredit üzrə ödənişlər, daimi ödəniş tapşırıqları |
| Əmək haqqı vərəqəsi | Sabit maaşlı işçilər |
| Jurnal yazılışı | Avans ödənişinin aybaay xərcə silinməsi, aylıq hesablama |
| Hesablararası köçürmə | Əmanət hesabına və ya vergi ehtiyatı hesabına müntəzəm köçürmə |
