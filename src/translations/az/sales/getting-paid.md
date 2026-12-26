---
title: "Ödənişin alınması"
description: "Alıcının ödənişini fakturaya qarşı qeyd edin. Qismən ödənişlər, bir neçə faktura üçün bir ödəniş, avanslar və Manager-in ödənişləri özü necə uyğunlaşdırdığı."
sourceHash: "1d26f8855b38"
---
Alıcı fakturanı ödəyəndə siz mədaxil qeyd edirsiniz. Mədaxil satış hesabına yox, `Accounts receivable` hesabına yazılır: satış faktura yazdığınız zaman artıq nəzərə alınıb. Onu yenidən satış kimi qeyd etsəniz, iki dəfə sayılmış olar.

## Qısa yol

1. Fakturanı `View` ilə açın.
2. `Copy to` → `New Receipt` seçin.
3. Manager alıcını, hesabı, fakturanı və qalıq borcu doldurur. `Date` xanasında tarixi göstərin, `Received in` xanasında hesabı seçin və qismən ödənişdirsə, məbləği dəyişin.
4. `Create` düyməsini basın.

## Uzun yol

Yeni mədaxildə:

1. `Paid by`: `Customer`, sonra alıcını seçin.
2. Sətirdə `Account`: `Accounts receivable`.
3. Daha iki xana görünür. `Customer`: alıcını seçin. `Invoice`: fakturanı seçin və ya `Automatic` yazılı saxlayın.
4. Məbləği daxil edin.

## Hesablarınıza necə təsir edir

| Hesab | Debit | Kredit |
|---|--:|--:|
| Pul vəsaitləri və onların ekvivalentləri (bank hesabı) | 1,100.00 | |
| Debtor borcları (alıcı) | | 1,100.00 |

Mənfəətə təsir etmir.

## Qismən ödənişlər

Faktiki aldığınız məbləği daxil edin. Faktura daha kiçik `Balance due` ilə `Coming due` və ya `Overdue` vəziyyətində qalır. Növbəti ödənişi də eyni qaydada qeyd edin.

## Bir neçə faktura üçün bir ödəniş

İki yoldan biri:

- hər faktura üçün bir sətir əlavə edin; hər sətirdə `Accounts receivable`, alıcı, faktura və həmin faktura üzrə məbləğ olsun; və ya
- bir sətirdən istifadə edin, `Invoice` xanasını `Automatic` olaraq saxlayın və pulu Manager özü bölüşdürsün.

`Customer Statements (Unpaid Invoices)` hesabatında `Copy to` → `New Receipt` hər ödənilməmiş faktura üçün bir sətri olan mədaxil yaradır.

## Avtomatik uyğunlaşdırma

Pul alıcının hesabına faktura göstərilmədən yazılanda Manager onu sizin əvəzinizə bölüşdürür:

1. Alıcının ödənilməmiş fakturalarını **ödəmə günü** sırası ilə, ən erkəndən başlayaraq götürür. Ödəmə günü eyni olan fakturalar sənəd nömrəsi sırası ilə gedir.
2. Birincini bağlayır, sonra qalan məbləği növbətiyə keçirir.
3. Bütün fakturalar ödənildikdən sonra artıq qalan məbləğ alıcının hesabında kredit qalığı kimi qalır və onun növbəti fakturasına hesablanır.

Sətirdə faktura göstərsəniz, həmin məbləğ üçün bu qayda işləmir.

Sınayın. Aşağıdakı alıcının üç ödənilməmiş fakturası var. Alınmış məbləği daxil edin və onun hara getdiyinə baxın. Sonra mədaxil sətrində faktura göstərmək üçün yuxarıdakı «+ Əlavə et» düyməsindən istifadə edin.

<div data-widget="allocation"></div>

Eyni uyğunlaşdırma faktura seçilməmiş kredit notlara, alış tərəfində isə təchizatçılara etdiyiniz ödəmələrə də tətbiq olunur.

::: tip Fakturanı nə vaxt göstərməli
Alıcı borcunu sadəcə ən köhnədən başlayaraq ödəyirsə, avtomatik saxlayın. Alıcı hansı fakturanı ödədiyini sizə deyirsə, xüsusən də daha köhnə bir fakturaya etiraz edirsə, fakturanı göstərin.
:::

## Avanslar və qabaqcadan ödənişlər

Alıcı siz faktura yazmazdan əvvəl ödəyir.

1. Mədaxili `Accounts receivable` → alıcı üzrə qeyd edin. Seçiləcək faktura yoxdur.
2. Alıcının `Status` göstəricisi `Overpaid` olur və qalığı mənfidir: siz ona ya mal, ya da pulunu geri borclusunuz.
3. Faktura yazdığınız zaman avans ona avtomatik tətbiq olunur.

