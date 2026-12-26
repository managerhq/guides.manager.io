---
title: "E-poçt"
description: "Fakturaları, alıcı üzrə hesabatları və əmək haqqı vərəqələrini birbaşa Manager-dən göndərin. Poçt serverinin sazlanması və şablonların yazılması."
sourceHash: "ade6c2793dca"
---
E-poçt sazlandıqdan sonra sənədlərdə və hesabatlarda `Email` düyməsi görünür. Onu klikləyəndə sənədin PDF kimi qoşulduğu, göndərilməyə hazır məktub açılır.

## Sazlama

`Settings` → `Email Settings` → `SMTP server` bölməsinə keçin.

`Protocol` xanasında protokolu seçin:

### SMTP

Öz e-poçt provayderinizin göndərən poçt serverindən istifadə edin. Məktublar sizin öz ünvanınızdan gedir.

| Xana | Nə daxil edilir |
|---|---|
| Server | Provayderinizin göndərən poçt serveri, məsələn `smtp.gmail.com` |
| `Port` | Provayderinizin göstərdiyinə uyğun olaraq 465, 587 və ya 25 |
| `Username` | Adətən tam e-poçt ünvanınız |
| `Password` | E-poçt şifrəniz və ya tətbiq şifrəsi |
| `Email address` | Yalnız istifadəçi adınız e-poçt ünvanı deyilsə |

E-poçt provayderinizin kömək səhifələrində bunlar «SMTP parametrləri» başlığı altında göstərilir.

Seçimlər:

- `Send a copy of every email to this address`: göndərilən hər məktubun surəti öz poçt qutunuzda qalır.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: yalnız öz-özünə imzalanmış sertifikatı olan şəxsi poçt serveriniz üçündür. Gmail, Outlook və digər provayderlər üçün onu işarələməyin.

Provayderiniz gün ərzində göndərə biləcəyiniz məktubların sayını məhdudlaşdıra bilər. Çox məktub göndərirsinizsə və ya fakturaları şəxsi poçtunuzdan ayrı saxlamaq istəyirsinizsə, Manager üçün ayrıca poçt qutusundan və ya poçt ötürmə (relay) xidmətindən istifadə edin.

::: warning Gmail, Yahoo, Outlook və ikiaddımlı giriş
İkiaddımlı doğrulamadan istifadə edən provayderlər burada adi şifrənizi qəbul etmir. E-poçt hesabınızın təhlükəsizlik parametrlərində **tətbiq şifrəsi** yaradın və onu daxil edin.
:::

### HTTP

Məktubları öz poçt serverinizlə deyil, veb üzərindən ötürmə xidməti vasitəsilə göndərir. Xidmətin ünvanını və cavabların sizə çatması üçün `Reply-to` ünvanını daxil edin. Manager-in `email.manager.io` ünvanında pulsuz ictimai xidməti var. Şəbəkəniz SMTP-ni bloklayanda və ya poçt qutusu sazlamaq istəməyəndə faydalıdır.

### Yoxlayın

`Update` düyməsini klikləməzdən əvvəl `Test email settings` düyməsindən istifadə edin. Yoxlama uğursuz olarsa, mesajda adətən səbəb göstərilir: səhv şifrə, səhv port və ya provayderin girişi rədd etməsi.

## Sənədi göndərmək

1. Sənədi və ya hesabatı `View` düyməsi ilə açın.
2. `Email` düyməsini klikləyin.
3. `To` xanası alıcının, təchizatçının və ya işçinin `Email` xanasından doldurulur. Bir neçə nəfərə göndərmək üçün ünvanları vergül və ya nöqtəli vergüllə ayırın.
4. `Subject` xanasını və məktubun mətnini yoxlayın. Hər ikisini yalnız bu məktub üçün dəyişə bilərsiniz.
5. `Send` düyməsini klikləyin.

Sənəd PDF kimi qoşulur. PDF-in önbaxışı məktubun yanında göstərilir, beləliklə, ünvan sahibinin nə alacağını dəqiq görürsünüz.

Məktub formatlaşdırılmış mətn kimi göndərilir. Sətir keçidləri saxlanılır və sadə Markdown işləyir: `**bold**` qalın şriftlə göndərilir.

