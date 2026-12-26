---
title: "Özəl hesablar"
description: "Borclar, depozitlər, saxlanılan təminat məbləğləri və çoxlu ayrı qalıq tələb edən hər şey üçün çevik bir yer."
sourceHash: "d98f10bb54f2"
---
Bəzən sizə eyni növdən, hər birinin öz qalığı olan çoxlu hesab lazım olur; bunlar nə alıcı, nə təchizatçı, nə işçi, nə də bank hesabıdır. Hər biri üçün hesablar planında ayrıca hesab yaratmaq mühasibat balansınızı dolaşdırardı. Özəl hesablar bu məsələni həll edir.

Özəl hesab alıcı və ya təchizatçı kimi işləyir: onun öz qalığı var və bir növdən olan bütün özəl hesablar mühasibat balansında bir sətirdə cəmlənir.

## Nəyə yarayır

| İstifadə | Hər özəl hesab nədir | Nəzarət hesabı harada olur |
|---|---|---|
| Götürdüyünüz borclar | Bir borc | Öhdəliklər |
| Verdiyiniz borclar | Bir borcalan | Aktivlər |
| Alıcılardan və ya kirayəçilərdən aldığınız təminat depozitləri | Bir alıcı və ya kirayəçi | Öhdəliklər |
| Ödədiyiniz depozitlər | Bir mülk sahibi və ya təchizatçı | Aktivlər |
| Müqavilələr üzrə saxlanılan təminat məbləğləri | Bir müqavilə | Aktivlər və ya öhdəliklər |
| Müştərilər üçün etibarlı idarəetmədə saxlanılan pul | Bir müştəri | Öhdəliklər |
| Direktorların və ya səhmdarların borc hesabları | Bir şəxs | Öhdəliklər və ya aktivlər |
| Hədiyyə kartları və mağaza krediti | Bir kart və ya alıcı | Öhdəliklər |

Özəl hesablar yalnız balans hesablarıdır. Onlardan gəlir və ya xərc üçün istifadə etmək olmaz.

## Qurulma

1. `Customize` vasitəsilə `Special Accounts` tabını aktivləşdirin.
2. Onların mühasibat balansında harada yerləşəcəyini müəyyən edin. Susmaya görə hər özəl hesab aktivlərdəki `Special Accounts` adlı bir sətirdə cəmlənir. Öhdəliklər üçün və ya müxtəlif növləri ayırmaq üçün fərdi nəzarət hesabları yaradın (Manager nəzarət hesabını «Müxabirləşmə üçün Xüsusi Hesab» adlandırır): `Settings` → `Control Accounts`, özəl hesablar üçün, `New Control Account`, «Ödəniləcək borclar» kimi bir ad və düzgün balans qrupu ilə. Bax: [Nəzarət hesabları](/accountants/control-accounts/).
3. `New Special Account` düyməsini klikləyin.

| Xana | Nə daxil edilir |
|---|---|
| `Name` | Məsələn «Avadanlıq krediti, Birinci Bank» |
| `Code` | Məcburi deyil |
| `Currency` | Qalıq xarici valyutada aparılırsa |
| `Tax Code` | Hesab üzrə əməliyyatlar üçün susmaya görə vergi kodu, əgər varsa |
| `Division` | Bölmələrdən istifadə edirsinizsə |
| `Control account` | Hesabın cəmləndiyi nəzarət hesabı |

## İstifadəsi

İstənilən mədaxil, ödəmə, faktura və ya jurnal yazılışı (Manager-də «Birbaşa Müxabirləşmə») sətrində nəzarət hesabını (məsələn «Ödəniləcək borclar»), sonra özəl hesabı seçin.

::: example Borc
1. Öhdəliklərdə «Ödəniləcək borclar» nəzarət hesabı. Onun içində «Avadanlıq krediti, Birinci Bank» özəl hesabı.
2. Borc vəsaiti daxil olur: «Ödəniləcək borclar» → «Avadanlıq krediti, Birinci Bank» hesabına 30,000 mədaxil.
3. Hər ay 900 qaytarırsınız, bunun 200-ü faizdir: iki sətirli ödəmə, 700 özəl hesaba və 200 «Faiz xərcləri» hesabına.

`Special Accounts` tabı hələ qalan borcu göstərir.
:::

::: example Alıcının təminat depoziti
1. Öhdəliklərdə «Alıcılardan alınmış depozitlər» nəzarət hesabı. Hər alıcı üçün bir özəl hesab.
2. Depozit alınıb: özəl hesaba mədaxil.
3. Depozit qaytarılıb: özəl hesaba ödəmə.
:::

::: example Etibarlı idarəetmədə saxlanılan pul
Əmlak idarəçisi baxdığı binaların sahibləri üçün icarə haqqı yığır. O, öhdəliklərdə «Etibarlı idarəetmə vəsaitləri üzrə borclar» nəzarət hesabı və hər əmlak üçün bir özəl hesab yaradır. Alınan icarə haqqı əmlakın özəl hesabına yazılır. Sahibə ötürülən və ya əmlaka xərclənən pul həmin hesabdan çıxır. O, neçə əmlak idarə etsə də, mühasibat balansı bir sətir göstərir, `Special Accounts` tabı isə hər biri üçün nə qədər saxlanıldığını göstərir.
:::

::: example Mağaza krediti
1. Öhdəliklərdə «Mağaza krediti» nəzarət hesabı. Hər hədiyyə kartı və ya alıcı üçün bir özəl hesab.
2. Hədiyyə kartı 400-ə satılır: özəl hesaba mədaxil.
3. Alıcı 500-lük bir şey alır və kartdan istifadə edir: iki sətirli mədaxil, 500 satış hesabınıza və −400 özəl hesaba. Qalan 100-ü alıcı ödəyir.

Özəl hesab yenidən sıfırdadır, ona görə də eyni kreditdən iki dəfə istifadə etmək olmaz. Alıcı kartı unutsa belə, onun qalığına `Special Accounts` tabında baxa bilərsiniz.
:::

Özəl hesabla iş bitəndə, məsələn borc tam qaytarılanda, onu redaktə edin və `Inactive` xanasını işarələyin. Əməliyyatlar ona istinad etdiyi müddətdə onu silmək olmaz.

## Özəl hesab, yoxsa başqa bir şey?

| Sizə nə lazımdır | Nədən istifadə edilir |
|---|---|
| Bir-iki borc | Hesablar planında adi öhdəlik hesabı kifayətdir |
| Eyni növdən çoxlu qalıq | Özəl hesablar |
| Hər sahib üzrə qalıq | [Kapital hesabları](/assets/capital-accounts/) |
| Mal və xidmətlər üzrə hər alıcının qalığı | [Alıcılar](/sales/customers/) |
| Alıcının faktura hesabına avans ödəməsi | Alıcının öz hesabı: bax [Ödənişin alınması](/sales/getting-paid/) |