O vaxta qədər bu pul gəlir deyil. O, bank hesabınızdadır, amma əvəzində alıcıya borclusunuz.

Diqqət yetirməli məqamlar:

- **Avans sətrində `Item` seçməyin**, hətta avans mal üçün olsa belə. Mal seçilsə, satış qeyd olunar. Satış sonra, faktura ilə qeyd olunur.
- **Vergi.** Avansda adətən `Tax Code` olmur, çünki hələ heç nə təqdim edilməyib. Bəzi vergi orqanları isə avansı alınan anda vergiyə cəlb edir. Sizdə hansı qaydanın qüvvədə olduğunu yoxlayın.
- **Avansı başqası ödəyir.** `Paid by` xanasında `Other` seçin və ödəyənin adını yazın. Bundan sonra `Accounts receivable` sətrində istənilən alıcını seçə bilərsiniz.
- **Avans yalnız faktura ilə istifadə olunur.** Satışı sonradan gəlir hesabına adi mədaxil kimi qeyd etsəniz, avans alıcının hesabında toxunulmamış qalır. Satış üçün faktura yazın və avansın örtmədiyi hissə üçün ona qarşı mədaxil qeyd edin.
- **Alıcının daha köhnə ödənilməmiş fakturaları var.** Bu yolla qeyd edilmiş avans əvvəlcə onlara, ödəmə günü ən erkən olandan başlayaraq tətbiq olunur və bu, razılaşdığınız kimi olmaya bilər. Bunun qarşısını almaq üçün avansı aşağıda təsvir edildiyi kimi `Accounts receivable` hesabından kənarda saxlayın.

### Avansı ayrı saxlamaq

Avans başqa fakturalara sərf olunmamalıdırsa və ya avansların mühasibat balansında ayrıca rəqəm kimi görünməsini istəyirsinizsə, onu [özəl hesabda](/assets/special-accounts/) saxlayın.

1. Alıcının avansı üçün öhdəliklər altındakı nəzarət hesabında (Manager-də «Müxabirləşmə üçün Xüsusi Hesab»), məsələn, «Alıcılardan alınmış avanslar» hesabında özəl hesab yaradın.
2. Mədaxili `Accounts receivable` əvəzinə həmin özəl hesaba qeyd edin. Alıcının fakturaları ödənilməmiş qalır, özəl hesab isə sizdə nə qədər pul saxlanıldığını göstərir.
3. İşə faktura yazanda fakturaya eyni özəl hesab üzrə sətir əlavə edin və avansı mənfi məbləğ kimi göstərin. Fakturanın yekunu alıcının hələ ödəməli olduğu məbləğdir, özəl hesab isə sıfıra qayıdır.

::: example
İki ödənilməmiş fakturası olan alıcı yeni sifariş üçün 5,000 avans ödəyir. `Accounts receivable` hesabına qeyd edilsəydi, bu 5,000 iki köhnə fakturanı bağlayardı. Özəl hesaba qeyd edildikdə isə köhnə fakturalar ödənilməmiş qalır. Sonra sifarişə 12,000 məbləğində faktura yazılır, ikinci sətirdə isə özəl hesaba −5,000 göstərilir, beləliklə faktura 7,000 tələb edir.
:::

Bu, məcburi deyil. Əksər təşkilatlar üçün yuxarıdakı sadə yol kifayətdir.

## Artıq ödənişlər

Alıcı borcundan çox ödəyirsə, aldığınız məbləği qeyd edin. Artıq hissə onun hesabında kredit qalığı kimi qalır. Onu ya növbəti fakturaya saxlayın, ya da [geri qaytarın](/sales/credit-notes/).

## Uyğunlaşdırma sizi təəccübləndirəndə

### Yeni faktura artıq qismən ödənilib

Faktura yaradırsınız və onun `Balance due` məbləği dərhal yekunundan az olur. Alıcının hesabında kredit qalığı var idi və Manager ondan istifadə edib. Adətən bu düzgündür: artıq sizdə olan pulu alıcıdan tələb etməməlisiniz.

Kredit qalığını gözləmirdinizsə, onun haradan yarandığını tapın:

1. Fakturanın `Balance due` məbləğinə klikləyin. Siyahı hansı mədaxilin və ya kredit notun tətbiq olunduğunu göstərir.
2. Tam mənzərə üçün `Customers` tabında alıcının `Accounts receivable` rəqəminə klikləyin və ya onun üçün `Customer Statements (Transactions)` hesabatı yaradın.

Adi səbəblər:

