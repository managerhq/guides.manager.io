---
title: "Mal-materialların maya dəyərinin hesablanması"
description: "Manager satdığınız malların sizə neçəyə başa gəldiyini necə hesablayır. Orta maya dəyəri, vahid maya dəyərləri və işə salmalı olduğunuz «İnventar Xərclərinin Korreksiyası»."
sourceHash: "88594c6d35e8"
---
Mal-materialı satanda Manager mənfəəti göstərə bilmək üçün onun sizə neçəyə başa gəldiyini bilməlidir. Eyni mal-materialı müxtəlif vaxtlarda müxtəlif qiymətlərlə almısınızsa, hansı qiymət tətbiq olunur?

## Orta maya dəyəri

Manager **sürüşən orta çəkili dəyərdən** istifadə edir. Bir mal-materialın bütün ədədləri vahid bir ehtiyat kimi götürülür. Hər alış öz miqdarını və öz dəyərini bu ehtiyata əlavə edir. Bir ədədin maya dəyəri ehtiyatın ümumi dəyərinin onun miqdarına bölünməsinə bərabərdir. Hər satış ədədləri həmin orta dəyərlə çıxarır.

::: example
Əvvəl 5.00-dan 10 ədəd, sonra 7.00-dan 10 ədəd alırsınız. Əlinizdə 120.00-a başa gəlmiş 20 ədəd var, deməli, orta dəyər 6.00-dır. 8 ədəd satırsınız: onların maya dəyəri 48.00-dır. Əlinizdə hələ də hər biri 6.00 olan 12 ədəd qalır, dəyəri 72.00.
:::

Sınayın. Müxtəlif qiymətlərlə alın, satın və orta dəyəri izləyin.

<div data-widget="average-cost"></div>

Diqqət yetirin:

- Yeni qiymətlə alış anbardakı bütün ədədlərin orta dəyərini dəyişir.
- Satış orta dəyəri dəyişmir.
- Satış qiymətinin maya dəyəri ilə heç bir əlaqəsi yoxdur.

## Manager maya dəyərini harada saxlayır: vahid maya dəyərləri

Manager hər mal-materialın bir vahidinin maya dəyərini `Settings` → `Inventory Unit Costs` altında tarixli siyahı kimi saxlayır. Hər qeyddə `Date`, `Inventory Item` və əsas valyutanızda `Unit cost` olur.

Mal-materialı satanda, siləndə və ya istehsalda istifadə edəndə Manager onun **əməliyyat tarixinə və ya ondan əvvəlki tarixə** olan vahid maya dəyərini axtarır və ən sonuncusundan istifadə edir. Qeyd daha gec tarixli qeyd onu əvəz edənə qədər qüvvədə qalır.

| Əgər | Onda |
|---|---|
| Mal-materialın satış tarixinə və ya ondan əvvələ vahid maya dəyəri var | Satışın maya dəyəri = miqdar × həmin vahid maya dəyəri |
| Mal-materialın heç bir vahid maya dəyəri yoxdur | Satışın maya dəyəri = sıfır. Miqdarlar yenə də dəyişir. Bunu düzəldənə qədər mənfəətiniz şişirdilmiş olur |

## İnventar Xərclərinin Korreksiyası

Vahid maya dəyərləri hər alışda avtomatik **yenilənmir**. Onları `Inventory Cost Correction` əməliyyatını işə salmaqla yeniləyirsiniz.

O, hər mal-material üzrə bütün alışları, satışları, silinmələri və istehsal sifarişlərini tarix ardıcıllığı ilə nəzərdən keçirir, hər nöqtədə sürüşən orta dəyəri hesablayır və nəticəni mövcud vahid maya dəyərləri ilə müqayisə edir. Sonra nəyi dəyişməyi təklif etdiyini sizə göstərir.

### İşə salın

1. `Settings` → `Inventory Unit Costs` bölməsinə keçin və `Inventory Cost Correction` düyməsini basın. Yaxud `Inventory Items` tabında `Total cost` sütununun üstündəki `Recalculate` düyməsini basın.
2. Manager yaradacağı, yeniləyəcəyi və ya siləcəyi vahid maya dəyərlərini mal-material üzrə sadalayır.
3. Qəbul etdiklərinizi işarəli saxlayın və `Apply Changes` düyməsini basın.

Hesabatlarınız dərhal dəyişir: satışın maya dəyəri, mənfəət və ehtiyatın dəyəri yeni vahid maya dəyərlərindən istifadə edir.

### Nə vaxt işə salmalı

