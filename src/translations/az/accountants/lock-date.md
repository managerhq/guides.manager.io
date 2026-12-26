---
title: "Qadağa tarixi"
description: "Bitmiş dövrdəki əməliyyatların əlavə edilməsinin, dəyişdirilməsinin və ya silinməsinin qarşısını alın."
sourceHash: "39a4e0c0ca23"
---
Manager hesabatlarını sənədləriniz əsasında hesabladığı üçün köhnə sənədi dəyişmək köhnə hesabatları da dəyişir. Dövr açıq olanda bu faydalıdır, dövr üzrə hesabat verildikdən sonra isə təhlükəlidir. Qadağa tarixi bitmiş dövrləri qoruyur.

## Təyin edin

1. `Settings` → `Lock Date` bölümünə keçin.
2. `Lock accounting periods` xanasını işarələyin.
3. Qorumaq istədiyiniz dövrün son gününü `Until` xanasına daxil edin.
4. `Update` düyməsini basın.

Qadağa tarixi təyin edilmiş olduqda təşkilatın yuxarısında qıfıl görünür. Tarixi görmək üçün kursoru onun üzərinə gətirin. Birbaşa `Lock Date` formasına keçmək üçün ona klikləyin.

## Nəyi bloklayır

Tarixi qadağa tarixində **və ya ondan əvvəl** olan əməliyyatları:

- yaratmaq,
- silmək və ya
- hesablara təsir edəcək şəkildə redaktə etmək olmaz.

Bağlı əməliyyatda rəqəmlərə təsir etməyən şeyləri, məsələn, təsviri yenə də düzəldə bilərsiniz.

O, həmçinin bunları bloklayır:

- tarixi bağlı dövrə düşən məzənnələr və mal-materialların vahid maya dəyərləri,
- bağlı əməliyyatlar üçün `Batch Delete`,
- tarixi qadağa tarixində və ya ondan əvvəl olan idxal edilmiş bank çıxarışı sətirləri: onlar ötürülür.

`Inventory Cost Correction` yalnız qadağa tarixindən sonrakı tarixləri yenidən hesablayır.

## Nə vaxt irəli çəkməli

| Nə vaxt | Qadağa tarixini buna təyin edin |
|---|---|
| Bir dövr üzrə vergi bəyannaməsini təqdim etmisiniz | Həmin dövrün son günü |
| Mühasibiniz illik hesabatları tamamlayıb | İlin son günü |
| Bir ayı bitirib yoxlamısınız | Aylar üzrə nəzarət istəyirsinizsə, həmin ayın son günü |

## Bağlı dövrün dəyişdirilməsi

Bağlı dövrdə nəyisə düzəltməlisinizsə:

1. `Settings` → `Lock Date` bölümünə keçin və tarixi geri çəkin və ya xananın işarəsini götürün.
2. Dəyişikliyi edin.
3. Qadağa tarixini yenidən təyin edin.

Qadağa söndürülmüş olduqda qıfıl açıq göstərilir ki, onu yenidən yandırmağı unutmayasınız.

Qadağa tarixi təhlükəsizlik maneəsi deyil, təsadüfi səhvlərdən qorunma vasitəsidir: `Lock Date` sazlamasını aça bilən hər kəs onu dəyişə bilər. Server və bulud nəşrlərində bu icazəni yalnız ona sahib olmalı şəxslərə verin. Bax: [İstifadəçilər və hüquqlar](/admin/users-and-permissions/).

::: warning Qadağanı götürməzdən əvvəl düşünün
Dövrün rəqəmləri artıq vergi orqanına, banka və ya səhmdarlara təqdim edilibsə, dəyişiklik o deməkdir ki, uçot təqdim edilmiş hesabatla daha üst-üstə düşmür. Çox vaxt düzəlişi cari dövrdə etmək və səbəbini qeyd etmək daha yaxşıdır.
:::
