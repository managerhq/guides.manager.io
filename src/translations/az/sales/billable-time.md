---
title: "Ödənişli iş vaxtı və alıcı tərəfindən qarşılanan xərclər"
navTitle: "Ödənişli iş vaxtı və xərclər"
description: "İşlədiyiniz saatları və alıcının adından ödədiyiniz xərcləri yarandıqca qeyd edin, sonra isə bir addımla onlara faktura yazın."
sourceHash: "ae06c467bf8b"
---
Haqqı saat hesabı ilə alırsınızsa və ya alıcının xərclərini ödəyib sonra ona faktura yazırsınızsa, bu məbləğləri faktura yazana qədər toplamaq üçün bir yer lazımdır. Manager-də hər biri üçün belə bir yer var.

## Ödənişli iş vaxtı

### Quraşdırın

`Billable Time` tabını `Customize` vasitəsilə aktivləşdirin. Alıcının adi saat haqqı varsa, onu alıcının kartında `Autofill` → `Billable Time` → `Hourly rate` xanasına daxil edin.

### Vaxtı qeyd edin

`Billable Time` tabını açın və `New Billable Time` düyməsini basın.

| Xana | Nə daxil etməli |
|---|---|
| `Date` | İşin görüldüyü gün |
| `Customer` | İş kimin üçün görülüb |
| `Description` | Nə iş görülüb. Bu, faktura sətrindəki mətn olur |
| `Hourly rate` | Alıcının kartından doldurulur |
| `Hours`, `Minutes` | Sərf olunan vaxt |
| `Status` | Əvvəlcə `Uninvoiced` olur. Ona toxunmayın: faktura yazılanda özü dəyişir |

Ödənişli iş vaxtı haqqı alınacaq işin qeydidir. O, iş vaxtının uçotu cədvəli deyil: başlama və bitmə vaxtları yoxdur və əmək haqqı hesablamalarına ötürülmür.

İşi kimin gördüyünü və ya hansı növ iş olduğunu qeyd etmək üçün ödənişli iş vaxtına [fərdi xanalar](/customize/custom-fields/) əlavə edin, məsələn, əməkdaşın adını və ya xidmət növlərinin siyahısını. Onlar tabda sütun kimi göstərilə bilər; orada onlara görə axtarış aparmaq və çeşidləmək olur.

### Faktura yazın

1. `Customers` tabını açın. `Uninvoiced` sütunu hər alıcı üzrə hələ faktura yazılmamış vaxtın dəyərini göstərir.
2. Məbləğə klikləyin. Manager qeydləri sadalayır.
3. Faktura yazılacaq qeydləri işarələyin və `New Sales Invoice` düyməsini basın.

Manager hər qeyd üçün bir sətri olan faktura yaradır və həmin qeydlərin vəziyyətini `Invoiced` edir. İndi hər qeyd daxil olduğu fakturanı göstərir.

Bu, adi fakturadır. Göndərməzdən əvvəl başqa sətirlər əlavə etmək, qiyməti dəyişmək və ya endirim etmək üçün `Edit` düyməsini basın. `Uninvoiced` siyahısından başlayın, digər sətirləri isə sonra əlavə edin: fakturada vaxt qeydlərini içəri çəkmək üçün düymə yoxdur.

### Qeyd etdiyinizdən az məbləğə faktura yazmaq

| Nə vaxt | Nə etməli |
|---|---|
| Fakturadan əvvəl, ona heç vaxt faktura yazmayacaqsınız | Qeydi redaktə edin və `Status` xanasında `Written-off` seçin |
| Fakturadan əvvəl, bir hissəsinə faktura yazacaqsınız | Qeydi redaktə edin və vaxtı və ya saat haqqını azaldın |
| Faktura yazarkən | Yeni fakturanı redaktə edin və qiyməti aşağı salın və ya sətirdə `Discount` daxil edin |
| Fakturadan sonra | Sətri `Billable time - invoiced` hesabına yazılan və fakturası seçilmiş [kredit not](/sales/credit-notes/). Alıcı sadəcə ödəyə bilmirsə, bunun əvəzinə borcu silin: bax [Jurnal yazılışları](/accountants/journal-entries/) |