- Dövr üzrə mənfəətə baxmazdan əvvəl: ən azı ayda bir dəfə.
- Keçmiş tarixli alışları daxil etdikdən və ya düzəltdikdən sonra.
- İstehsal sifarişlərini daxil etdikdən sonra.
- İlin sonunda, dövrü bağlamazdan əvvəl.

### Niyə avtomatik deyil

Bir alışdakı dəyişiklik həmin mal-materialın sonrakı bütün satışlarının və ondan istehsal olunmuş hər şeyin maya dəyərini dəyişə bilər. Bunu hər dəfə sənədi yadda saxlayanda səssizcə etmək keçmiş rəqəmlərin xəbərdarlıqsız dəyişməsinə səbəb olardı. Onu özünüz işə salanda rəqəmlərin nə vaxt dəyişəcəyinə siz nəzarət edirsiniz.

O, [qadağa tarixinə](/accountants/lock-date/) əməl edir: bağlanmış dövrdəki vahid maya dəyərlərinə toxunulmur.

### Vahid maya dəyərlərini əl ilə də təyin edə bilərsiniz

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Normativ maya dəyəri uçotu üçün və ya işə başladığınız gün mal-materiala ilk maya dəyərini vermək üçün faydalıdır.

## Eyni nümunə tarixlərlə

