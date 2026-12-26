---
title: "Mədaxillər və ödəmələr"
description: "Daxil olan və çıxan pulu qeydə alın. Formalardakı hər xana və ən çox rast gəlinən halların nümunələri."
sourceHash: "1afc8d0c0824"
---
**Mədaxil** bank və ya kassa hesabına daxil olan pulu qeydə alır. **Ödəmə** hesabdan çıxan pulu qeydə alır. Bu ikisi birlikdə kiçik təşkilatın qeydə aldıqlarının çoxunu əhatə edir.

İki forma bir-birinin güzgü əksidir, buna görə bu təlimat mədaxili təsvir edir və ödəmənin fərqləndiyi yerləri qeyd edir.

## Mədaxili qeydə alın

`Receipts` tabını açın və `New Receipt` düyməsini basın.

| Xana | Nə daxil edilir |
|---|---|
| `Date` | Pulun alındığı gün |
| `Reference` | İstəyə bağlı: mədaxil nömrəsi və ya bank çıxarışındakı istinad nömrəsi |
| `Paid by` | Kim ödəyib: `Customer`, `Supplier` və ya `Other`. `Other` seçdikdə istənilən adı yaza bilərsiniz |
| `Received in` | Pulun daxil olduğu bank və ya kassa hesabı |
| `Cleared` | Yalnız gözləmədə olan əməliyyatları ola bilən hesablar üçün. Bax [Bank və kassa hesabları](/banking/bank-accounts/) |
| `Description` | İstəyə bağlı: bütün mədaxilin qısa təsviri |

Sonra sətirlər gəlir. Hər sətir pulun hansı hissəsinin nə üçün olduğunu göstərir.

| Sütun | Nə daxil edilir |
|---|---|
| `Item` | İstəyə bağlı. Mal-material və ya qeyri-mal-material maddəsi. Sətrin qalan hissəsini doldurur |
| `Account` | Pul nə üçün olub |
| `Description` | İstəyə bağlı təfərrüat |
| `Qty`, `Unit price` | Bu sütunları aktiv etdikdə göstərilir. Əks halda yalnız bir `Amount` xanası olur |
| `Tax Code` | Vergi kodlarınız olduqda göstərilir |
| `Project`, `Division` | Onlardan istifadə edirsinizsə və hesab onlara icazə verirsə göstərilir |

Bir mədaxili bir neçə hesab arasında bölmək üçün `Add line` düyməsini basın. Bitirdikdə `Create` düyməsini basın.

**Ödəmədə** `Paid by` əvəzinə `Payee`, `Received in` əvəzinə isə `Paid from` olur. Qalan hər şey eynidir.

## Hesabın seçilməsi

Hesab «bu pul nə üçün idi?» sualına cavab verir.

| Vəziyyət | Seçiləcək hesab |
|---|---|
| Nağd satış | Satış gəliri hesabınız, yaxud mal-materialı seçin |
| Alıcı fakturanı ödəyir | `Accounts receivable`, sonra alıcı, sonra faktura |
| Təchizatçının fakturasının ödənilməsi | `Accounts payable`, sonra təchizatçı, sonra faktura |
| Heç vaxt faktura kimi daxil etmədiyiniz hesabın ödənilməsi | Xərc hesabı: icarə, elektrik, yanacaq |
| Sahibkar pul qoyur və ya pul götürür | `Capital Accounts`, sonra sahibkar |
| İşçinin əmək haqqının ödənilməsi | `Employee clearing account`, sonra işçi |
| Avadanlıq alışı | `Fixed assets, at cost`, sonra aktiv |
| Dövlətə vergi ödənilməsi | `Tax payable` |
| Alınmış və ya qaytarılmış kredit | Kredit hesabı |
| Alınmış bank faizi, ödənilmiş bank haqları | Gəlir hesabı, xərc hesabı |