### Vəziyyətlər

| Vəziyyət | Mənası |
|---|---|
| `Uninvoiced` | Qeyd edilib və faktura yazılmasını gözləyir |
| `Invoiced` | Satış fakturasına daxil edilib |
| `Written-off` | Faktura yazılmayacaq. Qeydi redaktə edin, vəziyyəti və ondan imtina etdiyiniz tarixi göstərin |

### Hesablarınıza necə təsir edir

::: accountant
Ödənişli iş vaxtı faktura yazılanda yox, iş görüləndə gəlir kimi tanınır.

300 məbləğində qeyd daxil ediləndə:

| Hesab | Debit | Kredit |
|---|--:|--:|
| İş Vaxtı üçün Alıcıdan alınan ödəniş (aktiv) | 300.00 | |
| İş Vaxtı üçün Alıcıdan alınan ödəniş - hərəkət (gəlir) | | 300.00 |

Ona faktura yazılanda bu yazılış faktura tarixində geri çevrilir və faktura sətri `Billable time - invoiced` hesabının kreditinə yazılır:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Debtor borcları | 300.00 | |
| Fakturalı vaxt - Hesab-Faktura yazılmışdı (gəlir) | | 300.00 |
| İş Vaxtı üçün Alıcıdan alınan ödəniş - hərəkət (gəlir) | 300.00 | |
| İş Vaxtı üçün Alıcıdan alınan ödəniş (aktiv) | | 300.00 |

İki addım üzrə xalis gəlir 300-dür və iş görüləndə tanınıb. Mühasibat balansındakı `Billable time` hələ faktura yazılmamış bitməmiş işinizdir. Silinmə ilk yazılışı silinmə tarixində geri çevirir.

Fakturada qiyməti dəyişsəniz, yalnız `Billable time - invoiced` sətri dəyişir. Geri çevirmə həmişə qeyd edilmiş 300 məbləğində olur. Vaxta 250 məbləğində faktura yazsanız, gəlir sonda 250 olur: əvvəl tanınmış 300, çıxılsın geri çevrilmiş 300, üstəgəl faktura yazılmış 250.
:::

Sadə dillə desək: faktura yazılmamış vaxt `Summary` tabınızda aktiv kimi göstərilir və artıq gəlir sayılır.

`Reports` → `Billable Time Summary` alıcılar üzrə yekunları verir.

## Alıcı tərəfindən qarşılanan xərclər

Alıcı tərəfindən qarşılanan xərc alıcı üçün ödədiyiniz və sonra ondan geri alacağınız xərcdir: kuryer, qeydiyyat rüsumu, onun işi üçün materiallar.

### Quraşdırın

`Settings` → `Billable Expenses` bölməsinə keçin və `Enabled` xanasını işarələyin. Manager `Billable expenses` hesabını əlavə edir.

### Xərci qeyd edin

Xərc üzrə ödəməni, alış fakturasını və ya xərc iddiasını qeyd edərkən sətirdə hesab kimi `Billable expenses` seçin, sonra `Customer` xanasında alıcını seçin.

Bu mərhələdə xərc sizin öz xərciniz deyil. O, mühasibat balansında geri alınacaq məbləğ kimi durur.

Eyni şeyi jurnal yazılışının (Manager-də «Birbaşa Müxabirləşmə») sətrində də edə bilərsiniz. Alıcının hesabına keçirdiyiniz xərc üzrə təchizatçıdan gələn [debit not](/purchases/debit-notes/) da `Billable expenses` hesabına və eyni alıcıya yazılır. O, alıcıya ötürüləcək mənfi məbləğ kimi göstərilir.