| Tarix | Sənəd | Miqdar | Dəyər | Əldə olan miqdar | Ümumi məbləğ | Orta |
|---|---|--:|--:|--:|--:|--:|
| 1 mart | Alış fakturası, 5.00-dan 10 ədəd | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mart | Alış fakturası, 7.00-dan 10 ədəd | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mart | Satış fakturası, 12.00-dan 8 ədəd | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` mal-material üçün bir vahid maya dəyəri yaradır: 15 mart, 6.00. Onda 15 martdakı satış belə müxabirləşir:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Debtor borcları | 96.00 | |
| Mal-Materillar - satış | | 96.00 |
| Mal-Materillar - maya dəyəri | 48.00 | |
| Anbarda olan Mal-Materiallar | | 48.00 |

Onu işə salana qədər mal-materialın vahid maya dəyəri olmur və son iki sətir sıfırdır.

## Maya dəyərinə nə daxildir

| Sənəd | Maya dəyərinə təsiri |
|---|---|
| Mal-materialın olduğu alış fakturası, ödəmə və ya xərc iddiası | Sənədin məzənnəsi ilə əsas valyutaya çevrilmiş sətir məbləğini `Inventory on hand` hesabına əlavə edir |
| Alış fakturasında `Freight-in` | Daşınma, gömrük rüsumu və oxşar xərcləri hər sətrin dəyərinə mütənasib bölərək həmin fakturadakı mal-materiallara əlavə edir |
| Mal-materialın olduğu və `Qty` xanası boş olan alış sətri | Miqdarı dəyişmədən məbləği mal-materialın dəyərinə əlavə edir. [Başqasının faktura yazdığı daşınma](#freight-billed-by-someone-else) bölməsinə baxın |
| Debit notu | Qaytarılan məbləği çıxır |
| İstehsal sifarişi | Hazır məhsulun maya dəyəri istifadə olunmuş materiallarla əlavə etdiyiniz digər xərclərin cəmidir. [Dəstlər və istehsal sifarişləri](/inventory/kits-and-production/) bölməsinə baxın |
| İlkin qalıq | Əldə olan miqdar × daxil etdiyiniz orta maya dəyəri |

Geri ala biləcəyiniz vergi maya dəyərinə daxil deyil.

### Nəqliyyat xərci ilə bağlı nümunə

Alış fakturasında iki sətir var: 600-lük A mal-materialı və 400-lük B mal-materialı. Daşınma 100-dür. `Freight-in` xanasını işarələyin və 100-lük sətir əlavə edin.

- A mal-materialının maya dəyəri 600 + 60 = 660 olur.
- B mal-materialının maya dəyəri 400 + 40 = 440 olur.

### Başqasının faktura yazdığı daşınma

`Freight-in` yalnız daşınma mallarla eyni alış fakturasında olanda işləyir. Çox vaxt belə olmur: daşıma şirkəti, gömrük brokeri və ya gömrük orqanı sizə ayrıca hesab yazır, yaxud siz onlara yerindəcə ödəyirsiniz.

Bu xərcləri mal-materiallara özünüz əlavə edin. Daşınma üçün alış fakturasında və ya ödəmədə:

1. Sətir əlavə edin və xərcin aid olduğu mal-materialı seçin.
2. `Qty` xanasını təmizləyin ki, boş qalsın.
3. Xərci məbləğ kimi daxil edin və təsvirdə onun nə olduğunu yazın.

Məbləğ mal-materialın `Inventory on hand` hesabındakı dəyərinə əlavə olunur. Miqdar dəyişmir, ona görə də mal-materialın orta maya dəyəri artır. Xərcin bölündüyü hər mal-material üçün bir sətir əlavə edin.

::: example
Təchizatçıdan 4.00-dan 100 ədəd alırsınız. Kuryer onları çatdırmaq üçün sizə 20.00-lıq hesab yazır. Kuryerin fakturasında mal-materialı seçib miqdarsız və 20.00 məbləğli sətir əlavə edin. İndi mal-materialda 420.00-a başa gəlmiş 100 ədəd var: orta dəyər 4.20.
:::

Xərc dəyərə mütənasib bölünməməlidirsə, eyni cür sətri `Freight-in` əvəzinə təchizatçının öz fakturasında da istifadə etmək olar. Ağır və ucuz mal-materiala yüngül və bahalı mal-materialdan daha çox daşınma xərci düşə bilər. Bölgünü siz müəyyən edirsiniz.

İki sənədin tarixləri fərqli ola bilər. Əlavə xərc daşınma sənədinin tarixindən hesaba alınır. Sonra `Inventory Cost Correction` əməliyyatını işə salın.

## Maya dəyəri nə vaxt tanınır

Satışın maya dəyəri çatdırılma tarixində yox, **faktura tarixində** (nağd satışda mədaxil tarixində) qeydə alınır. Gəlir və onun maya dəyəri eyni dövrə düşür.

## İlkin qalığa da vahid maya dəyəri lazımdır

İlkin qalıq başladığınız miqdarı və dəyəri təyin edir. O, vahid maya dəyəri yaratmır. İlkin qalıqları daxil etdikdən sonra ya bir neçə əməliyyatınız olanda `Inventory Cost Correction` əməliyyatını işə salın, ya da hər mal-material üçün başlanğıc tarixinizlə, onun ilkin orta maya dəyərinə bərabər vahid maya dəyəri əlavə edin.

## «Orta dəyər hesablama üsulu» xanası

Hər mal-materialda `Valuation method` xanası var, seçimləri bunlardır: `First in, first out`, `Weighted average cost` və `Manual`. O, mal-material üçün hansı üsuldan istifadə etdiyinizi qeyd edir və sütun kimi göstərilə bilər. `Inventory Cost Correction` sürüşən orta çəkili dəyəri hesablayır.

`Inventory Costing Calculation Worksheet` hesabatı son ehtiyatınızı müəyyən tarixə ya FIFO (ilk daxil olan ilk çıxır), ya da orta çəkili dəyər üsulu ilə qiymətləndirə bilər. Bu, hesablama üçün köməkçi vasitədir və hesablarınızı dəyişmir.

## Mühasiblər üçün

::: accountant
- Sistem fasiləsiz uçot sistemidir. Alışlar mal-materialların nəzarət hesabında kapitallaşdırılır; satışın maya dəyəri satış tarixində tarixli vahid maya dəyəri ilə xərcə silinir.
- Vahid maya dəyəri əməliyyat səviyyəsində partiya deyil, əsas məlumatların zaman sırasıdır. Vahid maya dəyəri qeydini dəyişmək və ya silmək onun qüvvədə olduğu müddətdəki bütün məxaricləri yenidən qiymətləndirir.
- Korreksiya hər mal-materialı xronoloji ardıcıllıqla keçir, cari miqdarı və dəyəri izləyir, məxaric olan hər gün üçün vahid maya dəyərini dəyər ÷ miqdar kimi təyin edir və ardıcıl gələn bərabər maya dəyərlərini birləşdirir. İstehsal sifarişləri zəncirlərinin yığışması üçün o, hesablamanı təkrarlayır.
- Miqdarı sıfırdan aşağı salan məxariclər sonrakı mədaxillər miqdarı yenidən mənfi olmayan səviyyəyə qaytaranda qiymətləndirilir.
- Hesabat hazırlananda əldə olan miqdarı sıfır və ya mənfi olan, lakin qalıq dəyəri olan hər mal-materialın həmin dəyəri `Negative inventory clearing` hesabına keçirilir. [Mal-materiallarla bağlı problemlər](/inventory/troubleshooting/) bölməsinə baxın.
- `Inventory Value Summary` balansdakı mal-material nəzarət hesabları ilə uzlaşmalıdır.
:::
