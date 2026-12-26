---
title: "Maliyyə hesabatları"
description: "Müqayisəli sütunlarla mənfəət və zərər hesabatı, mühasibat balansı, pul vəsaitlərinin hərəkəti haqqında hesabat və kapitalda dəyişikliklər haqqında hesabat yaradın."
sourceHash: "3a6493047119"
---
Maliyyə hesabatları sahiblərə, banklara və vergi orqanlarına təqdim etdiyiniz hesabatlardır. Onlar `Reports` tabında, `Financial Statements` başlığı altındadır.

## Manager-də hesabatlar necə işləyir

Hesabatlar da sənədlər kimi yadda saxlanılır.

1. Hesabatın adını klikləyin. Əvvəllər yaratdığınız bu növ hesabatları görəcəksiniz.
2. `New Report` düyməsini klikləyin.
3. Formanı doldurun və `Create` düyməsini klikləyin.

Hesabat hər dəfə açdığınız zaman yenidən hesablanır, ona görə də həmişə cari məlumatlarınızı əks etdirir. Bu ilin variantını düzəltmək üçün keçən ilin hesabatını açın, `Clone` düyməsini klikləyin və tarixləri dəyişin.

Manager hesabatın tərifini yadda saxlayır: tarixlərini, başlığını, sütunlarını və seçimlərini. Rəqəmləri yadda saxlamır. Bundan iki nəticə çıxır:

- Yadda saxlanılmış hesabatı silməklə heç nə itirmirsiniz. Onu yenidən yaradıb eyni rəqəmləri ala bilərsiniz, çünki əməliyyatlara toxunulmur.
- Bütün il üçün hesabatı ilin ilk günündə qura bilərsiniz. Hər dəfə açdığınız zaman o, ilin əvvəlindən həmin günə qədərki vəziyyəti göstərir.

Hesabatdakı hər rəqəmi klikləyib onun arxasındakı əməliyyatları görmək olar. Hesabatı `Print` ilə çap edə, `PDF` yarada, `Email` ilə göndərə və ya elektron cədvələ yapışdırmaq üçün `Copy to clipboard` düyməsindən istifadə edə bilərsiniz.

## Əksər hesabatlarda ortaq olan seçimlər

| Seçim | Nə edir |
|---|---|
| `Title`, `Description` | Hesabatın başlığı |
| Sütunlar | Bir və ya bir neçə dövr. Aşağıya baxın |
| `Accounting method` | `Accrual basis` və ya `Cash basis`. Bax: [Mənfəət pul deyil](/concepts/profit-vs-cash/) |
| `Rounding` | Rəqəmləri yuvarlaqlaşdırır, məsələn tam vahidlərə və ya minlərə qədər |
| `Groups to collapse` | Hesablar qrupunu tək sətir kimi göstərir |
| `Show account codes` | Hesab adlarının yanında kodları göstərir |
| `Exclude zero balances` | Boş hesabları göstərmir |
| `Footer` | Aşağıdakı mətn |

## Müqayisəli sütunlar

Hesabatda bir neçə sütun ola bilər. Hər sütunun öz tarixləri, bəzi hesabatlarda isə öz bölməsi olur.

Sütun əlavə etmək üçün `Add comparative column` düyməsini klikləyin. İstifadə nümunələri:

| Nə istəyirsiniz | Sütunlar |
|---|---|
| Bu il keçən illə müqayisədə | Hər ilin öz tarixləri ilə iki sütun |
| Aylar üzrə | On iki sütun, hər aya biri |
| Filiallar üzrə | Hər [bölməyə](/accountants/divisions-and-projects/) bir sütun, eyni tarixlərlə |
| Cari dövr və artan yekun | Bir sütun ay üçün, biri ilin əvvəlindən bu günə qədər |

## Mənfəət və Zərər Hesabatı

Dövr üzrə gəlirlər çıxılsın xərclər. Hər sütunun `From` və `To` tarixləri, istəyə görə adı və istəyə görə bölməsi olur.

Onun quruluşu, ümumi mənfəət kimi aralıq yekunlar da daxil olmaqla, [hesablar planınızın](/accountants/chart-of-accounts/) mənfəət və zərər tərəfindən götürülür.

Necə oxumalı:

