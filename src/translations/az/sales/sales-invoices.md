---
title: "Satış fakturaları"
description: "Faktura yaradın, formadakı hər seçimi anlayın və faktura vəziyyətlərini oxuyun."
sourceHash: "dc61139d94e2"
---
Satış fakturası alıcıya sizə nə qədər və hansı tarixədək borclu olduğunu bildirir. Uçotunuzda o, öz tarixində iki iş görür: gəliri qeyd edir və alıcının sizə borclu olduğunu qeyd edir.

::: note Yerindəcə ödənilib? Fakturaya ehtiyac yoxdur
Faktura sonradan ödəyən alıcı üçündür. Alıcı satış anında ödəyirsə, əvəzinə mədaxil qeyd edin və onun sətrində satış hesabınızı və ya malı seçin: bax [Nağd satış](/banking/receipts-and-payments/#a-cash-sale). İstisna ödəmə mənbəyində vergi tutulan satışdır: o, dərhal ödənilsə belə, faktura olmalıdır.
:::

`Customers` və `Sales Invoices` tablarını `Customize` vasitəsilə aktivləşdirin.

## Faktura yaradın

`Sales Invoices` tabını açın və `New Sales Invoice` düyməsini basın.

### Formanın yuxarı hissəsi

| Xana | Nə daxil etməli |
|---|---|
| `Issue date` | Fakturanın tarixi. Gəlir bu tarixdən hesablanır |
| `Due date` | `Immediate`; fakturanın tarixindən müəyyən sayda gün sonrakı müddət üçün `Net`; sabit tarix üçün `By` |
| `Reference` | Fakturanın nömrəsi. `Automatic reference` xanasını işarələyin və Manager artıq istifadə olunmuş ən böyük nömrədən sonrakını götürəcək. Mövcud nömrələrin yalnız rəqəmləri oxunur, ona görə də avtomatik nömrələmədə INV- kimi prefikslərdən çəkinin: bax [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Faktura yazdığınız alıcı. Onun ödəniş şərtləri və faktura ünvanı avtomatik doldurulur |
| `Sales Quote`, `Sales Order` | Bu fakturanın yarandığı təkliflə və ya sifarişlə məcburi olmayan əlaqələr. Alıcını seçdikdən sonra göstərilir |
| `Billing address` | Alıcının kartından götürülür. Bu faktura üçün onu dəyişə bilərsiniz |
| `Exchange rate` | Yalnız xarici valyutada olan alıcılar üçün |
| `Description` | Bütün faktura üçün məcburi olmayan başlıq |

### Sətirlər

| Sütun | Nə daxil etməli |
|---|---|
| `Item` | Mal-material, qeyri-mal-material maddəsi və ya dəst. Birini seçəndə təsvir, qiymət, hesab və vergi kodu doldurulur |
| `Account` | Sətir üçün gəlir hesabı. Mal seçmisinizsə, doldurulmuş olur |
| `Description` | Nə üçün haqq alırsınız |
| `Qty` | Miqdar |
| `Unit price` | Bir vahidin qiyməti |
| `Discount` | Endirim sütununu aktivləşdirsəniz göstərilir. Faiz və ya məbləğ |
| `Tax Code` | Vergi kodlarınız olduqdan sonra göstərilir |
| `Project`, `Division` | Onlardan istifadə edirsinizsə göstərilir |

Sətrin yekunu = `Qty` × `Unit price` − `Discount`. Daha çox sətir üçün `Add line` düyməsini basın.

`Discount` sütununa daxil edilən endirim ayrıca hesaba yazılmır. O, sətrin məbləğini kiçildir, beləliklə daha az gəlir qeyd olunur, sanki daha aşağı qiymət yazmısınız. Verilmiş endirimləri hesablarınızda ayrıca rəqəm kimi görmək istəyirsinizsə, bunun əvəzinə ayrıca sətir əlavə edin: «Verilmiş endirimlər» kimi bir hesab seçin, endirimi təsvir edin və onu mənfi `Unit price` kimi daxil edin.

Mal və xidmət kartlarına ehtiyac yoxdur. Sadə təşkilat üçün təsviri yazın, satış hesabınızı seçin və qiyməti daxil edin. Eyni şeyləri təkrar-təkrar satanda bu kartlar yazı işini azaldır: aşağıda [Qeyri-mal-material maddələri](#non-inventory-items) bölməsinə baxın.

### Seçimlər

Sətirlərin altında işarə xanalarının siyahısı var. Hər biri bu faktura üçün bir funksiyanı aktivləşdirir.

| Seçim | Nə edir |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Həmin sütunları göstərir |
| `Amounts are tax inclusive` | Yazdığınız qiymətlərə vergi artıq daxildir. İşarələnməyibsə, vergi üstünə əlavə olunur |
| `Rounding` | Fakturanın yekununu yuvarlaqlaşdırır. Fərq `Rounding expense` hesabına gedir |
| `Withholding tax` | Sizə ödəyərkən vergi tutmalı olan alıcılar üçün. Bax [Ödəmə mənbəyində tutulan vergi](/tax/withholding-tax/) |
| `Early payment discount` | Müəyyən sayda gün ərzində ödənilərsə endirim təklif edir |
| `Late payment fees` | Gec ödənilərsə aylıq faiz hesablayır. Bax [Gec ödəməyə görə cərimələr və vaxtından əvvəl ödənişə görə endirimlər](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Xarici valyutada olan fakturalarda yekunu öz valyutanızda da çap edir |
| `Custom title` | Yuxarıdakı «Faktura» sözünü əvəz edir, məsələn, «Vergi hesab-fakturası» ilə |
| `Custom theme` | Başqa tərtibatdan istifadə edir. Bax [Mövzular və altyazılar](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Bunları çap olunan fakturada göstərmir |
| `Show item images`, `Show tax amount column` | Bunları çap olunan fakturaya əlavə edir |
| `Also acts as delivery note` | Mal-materialları olan fakturalar üçün: mallar bu faktura ilə anbarınızdan çıxır. Bax [Manager-in izlədiyi miqdarlar](/inventory/quantities/) |
| `Footers` | Aşağıdakı mətn, məsələn, bank rekvizitləri |
| `Closed invoice` | Mövcud fakturalarda. Fakturanı faktura seçdiyiniz siyahılardan gizlədir |

`Create` düyməsini basın. Hazır fakturanı görürsünüz.

::: tip Bir dəfə təyin edin
Hər fakturada eyni seçimləri işarələyirsinizsə, onları ilkin dəyər kimi təyin edin. `Sales Invoices` siyahısında `Form Defaults` düyməsini basın, formanı yeni fakturanın açılmalı olduğu şəkildə doldurun və `Update` düyməsini basın. Adətən bunlar avtomatik nömrələmə, ödəniş şərtləri və altyazılardır. Bax [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/).
:::

## Mövcud sənəddən başlayın

Fakturanı sıfırdan yazmağa nadir hallarda ehtiyac olur.

| Başlanğıc nöqtəsi | Necə |
|---|---|
| Eyni şey üçün əvvəlki faktura | Onu açın və `Clone` düyməsini basın |
| Təklif, sifariş və ya qaimə-faktura | Onu açın, `Copy to` → `New Sales Invoice`. Bax [Təkliflər və sifarişlər](/sales/quotes-and-orders/) |
| Yenidən satdığınız mallar üzrə alış fakturası | Onu açın, `Copy to` → `New Sales Invoice`. Sətirlər sizin satış qiymətlərinizlə köçürülür. Alıcını seçin |
| Ödənişli iş vaxtı və xərclər | `Customers` tabındakı `Uninvoiced` sütunundan. Bax [Ödənişli iş vaxtı və xərclər](/sales/billable-time/) |

::: tip Köhnə qiyməti yeniləyin
Klonlanmış və ya köçürülmüş faktura yarandığı sənədin qiymətlərini daşıyır. O vaxtdan bəri malın qiymətini dəyişmisinizsə, sətirdə `Item` xanasını təmizləyin və eyni malı yenidən seçin. Manager malın cari qiymətini, onunla birlikdə adi təsvirini, miqdarını və vergi kodunu doldurur, ona görə də sonra bunları yoxlayın. Bu, mal seçilən hər formada işləyir.
:::

## Göndərin

Fakturanın baxış ekranından:

- `Print` onu çap edir.
- `PDF` onu yükləyir.
- `Email` onu PDF qoşması kimi göndərir; bunun üçün [e-poçt](/customize/email/) quraşdırılmış olmalıdır.

## Faktura hesablarınıza necə təsir edir

1,000 üstəgəl 10% vergi məbləğində faktura:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Debtor borcları (alıcı) | 1,100.00 | |
| Satış | | 1,000.00 |
| Ödənilməli vergi | | 100.00 |

Sətirlərdə mal-materiallar varsa, həmin malların maya dəyəri eyni tarixdə `Inventory on hand` hesabından `Inventory - cost` hesabına keçir. Bax [Mal-materialların maya dəyərinin hesablanması](/inventory/costing/).

## Vəziyyətlər

`Status` sütunu hər fakturanın hansı vəziyyətdə olduğunu göstərir.

| Vəziyyət | Mənası |
|---|---|
| `Coming due` | Ödənilməyib, ödəmə günü hələ keçməyib |
| `Overdue` | Ödənilməyib, ödəmə günü keçib |
| `Paid in full` | Ödəniləsi heç nə qalmayıb |
| `Overpaid` | Faktura üzrə onun yekunundan artıq məbləğ alınıb |

`Balance due` hələ nə qədər ödənilmədiyini göstərir. Fakturaya tətbiq olunmuş ödənişləri və kreditləri görmək üçün üzərinə klikləyin. `Days to Due Date` və `Days overdue` fakturaları təxirəsalınmazlığa görə çeşidləməyə kömək edir.

Ödənişin qeyd edilməsi [Ödənişin alınması](/sales/getting-paid/) təlimatında izah olunur.

## Fakturanı dəyişmək və ya ləğv etmək

- **Səhv var və alıcı hələ faktura üzrə heç nə etməyib:** `Edit` ilə fakturanı açıb düzəldin.
- **Faktura artıq alıcıdadır:** fakturaya toxunmayın və [kredit not](/sales/credit-notes/) yazın ki, sizin və onun uçotunda eyni sənədlər olsun.
- **Səhvən yaradılıb:** `Edit`, sonra `Delete`. Üzrə ödəniş olan fakturanı ödəniş dəyişdirilənə qədər silmək olmur.

Fakturanın tarixi bağlanmış dövrə düşürsə, bax [Qadağa tarixi](/accountants/lock-date/).

## Qeyri-mal-material maddələri

Eyni xidmətlərə təkrar-təkrar faktura yazırsınızsa, onları `Settings` → `Non-inventory Items` bölməsində bir dəfə yaradın. Hər birinin adı, ilkin təsviri, satış qiyməti, gəlir hesabı və vergi kodu var. Sətirdə maddəni seçəndə bunların hamısı doldurulur.

Qeyri-mal-material maddəsinin anbar miqdarı və maya dəyəri olmur. Anbarda saxladığınız mallar üçün [mal-materiallardan](/inventory/basics/) istifadə edin.

## Təkrarlanan fakturalar

Hər ay eyni məbləğə faktura yazdığınız alıcı üçün `Settings` → `Recurring Transactions` bölməsində təkrarlanan satış fakturası yaradın və ya mövcud fakturanı açıb `Copy to` → `New Recurring Sales Invoice` seçin. Bax [Təkrarlanan əməliyyatlar](/customize/recurring-transactions/).

## Faydalı hesabatlar

| Hesabat | Nəyi göstərir |
|---|---|
| `Aged Receivables` | Ödənilməmiş fakturaları yaşına görə |
| `Sales Invoice Totals by Customer` | Dövr ərzində ən çox kimə satdığınızı |
| `Sales Invoice Totals by Item` | Ən çox nə satdığınızı |
| `Sales Invoice Totals by Custom Field` | Öz təyin etdiyiniz xanaya, məsələn, satış menecerinə görə qruplaşdırılmış satışları |

Yekunlar üzrə üç hesabat yalnız satış fakturalarını sayır. Fakturasız, mədaxil kimi qeyd edilmiş satış onlarda yoxdur, ona görə də onların yekunları satış hesablarınızdakından az ola bilər.

`Sales Invoice Totals by Custom Field` fakturadakı, faktura sətrindəki, alıcıdakı, mal-materialdakı və ya qeyri-mal-material maddəsindəki fərdi xanaya görə qruplaşdıra bilir. Bu, sualların çoxunu əhatə edir: satış menecerinə görə satışlar (fakturadakı xana), ölkəyə görə (alıcıdakı xana), markaya görə (maldakı xana). Xananın boş olduğu satışlar hesabata daxil edilmir. Bax [Fərdi xanalar](/customize/custom-fields/).
