---
title: "Server nəşri"
description: "Manager-i öz kompüterinizdə işə salın ki, bütün komandanız ondan brauzer vasitəsilə istifadə edə bilsin. Quraşdırma, parametrlər və qulluq."
sourceHash: "6dc7d03bb100"
---
Server nəşri Manager-in sizin nəzarətinizdə olan kompüterdə işləyən özəl veb sayt şəklidir. Komandanızdakı hər kəs onu veb brauzerdə açır və eyni təşkilatlarda eyni vaxtda işləyir.

Serveri özünüz saxlamaq istəmirsinizsə, [bulud nəşri](https://www.manager.cloud) eyni şeydir, sadəcə sizin üçün hazır şəkildə yerləşdirilib.

## Sizə nə lazımdır

- İnsanlara giriş lazım olduğu müddətdə işlək qalan kompüter: Windows, macOS və ya Linux.
- Hər şəxsin cihazında veb brauzer.

Verilənlər bazası və ya başqa proqram təminatı tələb olunmur.

## Quraşdırın və işə salın

1. Sisteminiz üçün server nəşrini [www.manager.io](https://www.manager.io/server-edition/) saytından yükləyin və arxivdən çıxarın.
2. Onu işə salın:
   - Windows: `ManagerServer.exe` faylını iki dəfə klikləyin.
   - macOS və ya Linux: terminalda `./ManagerServer` əmrini icra edin.
3. Pəncərə serverin işlədiyini göstərir. Onu açıq saxlayın. Pəncərəni bağlasanız, server dayanır.
4. Eyni kompüterdə brauzeri açın və `http://localhost:5000` ünvanına keçin.

İlk dəfə `administrator` istifadəçi adı artıq doldurulmuş olur və siz onun şifrəsini seçirsiniz.

## Başqalarının qoşulmasına imkan verin

Şəbəkənizdəki digər şəxslər `http://`, ardınca server kompüterinin adı və ya ünvanı və `:5000` yazaraq açırlar, məsələn `http://office-pc:5000`.

- Server kompüterinin şəbəkə ekranında (firewall) həmin porta gələn qoşulmalara icazə verin.
- Hər şəxs üçün istifadəçi yaradın: bax [İstifadəçilər və hüquqlar](/admin/users-and-permissions/).

## Parametrlər

Serverin iş qaydasını dəyişmək üçün onu parametrlərlə işə salın.

| Parametr | Nə edir | Nümunə |
|---|---|---|
| `--urls` | Dinləniləcək ünvanı və portu təyin edir | `--urls http://*:8080` |
| `--path` | Məlumat qovluğunu təyin edir | `--path /srv/manager-data` |
| `--smtp` | İstifadəçilərə unudulmuş şifrələri e-poçt vasitəsilə sıfırlamağa imkan verir | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Konteyner obrazı mövcuddur.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Məlumatlar konteynerin içində `/data` qovluğundadır: yeniləmələrdən sonra da qalsın deyə onu yuxarıdakı kimi ayrıca diskdə (volume) saxlayın. Konteynerin içində server 8080 portunu dinləyir.

## Ofisinizdən kənardan giriş

Manager bağlantını özü şifrələmir. Onu internetdən əlçatan etməzdən əvvəl HTTPS təmin edən əks proksinin arxasına yerləşdirin və ya ona VPN vasitəsilə qoşulun. Bu cümlə sizə heç nə demirsə, bunun əvəzinə bulud nəşrindən istifadə edin: burada səhv etsəniz, uçot məlumatlarınız kənar şəxslərin üzünə açılar.

Həmçinin hər istifadəçi üçün çoxfaktorlu autentifikasiyanı aktivləşdirin.

## Məlumatlar haradadır

Məlumat qovluğunda; server işə düşəndə onun yolunu ekrana çıxarır. Susmaya görə bu, serveri işlədən hesabın Sənədlər qovluğundakı `Manager.io` qovluğudur. İçində nə olduğunu bilmək üçün bax: [Təşkilatı köçürün](/admin/moving-data/).

## Ehtiyat nüsxə çıxarın

**Bütün məlumat qovluğunun** ehtiyat nüsxəsini müntəzəm çıxarın: təşkilatlar, qoşmalar və istifadəçilər. Onu başqa kompüterə və ya bulud yaddaşına kopyalayın. Ayrı-ayrı təşkilatların ehtiyat nüsxəsini brauzerdən `Backup` düyməsi ilə də çıxarmaq olar. Bax: [Ehtiyat nüsxə və bərpa](/admin/backup/).

## Yeniləyin

1. Məlumat qovluğunun ehtiyat nüsxəsini çıxarın.
2. Serveri dayandırın.
3. Proqram fayllarını yeni versiya ilə əvəz edin. Docker-də yeni obrazı yükləyin və konteyneri yenidən yaradın.
4. Serveri işə salın.

Məlumat qovluğunuz proqramdan ayrıdır və ona toxunulmur. Təşkilatlar ilk dəfə açılanda yeni versiyaya keçirilir. Bundan sonra köhnə versiyaya qayıtmaq olmur, məhz buna görə əvvəlcə ehtiyat nüsxə çıxarırsınız.

## Administrator şifrəsi unudulubsa

1. Serveri dayandırın.
2. Məlumat qovluğunda ``Users`` qovluğunu açın və `administrator` adlı faylı silin.
3. Serveri işə salın. Sizdən yeni administrator şifrəsi yaratmaq xahiş olunur.

Server bu proseduru hər işə düşəndə ekrana çıxarır.

## Masaüstü nəşrdən serverə keçid

Hər təşkilat üçün: masaüstü nəşrdə `Backup`, sonra serverdə `Add Business` → `Import Business`. Bax: [Təşkilatı köçürün](/admin/moving-data/).