### Təsdiqedici faylları birlikdə göndərmək

Qeydə qoşulmuş fayllar eyni məktubla göndərilə bilər. Əvvəlcə onları sənədin baxış ekranında qoşun: bax [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/). Bundan sonra e-poçt ekranında PDF-in yanında hər fayl işarə qutusu ilə göstərilir. Göndərmək istədiklərinizi işarələyin.

::: example
İşıqlandırma sisteminin quraşdırılması üçün satış təklifini e-poçtla göndərirsiniz. Çertyoj və müqavilə şərtləri təklifə qoşulub, ona görə hər ikisini işarələyirsiniz və alıcı üç fayl alır: təklif, çertyoj və şərtlər.
:::

## Şablonlar

Hər dəfə eyni məktubu yazmamaq üçün hər sənəd növü üçün standart mövzu və mətn təyin edin.

`Settings` → `Email Settings` → `Email Templates` bölməsinə keçin. Satış təklifləri, sifarişləri və fakturaları, kredit notlar, qaimə-fakturalar, alıcı üzrə hesabatlar, alış təklifləri, sifarişləri və fakturaları, debit notlar, mədaxillər, ödəmələr və əmək haqqı vərəqələri üçün şablon var. Hər şablon onun tabı aktivləşdirildikdən sonra siyahıda görünür.

Hər şablonda `Subject` və `Message body` var. Hər ikisini göndərməzdən əvvəl hər məktubda yenə də dəyişə bilərsiniz.

Məktub yaradılanda bir yertutan əvəz olunur: `{{reference}}`, yəni sənədin nömrəsi. Onu məhz bu cür, fiqurlu mötərizələrin içində boşluq qoymadan yazın. O həm mövzuda, həm də mətndə işləyir.

::: example Satış fakturası şablonu
**Mövzu:** Northwind Traders şirkətindən {{reference}} nömrəli faktura

**Mətn:**
Hörmətli müştəri,

Fakturanız bu məktuba qoşulub. Ödəniş rekvizitləri fakturanın aşağı hissəsindədir.

Bizimlə əməkdaşlıq etdiyiniz üçün təşəkkür edirik.
:::

Alıcının adı və ya məbləğ üçün yertutan yoxdur. Mətni ümumi saxlayın və ya göndərməzdən əvvəl adı əl ilə əlavə edin.

Şablonu olmayan hər şey, məsələn maliyyə hesabatı, mövzu kimi öz başlığı və boş mətnlə açılır.

## Göndərilmiş məktubların jurnalı

Göndərilən hər məktub qeydə alınır. Nəyin, kimə və nə vaxt göndərildiyini görmək üçün təşkilatın yuxarı sağ küncündəki `Emails` keçidini açın. Məktubları bir neçə istifadəçi göndərirsə, açılan siyahı vasitəsilə jurnalı istifadəçiyə görə süzmək olar. `View` düyməsi məktubu göndərildiyi kimi göstərir. Göndərilmiş məktubları dəyişmək olmur.

Jurnal Manager-in məktubu poçt serverinə təhvil verdiyini göstərir. Ünvan sahibinin onu açıb-açmadığını isə bildirmir.

## Birdən çox məktub göndərmək

Fakturalar üçün «hamısını e-poçtla göndər» kimi kütləvi düymə yoxdur. Bütün alıcılara hesabat göndərmək üçün hər hesabatı açıb ayrıca göndərin. Kütləvi çap üçün `Batch View` bir çox sənədi bir səhifədə göstərir: bax [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/).

## Məktublar çatmırsa

| Əlamət | Yoxlayın |
|---|---|
| Yoxlama giriş xətası ilə uğursuz olur | İstifadəçi adı, şifrə, tətbiq şifrəsi |
| Yoxlama bağlantı xətası ilə uğursuz olur | Serverin adı və port. Şəbəkəniz və ya internet provayderiniz portu bloklaya bilər: 587-ni yoxlayın |
| Göndərilib, lakin alıcılar almır | Onların spam qovluğu. Ən yaxşı çatdırılma öz domeninizin ünvanından öz provayderiniz vasitəsilə göndərəndə olur |
| `Email` düyməsi yoxdur | E-poçt sazlamaları hələ yadda saxlanmayıb |
