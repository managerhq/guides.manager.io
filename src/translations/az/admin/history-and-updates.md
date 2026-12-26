---
title: "Əməliyyatların tarixi, yeniləmələr və texniki xidmət"
navTitle: "Tarixçə və yeniləmələr"
description: "Kimin nəyi və nə vaxt dəyişdiyinə baxın, Manager-i yenilənmiş saxlayın və versiya nömrələrini anlayın."
sourceHash: "0a3f02673854"
---
## Əməliyyatların tarixi

Manager təşkilatda edilən hər dəyişikliyi qeydə alır: yaradılan, dəyişdirilən və ya silinən hər qeydi.

Təşkilatı açın və yuxarı sağdakı `History` düyməsini klikləyin. Bunun üçün təşkilata tam girişiniz olmalıdır.

| Sütun | Nəyi göstərir |
|---|---|
| `Timestamp` | Nə vaxt |
| `User` | Kim. Masaüstü nəşrdə bir istifadəçi olur |
| `Description` | Hansı qeyd |
| `Action` | Yaradılıb, yenilənib və ya silinib |

İstifadəçiyə, qeydin növünə və ya əməliyyata görə süzgəcdən keçirin. Qeydin əvvəlki və sonrakı qiymətlərini görmək üçün sətirdəki `View` düyməsini klikləyin; köhnə qiymətlərin üstündən xətt çəkilmiş olur.

Yalnız bir qeydin tarixçəsini görmək üçün qeydi `View` düyməsi ilə açın və ekranın aşağısındakı kiçik `History` düyməsini klikləyin. O, axtarış aparmadan «bu faktura nə vaxt yaradılıb və o vaxtdan bəri onu kim dəyişib?» sualına cavab verir.

E-poçt göndərmək uçotunuzda dəyişiklik deyil, ona görə `History` siyahısına düşmür. Göndərilmiş e-poçtların öz siyahısı var: aşağıya baxın.

İstifadə halları:

- **Nəsə dəyişib və siz səbəbini bilmirsiniz.** Qeydi `History` siyahısında tapın və onu kimin dəyişdiyinə, əvvəl necə olduğuna baxın.
- **Nəsə silinib.** `History` onun içində nə olduğunu göstərir və siz onu yenidən daxil edə bilərsiniz.
- **Dəyişikliyi geri qaytarmaq lazımdır.** Tarixçə səhifəsinin aşağısındakı `Undo` düyməsi orada göstərilən dəyişiklikləri əvvəlki qiymətlərinə qaytarır. Bir əməliyyat bir neçə qeydi dəyişibsə, onlar birlikdə geri qaytarılır. Geri qaytarmanın özünü geri qaytarmaq olmur, ona görə əvvəlcə səhifədə sadalananları oxuyun.
- **Yoxlama.** Sahib və ya mühasib sonuncu baxışından bəri nələrin daxil edildiyini gözdən keçirə bilər.

::: warning Geri qaytarmazdan əvvəl
- `Undo` yalnız sonuncu dəyişikliklə məhdudlaşmır. Siyahıdakı istənilən yazını istənilən ardıcıllıqla geri qaytara bilərsiniz.
- O, yalnız qeyd həmin dəyişiklikdən sonra olduğu kimi qalıbsa işləyir. Qeyd sonradan yenə dəyişdirilibsə, heç nə baş vermir: əvvəlcə sonrakı dəyişikliyi geri qaytarın və ya qeydi əl ilə düzəldin.
- Geri qaytardığınız yazı `History` siyahısından silinir.
- Qeydlər bir-birinə istinad edir. Məsələn, əsas vəsaitin yaradılmasını geri qaytarmaq onun alındığı alış fakturasına təsir edir. Geri qaytardığınız qeyddən başqa qeydlər asılıdırsa, əvvəlcə [ehtiyat nüsxə](/admin/backup/) çıxarın.
:::

Əməliyyatların tarixi təşkilat faylının bir hissəsidir, ona görə ehtiyat nüsxələrlə birlikdə daşınır.

## E-poçtlar və qoşmalar

`History` düyməsinin yanında:

- `Emails` təşkilatdan göndərilmiş hər e-poçtu statusu ilə birlikdə sadalayır.
- `Attachments` hər hansı qeydə qoşulmuş hər faylı sadalayır; ən azı bir qoşma olanda görünür.

## Manager-in yenilənməsi

Manager fasiləsiz təkmilləşdirilir və yeni versiyalar tez-tez çıxır. Onların hamısı sizə lazım deyil. Buraxılışda istədiyiniz bir şey olanda və ya aktual qalmaq üçün bir-iki aydan bir yeniləyin.

