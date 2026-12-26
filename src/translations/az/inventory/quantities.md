---
title: "Manager-in izlədiyi miqdarlar"
navTitle: "Miqdar növləri"
description: "Anbarda olan, əldə olan, çatdırılası, qəbul olunası, rezerv edilmiş miqdar və qalanları. Hər biri nə deməkdir, onu nə dəyişir və sınamaq üçün simulyator."
sourceHash: "7a78d14c9cc2"
---
Əksər anbar sistemləri hər mal-material üçün bir rəqəm saxlayır: neçə ədəd var. Manager bir neçəsini saxlayır, çünki «bizdə neçə ədəd var?» sualının birdən çox düzgün cavabı var.

Tutaq ki, dünən alıcıya 10 stul üçün faktura yazmısınız və stullar hələ də anbarınızda kuryeri gözləyir. Sizdə neçə stul var? On stul orada dayanıb. Onlardan heç biri sizin deyil. Manager hər iki faktı göstərir.

## İki sual

**Kimə məxsusdur?** Mülkiyyət **fakturalarla** dəyişir. Alış fakturası malları sizin edir. Satış fakturası onları alıcının edir. Hesablarınız üçün vacib olan mülkiyyətdir: balansınızdakı ehtiyatın dəyəri sizə məxsus olanın dəyəridir.

**Haradadır?** Yer **mal-material mədaxili və qaimə-fakturalarla** dəyişir. Mal-material mədaxili malları rəfinizə qoyur. Qaimə-faktura onları rəfdən götürür. Bu sənədlərdə pul olmur və onlar heç vaxt hesablarınıza toxunmur.

Bu iki sual arasındakı fərq daha iki rəqəm verir: sizə məxsus olan, amma hələ gəlməmiş mallar və rəfinizdə olan, amma artıq sizin olmayan mallar.

## Miqdar sütunları

`Inventory Items` tabında onları göstərmək üçün `Edit columns` düyməsini basın.

| Sütun | Mənası | Necə hesablanır |
|---|---|---|
| `Qty on hand` | Fiziki olaraq sizdədir | Qəbul edilmiş mallar çıxılsın çatdırılmış mallar |
| `Qty to receive` | Sizə faktura yazılıb, amma mallar gəlməyib | Alış fakturaları çıxılsın mal-material mədaxilləri |
| `Qty to deliver` | Siz faktura yazmısınız, amma malları təhvil verməmisiniz | Satış fakturaları çıxılsın qaimə-fakturalar |
| `Qty owned` | Sizə məxsus olan | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Hələ faktura yazılmamış və ya çatdırılmamış satış sifarişləri üzrə vəd edilib | Satış sifarişlərindən |
| `Qty available` | Yeni alıcıya hələ vəd edə biləcəyiniz miqdar | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Hələ faktura yazılmamış və ya qəbul edilməmiş alış sifarişlərində olan | Alış sifarişlərindən |
| `Qty to be available` | Yolda olan hər şey gələndən sonra sata biləcəyiniz miqdar | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Saxlamaq istədiyiniz ehtiyat səviyyəsi | Mal-materialda təyin edilmiş yenidən sifariş nöqtəsi |
| `Qty to order` | Arzu olunan səviyyəyə qayıtmaq üçün neçə ədəd almalı | `Qty desired` − `Qty to be available`, bu sıfırdan çox olanda |

Yadda saxlanmalı olanı:

**Əldə olan miqdar = Anbarda olan qalığ say ilə + Qəbul olunası miqdar − Çatdırılası miqdar**

## Sınayın

Bir mal-material üçün sənədlər qeydə alın və rəqəmləri izləyin.

Nümunə ən vacib dörd sənəd və dörd miqdarla başlayır. Alış fakturasını, mal-material mədaxilini, satış fakturasını və qaimə-fakturanı basın, sonra onları başqa ardıcıllıqla sınayın: faktura yazmazdan əvvəl çatdırın və ya mallar gəlməzdən əvvəl faktura yazın.

Bu aydın olanda nümunənin yuxarısındakı «+ Əlavə et» düyməsi ilə əvvəlcə ehtiyatı bir addımda hərəkət etdirən fakturaları, sonra sifarişləri, sonra da yenidən sifarişi əlavə edin.

<div data-widget="inventory-qty"></div>

## Hər sənəd nəyi dəyişir

`q` sətirdəki miqdardır. Tire dəyişiklik olmadığını bildirir.

| Sənəd | Əldə olan | Anbarda | Qəbul olunası | Çatdırılası | Rezerv | Sifarişdə |
|---|---|---|---|---|---|---|
| Alış sifarişi | – | – | – | – | – | +q |
| Alış fakturası | +q | – | +q | – | – | −q, sifarişlə əlaqələndirilibsə |
| `Also acts as goods receipt` işarələnmiş alış fakturası | +q | +q | – | – | – | −q, əlaqələndirilibsə |
| Mal-material mədaxili | – | +q | −q | – | – | −q, əlaqələndirilibsə və hələ faktura yazılmayıbsa |
| Debit notu (təchizatçıya qaytarma) | −q | – | −q | – | – | – |
| `Also acts as goods receipt` işarələnmiş debit notu | −q | −q | – | – | – | – |
| Satış sifarişi | – | – | – | – | +q | – |
| Satış fakturası | −q | – | – | +q | −q, sifarişlə əlaqələndirilibsə | – |
| `Also acts as delivery note` işarələnmiş satış fakturası | −q | −q | – | – | −q, əlaqələndirilibsə | – |
| Qaimə-faktura | – | −q | – | −q | −q, əlaqələndirilibsə və hələ faktura yazılmayıbsa | – |
| Kredit notu (alıcıdan qaytarma) | +q | – | – | −q | – | – |
| `Also acts as delivery note` işarələnmiş kredit notu | +q | +q | – | – | – | – |
| Sətrində mal-material olan mədaxil (nağd satış) | −q | −q | – | – | – | – |
| Mal-materialın olduğu ödəmə və ya xərc iddiası (nağd alış) | +q | +q | – | – | – | – |
| Mal-materialın silinməsi | −q | −q | – | – | – | – |
| Mal-materialların daxili yerdəyişməsi | – | bir anbarda −q, başqasında +q | – | – | – | – |
| İstehsal sifarişi | Hazır məhsul +, materiallar − | Eyni | – | – | – | – |