Bir şeyin ümumiyyətlə gəlir və ya xərc olub-olmadığına əmin deyilsinizsə, [Gəlir və ya xərc olmayan məbləğlər](/concepts/not-income-not-expense/) təlimatını oxuyun.

`Account` xanasını boş saxlasanız, siz qayıdıb hesabı seçənə qədər məbləğ `Suspense` hesabına gedir.

## Mədaxillərdə və ödəmələrdə vergi

Başqa cür göstərməsəniz, mədaxillərdəki və ödəmələrdəki məbləğlər vergi **daxil** sayılır. 110 almısınızsa və vergi kodu 10%-dirsə, 110 daxil edin; Manager 100-ün gəlir, 10-un isə vergi olduğunu özü hesablayır.

Yazdığınız məbləğlər vergisizdirsə, `Amounts are tax exclusive` seçimini işarələyin.

Bu, fakturaların əksinədir: orada `Amounts are tax inclusive` seçimini işarələməsəniz, məbləğlərə vergi daxil olmur. Bax [Əməliyyatlarda vergi](/tax/tax-on-transactions/).

## Sətirlərin altındakı seçimlər

| Seçim | Nə edir |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Bu sütunları sətirlərə əlavə edir |
| `Amounts are tax exclusive` | Vergi məbləğlərin üzərinə əlavə olunur |
| `Fixed total` | Bankda həqiqətən hərəkət etmiş yekun məbləği daxil edirsiniz. Sətirlərin cəmi başqa rəqəm verirsə, fərq `Suspense` hesabına gedir. Yekunu bildiyiniz, lakin bölgünü hələ müəyyən etmədiyiniz hallarda faydalıdır |
| `Custom title` | Çap olunan sənədin başlığını dəyişir |
| `Footers` | Çap olunan sənədin aşağısına mətn əlavə edir |

## Nümunələr

### Nağd satış

Alıcı 10% vergi daxil 55.00 məbləğində mal alır və nağd ödəyir.

- `Received in`: Mağaza kassası. `Paid by`: `Other`.
- Sətir: `Account` Satış, `Tax Code` 10%, məbləğ 55.00.

Manager 50.00 satış və 5.00 ödənilməli vergi qeydə alır.

Nağd satışın mütləq kağız və metal pulla ödənilməsi şərt deyil. Bu, alıcının yerindəcə ödədiyi və buna görə faktura tələb olunmayan istənilən satışdır. Çoxlu kiçik satışı olan mağaza hər satış üçün ayrıca mədaxil əvəzinə, bütün günün pulu üçün bir mədaxil daxil edə bilər.

::: note Nağd satış nəyi kənarda qoyur
Birbaşa gəlir hesabına və ya mal-materiala gedən mədaxil heç vaxt `Accounts receivable` hesabına toxunmur. Buna görə o, alıcının sizdəki artıq ödənişini istifadə etmir və `Paid by` xanasında alıcını seçsəniz belə, alıcı üzrə hesabatda görünmür. Bunlardan hər hansı biri sizə lazımdırsa, satış fakturası yazın və mədaxili ona aid edin. Eyni şey təchizatçıdan sadə ödəmə ilə alışa da aiddir.
:::

### Alıcı fakturanı ödəyir

Sürətli yol: fakturanı açın, `Copy to` → `New Receipt` basın, bank hesabını seçin, `Create` düyməsini basın. Bax [Ödənişin alınması](/sales/getting-paid/).

### Bir neçə şeyi əhatə edən bir ödəmə

Təsərrüfat malları mağazasına 1,340 ödəyirsiniz: 900 bir iş üçün materiallara, 240 alətlərə və 200 təmizlik ləvazimatına.

- Üç sətir, hər biri öz hesabı və məbləği ilə.

Bank çıxarışında 1,340 məbləğində bir məxaric görünür, Manager-də də eynilə, xərcləriniz isə düzgün bölünür.

### Təchizatçıdan geri qaytarılan pul

