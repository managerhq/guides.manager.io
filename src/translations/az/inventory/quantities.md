---
title: "Manager-in izlədiyi miqdarlar"
navTitle: "Miqdar növləri"
description: "Anbarda olan, əldə olan, çatdırılası, faktura yazılası, qəbul olunası, rezerv edilmiş miqdar və qalanları. Hər biri nə deməkdir, onu nə dəyişir və sınamaq üçün simulyator."
sourceHash: "41f0388ef16c"
---
Əksər anbar sistemləri hər mal-material üçün bir rəqəm saxlayır: neçə ədəd var. Manager bir neçəsini saxlayır, çünki «bizdə neçə ədəd var?» sualının birdən çox düzgün cavabı var.

Tutaq ki, dünən alıcıya 10 stul üçün faktura yazmısınız və stullar hələ də anbarınızda kuryeri gözləyir. Sizdə neçə stul var? On stul orada dayanıb. Onlardan heç biri sizin deyil. Manager hər iki faktı göstərir.

## İki sual

**Kimə məxsusdur?** Mülkiyyət **fakturalarla** dəyişir. Alış fakturası malları sizin edir. Satış fakturası onları alıcının edir. Hesablarınız üçün vacib olan mülkiyyətdir: balansınızdakı ehtiyatın dəyəri sizə məxsus olanın dəyəridir.

**Haradadır?** Yer **mal-material mədaxili və qaimə-fakturalarla** dəyişir. Mal-material mədaxili malları rəfinizə qoyur. Qaimə-faktura onları rəfdən götürür. Bu sənədlərdə pul olmur və onlar heç vaxt hesablarınıza toxunmur.

Bu iki sual arasındakı fərq daha iki rəqəm verir: sizə məxsus olan, amma hələ gəlməmiş mallar və rəfinizdə olan, amma artıq sizin olmayan mallar.

Mallar fakturadan əvvəl hərəkət edəndə fərq əks istiqamətdə də ola bilər: rəfinizdə olan, amma hələ sizin olmayan mallar və çıxmış, amma hələ də sizin olan mallar. Bu, daha iki rəqəm verir.

## Miqdar sütunları

`Inventory Items` tabında onları göstərmək üçün `Edit columns` düyməsini basın.

| Sütun | Mənası | Necə hesablanır |
|---|---|---|
| `Qty on hand` | Fiziki olaraq sizdədir | Qəbul edilmiş mallar çıxılsın çatdırılmış mallar |
| `Qty to receive` | Sizə faktura yazılıb, amma mallar gəlməyib | Alış fakturaları çıxılsın mal-material mədaxilləri |
| `Qty awaiting invoice` | Mallar gəlib, amma təchizatçı sizə faktura yazmayıb | Mal-material mədaxilləri çıxılsın alış fakturaları |
| `Qty to deliver` | Siz faktura yazmısınız, amma malları təhvil verməmisiniz | Satış fakturaları çıxılsın qaimə-fakturalar |
| `Qty to invoice` | Malları təhvil vermisiniz, amma faktura yazmamısınız | Qaimə-fakturalar çıxılsın satış fakturaları |
| `Qty owned` | Sizə məxsus olan | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Hələ faktura yazılmamış və ya çatdırılmamış satış sifarişləri üzrə vəd edilib | Satış sifarişlərindən |
| `Qty available` | Yeni alıcıya hələ vəd edə biləcəyiniz miqdar | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Hələ faktura yazılmamış və ya qəbul edilməmiş alış sifarişlərində olan | Alış sifarişlərindən |
| `Qty to be available` | Yolda olan hər şey gələndən sonra sata biləcəyiniz miqdar | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Saxlamaq istədiyiniz ehtiyat səviyyəsi | Mal-materialda təyin edilmiş yenidən sifariş nöqtəsi |
| `Qty to order` | Arzu olunan səviyyəyə qayıtmaq üçün neçə ədəd almalı | `Qty desired` − `Qty to be available`, bu sıfırdan çox olanda |

`Qty to deliver` və `Qty to invoice` hər alıcı üzrə aparılan bir qalığın iki tərəfidir: satış fakturaları çıxılsın qaimə-fakturalar. Alıcıya çatdırdığınızdan çox faktura yazılıbsa, fərq `Qty to deliver` olur. Faktura yazdığınızdan çox çatdırmısınızsa, fərq `Qty to invoice` olur. Bir alıcıda eyni mal-material üzrə heç vaxt hər ikisi olmur.

`Qty to receive` və `Qty awaiting invoice` hər təchizatçı üzrə eyni qaydada işləyir.

