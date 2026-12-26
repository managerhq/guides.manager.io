---
title: "Bölmələr və layihələr"
description: "Təşkilatın bir hissəsi üzrə mənfəəti görməyin iki yolu. Bölmələr filiallar kimi daimi hissələr üçün, layihələr isə başlanğıcı və sonu olan işlər üçündür."
sourceHash: "bb71ad9292a0"
---
Bir uçot «Sidney filialının işləri necədir?» və ya «Smitin təmirindən qazandıqmı?» suallarına da cavab verə bilər. Manager-də bunun üçün iki alət var.

| | Bölmələr | Layihələr |
|---|---|---|
| Nə üçün | Təşkilatın daimi hissələri: filiallar, şöbələr, fondlar, məhsul xətləri | Başlanğıcı və sonu olan işlər: tikinti müqaviləsi, tədbir, alıcı sifarişi |
| Nəyi izləyir | Gəlirləri, xərcləri, həmçinin aktivləri və öhdəlikləri | Yalnız gəlirləri və xərcləri |
| Harada qurulur | `Settings` → `Divisions` | `Projects` tabı |
| Nə verir | Hər bölmə üzrə yan-yana mənfəət və zərər hesabatı və mühasibat balansı | Hər layihə üzrə mənfəət rəqəmi |

Hər ikisindən eyni vaxtda istifadə edə bilərsiniz.

## Bölmələr

### Bölmələri yaradın

`Settings` → `Divisions` → `New Division`. `Name` xanasını, istəyə görə `Code` xanasını doldurun.

Bölmə bağlananda onu redaktə edin və `Inactive` xanasını işarələyin. O, yeni əməliyyatlarda daha təklif olunmur, əvvəlki dövrlərin hesabatlarında isə qalır.

### Əməliyyatları nişanlayın

Bir bölmə yarandıqdan sonra `Division` xanası iki cür yerdə görünür.

**Əməliyyatların sətirlərində**, sətirdəki hesab gəlir və ya xərc hesabı, özünüz yaratdığınız balans hesabı və ya `Retained earnings` olduqda. Həmin sətir üçün bölməni siz seçirsiniz.

**Qeydlərdə**, bütövlükdə bir bölməyə aid olan şeylər üçün. Bölməni qeyddə bir dəfə təyin edirsiniz və onun hər əməliyyatı buna tabe olur:

- bank və kassa hesabları
- alıcılar və təchizatçılar
- işçilər
- əsas vəsaitlər və qeyri-maddi aktivlər
- mal-materiallar
- kapital hesabları və özəl hesablar
- təhtəlhesab şəxslər

Bölməsi olmayan qeyd bütövlükdə təşkilata aiddir. Onun qalığı bütün təşkilat üzrə hesabatlarda görünür, heç bir bölmənin sütununda isə görünmür.

Bir xərci bölmələr arasında bölüşdürmək üçün onu bir neçə sətirdə, hər bölmə üçün bir sətir olmaqla, məbləğin müvafiq hissəsi ilə daxil edin.

::: tip Mövcud təşkilata bölmələrin əlavə edilməsi
Yenidən başlamağa ehtiyac yoxdur. Bölmələri yaradın, sonra hər bank hesabını, alıcını, təchizatçını, aktivi və digər qeydi redaktə edib onun bölməsini seçin. Onların əvvəlki əməliyyatları da buna tabe olur.
:::

### Bölmələr bir-biri ilə əməliyyat aparanda

Bir bölmənin bank hesabı başqa bölmənin xərcini ödəyirsə, birinci bölmə ikinciyə borc vermiş olur. Manager fərqi `Interdivisional loan` adlı hesaba yazmaqla hər bölməni tarazlıqda saxlayır. Bu hesab bölmənin mühasibat balansında görünür və bütün təşkilat üzrə sıfıra bərabər olur.

### Bölmələr üzrə hesabat

`Profit and Loss Statement`, `Balance Sheet` və `Trial Balance` hesabatlarında hər sütunu bir bölməyə təyin etmək olar. Onları yan-yana müqayisə etmək üçün hər bölməyə bir sütun əlavə edin, bütün təşkilatı göstərmək üçün isə daha bir sütunda `Division` xanasını boş qoyun. Bax: [Maliyyə hesabatları](/reports/financial-statements/).

Bölmənin sütununda yalnız həmin bölmə ilə nişanlanmış məbləğlər olur. Nişanlanmamış gəlir və xərclər yalnız bütün təşkilat sütununda görünür, ona görə bölmə sütunlarının cəmi ona bərabər olmaya bilər.

`Reports` → `Division Exception Report` nişanlamağı unutduqlarınızı tapır. Seçilmiş dövr üzrə bölməsiz məbləğləri olan gəlir və xərc hesablarını sadalayır. Əməliyyatları görmək üçün məbləğə klikləyin və bölməni əlavə etmək üçün hər birini `Edit` düyməsi ilə açın. Hesabat sizə yalnız bölmənin çatışmadığını deyə bilər, seçilmiş bölmənin düzgün olub-olmadığını yox.

## Layihələr

### Layihələri yaradın

`Projects` tabını `Customize` vasitəsilə yandırın. `New Project` düyməsini basın və `Name` xanasını doldurun.

### Əməliyyatları nişanlayın

`Project` xanası mədaxillərin, ödəmələrin, satış və alış fakturalarının, kredit və debit notların, jurnal yazılışlarının (Manager-də «Birbaşa Müxabirləşmələr»), xərc iddialarının, əmək haqqı vərəqələrinin, mal-materialların silinmələrinin və alış sifarişlərinin sətirlərində görünür. O, sətir gəlir və ya xərc olduqda təklif edilir. Fakturanın ödənilməsi kimi yalnız balans hesabları arasında pul hərəkət etdirən sətirlər nişanlanmır. Gəlir və ya xərc artıq fakturada nişanlanıb, ödənişi də nişanlamaq onu iki dəfə saymaq olardı.

Layihə üçün hesablar planınıza hesablar əlavə etməyin. Layihələr bitir, hesablar isə hesabatlarınızda həmişəlik qalır.

### Layihələr tabını oxuyun

| Sütun | Mənası |
|---|---|
| `Income` | Layihə ilə nişanlanmış gəlir |
| `Expenses` | Layihə ilə nişanlanmış xərclər |
| `Profit` | Gəlir çıxılsın xərclər. Layihə üzrə mənfəət hesabatı üçün ona klikləyin |
| `Purchase Orders` | Layihə üzrə hələ fakturası yazılmamış alış sifarişləri: üzərinizə götürdüyünüz xərclər |
| `Revised profit` | Mənfəət çıxılsın həmin öhdəliklər |

Layihə bitəndə onda `Inactive` xanasını işarələyin. O, siyahılardan yox olur və tarixçəsini saxlayır.

## Hansından istifadə edim?

- Nə vaxtsa onun üçün **mühasibat balansı** istəyəcəksinizsə və ya o, təşkilat mövcud olduqca mövcud olacaqsa: bölmə.
- Bitəcəksə və yalnız qazanc gətirib-gətirmədiyini bilmək istəyirsinizsə: layihə.
- Yalnız nəyisə etiketləmək, məsələn, satışı hansı satıcının etdiyini qeyd etmək istəyirsinizsə, əvəzində [fərdi xanadan](/customize/custom-fields/) istifadə edin.
