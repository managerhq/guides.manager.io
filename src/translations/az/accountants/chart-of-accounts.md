---
title: "Hesablar planı"
description: "Hesablarınızın siyahısını necə qurmaq olar. Qruplar, aralıq yekunlar, Manager-in özü əlavə etdiyi hesablar və planın quruluşunun hesabatlarınızı necə müəyyən etdiyi."
sourceHash: "ec0c81c82ef0"
---
Hesablar planı əməliyyatlarınızın bölüşdürüldüyü hesabların siyahısıdır. Manager-də o, həm də `Summary` tabınızın, mühasibat balansınızın və mənfəət və zərər hesabatınızın quruluşudur: burada təyin etdiyiniz ardıcıllıq onların göstərildiyi ardıcıllıqdır.

Onu `Settings` → `Chart of Accounts` altında açın.

## İki tərəf

Ekranda iki panel var.

| Panel | Nə var | Düymələr |
|---|---|---|
| `Balance Sheet` | Üç sabit başlıq: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Gəlir və xərc qruplarınız və hesablarınız | `New Group`, `New Account`, `New Total` |

Hər sətirdə `Edit` düyməsi və sətri yuxarı və ya aşağı aparmaq üçün oxlar var.

Seçiləsi «hesab növü» yoxdur. Hesab ona görə aktivdir ki, onu `Assets` altına qoymusunuz. Ona görə xərcdir ki, onu xərc qrupuna qoymusunuz.

`Assets` və `Liabilities` başlıqlarının adını dəyişmək olmaz. `Equity` başlığının adını isə dəyişmək olar: yanındakı `Edit` düyməsini basıb onu, məsələn, klub üçün «Üzvlərin vəsaiti», xeyriyyə təşkilatı üçün «Yığılmış vəsait» adlandırın.

## Qurmazdan əvvəl planlaşdırın

Hesabatlarınızın sizə nə deyə biləcəyini hesablar planı müəyyən edir, ona görə əməliyyatları daxil etməzdən əvvəl ona bir neçə dəqiqə ayırın.

- **Təqdim etməli olduğunuz formalardan başlayın.** Vergi bəyannaməniz avtomobil xərclərini və ezamiyyət xərclərini ayrı-ayrı soruşursa, onları ayrı hesablar edin. Formaya uyğun hesablara yazılış aparmaq son müddət çatanda bir hesabı bölməkdən qat-qat asandır.
- **Nəyi müqayisə etmək istəyəcəyinizi düşünün.** Aydan aya və ya ildən ilə görmək istədiyiniz hər rəqəm üçün bir hesab yaradın. Heç vaxt istifadə etməyəcəyiniz təfərrüatı toplamayın.
- **Uzunömürlü hesablar yaradın.** Əməliyyatı olan hesabı silmək olmaz. «Tədbirlər» yaxşı hesabdır. «2026 xeyriyyə şam yeməyi» isə yox: illər sonra da hesabatlarınızda qalacaq. Birdəfəlik işlər üçün [layihədən](/accountants/divisions-and-projects/) istifadə edin və heç vaxt hər alıcı üçün ayrıca hesab yaratmayın.
- **Nəyin hara getdiyini yazın.** Hər hesab üçün ona hansı əməliyyatların aid olduğunu deyən bir sətir sizdən sonra uçotu aparacaq şəxsə kömək edir.

::: tip Sınaq təşkilatında yoxlayın
İkinci bir təşkilat yaradın, hesablar planını orada qurun və bir neçə tipik əməliyyat daxil edin. `Summary` tabına və hesabatlara baxın. Sınaq təşkilatını atmaq real uçotu yenidən qurmaqdan asandır.
:::

## Gəlir və ya xərc hesabı əlavə edin

1. `Profit and Loss Statement` tərəfində `New Account` düyməsini basın.
2. Formanı doldurun və `Create` düyməsini basın.

