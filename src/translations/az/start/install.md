---
title: "Manager-i quraşdırın və təşkilat yaradın"
navTitle: "Quraşdırma və təşkilatın yaradılması"
description: "Masaüstü nəşri endirin, quraşdırın, ilk təşkilatınızı yaradın və onun məlumatlarını daxil edin."
sourceHash: "33e4dbfb909d"
---
Bu təlimatda pulsuz masaüstü nəşrdən istifadə olunur. Bulud və ya server nəşrindən istifadə edirsinizsə, birbaşa [Təşkilat yaradın](#create-a-business) bölümünə keçin: oradan sonra hər şey eynidir.

## Endirin və quraşdırın

1. [www.manager.io/download](https://www.manager.io/download/) səhifəsinə keçin.
2. Kompüterinizə uyğun faylı endirin və açın.

| Sistem | Tələb | Fayl |
|---|---|---|
| Windows | Windows 10 (64 bit) və ya daha yeni | `Manager-x64.appx` |
| macOS | macOS 12 və ya daha yeni | Apple Silicon üçün `Manager-arm64.dmg`, Intel üçün `Manager-x64.dmg` |
| Linux | Ubuntu 20.04, Fedora 38 və ya daha yeni (64 bit) | `Manager-x86_64.AppImage` |

Proqramdan istifadə üçün nə hesab, nə lisenziya açarı, nə də internet bağlantısı lazımdır.

## Təşkilat yaradın

Manager açılanda `Businesses` ekranını görürsünüz. Burada Manager-də saxladığınız bütün təşkilatların siyahısı olur. İlk dəfə siyahı boşdur.

1. `Add Business` düyməsini, sonra `Create New Business` düyməsini basın.
2. `Business Name` xanasına adı yazın.
3. `Create New Business` düyməsini basın.

Manager yeni təşkilatı açır. Sol tərəfdə yuxarıdan aşağı dörd tab var: `Summary`, `Journal Entries`, `Reports` və `Settings`.

::: tip Bir təşkilat, yoxsa bir neçə?
Manager-də «təşkilat» bir ayrıca uçot dəsti deməkdir. İki ayrı hüquqi şəxs idarə edirsinizsə, iki təşkilat yaradın. Bir neçə filialı və ya fəaliyyət sahəsi olan bir hüquqi şəxs idarə edirsinizsə, bir təşkilat yaradın və [bölmələrdən](/accountants/divisions-and-projects/) istifadə edin.
:::

## Təşkilatınızın məlumatlarını daxil edin

1. `Settings` tabına keçin.
2. `Business Details` üzərinə klikləyin.
3. Adı və ünvanı daxil edin. Onlar fakturalarınızın və digər sənədlərinizin yuxarısında çap olunur.
4. Loqo əlavə etmək üçün `Image` xanasından istifadə edin.
5. `Update` düyməsini basın.

`Address` tək bir xanadır və necə yazmısınızsa, elə də çap olunur. Alıcıların sizdən bilməli olduğu hər şeyi ora yazın: poçt ünvanı, telefon nömrəsi, e-poçt ünvanı. Vergi və ya dövlət qeydiyyat nömrəsini də ora yaza, yaxud `Business Details` formasına yerləşdirilmiş [fərdi xanaya](/customize/custom-fields/) daxil edə bilərsiniz.

::: note İki ad
Təşkilatın iki adı var. Onu yaradarkən yazdığınız ad faylın adıdır və `Businesses` ekranında göstərilir. `Business Details` altındakı `Business Name` isə fakturalarda və hesabatlarda çap olunan addır. Onlar fərqli ola bilər: siyahıda qısa ad, sənədlərdə tam rəsmi ad. `Business Name` xanasını boş saxlasanız, sənədlərdə birinci ad göstərilir.
:::

## Valyutanı və formatları təyin edin

Yenə `Settings` tabında:

- `Currencies` → `Base Currency`: kodu (məsələn, USD), adı və simvolu daxil edin. Əsas valyuta hesabatlarınızın tərtib olunduğu valyutadır. Onu əməliyyat daxil etməzdən əvvəl təyin edin.
- `Date & Number Format`: tarixlərin, vaxtın və rəqəmlərin necə göstəriləcəyini, tarix seçdiyiniz təqvimdə həftənin hansı gündən başlayacağını seçin. Bu formatlar yalnız bu təşkilata aiddir. Başqa təşkilat başqa formatlardan istifadə edə bilər.

Birdən çox valyuta ilə işləyirsinizsə, sonra [Çoxvalyutalı uçot necə işləyir](/currencies/how-it-works/) təlimatını oxuyun. Hələlik buna ehtiyac yoxdur.

## Məlumatlarınız işlədikcə yadda saxlanılır

Bütövlükdə təşkilat üçün «Yadda saxla» düyməsi yoxdur. Formada hər dəfə `Create` və ya `Update` düyməsini basanda dəyişiklik diskə yazılır.

Hər təşkilat bir fayldır; faylın adı təşkilatın adı ilə eynidir, uzantısı isə `.manager`-dir. Masaüstü nəşrdə bu fayllar Sənədlər qovluğunuzun içindəki `Manager.io` adlı qovluqda saxlanılır. Onları qorumaq üçün ehtiyat nüsxələr çıxarın: bax [Ehtiyat nüsxə və bərpa](/admin/backup/).

## Növbəti addımlar

- [Proqramla tanışlıq](/start/tour/)
- [Tablarınızı seçin](/start/tabs/)
- [İlk əməliyyatlarınız](/start/first-transactions/)
- [Test təşkilatında məşq edin](/start/practice-business/)