::: note Xərcdən vergi
- **Geri ala bildiyiniz vergi** (alışlarınız üzrə ƏDV və ya GST): alış sətrində vergi kodundan həmişəki kimi istifadə edin. Vergi vergi hesabınıza gedir və yalnız xalis xərc alıcıdan tutulacaq məbləğə düşür.
- **Geri ala bilmədiyiniz vergi**: vergi kodu seçməyin və tam qiyməti daxil edin. Vergi alıcıya ötürdüyünüz xərcin bir hissəsidir.
:::

### Faktura yazın

Xərc `Customers` tabında ödənişli iş vaxtı ilə birlikdə eyni `Uninvoiced` sütununda görünür. Məbləğə klikləyin, xərcləri işarələyin və `New Sales Invoice` düyməsini basın.

::: accountant
Faktura yazılanda faktura sətri `Billable expenses - invoiced` hesabının (gəlir) kreditinə yazılır, ilkin xərc isə `Billable expenses` aktivindən `Billable expenses - cost` hesabına (xərc) keçirilir. Bundan sonra mənfəət və zərər hesabatı alıcıdan tutulan məbləği və onun maya dəyərini ayrı-ayrı sətirlərdə göstərir.
:::

Siyahıda debit notdan gələn mənfi məbləğ varsa, onu aid olduğu xərclə birlikdə işarələyin. Əks halda alıcıya tam xərc üçün faktura yazmış, təchizatçının kreditini isə özünüzdə saxlamış olursunuz.

### Əlavə haqq və güzəşt

Faktura sətri xərcin öz məbləği ilə açılır. Üzərinə marja əlavə edirsinizsə və ya xərcin bir hissəsini öz üzərinizə götürmək qərarına gəlirsinizsə, qiyməti fakturada dəyişin. Yalnız `Billable expenses - invoiced` hesabına gedən məbləğ dəyişir. `Billable expenses - cost` hesabına keçirilən məbləğ həmişə ödədiyiniz məbləğdir, ona görə də iki hesab arasındakı fərq alıcıya ötürülən xərclər üzrə mənfəətiniz və ya zərərinizdir.

::: example
Alıcı üçün materiallara 350 ödəmisiniz və ona 400 məbləğində faktura yazırsınız. `Billable expenses - invoiced` 400, `Billable expenses - cost` 350 göstərir, mənfəət isə 50-dir.
:::

### Geri almayacağınız xərc

| Nə vaxt | Nə etməli |
|---|---|
| Fakturadan əvvəl | Ödəməni və ya alış fakturasını redaktə edin və sətirdəki hesabı `Billable expenses` əvəzinə adi xərc hesabına dəyişin. O, sizin öz xərciniz olur |
| Faktura yazarkən | Faktura sətrində qiyməti aşağı salın və ya `Discount` daxil edin. 100% endirim xərci alıcıya bağışlayır |
| Fakturadan sonra | Sətri `Billable expenses - invoiced` hesabına yazılan [kredit not](/sales/credit-notes/). Bu, alıcının borcunu azaldır, xərci isə olduğu kimi saxlayır. Kredit notda `Billable expenses` hesabının özünü seçmək olmur |

### Xərci fakturaya əl ilə daxil etmək

`Uninvoiced` siyahısı təhlükəsiz yoldur. Alıcıdan tutulacaq məbləği fakturaya özünüz yazırsınızsa, sətirdə hesab kimi `Billable expenses - invoiced` seçin. Sonra Manager-ə onun hansı xərcə aid olduğunu bildirin:

- **Xərc artıq qeyd edilib.** Ödəməni və ya alış fakturasını redaktə edin. `Billable expenses` sətrində `Invoice` xanasını `Uninvoiced` əvəzinə həmin satış fakturasına dəyişin.
- **Xərc sonra yaranacaq.** Onu qeyd edərkən `Billable expenses` hesabını, alıcını və `Invoice` xanasında həmin satış fakturasını seçin.

::: warning
Bunu etməsəniz, xərc sanki hələ faktura yazılmalıymış kimi `Billable expenses` hesabında qalır. Onu əlaqələndirənə qədər həm aktivləriniz, həm də mənfəətiniz şişirdilmiş olur.
:::
