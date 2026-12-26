---
title: "Əsas vəsaitlər və köhnəlmə"
description: "Avadanlığı, nəqliyyat vasitələrini və binaları qeydə alın, onların dəyərini istifadə etdiyiniz illər üzrə bölün, satışını və ya sıradan çıxarılmasını rəsmiləşdirin."
sourceHash: "60f9b8881bfa"
---
Əsas vəsait təşkilatın bir neçə il istifadə etmək üçün aldığı şeydir: nəqliyyat vasitəsi, dəzgah, kompüter, mebel, bina. Onun dəyəri alındığı ilin xərci deyil. Bu dəyər faydalı istifadə müddəti üzrə bölünür. Hər il xərcə yazılan hissə **köhnəlmə** adlanır.

::: owner
Siz 20,000-ə furqon alırsınız və ondan beş il istifadə etməyi gözləyirsiniz. Bütün 20,000 bu ilin mənfəətindən çıxılsaydı, bu il çox pis, növbəti dörd il isə həddən artıq yaxşı görünərdi, halbuki furqon hər il eyni dərəcədə işləyib. Köhnəlmə hər ilə öz payını yazır.
:::

## Üç hesab

| Hesab | Növü | Nəyi əks etdirir |
|---|---|---|
| `Fixed assets, at cost` | Aktiv | Aktivlər üçün ödədiyiniz məbləğ |
| `Fixed assets, accumulated depreciation` | Aktiv (mənfi) | İndiyədək hesablanmış bütün köhnəlmə |
| `Fixed assets - depreciation` | Xərc | Dövr ərzində hesablanmış köhnəlmə |

**Balans dəyəri** = ilkin dəyər − toplanmış köhnəlmə. Aktiv mühasibat balansında məhz bu dəyərlə göstərilir. Manager-in ekranında balans dəyəri «İlkin Dəyər» adlanır.

## 1. Aktivi yaradın

`Customize` vasitəsilə `Fixed Assets` tabını aktivləşdirin. `New Fixed Asset` düyməsini klikləyin.

| Xana | Nə daxil edilir |
|---|---|
| `Item code` | Məcburi deyil: aktivin nömrəsi |
| `Item name` | Məsələn «Çatdırılma furqonu, ABC-123» |
| `Description` | Məcburi deyil: seriya nömrəsi, yerləşdiyi yer |
| `Depreciation rate` | İllik faiz. Köhnəlmənin hesablama cədvəlində istifadə edilir |
| `Division` | Bölmələrdən istifadə edirsinizsə |
| Nəzarət hesabları | Fərdi nəzarət hesabları yaratmısınızsa: ilkin dəyər üçün və toplanmış köhnəlmə üçün |
| `Custom depreciation expense account` | Bu aktivin köhnəlməsini başqa xərc hesabına yazmaq üçün |

Dəyər üçün xana yoxdur. Dəyər aktivi aldığınız əməliyyatdan götürülür.

## 2. Alışı qeydə alın

Aktiv üzrə ödəmədə və ya alış fakturasında:

1. Sətirdə `Fixed assets, at cost` hesabını seçin.
2. Görünən `Fixed asset` xanasında aktivi seçin.
3. Məbləği daxil edin.

| Hesab | Debit | Kredit |
|---|--:|--:|
| Əsas Vəsaitlər, ilkin dəyəri ilə (Çatdırılma furqonu) | 20,000.00 | |
| Pul vəsaitləri və onların ekvivalentləri | | 20,000.00 |

İndi aktivin `Acquisition cost` göstəricisi `Fixed Assets` tabında görünür.

Aktivin yaradılması hesablarınızda heç nə qeydə almır. Alışı daxil edənə qədər o, `Fixed Assets` tabında dəyərsiz dayanır. Hansı sənəddən istifadə edəcəyiniz necə ödədiyinizdən asılıdır:

| Necə almısınız | Nə qeydə alınır |
|---|---|
| Bank və ya kassa hesabından dərhal ödəmisiniz | Ödəmə |
| Təchizatçıdan borca | [Alış fakturası](/purchases/purchase-invoices/) |
| Kimsə öz cibindən ödəyib | [Xərc iddiası](/purchases/expense-claims/) |
| Təchizatçıya birbaşa ödənilmiş kreditlə | [Jurnal yazılışı](/accountants/journal-entries/) (Manager-də «Birbaşa Müxabirləşmə»): debet: `Fixed assets, at cost` → aktiv, kredit: borc hesabı |

::: note Kredit üzrə ödənişlər aktivin bir hissəsi deyil
Aktivin pulu kreditlə ödənilirsə, əvvəlcə kredit üçün öhdəlik hesabı yaradın. Əsas borcun ödənişləri həmin borc hesabına, faizlər isə xərc hesabına yazılır. Onlar aktivin ilkin dəyərini, köhnəlməsini və balans dəyərini dəyişmir.
:::

Aktivi yaxşılaşdıran sonrakı xərclər, məsələn yeni mühərrik, eyni qaydada əlavə edilir. Təmir və texniki xidmət adi xərclərdir.