- `Paid by`: `Supplier`, təchizatçını seçin.
- Sətir: ilkin alışın aid edildiyi eyni xərc hesabı. Geri qaytarılan pul həmin xərci azaldır.

İlkin alış debit notu olan alış fakturası idisə, bunun əvəzinə `Accounts payable` hesabını və təchizatçını seçin. Bax [Debit notlar](/purchases/debit-notes/).

### Geri qaytarılan ödəniş

Alıcının çeki ödənilmədən geri qaytarılır və ya bank hesaba daxil olmuş pulu geri götürür. Bax [Geri qaytarılmış və ləğv edilmiş ödənişlər](/banking/bounced-payments/).

## Siyahılar

`Receipts` və `Payments` siyahılarında tarix, əməliyyatın bankdan keçdiyi vaxt, istinad nömrəsi, kimin ödədiyi və ya kimə ödənildiyi, bank hesabı, təsvir, istifadə olunan hesablar və məbləğ göstərilir. Əməliyyatı məbləğə, ada və ya istinad nömrəsinə görə tapmaq üçün `Search` xanasından istifadə edin.

Hesablararası köçürmələr bu siyahılarda yoxdur. Onların öz tabı var. `Bank and Cash Accounts` tabında hesabın qalığını basdıqda hər üç növ birlikdə görünür.

## Çoxlu sətri başqa hesaba keçirin

`Receipts` və `Payments` tablarının aşağısındakı `Find & recode` çoxlu sətirdə hesabı və ya vergi kodunu birdən dəyişir.

1. `Find & recode` düyməsini basın. Manager mədaxil sətirlərini (və ya ödəmə sətirlərini) hər sətir üçün bir cərgə olmaqla sadalayır, beləliklə, bölünmüş əməliyyatın bir sətrini digərlərinə toxunmadan dəyişmək olur.
2. Siyahını daraltmaq üçün axtarış xanasına yazın. Axtarış tarix, bank hesabı, təsvir, hesab və vergi kodu üzrə aparılır.
3. Dəyişdiriləcək sətirləri işarələyin.
4. Aşağıda yeni `Account` seçin, yeni vergi kodunu seçin və ya hər ikisini. Boş saxladığınız olduğu kimi qalır.
5. `Bulk Update` düyməsini basın.

Mal-materialı olan sətirlər siyahıda göstərilmir, çünki onların hesabını mal-material müəyyən edir.

::: example Bir gəlir hesabının üçə bölünməsi
Keytrinq şirkətinin sahibi hər satışı bir «Satış» hesabına qeydə alıb. İndi o, toyları və özəl tədbirləri ayrıca görmək istəyir. O, «Satış» hesabının adını «Korporativ keytrinq» olaraq dəyişir, iki gəlir hesabı əlavə edir, `Find & recode` vasitəsilə toy mədaxillərini tapır, onları işarələyir və «Toylar» hesabına keçirir. Sonra eyni işi özəl tədbirlər üçün görür.
:::

Bu həm də [bank qaydası](/banking/bank-rules/) idxal edilmiş sətirləri səhv hesaba göndərdikdə və ya mühasibiniz ilin sonunda bütöv bir qrup ödəmənin başqa xərc hesabına aid olduğuna qərar verdikdə sürətli düzəliş yoludur.

## Əl ilə daxil etmədiyiniz mədaxillər və ödəmələr

- **İdxal edilmiş bank çıxarışları** mədaxilləri və ödəmələri sizin əvəzinizə yaradır. Bax [Bank çıxarışlarının idxalı](/banking/import-bank-statements/).
- İcarə kimi **təkrarlanan** mədaxillər və ödəmələr bir dəfə qurula bilər. Bax [Təkrarlanan əməliyyatlar](/customize/recurring-transactions/).
- Fakturadakı **Kopyala** seçimi həmin faktura üçün mədaxili və ya ödəməni doldurur.
