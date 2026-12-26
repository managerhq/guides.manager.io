---
title: "API və giriş tokenləri"
navTitle: "API"
description: "Başqa proqramlara Manager məlumatlarınızı oxumağa və yazmağa imkan verin. API nə edə bilir, giriş tokeni necə alınır və arayış sənədləri haradadır."
sourceHash: "c3dd9efe36f1"
---
Manager-in proqramlaşdırma interfeysi, yəni API-si var. O, başqa proqramlara məlumatlarınızla işləməyə imkan verir: onlayn mağaza fakturalar yaradır, skript əməliyyatları idxal edir, hesabat aləti qalıqları oxuyur.

API sizə yalnız o halda lazımdır ki, özünüz və ya sizin üçün işləyən proqramçı Manager-i başqa bir sistemə qoşur. O, ən çox server və bulud nəşrlərində faydalıdır, çünki başqa proqramlar bu nəşrlərə şəbəkə üzərindən qoşula bilir.

## API nə edə bilir

Formaların edə bildiyi demək olar ki, hər şeyi:

- Siyahıları və ayrı-ayrı qeydləri **oxumaq**: alıcılar, fakturalar, mədaxillər, mal-materiallar, sazlamalar.
- Onları **yaratmaq, yeniləmək və silmək**.
- **Hesabatları** və görünüşləri **oxumaq**.
- **Qoşmaları yükləmək.**

API ekranlarla eyni qaydalara tabedir. O, qadağa tarixinə və istifadəçi hüquqlarına əməl edir; ekranda qəbul olunmayan qeyd API vasitəsilə də qəbul olunmur.

## Giriş tokenləri

Proqram özünü giriş tokeni ilə tanıdır. Bu, istifadəçi adı ilə şifrəni əvəz edən gizli açardır.

1. Təşkilatı açın və `Settings` → `Access Tokens` bölməsinə keçin.
2. `New Access Token` düyməsini klikləyin və tokenə onun nə üçün olduğunu bildirən ad verin, məsələn «Veb mağaza».
3. Tokeni açın. Ekranda sorğuların göndəriləcəyi ünvan və gizli açar göstərilir. Gizli açar yalnız bir dəfə göstərilir: onu dərhal kopyalayın və etibarlı yerdə saxlayın.

Hər proqrama öz tokenini verin ki, birini ləğv edəndə o birilərinə toxunmayasınız. Girişi ləğv etmək üçün tokeni silin.

::: warning Tokenə şifrə kimi yanaşın
Gizli açarı əldə edən hər kəs uçot məlumatlarınızı oxuya və dəyişə bilər. Onu e-poçtla göndərməyin, veb səhifəyə yerləşdirməyin və kod repozitoriyasına əlavə etməyin.
:::

## Arayış sənədləri

`Access Tokens` ekranındakı `API` düyməsi sizin öz quraşdırmanız üçün arayış sənədlərini açır. Orada hər bir əməliyyat və hər qeydin xanaları, proqramçı alətlərinin əksəriyyətinin oxuya bildiyi OpenAPI formatında sadalanır.

Spesifikasiyalar [www.manager.io](https://www.manager.io/extend/) saytında da dərc olunub.

## Sorğular necə görünür

Sorğular JSON göndərən və qəbul edən adi HTTPS sorğularıdır. Giriş tokeninin gizli açarı hər sorğu ilə birlikdə `X-API-KEY` başlığında göndərilir. Qeydlər açarla tanınır; başqa qeydlərə istinad edən xanalarda, məsələn fakturadakı alıcı xanasında, həmin qeydin açarı saxlanılır.

Ümumi şəkildə:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Öz versiyanızdakı dəqiq yollar və xana adları üçün arayış sənədlərindən istifadə edin: onlar proqramın özündən yaradılır və həmişə aktualdır.

Sorğuları serverin qəbul edə bildiyindən tez-tez göndərsəniz, o, 429 statusu ilə cavab verir və bir saniyədən sonra yenidən cəhd etməyinizi xahiş edir.

## Proqramçılar üçün məsləhətlər

- **Surət üzərində işləyin.** Ehtiyat nüsxəni ikinci təşkilat kimi idxal edin və proqramı hazırlayarkən onu həmin təşkilata yönəldin.
- **Əvvəlcə həqiqi bir qeydə baxın.** Ekranda bir qeyd yaradın, onu API vasitəsilə oxuyun və nəticəni göndərəcəyiniz məlumat üçün şablon kimi götürün.
- **Adlar və kodlar.** Alıcıları, mal-materialları və hesabları axtarıb tapmaq üçün özünüzə məxsus sabit identifikator lazımdırsa, onların `Code` xanasını doldurun.
- **Baş kitaba yazılış göndərməyin.** Sənədlər yaradın: satış fakturası, mədaxil. Manager mühasibat yazılışlarını onlardan özü çıxarır, eynilə əl ilə daxil edilən sənədlərdə olduğu kimi. Bax: [Hər əməliyyatın yaratdığı yazılışlar](/reference/postings/).
- **Kodsuz kütləvi idxal.** İş birdəfəlik idxaldan ibarətdirsə, elektron cədvəldən `Batch Create` kifayət edə bilər: bax [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/).

## Əlavələr eyni API-dən istifadə edir

[Əlavə](/customize/extensions/) Manager-in içində göstərilən və bu API-yə sistemə daxil olmuş istifadəçinin adından müraciət edən veb səhifədir. İstədiyiniz başqa sistemlə əlaqə deyil, Manager-dən istifadə edən insanlar üçün alətdirsə, əlavə yazın.

## Bu təlimatlar süni intellekt agentləri üçün də əlçatandır

Bu saytdakı hər təlimat sadə Markdown şəklində də dərc olunur: mündəricat [/llms.txt](/llms.txt) ünvanında, bütün təlimatlar bir faylda isə [/llms-full.txt](/llms-full.txt) ünvanındadır. Sizə Manager ilə işləməkdə kömək edən və ya inteqrasiya yazan süni intellekt köməkçisi onları oxuya bilər.
