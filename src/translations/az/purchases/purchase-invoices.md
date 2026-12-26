---
title: "Alış fakturaları"
description: "Təchizatçıların sizə göndərdiyi fakturaları daxil edin ki, xərc düzgün tarixdə nəzərə alınsın və nə qədər borcunuz olduğunu biləsiniz."
sourceHash: "508da6b0f6c5"
---
Alış fakturası təchizatçının sizə göndərdiyi və sonradan ödəyəcəyiniz hesabdır. Onu siz tərtib etmirsiniz: təchizatçı tərtib edir. Siz onu Manager-ə daxil edirsiniz ki, uçotunuzda həm xərc, həm də borc görünsün.

::: note Yerindəcə ödəmisiniz? Alış fakturasına ehtiyac yoxdur
Alış anında ödəyirsinizsə, qeyd ediləcək borc yoxdur. Əvəzinə ödəniş daxil edin və onun sətrində xərc hesabını və ya malı seçin: bax [Hesabın seçilməsi](/banking/receipts-and-payments/#choosing-the-account). İstisna ödəmə mənbəyində vergi tutulan alışdır: o, dərhal ödənilsə belə, faktura olmalıdır.
:::

`Customize` vasitəsilə `Suppliers` və `Purchase Invoices` tablarını aktivləşdirin.

## Alış fakturasını daxil edin

`Purchase Invoices` tabını açın və `New Purchase Invoice` düyməsini klikləyin.

| Xana | Nə daxil edilir |
|---|---|
| `Issue date` | Təchizatçının fakturasında çap edilmiş tarix |
| `Due date` | `Immediate`, günlərin sayı ilə `Net` və ya müəyyən tarixlə `By` |
| `Reference` | Təchizatçının faktura nömrəsi |
| `Supplier` | Fakturanı kimin göndərdiyi |
| `Purchase Quote`, `Purchase Order` | Məcburi olmayan əlaqələndirmələr |
| `Description` | Məcburi deyil |

Sətirlər:

| Sütun | Nə daxil edilir |
|---|---|
| `Item` | Mal-material və ya qeyri-mal-material maddəsi, əgər onlardan istifadə edirsinizsə. Qeyri-mal-material maddələri alışlar üçün də yarayır: müntəzəm aldığınız bir şey üçün `Settings` → `Non-inventory Items` altında maddəyə alış hesabı və qiymət verin, onu seçdikdə sətir özü dolacaq |
| `Account` | Alışın nə olduğu: xərc hesabı və ya `Fixed assets, at cost` kimi aktiv |
| `Description` | Məcburi olmayan təfərrüat |
| `Qty`, `Unit price` | Miqdar və bir vahidin qiyməti |
| `Discount` | Endirim sütunu aktivdirsə |
| `Tax Code` | Sətir üzrə vergi, əgər onu əvəzləşdirə bilirsinizsə |
| `Project`, `Division` | Əgər onlardan istifadə edirsinizsə |

Sətirlərin altındakı seçimlər:

| Seçim | Nə edir |
|---|---|
| `Amounts are tax inclusive` | Yazdığınız qiymətlərə vergi daxildir |
| `Freight-in` | Daşınma və oxşar xərcləri fakturadakı mal-materialların maya dəyərinə əlavə edir. Bax: [Mal-materialların maya dəyərinin hesablanması](/inventory/costing/). Daşınmanın hesabını malların təchizatçısı deyil, başqası yazırsa, bax: [Başqasının hesabladığı daşınma](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Bu təchizatçıya ödəyərkən ödəmə mənbəyində vergi tutmalısınızsa |
| `Also acts as goods receipt` | Mal-materiallar üçün: mallar bu faktura ilə birlikdə gəlib. Bax: [Manager-in izlədiyi miqdarlar](/inventory/quantities/) |
| `Closed invoice` | Fakturanı faktura seçdiyiniz siyahılardan gizlədir |

`Create` düyməsini klikləyin.

::: warning Ya təchizatçının nömrələri, ya da öz nömrələriniz; ikisi birlikdə olmaz
`Reference` xanasına təchizatçının faktura nömrəsini yaza bilərsiniz və ya `Automatic reference` xanasını işarələyib fakturaların nömrələnməsini Manager-ə həvalə edə bilərsiniz. Avtomatik nömrələmə artıq istifadə edilmiş ən böyük nömrəni götürür və üzərinə bir əlavə edir, ona görə də 884213 kimi tək bir təchizatçı faktura nömrəsi növbəti avtomatik nömrəni 884214 edir. Bir üsul seçin və ona sadiq qalın.
:::

Əvvəl daxil etdiyinizə bənzər faktura üçün əvvəlki fakturanı açın və `Clone` düyməsini klikləyin. Alış sifarişi vermisinizsə, onu açın və `Copy to` → `New Purchase Invoice` seçin. Bax: [Alış təklifləri, sifarişlər və mal-material mədaxilləri](/purchases/purchase-orders/).

::: tip Əsli əlavə edin
Yadda saxladıqdan sonra baxış ekranından təchizatçının fakturasının skanını və ya şəklini əlavə edin. Onu həmişə tapa biləcəksiniz, mühasibiniz də sizdən soruşmadan baxa biləcək.
:::

## Faktura hesablarınıza necə təsir edir

500 məbləğində təmir, üstəgəl 10% vergi üzrə faktura:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Təmir və cari baxım üzrə xərclər | 500.00 | |
| Ödənilməli vergi | 50.00 | |
| Kreditor Borcları (təchizatçı) | | 550.00 |

Ödədiyiniz vergi vergi orqanına olan borcunuzu azaldır, buna görə də o, `Tax payable` hesabının debetinə yazılır.

Sətirdə mal-material varsa, məbləğ xərcə deyil, `Inventory on hand` hesabına yazılır. Mallar satılanda o, xərcə çevrilir.

## Hesab kimi nə seçilməlidir

| Faktura nə üçündür | Hesab |
|---|---|
| Cari xərc: icarə, elektrik enerjisi, telefon, təmir | Xərc hesabı |
| Anbar ehtiyatı kimi uçotunu apardığınız, yenidən satış üçün mallar | Sətirdə mal-materialı seçin |
| Avadanlıq, nəqliyyat vasitələri, mebel | `Fixed assets, at cost`, sonra isə aktivin özü. Əvvəlcə aktivi `Fixed Assets` tabında yaradın |
| Sonradan alıcının hesabına yazacağınız bir şey | `Billable expenses`, sonra isə alıcı. Bax: [Ödənişli iş vaxtı və xərclər](/sales/billable-time/) |
| Gələcək ayları əhatə edən xərc, məsələn illik sığorta | «Gələcək dövrlərin xərcləri» adlı aktiv hesabı; o, [jurnal yazılışı](/accountants/journal-entries/) (Manager-də «Birbaşa Müxabirləşmə») ilə aybaay xərcə silinir |

## Statuslar

Satış fakturalarındakı ilə eynidir, yalnız sizin tərəfinizdən:

| Status | Mənası |
|---|---|
| `Coming due` | Ödənilməyib, ödəmə vaxtı hələ çatmayıb |
| `Overdue` | Ödənilməyib, ödəmə vaxtı keçib |
| `Paid in full` | Ödəniləcək heç nə qalmayıb |
| `Overpaid` | Fakturanın cəmindən artıq ödəmisiniz |

Ödəmə barədə [Təchizatçılara ödəmə](/purchases/paying-suppliers/) təlimatında danışılır.

### Artıq ödəmə göstərən faktura

Fakturadakı `Overpaid` statusu o deməkdir ki, ona fakturanın cəmindən çox məbləğ aid edilib. Fakturaya tətbiq edilmiş bütün əməliyyatları görmək üçün onun `Balance due` məbləğini klikləyin. Səbəb adətən bunlardan biri olur:

| Səbəb | Həlli |
|---|---|
| Ödəmə səhv məbləğlə yazılıb | Ödəməni redaktə edin |
| Ödəmə səhv fakturaya tətbiq edilib | Ödəməni redaktə edin və düzgün fakturanı seçin |
| Həqiqətən artıq ödəmisiniz | Ödəməni redaktə edin və onu iki sətrə bölün: biri fakturanın cəmi üçün, faktura seçilməklə; digəri artıq məbləğ üçün, `Invoice` xanası `Automatic` vəziyyətində saxlanmaqla. Artıq məbləğ təchizatçının digər ödənilməmiş fakturalarına, ödəmə tarixi ən köhnə olandan başlayaraq yönəldilir və ya növbəti faktura üçün kredit kimi gözləyir |
| Faktura ödənildikdən sonra debit not gəlib | Ya pulu geri alın və mədaxili həmin fakturaya qarşı qeydə alın, ya da debit notu redaktə edib onun `Purchase Invoice` xanasını təmizləyin ki, kredit növbəti faktura üçün saxlansın |

Təchizatçıya hansını istədiyinizi bildirin: pulun qaytarılmasını, yoxsa kreditin hesabınızda saxlanmasını.

## Cəminiz təchizatçınınkından bir sent fərqlənəndə

Manager endirimi və vergini sətir-sətir hesablayır və hər sətri yuvarlaqlaşdırır. Bəzi təchizatçılar əvvəlcə sətirləri toplayır, sonra endirimi və ya vergini bir dəfə tətbiq edir. İki üsul arasında bir-iki sent fərq yarana bilər.

::: example
3% endirimlə 11.55 və 24.59 məbləğində iki sətir.

- Sətir-sətir: 11.20 + 23.85 = **35.05**
- Cəm üzrə: 36.14 × 0.97 = 35.0558, yuvarlaqlaşdırıldıqda **35.06**
:::

Fakturanız təchizatçınınkı ilə üst-üstə düşməlidir, yoxsa onun hesabatı ilə sizin `Accounts payable` hesabınız heç vaxt uyğun gəlməyəcək. Belə halda faizlə endirimdən istifadə etməyin. Bunun əvəzinə:

- ya endirimli qiymətləri `Unit price` xanasına yazın və çatışmayan senti onlardan birinə əlavə edin,
- ya da `Discount` sütununu `Exact amount` vəziyyətinə keçirin və cəmi təchizatçının rəqəminə bərabər olan endirimlər daxil edin.

Sentin hansı sətrə düşməsinin əhəmiyyəti yoxdur.

Fərq vergidən yaranırsa, `Amounts are tax inclusive` xanasını işarələyin və təchizatçının fakturasındakı vergi daxil qiymətləri daxil edin.

## Təkrarlanan fakturalar

İcarə, abunələr və lizinq `Settings` → `Recurring Transactions` altında təkrarlanan alış fakturaları kimi qurula bilər. Bax: [Təkrarlanan əməliyyatlar](/customize/recurring-transactions/).

## Çoxlu fakturanın sürətli daxil edilməsi

`Purchase Invoices` tabındakı `Batch Create` elektron cədvəldən sətirləri yapışdırmağa imkan verir. Bax: [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/).