Qalıq hər alıcı və hər təchizatçı üzrə ayrıca aparıldığından biri digərini silmir. Bir alıcıya 10 stul borclusunuzsa və başqasına faktura yazmadan 4 stul çatdırmısınızsa, mal-material `Qty to deliver` 10 və `Qty to invoice` 4 göstərir.

Faktura həmişə əvvəl gələndə yadda saxlanmalı olanı:

**Əldə olan miqdar = Anbarda olan qalığ say ilə + Qəbul olunası miqdar − Çatdırılası miqdar**

Mallar fakturadan əvvəl də hərəkət edəndə tam variant:

**Əldə olan miqdar = Anbarda olan qalığ say ilə + Qəbul olunası miqdar − Faktura gözləyən miqdar − Çatdırılası miqdar + Hesab-Fakturada yazılmalı olan Miqdar**

## Sınayın

Bir mal-material üçün sənədlər qeydə alın və rəqəmləri izləyin.

Nümunə ən vacib dörd sənəd və dörd miqdarla başlayır. Alış fakturasını, mal-material mədaxilini, satış fakturasını və qaimə-fakturanı basın, sonra onları başqa ardıcıllıqla sınayın: faktura yazmazdan əvvəl çatdırın və ya təchizatçı sizə faktura yazmazdan əvvəl malları qəbul edin. `Qty to invoice` və `Qty awaiting invoice` nümunədə onlara ilk dəfə ehtiyac yarananda görünür.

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

### Mallar fakturadan əvvəl hərəkət edəndə

Yuxarıdakı cədvəl fakturanın əvvəl gəldiyini nəzərdə tutur. Əvvəlcə mallar hərəkət edəndə cütün o biri miqdarı dəyişir:

| Sənəd | Nə dəyişir |
|---|---|
| Hələ faktura yazılmamış mallar üçün qaimə-faktura | `Qty to invoice` +q, `Qty to deliver` isə dəyişmir |
| Artıq çatdırılmış mallar üçün satış fakturası | `Qty to invoice` −q, `Qty to deliver` isə dəyişmir |
| Hələ faktura yazılmamış mallar üçün mal-material mədaxili | `Qty awaiting invoice` +q, `Qty to receive` isə dəyişmir |
| Artıq qəbul edilmiş mallar üçün alış fakturası | `Qty awaiting invoice` −q, `Qty to receive` isə dəyişmir |

Əldə olan və anbarda olan miqdar yuxarıdakı cədvəldəki kimi dəyişir.

Manager fakturaları və mal hərəkətlərini sənəd-sənəd deyil, alıcı və mal-material, yaxud təchizatçı və mal-material üzrə uyğunlaşdırır. Satış fakturasında qaimə-fakturanın göstərilməsi vacib deyil və heç birinin satış sifarişi ilə əlaqələndirilməsi də vacib deyil.

Bir sənəd hər ikisindən bir qədər edə bilər. Alıcıya hələ sizdə olan 6 stul üçün faktura yazılıbsa və siz 10 stul çatdırırsınızsa, `Qty to deliver` 6 azalır, `Qty to invoice` isə 4 artır.

### Sifarişlər necə bağlanır

Sifariş sətri ona faktura yazılan **və ya** o çatdırılan kimi, hansı əvvəl baş verirsə, rezerv edilmiş və ya sifarişdə olan sayılmır. Bundan sonra miqdar sifariş üzrə deyil, alıcı və ya təchizatçı üzrə izlənir, yaxud sadəcə yox olur:

| Əvvəl nə baş verib | Miqdar hara keçir |
|---|---|
| Satış fakturası | Siz çatdırana qədər `Qty to deliver` |
| Qaimə-faktura | Siz faktura yazana qədər `Qty to invoice` |
| Alış fakturası | Mallar gələnə qədər `Qty to receive` |
| Mal-material mədaxili | Təchizatçı sizə faktura yazana qədər `Qty awaiting invoice` |

Buna görə sifarişi bağlamaq üçün ikisindən biri kifayətdir. Hansı yarısı hələ qabaqdadırsa, onu sizə xatırladan bir miqdar var.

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

Eyni satış, amma mallar əvvəl çıxır. 1-dən 4-ə qədər addımlar yuxarıdakı kimidir.

| Addım | Sənəd | Anbarda | Çatdırılası | Faktura yazılası | Əldə olan | Rezerv |
|---|---|--:|--:|--:|--:|--:|
| 4 | 8 ədədlik satış sifarişi | 20 | 0 | 0 | 20 | 8 |
| 5 | Sifarişlə əlaqələndirilmiş 8 ədədlik qaimə-faktura | 12 | 0 | 8 | 20 | 0 |
| 6 | 8 ədədlik satış fakturası | 12 | 0 | 0 | 12 | 0 |

