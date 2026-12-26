---
title: "Mövzular və altyazılar"
description: "Fakturaların və digər sənədlərin görünüşünü dəyişin, aşağı hissəyə bank rekvizitləri və şərtlər kimi mətn əlavə edin."
sourceHash: "6bffc3093548"
---
Çap olunmuş sənədin görünüşünü üç şey müəyyən edir:

| Nə | Nəyi müəyyən edir | Zəhmət |
|---|---|---|
| Təşkilat haqqında məlumatlar | Yuxarıdakı adınız, ünvanınız və loqonuz | Bir dəqiqə |
| Altyazılar | Aşağıdakı mətn: ödəniş rekvizitləri, şərtlər, qeydlər | Bir neçə dəqiqə |
| Mövzular | Bütün tərtibat | Daha çox. HTML biliyi və ya kömək lazımdır |

Əksər təşkilatlara yalnız ilk ikisi lazımdır.

## Təşkilat haqqında məlumatlar

`Settings` → `Business Details`. Adınızı və ünvanınızı daxil edin, `Image` xanasına loqonuzu əlavə edin. Onlar hər sənəddə görünür.

## Altyazılar

Altyazı sənədin aşağısında çap olunan mətn blokudur. Tipik altyazılar:

- Ödəniş üçün bank hesabının rekvizitləri
- Ödəniş şərtləri və gecikmə cərimələri qaydası
- Təşəkkür qeydi
- Ölkənizin fakturalarda tələb etdiyi hüquqi mətn

### Altyazı yaratmaq

1. `Settings` → `Footers` bölməsinə keçin.
2. Sənəd növünü seçin: satış fakturaları, satış təklifləri, alış sifarişləri, əmək haqqı vərəqələri və s. Hər növün öz siyahısı var.
3. `New Footer` düyməsini klikləyin.
4. Özünüz üçün `Name` xanasında ad yazın və `Content` xanasını doldurun.

`Content` sadə mətn və ya HTML ola bilər. Formada daxil edə biləcəyiniz birləşdirmə teqləri sadalanır: bunlar sənəd çap olunanda sənəddəki dəyərlərlə əvəz olunan yertutanlardır.

Sadə mətndə sətir keçidləri saxlanılır. HTML isə görünüşü idarə etməyə imkan verir:

| İstədiyiniz | Məzmun |
|---|---|
| Kiçik boz şriftlə şərtlər | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| İmza üçün boş çərçivə | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Bank rekvizitləri və şərtlər kimi hər sənəddə eyni olan mətn üçün altyazıdan istifadə edin. Sənəddən sənədə dəyişən məlumat üçün [fərdi xanadan](/customize/custom-fields/) istifadə edin. Formatlaşdırılmış mətni təsvirə və ya mətn tipli fərdi xanaya deyil, altyazıya yazın: təsvir və xana yazıldığı kimi çap olunur, ona görə oradakı HTML kod kimi görünür.

### Altyazıdan istifadə etmək

Sənəddə onu `Footers` xanasında seçin. Birdən çox altyazı seçə bilərsiniz: onlar ardıcıl çap olunur.


Altyazının həmin növdən olan hər yeni sənəddə olması üçün onu tabdakı `Form Defaults` vasitəsilə təyin edin: `Sales Invoices` tabını açın, `Form Defaults` düyməsini klikləyin, altyazını seçin və `Update` düyməsini klikləyin.

### Altyazılarda şəkillər

İmza və ya ödəniş üçün QR kod kimi şəkil əlavə etmək üçün o, altyazının HTML koduna Base64 formatında `<img>` teqi kimi yerləşdirilməlidir.

## Başlıqlar

Hər sənəd növündə `Custom title` işarə qutusu var. Standart başlığı əvəz etmək üçün onu işarələyin: «Faktura» əvəzinə «Vergi hesab-fakturası», təklif üçün «Proforma».

## Mövzular

Mövzu sənədlərin standart tərtibatını sizin öz dizaynınızla əvəz edir.

### Hazır mövzu əldə etmək

Yuxarı paneldə `Extensions` bölməsini açın və mövzular əlavəsini tapın. O, heç nə yazmadan quraşdıra biləcəyiniz dizaynlar təklif edir. Bax [Əlavələr](/customize/extensions/).

### Öz mövzunuzu yaratmaq

1. `Settings` → `Themes` bölməsinə keçin və `New Theme` düyməsini klikləyin.
2. `Name` xanasında ona ad verin.
3. `Template` xanasında dizayn saxlanılır. Yeni mövzu işlək bir karkasla başlayır.

Mövzu öz üslubları və skripti olan tam bir HTML səhifəsidir. Sənəd göstəriləndə səhifə sənədin məlumatlarını yükləyir və onları yerləşdirir. Karkasdakı şərhlər məlumatları təsvir edir və karkası istədiyiniz dizaynın təsviri ilə birlikdə süni intellekt köməkçisinə verməyi təklif edir; bu, HTML öyrənmədən mövzu əldə etməyin praktik yoludur.

Köhnə versiyalarda Liquid şablon dilində yazılmış mövzular (onları `{{ business.name }}` kimi teqlərdən tanımaq olar) hələ də işləyir, lakin yeni mövzular cari formatdan istifadə etməlidir.

### Mövzunu tətbiq etmək

- Bir sənəddə: `Custom theme` seçimini işarələyin və mövzunu seçin.
- Bir növdən olan hər yeni sənəddə: onu həmin tabdakı `Form Defaults` vasitəsilə təyin edin.

Mövzunun öz önbaxışı yoxdur. Həmin mövzudan istifadə edən bir sənədi brauzerin ikinci tabında açıq saxlayın və hər dəyişiklikdən sonra onu yeniləyin.

## Sənəddə nə görünür

Çap olunmuş sənəddəki bir çox şey mövzu ilə deyil, sənədin özündəki işarə qutuları ilə idarə olunur:

| İşarə qutusu | Təsiri |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Həmin sütunları göstərir |
| `Show tax amount column` | Hər sətir üzrə vergini göstərir |
| `Show item images` | Hər sətirdə mal-materialın şəklini göstərir |
| `Hide` → `Due date`, `Balance due` | Onları sənəddən çıxarır |
| `Total amount in base currency` | Xarici valyutada olan fakturalara öz valyutanızda yekun əlavə edir |
| `Hide item name on printed documents` (mal-materialın özündə) | Yalnız mal-materialın kodunu çap edir |

Həmişə istədiklərinizi `Form Defaults` vasitəsilə təyin edin.

Tarix və ədəd formatları `Settings` → `Date & Number Format` bölməsindən götürülür.