| Səbəb | Həlli |
|---|---|
| Alıcı həqiqətən artıq və ya qabaqcadan ödəyib | Heç nə. Bu düzgündür |
| Mədaxil səhv alıcıya qeyd edilib | Mədaxili redaktə edin və düzgün alıcını seçin |
| Bir faktura üçün nəzərdə tutulmuş mədaxil və ya kredit not `Automatic` olaraq saxlanılıb, həmin faktura isə ən köhnəsi deyildi | Onu redaktə edin və fakturanı seçin |

### Faktura `Overpaid` göstərir

Fakturaya onun yekunundan artıq məbləğ tətbiq olunub, ona görə də `Balance due` mənfidir. Ona tətbiq olunmuş hər şeyi görmək üçün `Balance due` məbləğinə klikləyin, sonra səhv olan əməliyyatı redaktə edin.

| Səbəb | Həlli |
|---|---|
| Alıcı fakturadan çox ödəyib | Mədaxili redaktə edin və iki sətrə bölün: faktura seçilmiş faktura məbləği və `Invoice` xanası `Automatic` olaraq saxlanılmış qalıq. Qalıq onun digər ödənilməmiş fakturalarına gedir və ya kredit qalığı kimi qalır |
| Mədaxildə səhv faktura göstərilib | Mədaxili redaktə edin və düzgün fakturanı seçin |
| Kredit notda artıq ödənilmiş faktura göstərilib | Alıcının qalığında heç bir səhv yoxdur. Kreditin başqa fakturalara keçməsi üçün kredit notu redaktə edin və `Sales Invoice` xanasını təmizləyin |
| Siz mədaxildə bir fakturanı göstərmisiniz, alıcı isə başqasını nəzərdə tuturdu | Nümunəyə baxın |

::: example Səhv fakturanın göstərilməsi
Alıcının iki ödənilməmiş fakturası var: 5,000 məbləğində köhnəsi və 150 məbləğində yenisi.

1. O, nə üçün olduğunu demədən 150 ödəyir. Siz onu köhnə fakturaya qarşı qeyd edirsiniz və indi həmin fakturada 4,850 borc qalır.
2. O, 5,000 ödəyir və bunun köhnə faktura üçün olduğunu deyir. Siz onu elə də qeyd edirsiniz.

İndi köhnə faktura 150 məbləğində `Overpaid` vəziyyətindədir, yenisi isə hələ də 150 borc göstərir, halbuki alıcının heç bir borcu yoxdur. Səhv birinci mədaxildə idi. Onu redaktə edin və `Invoice` xanasını təmizləyin. Manager 150 məbləğini hələ ödənilməmiş fakturaya keçirir və hər ikisi `Paid in full` göstərir.
:::

`Overpaid` vəziyyətindəki faktura alıcının ümumi qalığının səhv olması demək deyil. Alıcının `Accounts receivable` məbləği hər iki halda eynidir. Bu o deməkdir ki, pul səhv sənədə qarşı yazılıb. Alıcı üzrə hesabatları göndərməzdən əvvəl bunları qaydaya salın.

## Pulla olmayan ödəniş

| Vəziyyət | Necə qeyd etməli |
|---|---|
| Alıcı malı qaytarıb və ya siz güzəşt barədə razılaşmısınız | [Kredit not](/sales/credit-notes/) |
| Alıcı ödənişdən vergi tutub | [Ödəmə mənbəyində tutulan vergi](/tax/withholding-tax/) |
| Eyni tərəfə təchizatçı kimi borclusunuz və əvəzləşdirmə barədə razılaşmısınız | Jurnal yazılışı (Manager-də «Birbaşa Müxabirləşmə»): debet `Accounts payable` → təchizatçı, kredit `Accounts receivable` → alıcı |
| Borc heç vaxt ödənilməyəcək | Onu silin: bax [Jurnal yazılışları](/accountants/journal-entries/) |
| Bank ödənişdən komissiya tutub | Mədaxildə iki sətir: fakturanın tam məbləği üçün `Accounts receivable` və komissiya üçün bank xərcləri hesabına mənfi sətir |

## Bank idxalı ilə gələn ödənişlər

Bank çıxarışını idxal edəndə alıcının ödənişi kateqoriyasız mədaxil kimi gəlir. Onu `Accounts receivable` → alıcı üzrə kateqoriyalaşdırın. Müntəzəm ödəyən alıcılar üçün bunu [bank qaydası](/banking/bank-rules/) edə bilər.

## Kimin ödədiyini yoxlayın

- `Sales Invoices` tabı: `Status` və ya `Days overdue` üzrə çeşidləyin.
- `Customers` tabı: `Accounts receivable` sütunu.
- `Reports` → `Aged Receivables`.
