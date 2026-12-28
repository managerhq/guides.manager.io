---
title: "API və giriş tokenləri"
navTitle: "API"
description: "Başqa proqramlara Manager məlumatlarınızı oxumağa və yazmağa imkan verin. API nə edə bilir, proqram sistemə necə daxil olur və arayış sənədləri haradadır."
sourceHash: "71ce3c43e84a"
---
Manager-in proqramlaşdırma interfeysi, yəni API-si var. O, başqa proqramlara məlumatlarınızla işləməyə imkan verir: onlayn mağaza fakturalar yaradır, skript əməliyyatları idxal edir, hesabat aləti qalıqları oxuyur.

API sizə yalnız o halda lazımdır ki, özünüz və ya sizin üçün işləyən proqramçı Manager-i başqa bir sistemə qoşur. O, ən çox server və bulud nəşrlərində faydalıdır, çünki başqa proqramlar bu nəşrlərə şəbəkə üzərindən qoşula bilir.

## API nə edə bilir

Formaların edə bildiyi demək olar ki, hər şeyi:

- Siyahıları və ayrı-ayrı qeydləri **oxumaq**: alıcılar, fakturalar, mədaxillər, mal-materiallar, sazlamalar.
- Onları **yaratmaq, yeniləmək və silmək**.
- **Hesabatları** və görünüşləri **oxumaq**.
- **Qoşmaları yükləmək.**

İstifadəçi kimi sistemə daxil olmuş proqram həmin istifadəçiyə icazə verilən hər şeyi edə bilər: ekranda mədaxilləri silə bilməyən istifadəçi onları API vasitəsilə də silə bilməz.

Qadağa tarixi isə fərqlidir. Onu API yox, ekrandakı formalar yoxlayır, ona görə də proqram qadağa qoyulmuş dövrə yenə də yaza bilər. Bu sizin üçün vacibdirsə, həmin yoxlamanı öz proqramınıza əlavə edin.

## Sorğular necə görünür

Sorğular JSON göndərən və qəbul edən adi HTTPS sorğularıdır. Qeydlər açarla tanınır; başqa qeydlərə istinad edən xanalarda, məsələn fakturadakı alıcı xanasında, həmin qeydin açarı saxlanılır.

Ümumi şəkildə:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Sistemə giriş.** Server və bulud nəşrlərində hər sorğu ilə birlikdə HTTP Basic autentifikasiyasından istifadə edərək Manager istifadəçisinin istifadəçi adını və şifrəsini göndərin. Proqram üçün ayrıca istifadəçi yaradın və ona yalnız lazım olan girişi verin. Masaüstü nəşrdə istifadəçilər yoxdur və sistemə giriş tələb olunmur.
- **Təşkilatın seçilməsi.** Təşkilatın adını ``business`` sorğu parametrində və ya ``Manager-Business`` başlığında göstərin. ``GET /api4/businesses`` təşkilatları sadalayır və təşkilat adı tələb etmir.

Sorğuları serverin qəbul edə bildiyindən tez-tez göndərsəniz, o, 429 statusu ilə cavab verir və bir saniyədən sonra yenidən cəhd etməyinizi xahiş edir.

## Arayış sənədləri

Hər əməliyyatın öz spesifikasiyası var. Orada hər qeydin xanaları, proqramçı alətlərinin əksəriyyətinin oxuya bildiyi OpenAPI formatında sadalanır. Spesifikasiyalar [www.manager.io](https://www.manager.io/extend/) saytında dərc olunub.

Öz quraşdırmanız da işlətdiyiniz versiya üçün eyni spesifikasiyaları ``/openapi/<operation>.json`` ünvanında təqdim edir. Dəqiq yollar və xana adları üçün onlardan istifadə edin: onlar proqramın özündən yaradılır və həmişə aktualdır.

## Giriş tokenləri

Giriş tokeni proqramın sistemə daxil olmasının köhnə üsuludur: bir təşkilata aid olan və istifadəçi adı ilə şifrəni əvəz edən gizli açardır. ``/api4`` ünvanındakı hazırkı API giriş tokenlərini qəbul etmir. Yeni işlər üçün istifadəçi adı və şifrədən istifadə edin.

Artıq tokendən istifadə edən proqramınız varsa:

1. Təşkilatı açın və `Settings` → `Access Tokens` bölməsinə keçin.
2. `New Access Token` düyməsini klikləyin və tokenə onun nə üçün olduğunu bildirən ad verin, məsələn «Veb mağaza».
3. Tokeni açın. Ekranda sorğuların göndəriləcəyi ünvan və gizli açar göstərilir. Gizli açar yalnız bir dəfə göstərilir: onu dərhal kopyalayın və etibarlı yerdə saxlayın.

Hər proqrama öz tokenini verin ki, birini ləğv edəndə o birilərinə toxunmayasınız. Girişi ləğv etmək üçün tokeni silin.

::: warning Tokenə şifrə kimi yanaşın
Gizli açarı əldə edən hər kəs uçot məlumatlarınızı oxuya və dəyişə bilər. Onu e-poçtla göndərməyin, veb səhifəyə yerləşdirməyin və kod repozitoriyasına əlavə etməyin. Proqram üçün yaratdığınız istifadəçinin şifrəsinə də eyni qayda aiddir.
:::

## Proqramçılar üçün məsləhətlər

- **Surət üzərində işləyin.** Ehtiyat nüsxəni ikinci təşkilat kimi idxal edin və proqramı hazırlayarkən onu həmin təşkilata yönəldin.
- **Əvvəlcə həqiqi bir qeydə baxın.** Ekranda bir qeyd yaradın, onu API vasitəsilə oxuyun və nəticəni göndərəcəyiniz məlumat üçün şablon kimi götürün.
- **Adlar və kodlar.** Alıcıları, mal-materialları və hesabları axtarıb tapmaq üçün özünüzə məxsus sabit identifikator lazımdırsa, onların `Code` xanasını doldurun.
- **Baş kitaba yazılış göndərməyin.** Sənədlər yaradın: satış fakturası, mədaxil. Manager mühasibat yazılışlarını onlardan özü çıxarır, eynilə əl ilə daxil edilən sənədlərdə olduğu kimi. Bax: [Hər əməliyyatın yaratdığı yazılışlar](/reference/postings/).
- **Kodsuz kütləvi idxal.** İş birdəfəlik idxaldan ibarətdirsə, elektron cədvəldən `Batch Create` kifayət edə bilər: bax [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/).

## Əlavələr eyni API-dən istifadə edir

[Əlavə](/customize/extensions/) Manager-in içində göstərilən və ``/api4`` API-sinə sistemə daxil olmuş istifadəçinin adından müraciət edən veb səhifədir. İstədiyiniz başqa sistemlə əlaqə deyil, Manager-dən istifadə edən insanlar üçün alətdirsə, əlavə yazın.

## Bu təlimatlar süni intellekt agentləri üçün də əlçatandır

Bu saytdakı hər təlimat sadə Markdown şəklində də dərc olunur: mündəricat [/llms.txt](/llms.txt) ünvanında, bütün təlimatlar bir faylda isə [/llms-full.txt](/llms-full.txt) ünvanındadır. Sizə Manager ilə işləməkdə kömək edən və ya inteqrasiya yazan süni intellekt köməkçisi onları oxuya bilər.