### Versiya nömrələri

Versiya nömrəsi tarixdən və yığma nömrəsindən ibarətdir: `26.5.15.3605` 2026-cı il mayın 15-də buraxılmış versiyadır. Buraxılışların siyahısı, hər birində nəyin dəyişdiyi ilə birlikdə, [www.manager.io/releases](https://www.manager.io/releases/) ünvanındadır.

İşlətdiyiniz versiya hər ekranın aşağısında boz rəngdə göstərilir. Masaüstü nəşrdə o, həmçinin `Help` → `About` menyusundadır. Kömək istəyəndə onu qeyd edin.

### Masaüstü nəşr

1. Hər təşkilatın [ehtiyat nüsxəsini](/admin/backup/) çıxarın.
2. Cari versiyanı [www.manager.io/download](https://www.manager.io/download/) ünvanından yükləyin.
3. Onu köhnəsinin üstündən quraşdırın. Əvvəlcədən heç nəyi silməyin. macOS-da yeni Manager-i Applications qovluğuna sürükləyin və köhnə surəti əvəz etməsinə icazə verin.

Quraşdırma məlumatlarınıza toxunmur. Hər təşkilat ilk dəfə açılanda avtomatik olaraq yeni versiyaya uyğunlaşdırılır.

### Server nəşri

Bax: [Server nəşri](/admin/server-edition/).

### Bulud nəşri

Həmişə ən son versiya ilə işləyir. Heç nə etmək lazım deyil.

::: warning Geri qayıtmaq olmur
Təşkilatı daha yeni versiya bir dəfə açdıqdan sonra köhnə versiya onu açmayacaq. Bu, iki kompüter iştirak edəndə vacibdir: mühasibiniz proqramı yeniləyib təşkilatınızı geri göndərirsə, onu idxal edə bilmək üçün siz də yeniləməlisiniz. Bulud nəşri həmişə ən son versiyadadır, ona görə buluddan götürülmüş ehtiyat nüsxəni idxal etməzdən əvvəl masaüstü nəşrinizi yeniləyin.

Nə vaxtsa köhnə versiyaya qayıtmalı olsanız, yeganə yol yeniləmədən əvvəl yaradılmış ehtiyat nüsxəni bərpa etməkdir.
:::

## Dil və görünüş

- Yuxarı paneldəki dil dəyişdiricisi Manager ekranlarının dilini sizin üçün dəyişir. O, məlumatlarınızı və öz sözlərinizlə yazıb çap etdiklərinizi dəyişmir. Manager təxminən yetmiş dildə mövcuddur.
- Qaranlıq rejim dəyişdiricisi onun yanındadır.

### Dil dəyişəndə nə tərcümə olunur, nə olunmur

Manager öz sözlərini tərcümə edir: tab adlarını, xana başlıqlarını, düymələri, hesabat başlıqlarını və daxili hesabların adlarını. Sizin yazdığınız heç nəyi tərcümə etmir: yaratdığınız hesabları və qrupları, mal-material adlarını, təsvirləri, fərdi xana adlarını, altyazıları.

Çap olunan sənədlərdəki daxili başlıqlar həmin an işlədiyiniz dildə olur. Bir alıcı üçün fransız dilində faktura hazırlamaq üçün fransız dilinə keçin, fakturanı açıb çap edin və ya e-poçtla göndərin, sonra əvvəlki dilə qayıdın.

İki dildə işləyirsinizsə:

- Öz hesablarınıza hər iki dildə ad verin, məsələn «Donaciones | Donations». Daxili hesablar sizin üçün tərcümə olunur.
- Təsvirləri, ödəniş şərtlərini və altyazıları sənədi oxuyacaq şəxsin dilində yazın.
- Hər hansı sənədi göndərməzdən əvvəl dillər arasında keçid edib sənədlərinizə hər dildə baxın.

Ərəb, divehi, ivrit, kürd, puştu, fars və ya urdu dilində bütün ekran və sənədləriniz sağdan sola yazılır.

## Disk yerinin boşaldılması

`Businesses` ekranında hər təşkilatın yanında onun faylının ölçüsü göstərilir. Ölçünü klikləsəniz, `Vacuum` funksiyasına keçərsiniz; o, faylı yenidən qurur və silinmiş qeydlərdən qalan yeri boşaldır. Buna nadir hallarda ehtiyac olur.

## Qadağa tarixi

Bağlanmış dövrlərin dəyişdirilməsinin qarşısını almaq üçün bax: [Qadağa tarixi](/accountants/lock-date/).