Aktiv Manager-lə işə başlamazdan əvvəl sizdə olubsa, onun ilkin dəyərini və bu günədək köhnəlməsini `Settings` → `Starting Balances` → `Fixed Assets` altında daxil edin.

## 3. Köhnəlməni qeydə alın

Manager köhnəlməni avtomatik hesablamır. Köhnəlməni siz daxil edirsiniz, adətən ildə və ya ayda bir dəfə.

`Depreciation Entries` tabını aktivləşdirin. `New Depreciation Entry` düyməsini klikləyin.

| Xana | Nə daxil edilir |
|---|---|
| `Date` | Dövrün son günü |
| `Reference`, `Description` | Məcburi deyil |
| Sətirlər | Hər aktiv üçün `Fixed asset` və `Amount` |

| Hesab | Debit | Kredit |
|---|--:|--:|
| Əsas Vəsaitlər- köhnəlmə | 4,000.00 | |
| Əsas Vəsaitlər, toplanmış köhnəlmə (Çatdırılma furqonu) | | 4,000.00 |

Manager daxil etdiklərinizi toplayır. `Fixed Assets` tabında aktiv üzrə edilmiş bütün yazılışları görmək üçün onun `Depreciation` rəqəmini klikləyin.

::: example Xətti metod, aylıq
Qablaşdırma dəzgahı 10,500-ə başa gəlir və 10 il, yəni 120 ay xidmət etməlidir. Hər ay 10,500 ÷ 120 = 87.50 daxil edirsiniz.
:::

### Hesablamanı Manager-ə həvalə edin

`Reports` → `Depreciation Calculation Worksheet` məbləğləri sizin əvəzinizə hesablayır.

1. `New Report` düyməsini klikləyin və dövrü daxil edin.
2. Hər aktiv üçün hesabat özünün hesabladığı köhnəlməni, dövr üzrə artıq daxil etdiyiniz köhnəlməni və fərqi göstərir.
3. Hesabatda `New Depreciation Entry` düyməsini klikləyin. Manager fərqlərlə doldurulmuş, tarixi dövrün son günü olan köhnəlmə əməliyyatı hazırlayır. Rəqəmləri yoxlayın, lazım olanları dəyişin və `Create` düyməsini klikləyin.

Hesablama cədvəli **azalan qalıq** metodundan istifadə edir: hər dövrdə aktivin `Depreciation rate` göstəricisini günlərin sayına mütənasib olaraq dövrün əvvəlindəki balans dəyərinə tətbiq edir. Dövr ərzində alınmış aktivlərə köhnəlmə alındıqları gündən hesablanır.

İki şeyi bilmək lazımdır:

- **Tarix ardıcıllığı ilə işləyin.** Hesablama cədvəli hər aktivin dövrün ilk günündəki balans dəyərindən başlayır. Əvvəlki dövrün köhnəlməsi hələ daxil edilməyibsə, həmin balans dəyəri həddən artıq yüksək olur, nəticə də həmçinin. Əvvəlcə əvvəlki dövrləri daxil edin.
- **Dərəcə 365 günə hesablanıb.** Bir günün köhnəlməsi illik dərəcə ÷ 365-dir, ona görə də uzun ildə məbləğ adi ildəkindən azacıq çox alınır.

### İki metodun müqayisəsi

| Metod | Hər ilin köhnəlmə məbləği | Gedişat |
|---|---|---|
| Xətti metod | İlkin dəyər × dərəcə | Hər il eyni, sıfıra qədər |
| Azalan qalıq | Balans dəyəri × dərəcə | Əvvəlcə çox, sonra az, heç vaxt tam sıfır olmur |

<div data-widget="depreciation"></div>

Xətti metoddan və ya vergi qaydalarınızın müəyyən etdiyi hər hansı başqa metoddan istifadə edirsinizsə, məbləğləri özünüz hesablayın və köhnəlmə əməliyyatına əllə yazın. Hesablama cədvəli rahatlıq üçündür, məcburi deyil.

## Əsas Vəsaitlər tabını oxuyun

| Sütun | Mənası |
|---|---|
| `Acquisition cost` | Ödədiklərinizin cəmi |
| `Depreciation` | Toplanmış köhnəlmə |
| `Book value` | İlkin dəyər çıxılsın köhnəlmə |
| `Status` | `Active` və ya `Disposed` |

`Reports` → `Fixed Asset Summary` dövr üzrə ilkin dəyəri, köhnəlməni və balans dəyərini göstərir: bu, əsas vəsaitlərin reyestridir.

## 4. Aktivi satın və ya sıradan çıxarın

Aktiv satılanda, sıradan çıxarılanda, itiriləndə və ya bağışlananda onu mühasibat balansından silin. Əks halda ilkin dəyər və toplanmış köhnəlmə artıq sizdə olmayan aktivlərlə şişməkdə davam edəcək.

Bunu bu ardıcıllıqla edin:

