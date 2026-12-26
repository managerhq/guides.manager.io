---
title: "Ehtiyat nüsxə və bərpa"
description: "Təşkilatın elə bir surətini çıxarın ki, səhvdən, kompüterin sıradan çıxmasından və ya oğurluqdan sonra onu bərpa edə biləsiniz. Nə qədər tez-tez, harada saxlamalı və necə geri qaytarmalı."
sourceHash: "2274e2bbb696"
---
Ehtiyat nüsxə bir təşkilatın tək bir fayldakı surətidir. Onun köməyi ilə disk sıradan çıxanda, noutbuk oğurlananda və ya geri qaytara bilmədiyiniz bir səhvdən sonra uçotunuzu bərpa edə bilərsiniz. Ehtiyat nüsxə olmasa, hər şeyi itirə bilərsiniz.

Masaüstü və server nəşrlərində **ehtiyat nüsxələrə siz cavabdehsiniz**. Onları sizin yerinizə heç nə yaratmır.

## Ehtiyat nüsxə yaradın

1. Təşkilatı açın.
2. Yuxarı sağdakı `Backup` düyməsini klikləyin.
3. Seçimləri müəyyən edin:

| Seçim | Nə edir |
|---|---|
| `Timestamp` | Fayl adına bugünkü tarixi əlavə edir, məsələn `Northwind (2026-03-31).manager`. Bunu işarələyin ki, ehtiyat nüsxələr bir-birinin üzərinə yazılmasın |
| `Attachments` | Qeydlərə qoşduğunuz faylları da daxil edir. Bu halda ehtiyat nüsxə təşkilatı və onun qoşmalarını ehtiva edən `.tar` faylı olur |

4. Faylı yadda saxlayın.

Bir ehtiyat nüsxədə bir təşkilat olur. Bir neçə təşkilatın uçotunu aparırsınızsa, hər birinin ehtiyat nüsxəsini ayrıca çıxarın.

::: warning Qoşmalar ayrıdır
`.manager` faylında bütün mühasibat məlumatlarınız olur: əməliyyatlar, sazlamalar, əməliyyatların tarixi və göndərilmiş e-poçtların jurnalı. Qoşulmuş fayllar, məsələn skan edilmiş hesab-fakturalar orada **olmur**. Qoşmalardan istifadə edirsinizsə, `Attachments` seçimini işarələyin, əks halda onlar ehtiyat nüsxəyə düşmür.
:::

## Ehtiyat nüsxələri harada saxlamalı

Əsl faylla eyni diskdə olan ehtiyat nüsxə sizi səhvlərdən qoruyur, kompüterin itirilməsindən isə qorumur. Surətləri başqa yerdə saxlayın:

- sonradan kompüterdən ayırdığınız xarici diskdə,
- bulud yaddaş xidmətində,
- başqa kompüterdə.

Birdən çox nüsxə saxlayın. Əgər nəsə üç həftə əvvəl səhv gedibsə və siz bunu yalnız bu gün görmüsünüzsə, dünənki ehtiyat nüsxədə də eyni problem var.

## Nə qədər tez-tez

Meyar sadədir: ehtiyat nüsxəni o qədər tez-tez çıxarın ki, sonuncu nüsxədən bəri qeyd olunmuş hər şeyi yenidən daxil etməyə həm razı, həm də qadir olasınız.

| Fəaliyyət | Ehtiyat nüsxə çıxarın |
|---|---|
| Gündəlik istifadə | Məlumat daxil etdiyiniz hər gün və ya ən azı həftədə bir dəfə |
| Kütləvi əməliyyatdan və ya bank çıxarışının idxalından əvvəl | Hər dəfə |
| Manager-i yeniləməzdən əvvəl | Hər dəfə |
| Ay və ya il bağlandıqdan sonra | Həmin nüsxəni həmişəlik saxlayın |

Sadə bir qayda: `Timestamp` seçimini işarələyin və hər iş gününün sonunda ehtiyat nüsxəni bulud yaddaş xidmətinizin sinxronlaşdırdığı qovluğa çıxarın.

## Ehtiyat nüsxəni bərpa edin