| Xana | Nə edir |
|---|---|
| `Name` | Hesabın ekranda və hesabatlarda necə adlandığı |
| `Code` | Məcburi deyil. Kodlardan istifadə edirsinizsə, hesab siyahılarda «Kod - Adı» kimi göstərilir |
| `Group` | Hansı qrupda yerləşdiyi. Qrupu olmayan hesab `Uncategorized` altında göstərilir |
| `Cash Flow Statement` | Hərəkətlərin əməliyyat, investisiya və ya maliyyələşdirmə fəaliyyətinə aid edilməsi |
| `Autofill` → `Line description` | Bu hesab seçiləndə sətrə yazılan mətn |
| `Autofill` → `Tax Code` | Bu hesab seçiləndə sətrə qoyulan vergi kodu. Vergi kodunuz olduqdan sonra görünür |
| `Inactive` | Hesabı tarixçəsinə toxunmadan siyahılardan gizlədir |

::: tip Az sayda hesabla başlayın
Hesabı o zaman yaradın ki, onun yekununu hesabatda görmək istəyəsiniz. «Avtomobil xərcləri» faydalıdır. Hər avtomobil üçün ayrıca hesab isə nadir hallarda lazım olur: bunun üçün [layihələrdən və ya bölmələrdən](/accountants/divisions-and-projects/), yaxud fərdi xanadan istifadə edin.
:::

## Mənfəət və zərər tərəfində qruplar və yekunlar

Qruplar hesabları aralıq yekunu olan bir başlıq altında toplayır. Qrup yaradarkən onun `Income group`, `Expense group` və ya başqa bir qrupa aid `Subgroup of` olduğunu göstərirsiniz.

`New Total` qruplar arasına artan yekun sətri əlavə edir. Çoxpilləli hesabat belə alınır:

| Sətir | Növ |
|---|---|
| Satış | Gəlir qrupu |
| Satılmış malların maya dəyəri | Xərc qrupu |
| **Ümumi mənfəət** | Cəm |
| Əməliyyat xərcləri | Xərc qrupu |
| **Əməliyyat mənfəəti** | Cəm |
| Digər gəlirlər | Gəlir qrupu |
| Maliyyə xərcləri | Xərc qrupu |
| **Xalis Mənfəət (Zərər)** | Həmişə mövcud olan yekun cəm. Adını dəyişə bilərsiniz |

## Balans hesabı əlavə edin

`Balance Sheet` tərəfində `New Account` düyməsini basın. Xanalar eynidir. Öz balans hesablarınızdan Manager-də ayrıca funksiyası olmayan şeylər üçün istifadə edin, məsələn, kredit, qabaqcadan ödənilmiş xərclər, hesablanmış xərclər və ya ödənilmiş depozit.

«Qısamüddətli aktivlər» və «Uzunmüddətli aktivlər» kimi başlıqlar yaratmaq üçün `New Group` düyməsindən istifadə edin. Qruplar qrupların içində ola bilər.

Balans hesabı yaratmazdan əvvəl yoxlayın ki, Manager-də bunun üçün artıq funksiya yoxdur:

| Nə üçün | Adi hesab əvəzinə bundan istifadə edin |
|---|---|
| Bank hesabları, nağd pul, kredit kartları | `Bank and Cash Accounts` tabı |
| Alıcıların sizə borclu olduğu pul | `Customers` və `Sales Invoices` |
| Təchizatçılara borclu olduğunuz pul | `Suppliers` və `Purchase Invoices` |
| Avadanlıq və nəqliyyat vasitələri | `Fixed Assets` |
| Mal ehtiyatı | `Inventory Items` |
| Sahiblərin qoyduğu və götürdüyü vəsait | `Capital Accounts` |
| Eyni növdən çoxlu kredit və ya depozit | `Special Accounts` |
| İşçilərə ödənilməli əmək haqqı | `Employees` və `Payslips` |

Bunların hər biri qalığı hər bank hesabı, alıcı, aktiv və ya şəxs üzrə ayrıca saxlayır; adi hesab bunu bacarmır.