| Sətir | Cavab verdiyi sual |
|---|---|
| Satışlar çıxılsın satışların maya dəyəri = ümumi mənfəət | Malları sizə başa gəldiyindən baha satırsınız? |
| Ümumi mənfəət çıxılsın əməliyyat xərcləri | Bu marja təşkilatı işlətməyin xərclərini ödəyir? |
| `Net profit (loss)` | Nə qalır |

`Profit and Loss Statement by Group` bir qrupun təfsilatını göstərir; əsas hesabatda həmin qrup yığılmış halda olduqda faydalıdır.

## Balans Hesabı

Müəyyən tarixə aktivlər, öhdəliklər və kapital, yəni mühasibat balansı. Hər sütunun tək bir `Date` xanası olur.

`Layout` düzülüşü müəyyən edir:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` sətrinə hesabat tarixinə qədərki bütün mənfəət daxildir. Ayrıca «cari ilin mənfəəti» sətri yoxdur: belə bölgü üçün kapitalda dəyişikliklər haqqında hesabatdan istifadə edin.

`Balance Sheet by Group` bir qrupun təfsilatını göstərir.

## Pul vəsaitlərinin hərəkəti haqqında hesabat

Bank qalığının dövr ərzində nə üçün dəyişdiyini üç bölmədə izah edir:

| Bölmə | Adətən nələr daxildir |
|---|---|
| Əməliyyat fəaliyyəti | Alıcılardan gələn pul, təchizatçılara və işçilərə ödənilən pul, vergi |
| İnvestisiya fəaliyyəti | Avadanlığın və investisiyaların alınması və satılması |
| Maliyyələşdirmə fəaliyyəti | Alınmış və qaytarılmış kreditlər, sahiblərin qoyduğu və götürdüyü vəsait |

Onun iki forması var: alınmış və ödənilmiş pulu sadalayan `Direct method` və mənfəətdən başlayıb pul olmayan maddələr üzrə düzəliş edən `Indirect method`.

Hesabın hərəkətlərinin hansı bölməyə düşdüyü hesabın özündə, `Cash Flow Statement` xanasında təyin edilir. Hesabat üçün qruplar `Settings` → `Cash Flow Statement Groups` bölməsində yaradılır.

## Kapitalda olan dəyişiklər haqqında hesabat

Dövr ərzində hər kapital hesabı üzrə: dövrün əvvəlinə qalıq, hərəkətlər, dövrün sonuna qalıq. `Retained earnings` üçün dövrün mənfəətini və ya zərərini ayrıca sətir kimi göstərir. İlin mənfəətini əvvəlki illərin mənfəətindən ayrı məhz burada görürsünüz.

## İlkin Balans Hesabatı və baş kitab

`General Ledger` başlığı altında:

| Hesabat | Nə göstərir |
|---|---|
| `Trial Balance` | Debet və ya kredit qalığı ilə hər hesab; mühasiblər buna sınaq balansı deyir. Debetlərin cəmi kreditlərin cəminə bərabərdir |
| `General Ledger Summary` | Hər hesab üzrə: ilkin qalıq, debet dövriyyəsi, kredit dövriyyəsi, son qalıq |
| `General Ledger Transactions` | Bütün hesablar və ya bir hesab üzrə hər yazılış |

Mühasib və ya auditor məhz bunları istəyəcək.

## Artıq əlinizdə olan rəqəmlərdən hesabatlar

Bəzən Manager-ə heç vaxt daxil edilməmiş dövr üçün hesabat lazım olur: bank keçən ilin mənfəət və zərər hesabatını istəyir, yaxud əvvəlki illəri müqayisəli sütunlar kimi görmək istəyirsiniz. Yekunları, məsələn elektron cədvəldən bilirsinizsə, hər əməliyyatı daxil etməyə ehtiyac yoxdur.

1. Tarixi dövrün son günü olan bir jurnal yazılışı (Manager-də «Birbaşa Müxabirləşmə») yaradın.
2. Hər gəlir hesabını dövr üzrə yekunu ilə kreditləşdirin, hər xərc hesabını isə yekunu ilə debetləşdirin.
3. Yazılışı `Retained earnings` hesabı ilə tarazlaşdırın: dövr mənfəətlə bağlanıbsa, debet üzrə.
4. Həmin dövr üçün `Profit and Loss Statement` hesabatını yaradın. Bunu hər əvvəlki dövr üçün təkrarlayın və onları müqayisəli sütunlar kimi əlavə edin.

Balansa təsir etmir, çünki mənfəət onsuz da `Retained earnings` sətrinin tərkib hissəsidir. Bax: [Jurnal yazılışları](/accountants/journal-entries/).

## Büdcələr və təxminlər

`Reports` tabında `Forecasts` başlığı altında iki hesabat var. Onlar fərqli işləyir.

### Büdcə

Büdcə bir dövr üçün plandır və siz onu həqiqətdə baş verənlərlə müqayisə edirsiniz. O, birbaşa hesabatın özünə yazılır.

1. `Profit and Loss Statement (Actual vs Budget)` hesabatını, sonra `New Report` düyməsini klikləyin.
2. `From` və `To` tarixlərini daxil edin, `Accounting method` seçin, büdcə bir bölmə üçündürsə, `Division` də seçin.
3. Büdcələşdirdiyiniz hər gəlir və xərc hesabı üçün dövr üzrə `Amount` dəyəri ilə bir sətir əlavə edin. Gəliri müsbət, xərcləri isə mənfi ədəd kimi daxil edin.
4. İstəsəniz, `Exclude zero balances` və `Round decimals` seçimlərini işarələyin. `Create` düyməsini klikləyin.

Hesabat həmin dövr üçün faktiki və büdcə rəqəmlərini yan-yana göstərir. Bir hesabatda bir büdcə olur. Hər ay üçün ayrıca büdcə lazımdırsa, birincisini yaradın, sonra hər növbəti ay üçün onu `Clone` ilə klonlayın, tarixləri və məbləğləri dəyişin.

Əvvəlcə [hesablar planınızı](/accountants/chart-of-accounts/) qurun: yalnız mövcud hesablar üçün büdcə tərtib edə bilərsiniz.

### Təxmin

Təxmin (proqnoz) başlanğıc məbləğ və artım tempi əsasında gəlir və xərcləri gələcəyə proyeksiya edir.

1. `Settings` → `Forecasts` bölməsinə keçin və `New Forecast` düyməsini klikləyin.
2. `Date` xanasına ilk təxmini məbləğin tarixini daxil edin və `Repeat` xanasında onun nə qədər tez-tez təkrarlandığını seçin: `Every day` ilə `Every year` arasında, yaxud tək məbləğ üçün `Never`.
3. Təkrarlanırsa, `Growth` daxil edin: hər məbləğin özündən əvvəlkindən neçə faiz çox olduğunu. Azalma üçün mənfi rəqəm yazın.
4. Hər hesab üçün başlanğıc `Amount` dəyəri ilə bir sətir əlavə edin. Gəlir müsbət, xərclər mənfidir.
5. `Reports` → `Forecast Profit & Loss Statement` → `New Report` bölməsinə keçin və görmək istədiyiniz hər dövr üçün bir sütun əlavə edin. Bu hesabat təxmininiz olduqdan sonra görünür.

::: example
Tarixi 1 aprel olan, `Every month` təkrarlanan, `Growth` dəyəri 5%, satışları 10,000 olan təxmin apreldə 10,000, mayda 10,500, iyunda isə 11,025 verir.
:::

Bilməli olduqlarınız:

- **Hər təxmin hər təxmin hesabatında nəzərə alınır.** Hesabatın hansılardan istifadə edəcəyini seçə bilməzsiniz. Təxmini hesabatdan kənarda saxlamaq üçün onda `Inactive` seçimini işarələyin.
- Bundan öz xeyrinizə istifadə edə bilərsiniz. 5% artan gəlir üçün bir təxmin, 2% artan xərclər üçün başqa bir təxmin yaradın, hesabat onları birləşdirəcək.
- `Repeat` dəyərini hesabatda görmək istədiyiniz sütunlara uyğunlaşdırın. Aylıq sütunlar üçün `Every month` təkrarlanan aylıq məbləğlər daxil edin.

Təxmindən razı qaldıqda, faktiki nəticələri onunla müqayisədə izləmək üçün rəqəmlərini büdcə hesabatına yazın.

## Hesabatların paylaşılması

Hesabatlara aydın başlıqlar verin və dövrü göstərin. Hər ay eyni hesabat paketini göndərirsinizsə, hər növdən bir yadda saxlanılmış hesabat saxlayın və onu hər ay klonlayın.