Bərpa etmək ehtiyat nüsxəni təşkilat kimi idxal etmək deməkdir.

1. `Businesses` ekranına keçin.
2. `Add Business` → `Import Business` seçin.
3. Ehtiyat nüsxə faylını seçin: `.manager` faylı və ya, qoşmalar da daxildirsə, `.tar` faylı.
4. `Import Business` düyməsini klikləyin.

İdxal mövcud təşkilatın üzərinə **heç vaxt yazmır**. Eyni adlı təşkilat varsa, idxal olunan təşkilat adından sonra rəqəmlə əlavə edilir, məsələn «Northwind(1)». Onun istədiyiniz təşkilat olduğunu yoxlayın, sonra köhnəsini silin və yenisinin adını dəyişin.

İdxal olunan təşkilat faylın adını alır. Buna görə `Timestamp` seçimi ilə yaradılmış ehtiyat nüsxə adında tarixlə gəlir, məsələn «Northwind (2026-03-31)», və bu sizə hansı surətə baxdığınızı göstərir. Tarixi götürmək üçün idxaldan əvvəl faylın adını dəyişin və ya sonradan `Rename` düyməsindən istifadə edin. Sənədlərinizdə çap olunan ada bu təsir etmir: o, `Settings` → `Business Details` bölməsindəki `Business Name` xanasıdır.

İdxal olunmuş təşkilata etibar etməzdən əvvəl onu açın və `Summary` ekranına baxın. Sonra əmin olun ki, yalnız bir surət istifadə olunur. Adları demək olar eyni olan iki təşkilat varsa, yazılışların səhv təşkilata daxil edilməsi çox asandır.

Bərpanı ehtiyac yaranmazdan əvvəl bir dəfə sınaqdan keçirin.

Manager-in daha yeni versiyası ilə yaradılmış ehtiyat nüsxəni köhnə versiya aça bilmir. Əvvəlcə Manager-i yeniləyin.

## Ehtiyat nüsxəsiz geri qaytarma

Tək bir səhv üçün ehtiyat nüsxə heç lazım olmaya da bilər:

- Səhv əməliyyatı **dəyişin və ya silin**. Hesabatlar özləri düzəlir.
- Təşkilatın yuxarı sağındakı **Əməliyyatların tarixi** hər dəyişikliyi, onu kimin və nə vaxt etdiyini sadalayır və qeydin əvvəl necə göründüyünü göstərir. Bax: [Əməliyyatların tarixi, yeniləmələr və texniki xidmət](/admin/history-and-updates/).
- **Silinmiş təşkilat** məhv edilmir. O, zibil qutusuna düşür və siz onu oradan bərpa edə bilərsiniz.

## Təşkilatın silinməsi

`Businesses` ekranında `Remove Business` düyməsini klikləyin, təşkilatı seçin və təsdiqləyin. O, zibil qutusuna köçür.

Silinmiş təşkilatları görmək üçün zibil qutusu nişanını klikləyin. Oradan `Restore Business` əmri ilə təşkilatı bərpa edə bilərsiniz. Həmişəlik silmək yalnız təşkilat zibil qutusunda 30 gündən çox qaldıqdan sonra mümkündür.

## Bulud nəşri

Bulud nəşrində ehtiyat nüsxələri sizin üçün xidmət özü saxlayır. Buna baxmayaraq, `Backup` düyməsi ilə öz nüsxənizi yükləyə bilərsiniz və hər ilin sonunda bunu etmək ağıllı addımdır.

## Masaüstü nəşr: kompüterdən kənarda avtomatik surət

Masaüstü nəşr bütün təşkilatları bir məlumat qovluğunda saxlayır. Həmin qovluğu bulud yaddaş xidmətinin sinxronlaşdırdığı qovluğun içinə köçürsəniz, hər dəyişiklik avtomatik olaraq kompüterinizdən kənara kopyalanır: bax [Təşkilatı köçürün](/admin/moving-data/). Bu, faydalı əlavə tədbirdir, lakin tarixli ehtiyat nüsxələri əvəz etmir, çünki səhv də sinxronlaşdırılır.