1. **Köhnəlməni hesablayın:** silinmə tarixinədək, əgər uçot siyasətiniz bunu tələb edirsə.
2. **Aktivi satmısınızsa, əvvəlcə satışı qeydə alın.** Tarixi silinmə tarixində və ya ondan əvvəl olan mədaxil (alıcı sonra ödəyirsə, satış fakturası) daxil edin. Sətirdə `Fixed assets, at cost` hesabını, sonra aktivi seçin və satış qiymətini daxil edin. Bu, aktivin uçotunuzdakı dəyərini azaldır.
3. **Aktivi silinmiş kimi işarələyin.** Aktivi redaktə edin, `Disposed fixed asset` xanasını işarələyin, `Date of disposal` xanasını doldurun və `Update` düyməsini klikləyin.

Silinmə tarixində Manager aktiv üzrə `Fixed assets, at cost` və `Fixed assets, accumulated depreciation` hesablarında qalan hər şeyi çıxarır və fərqi `Fixed assets - loss on disposal` xərc hesabına yazır. Başqa hesabdan istifadə etmək üçün onu tarixin yanında görünən `Account` xanasında seçin.

Satış qiyməti artıq aktivdən çıxıldığına görə `Fixed assets - loss on disposal` hesabına düşən məbləğ balans dəyəri çıxılsın satış qiymətidir: satışdan zərəriniz. Aktivi balans dəyərindən baha satmısınızsa, bu, mənfi xərcdir, yəni qazancdır. Aktivi sıradan çıxarıb heç nə almamısınızsa, bu, bütün balans dəyəridir.

::: example
Furqonun ilkin dəyəri 20,000, toplanmış köhnəlməsi 12,000-dir, deməli, balans dəyəri 8,000-dir. Onu 9,500-ə satırsınız.

Mədaxil:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Pul vəsaitləri və onların ekvivalentləri | 9,500.00 | |
| Əsas Vəsaitlər, ilkin dəyəri ilə (Çatdırılma furqonu) | | 9,500.00 |

Manager-in etdiyi silinmə:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Əsas Vəsaitlər, toplanmış köhnəlmə (Çatdırılma furqonu) | 12,000.00 | |
| Əsas Vəsaitlər, ilkin dəyəri ilə (Çatdırılma furqonu) | | 10,500.00 |
| Əsas Vəsaitlər - Silinmə zamanı yaranan zərər | | 1,500.00 |

Xərc hesabının kreditində 1,500: satışdan 1,500 qazanc.
:::

::: warning Xananı işarələməzdən əvvəl satışı qeydə alın
Silinmiş aktivi yeni əməliyyatlarda seçmək artıq mümkün deyil və silinməyə yalnız tarixi silinmə tarixində və ya ondan əvvəl olan məbləğlər daxil edilir. Aktivi artıq silmisinizsə, ya işarəni götürün, satışı daxil edin və xananı yenidən işarələyin, ya da mədaxili birbaşa `Fixed assets - loss on disposal` hesabına qeydə alın. Hər iki halda mənfəət rəqəmi eynidir.
:::

`Reports` → `Fixed Asset Summary` dövr üzrə bütün mənzərəni göstərir. Hər aktiv üçün alışlar `Acquisition cost` altında, yuxarıdakı kimi qeydə alınmış satış `Consideration received` altında, silinmə zamanı çıxarılmış məbləğlər isə `Profit (loss)` altında görünür. Birbaşa `Fixed assets - loss on disposal` hesabına qeydə alınmış satış bu hesabatda görünmür, çünki o, aktivə yazılmayıb.

Silinmiş aktiv `Fixed Assets` tabında `Disposed` statusu ilə qalır və tarixçəsi saxlanılır.

## Bütün dəyərin ilk ildə xərcə silinməsi

Bəzi vergi qaydaları aktivin tam dəyərini alındığı ildə gəlirdən çıxmağa icazə verir. Yenə də aktivi yaradın və alışı yuxarıdakı kimi qeydə alın. Sonra bütün dəyər üçün köhnəlmə əməliyyatı daxil edin. Aktiv reyestrinizdə sıfır balans dəyəri ilə qalır və sizə lazım olan da budur: o hələ də sizindir və onu sonradan satsanız, satış qiyməti qazanc olacaq.

Belə qaydalar aktivin müəyyən sayda il istifadədə qalmasını tələb edirsə, bunu əsas vəsaitlərdəki [fərdi xanalar](/customize/custom-fields/) vasitəsilə izləyin, məsələn istismara verilmə tarixi, tətbiq edilmiş metod və müddətin bitdiyi tarix. Sütun kimi göstərildikdə onlar `Fixed Assets` tabını hər hansı aktivi silməzdən əvvəl yoxlaya biləcəyiniz reyestrə çevirir.

## Azqiymətli əşyalar

Əksər təşkilatlar elə bir hədd müəyyən edir ki, ondan aşağı alış illərlə xidmət etsə belə, sadəcə xərc sayılır: stepler, stul. Bu həddi sizin üçün vergi qaydalarınız müəyyən edə bilər.
