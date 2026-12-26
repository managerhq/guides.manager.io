---
title: "Təşkilatı köçürün və məlumatlarınız harada saxlanılır"
navTitle: "Təşkilatı köçürün"
description: "Manager məlumatlarınızı harada saxlayır, təşkilatı başqa kompüterə və ya başqa nəşrə necə köçürməli və onu mühasibinizlə necə paylaşmalı."
sourceHash: "5a6219c20207"
---
## Məlumatlarınız haradadır

Hər təşkilat `.manager` uzantılı bir fayldır və təşkilatın adını daşıyır. Bütün nəşrlər eyni formatdan istifadə edir.

Masaüstü və server nəşrlərində fayllar **məlumat qovluğunda** olur. Susmaya görə bu, Sənədlər qovluğunuzun içindəki `Manager.io` adlı qovluqdur.

| Məlumat qovluğunun içində | Nə saxlanılır |
|---|---|
| ``Businesses`` | Hər təşkilat üçün bir `.manager` faylı |
| ``Blobs``, ``Packs`` | Qoşmaların məzmunu |
| ``Trash`` | Sildiyiniz təşkilatlar |
| ``Users`` | İstifadəçi hesabları (server nəşri) |

`Businesses` ekranı hər açılanda ``Businesses`` qovluğunda tapdığı `.manager` fayllarını sadalayır. Uçotunuza aid heç nə proqramın özündə saxlanılmır.

Əvvəlki versiyalardan qalan quraşdırmalar məlumatlarını bunun əvəzinə sisteminizin tətbiq məlumatları qovluğunda saxlaya bilər. Manager təşkilatlarınızı orada taparsa, həmin qovluqdan istifadə etməyə davam edir.

### Məlumat qovluğunu dəyişin (masaüstü)

Menyudan istifadə edin: `File` → `Change Data Folder...`. Qovluğu seçin və Manager-i yenidən başladın. `File` → `Reset Data Folder` susmaya görə olan qovluğa qaytarır.

Qovluğu dəyişmək fayllarınızı köçürmür. Köhnə qovluğun məzmununu yenisinə özünüz, Manager bağlı ikən kopyalayın.

Onu dəyişmək üçün səbəblər: məlumatlarınızı başqa diskə və ya bulud yaddaş xidmətinin sinxronlaşdırdığı qovluğun içinə yerləşdirmək.

::: warning Eyni vaxtda yalnız bir kompüter
Məlumat qovluğunu sinxronlaşdırmaq sizə başqa yerdə bir surət verir. Bu, Manager-i çoxistifadəçili etmir. Eyni təşkilatı heç vaxt iki kompüterdə eyni vaxtda açmayın: bir-biri ilə ziddiyyət təşkil edən surətlər alarsınız. Bir neçə nəfərin eyni vaxtda işləməsi üçün server və ya bulud nəşrindən istifadə edin.
:::

## Təşkilatı başqa kompüterə köçürün

1. Köhnə kompüterdə: təşkilatı açın, `Backup` düyməsini klikləyin, qoşmalardan istifadə edirsinizsə `Attachments` seçimini işarələyin və faylı yadda saxlayın.
2. Faylı yeni kompüterə çatdırın.
3. Yeni kompüterdə: Manager-i quraşdırın, sonra `Add Business` → `Import Business` seçin və faylı göstərin.

Bu, Windows, macOS və Linux arasında işləyir.

Yeni kompüterdəki Manager eyni və ya daha yeni versiya olmalıdır. Şübhəniz varsa, əvvəlcə orada ən son versiyanı quraşdırın.

## Nəşrlər arasında köçürmə

Eyni iki addım təşkilatı masaüstü, server və bulud nəşrləri arasında istənilən istiqamətdə köçürür:

1. Təşkilatın indi olduğu yerdə `Backup`.
2. Getməli olduğu yerdə `Add Business` → `Import Business`.

| Haradan → haraya | Qeydlər |
|---|---|
| Masaüstü → Bulud və ya Server | Sonra komandanız üçün istifadəçilər əlavə edin. Heç kim məlumatı səhv yerə daxil etməsin deyə masaüstü surətdən istifadəni dayandırın və ya onu silin |
| Bulud və ya Server → Masaüstü | İstifadəçi hesabları təşkilat faylının hissəsi deyil və masaüstü nəşrdə sistemə giriş yoxdur |
| Server → Bulud və ya bir server → başqa server | İstifadəçi hesabları daşınmır: onları yenidən yaradın. Hər istifadəçi adı üçün müəyyən edilmiş hüquqlar təşkilatda saxlanılır, ona görə eyni istifadəçi adlı istifadəçiyə təşkilat verilən kimi yenidən qüvvəyə minir |

## Mühasibinizlə işləmək

| İş qaydası | Necə |
|---|---|
| Hər ikiniz masaüstü nəşrdən istifadə edirsiniz | Ehtiyat nüsxə göndərin. Mühasibiniz onu idxal edir, işləyir və ehtiyat nüsxəni geri göndərir, siz də onu idxal edirsiniz. **Bu müddətdə yalnız biriniz məlumat daxil edə bilər**, çünki iki surəti birləşdirmək mümkün deyil |
| Siz bulud və ya server nəşrindən istifadə edirsiniz | Mühasibinizi istifadəçi kimi əlavə edin. Hər ikiniz eyni təşkilatda, istəsəniz eyni vaxtda işləyirsiniz |
| Mühasibinizə yalnız baxmaq lazımdır | Ehtiyat nüsxə göndərin. O, nüsxəni nəzərdən keçirmək üçün idxal edir və sizə edilməli dəyişikliklərin siyahısını göndərir |

Manager-i bilən mühasib tapmaq üçün [www.manager.io](https://www.manager.io/accountants/) saytındakı kataloqa baxın.

## Təşkilatın surətini çıxarın

Riskli bir şeyi sınamaq və ya mövcud təşkilatla eyni sazlamalara malik yeni təşkilata başlamaq üçün:

1. Ehtiyat nüsxə çıxarın.
2. Onu idxal edin. O, adından sonra rəqəm olan ikinci təşkilat kimi gəlir.
3. Adını dəyişin: onu açın və yuxarıda adın yanındakı `Rename` düyməsini klikləyin.

`Extensions` bölməsində sazlamaları əməliyyatlar olmadan bir təşkilatdan digərinə kopyalamaq üçün alət də var.

## Təşkilatın adını dəyişin

Onu açın və adının yanındakı `Rename` düyməsini klikləyin. Diskdəki faylın da adı dəyişir.

Bu, adı yalnız `Businesses` siyahısında dəyişir. Fakturalarda və hesabatlarda çap olunan ad `Settings` → `Business Details` bölməsindəki `Business Name` xanasıdır və siz onu orada dəyişirsiniz. Bu dəyişikliklərin heç biri mühasibat məlumatlarınıza və əvvəllər çıxardığınız ehtiyat nüsxələrə toxunmur.

## Açılmayan fayl

| Mesaj | Mənası | Nə etməli |
|---|---|---|
| Daha yeni versiya tələb olunur | Faylı sonuncu dəfə sizin işlətdiyinizdən daha yeni Manager yadda saxlayıb | Manager-i yeniləyin |
| Verilənlər bazası zədələnib | Fayl zədələnib; adətən buna disk problemi və ya yarımçıq qalmış sinxronlaşdırma səbəb olur | Ən son ehtiyat nüsxənizi bərpa edin. Mesajda texniki istifadəçilər üçün bərpa proseduru da izah olunur |