5-ci addımdan sonra stullar çıxıb, sifariş artıq heç nə rezerv etmir, siz isə hələ də 20 ədədin sahibisiniz: `Qty to invoice` sütunundakı səkkiz ədəd faktura yazana qədər sizindir.

## Təfərrüata keçid

Hər miqdar bir keçiddir.

| Basın | Görmək üçün |
|---|---|
| `Qty on hand` | Hər anbardakı miqdar, sonra əməliyyatlar |
| `Qty owned` | Mal-material üzrə bütün əməliyyatlar, artan yekunla |
| `Qty to deliver` | Hansı alıcılar gözləyir |
| `Qty to invoice` | Hansı alıcılarda faktura yazmadığınız mallar var |
| `Qty to receive` | Hansı təchizatçılar hələ çatdırmalıdır |
| `Qty awaiting invoice` | Hansı təchizatçılar sizə hələ faktura yazmalıdır |
| `Qty reserved` | Satış sifarişləri |
| `Qty on order` | Alış sifarişləri |

## Yenidən sifariş

Mal-materialda `Reorder point` xanasını işarələyin və `Qty desired` xanasını doldurun. Siyahıya `Qty to order` sütununu əlavə edin. Siyahını ona görə çeşidləyin və yolda olan və artıq vəd edilmiş ehtiyatı nəzərə alan alış siyahınız hazırdır.

## Niyə belə işləyir

Manager-in hesablama qaydasındakı üç seçimin səbəbini bilməyə dəyər.

### Sifarişə ikisindən yalnız biri lazımdır

Elə görünə bilər ki, sifariş həm faktura yazılana, həm də çatdırılana qədər açıq qalmalıdır. Manager onu ikisindən birincisindən sonra buraxır, səbəbləri bunlardır:

- **Hər iki sənəddən hamı istifadə etmir.** `Also acts as delivery note` xanasını işarələyirsinizsə və ya çatdırılmaları ümumiyyətlə izləmirsinizsə, hər ikisini gözləyən qayda bütün sifarişləri həmişəlik açıq saxlayardı.
- **Sifarişlə yalnız bir sənəd əlaqələndirilməlidir.** İkinci yarı alıcı və mal-material üzrə tapılır, ona görə onda sifarişi heç kim seçməsə də, o, nəzərə alınır.
- **Heç nə itmir.** Hələ qabaqda olan yarı unudulmur, yeri dəyişir: satışda `Qty to deliver` və ya `Qty to invoice` sütununa, alışda `Qty to receive` və ya `Qty awaiting invoice` sütununa keçir. Bu rəqəmlər ikinci sənəd daxil edilənə qədər qalır.

Deməli, sifariş bir suala cavab verir: onda hələ heç kimin heç nə etmədiyi bir şey varmı? Alıcıya hələ nə borclu olduğunuz və ya alıcının sizə hələ nə borclu olduğu isə alıcı haqqında sualdır və Manager ona məhz orada cavab verir.

### Fakturalar və çatdırılmalar bir-bir deyil, mal-material üzrə uyğunlaşdırılır

Eyni növdən on stul bir-birini əvəz edə bilər. Alıcıya üç dəfəyə 10 stul çatdırıb ayın sonunda bir dəfə faktura yazırsınızsa, hansı faktura sətrinin hansı çatdırılmaya aid olmasının fərqi yoxdur: 10 çatdırılıb və 10-a faktura yazılıb, deməli, açıq heç nə qalmır.

Buna görə satış fakturasında onun qaimə-fakturalarının göstərilməsi vacib deyil və çoxlu kiçik çatdırılma üçün toplu faktura yazmaq əlavə addımlar olmadan işləyir.

### Hər alıcı və hər təchizatçı ayrıca hesablanır

Bir alıcıya borclu olduğunuz mallar başqasına çatdırdığınız mallarla örtülmür. İkisi toplansaydı, bir alıcıya hələ borclu olduğunuz 10 stul və başqasına faktura yazılmadan çatdırılmış 10 stul görüləsi iş olmadığını göstərərdi, halbuki görüləsi iki iş var. Eyni şey təchizatçılara da aiddir.

## Mənfi «Anbarda olan qalığ say ilə»

Manager `Qty on hand` göstəricisinin sıfırdan aşağı düşməsinə icazə verir və onu qırmızı rənglə göstərir. Bu o deməkdir ki, daxil etdiklərinizə görə gələndən çox mal çıxıb. Adi səbəblər: daxil edilməmiş mal-material mədaxili, satışdan sonra daxil edilmiş alış və ya `Also acts as goods receipt` işarələnməmiş alış fakturası. [Mal-materiallarla bağlı problemlər](/inventory/troubleshooting/) bölməsinə baxın.