Nağd satışlar və nağd alışlar malları dərhal hərəkət etdirir: alıcı malları özü ilə aparanda «çatdırılası» mərhələsi olmur.

### Sifarişlər necə bağlanır

Sifariş sətri ona faktura yazılan **və ya** o çatdırılan kimi, hansı əvvəl baş verirsə, rezerv edilmiş və ya sifarişdə olan sayılmır. Bundan sonra miqdar `Qty to deliver` və ya `Qty to receive` sütununda izlənir, yaxud sadəcə yox olur.

Bunun işləməsi üçün faktura və ya qaimə-faktura sifarişlə əlaqələndirilməlidir. Onu sifarişdən `Copy to` ilə yaradanda və ya formasında sifarişi seçəndə əlaqələndirilmiş olur.

## Hər şeyi həll edən işarə xanası

Satış fakturasında: `Also acts as delivery note`.
Alış fakturasında: `Also acts as goods receipt`.

| | Xana işarələnib | Xana işarələnməyib |
|---|---|---|
| Satış fakturası | Mallar `Qty on hand` göstəricisindən indi çıxır | Mallar anbarda qalır və qaimə-faktura daxil edənə qədər `Qty to deliver` sütununda görünür |
| Alış fakturası | Mallar `Qty on hand` göstəricisinə indi əlavə olunur | Mallar mal-material mədaxili daxil edənə qədər `Qty to receive` sütununda görünür |

Bu, təşkilat və ya mal-material üçün sazlama deyil, hər sənəddə edilən seçimdir. Manager `Delivery Notes` və ya `Goods Receipts` tablarının işə salınıb-salınmadığına baxmır.

::: warning Mal-materiallarla bağlı ən çox rast gəlinən səhv
Xananı heç vaxt işarələməsəniz və heç vaxt qaimə-faktura və ya mal-material mədaxili daxil etməsəniz, `Qty on hand` başladığı yerdə qalır, `Qty to deliver` və `Qty to receive` isə hədsiz artır. `Qty owned` yenə də düzgündür.

Necə işlədiyinizi müəyyən edin, sonra bunu `Form Defaults` bölməsində təyin edin:

- **Mallar faktura ilə birlikdə hərəkət edir:** satış fakturaları və alış fakturaları üçün `Form Defaults` bölməsində hər iki xananı işarələyin.
- **Mallar ayrıca hərəkət edir:** xanaları işarəsiz saxlayın və `Delivery Notes` və `Goods Receipts` tablarından istifadə edin.
:::

## İzahlı nümunə

Siz stul satırsınız. Anbarda heç nə yoxdur.

| Addım | Sənəd | Anbarda | Qəbul olunası | Çatdırılası | Əldə olan | Rezerv | Sifarişdə |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | 20 ədədlik alış sifarişi | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Sifarişlə əlaqələndirilmiş 20 ədədlik alış fakturası | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | 20 ədədlik mal-material mədaxili | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | 8 ədədlik satış sifarişi | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Sifarişlə əlaqələndirilmiş 8 ədədlik satış fakturası | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | 8 ədədlik qaimə-faktura | 12 | 0 | 0 | 12 | 0 | 0 |

4-cü addımdan sonra `Qty available` 12-dir: iyirmisi rəfdədir, səkkizi vəd edilib. 5-ci addımdan sonra o, yenə 12-dir: iyirmisi rəfdədir, səkkizi alıcıya məxsusdur.

## Təfərrüata keçid

Hər miqdar bir keçiddir.

| Basın | Görmək üçün |
|---|---|
| `Qty on hand` | Hər anbardakı miqdar, sonra əməliyyatlar |
| `Qty owned` | Mal-material üzrə bütün əməliyyatlar, artan yekunla |
| `Qty to deliver` | Hansı alıcılar gözləyir |
| `Qty to receive` | Hansı təchizatçılar hələ çatdırmalıdır |
| `Qty reserved` | Satış sifarişləri |
| `Qty on order` | Alış sifarişləri |

## Yenidən sifariş

Mal-materialda `Reorder point` xanasını işarələyin və `Qty desired` xanasını doldurun. Siyahıya `Qty to order` sütununu əlavə edin. Siyahını ona görə çeşidləyin və yolda olan və artıq vəd edilmiş ehtiyatı nəzərə alan alış siyahınız hazırdır.

## Mənfi «Anbarda olan qalığ say ilə»

Manager `Qty on hand` göstəricisinin sıfırdan aşağı düşməsinə icazə verir və onu qırmızı rənglə göstərir. Bu o deməkdir ki, daxil etdiklərinizə görə gələndən çox mal çıxıb. Adi səbəblər: daxil edilməmiş mal-material mədaxili, satışdan sonra daxil edilmiş alış və ya `Also acts as goods receipt` işarələnməmiş alış fakturası. [Mal-materiallarla bağlı problemlər](/inventory/troubleshooting/) bölməsinə baxın.