::: warning Özünüz «Debtor borcları» hesabı yaratmayın
Bu adla adi hesab yaratsanız, Manager satış fakturalarını alıcılara bağlaya, borcları müddətlərinə görə qruplaşdıra, avansı və ya artıq ödənişi fakturaya aid edə bilməz. Özünüz düzəltdiyiniz «Kreditor Borcları» hesabı üçün də belədir. Alıcı və ya təchizatçı əlavə edin, əsl hesab özü yaranacaq.
:::

## Manager-in sizin üçün əlavə etdiyi hesablar

Bir funksiyadan istifadə etməyə başlayanda onun üçün lazım olan hesablar planda görünür. Onların adını dəyişə, onlara kod verə və başqa qrupa köçürə bilərsiniz. Funksiya istifadə olunduğu müddətdə onları silə bilməzsiniz. Adı dəyişdirilmiş daxili hesab bu ekranda yeni adının yanında üstündən xətt çəkilmiş ilkin adını da göstərir, beləliklə, onun nə olduğunu həmişə bilirsiniz. Nümunələr:

| Hesab | Nə vaxt yaranır |
|---|---|
| `Retained earnings` | Həmişə |
| `Cash & cash equivalents` | Bank və ya kassa hesabı əlavə edəndə |
| `Accounts receivable` | Alıcı əlavə edəndə |
| `Accounts payable` | Təchizatçı əlavə edəndə |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Mal-material əlavə edəndə |
| `Tax payable` | Dərəcəsi olan vergi kodu əlavə edəndə |
| `Employee clearing account` | İşçi əlavə edəndə |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Əsas vəsait əlavə edəndə |
| `Capital Accounts` | Kapital hesabı əlavə edəndə |
| `Foreign exchange gains (losses)` | Xarici valyuta əlavə edəndə |

Tam siyahı [Daxili hesablar](/reference/built-in-accounts/) səhifəsindədir.

::: tip Daxili hesabları qabaqcadan düzün
Daxili hesab yalnız onun funksiyasında bir qeyd olanda yaranır. Onu işə başlamazdan əvvəl yerləşdirmək, adını dəyişmək və kodlaşdırmaq üçün indi bir qeyd əlavə edin: bank hesabı, alıcı, əsas vəsait. Hesab yaranacaq və onu yerinə qoya biləcəksiniz.
:::

## Sıraya düzün

Hesabları və qrupları yerdəyişmək üçün hər sətirdəki oxlardan istifadə edin. Buradakı ardıcıllıq `Summary` tabındakı və maliyyə hesabatlarındakı ardıcıllıqdır. Adətən aktivlər ən likviddən ən az likvidə doğru (bank, debitor borcları, mal-materiallar, əsas vəsaitlər), öhdəliklər isə ödəmə müddəti ən yaxın olandan ən uzaq olana doğru düzülür.

## Planı sonradan dəyişmək

- Hesabın **adını dəyişmək və ya onu köçürmək** istənilən vaxt təhlükəsizdir. Əvvəlki dövrlərin hesabatları yeni adı və yeri istifadə edir, çünki baş kitab hər dəfə yenidən hesablanır.
- İki hesabı **birləşdirmək**: birləşdirmə düyməsi yoxdur. Əməliyyatları bir hesabdan digərinə köçürmək üçün əməliyyatların olduğu tablarda `Batch Recode` funksiyasından və ya axtarıb yenidən kodlaşdırmadan istifadə edin, sonra boş qalan hesabı silin. Bax: [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/).
- Hesabı **silmək** yalnız ondan heç nə istifadə etmədikdə mümkündür. Əks halda onu `Inactive` kimi işarələyin.

## Hazır hesablar planları

Sıfırdan başlamaq istəmirsinizsə, yuxarı paneldəki `Extensions` bölümünə baxın. Orada hesablar planı qurucusu var, bəzi ölkə paketlərinə də hesablar planı daxildir. Bax: [Əlavələr](/customize/extensions/).
