---
title: "Kredit notlar və pulun qaytarılması"
description: "Mal qaytarılanda, səhv olanda və ya endirim ediləndə alıcının borcunu azaldın və pulu geri qaytarın."
sourceHash: "d6652e82c708"
---
Kredit not fakturanın əksidir. O, alıcının sizə olan borcunu azaldır və gəlirinizi də eyni məbləğdə azaldır. Kredit notu bu hallarda yazın:

- alıcı malı qaytarır,
- siz artıq məbləğ hesablamısınız,
- faktura yazdıqdan sonra endirim barədə razılaşmısınız, yaxud
- faktura yazılmamalı idi, amma artıq alıcıdadır.

`Credit Notes` tabını `Customize` vasitəsilə aktivləşdirin.

## Kredit not yaradın

Ən sürətli yol fakturadan başlamaqdır: onu açın, `Copy to` → `New Credit Note`. Manager alıcını və sətirləri köçürür və kredit notu faktura ilə əlaqələndirir. Kreditə aid olmayan sətirləri silin, miqdarları və ya qiymətləri düzəldin.

Və ya `Credit Notes` tabında `New Credit Note` düyməsini basın.

| Xana | Nə daxil etməli |
|---|---|
| `Issue date` | Kredit notun tarixi |
| `Reference` | Kredit notun nömrəsi |
| `Customer` | Borcu azaldılan alıcı |
| `Sales Invoice` | Kredit notun aid olduğu faktura. Manager-in krediti alıcının ən köhnə fakturalarına tətbiq etməsi üçün xanada `Automatic` yazılı qalsın |
| Sətirlər | Nəyin geri qaytarıldığı: fakturadakı ilə eyni mal və ya hesab, miqdar və qiymət |
| `Amounts are tax inclusive` | Fakturadakı kimi |
| `Also acts as delivery note` | Qaytarılan mal-materiallar üçün: mallar bu kredit notla anbara qayıdır |

Miqdarları və məbləğləri müsbət ədədlərlə daxil edin. Kredit not özü artıq «mənfi» deməkdir.

::: tip Heç nə qaytarılmadan qiymətin azaldılması
Mal-materialın qiymətində güzəşt edirsinizsə və mal alıcıda qalırsa, həmin sətirdə `Qty` xanasını boş saxlayın və güzəştin məbləğini `Unit price` xanasına daxil edin. Miqdar olmadıqda kredit not gəliri azaldır, anbar qalığına isə toxunmur.
:::

Qaimə-fakturalardan istifadə edirsinizsə və `Also acts as delivery note` xanasını işarələmirsinizsə, qayıdan malları `Qty` xanası mənfi olan [qaimə-faktura](/sales/delivery-notes/) ilə qeyd edin.

## Nə baş verir

200 üstəgəl 10% vergi məbləğində kredit not:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Satış | 200.00 | |
| Ödənilməli vergi | 20.00 | |
| Debtor borcları (alıcı) | | 220.00 |

- Faktura ödənilməyibsə, onun qalıq borcu 220 azalır.
- Faktura artıq ödənilmişdisə, alıcının hesabında indi 220 kredit qalığı var. Onun vəziyyəti `Overpaid` olur.

Mal-materiallar üçün qaytarılan mallar `Inventory on hand` hesabına qayıdır və satılmış malların maya dəyəri geri çevrilir.

## Pulu geri qaytarın

Alıcının kredit qalığı varsa və onu növbəti dəfəyə saxlamaq əvəzinə pulunu geri istəyirsə, ödəmə qeyd edin:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, sonra alıcını seçin.
3. Sətir: `Account` xanasında `Accounts receivable`, sonra alıcı. Məbləğ: qaytarılan pul.
4. `Create`.

Alıcının qalığı sıfıra qayıdır. Məbləği müsbət ədədlə daxil edin. Qaytarılan pul bir fakturaya aiddirsə, onu `Invoice` xanasında seçin; əks halda `Automatic` olaraq saxlayın.

::: warning Ödəmə yalnız pulu hərəkət etdirir
`Accounts receivable` hesabına yazılan qaytarma ödəməsi gəlirinizi və verginizi azaltmır, malları da anbara qaytarmır. Bunu kredit not edir. Mal qaytarıldığına və ya artıq məbləğ hesablandığına görə alıcıya pul qaytarılmalıdırsa, əvvəlcə kredit not yazın, sonra onun yaratdığı kredit qalığını ödəyin.
:::

## Nağd satış üzrə pulun qaytarılması

Fakturasız, mədaxillə qeyd edilmiş satış heç vaxt `Accounts receivable` hesabından keçməyib, ona görə də kredit notun azaldacağı bir şey yoxdur. Satışı necə qeyd edilibsə, elə də geri çevirin: mənfi ədədlərlə, mədaxil vasitəsilə.

1. İlkin mədaxili açın və `Clone` düyməsini basın və ya `New Receipt` ilə yenisinə başlayın.
2. Pulu qaytarılan hər şey üçün bir sətir saxlayın; `Item` və ya `Account`, həmçinin `Tax Code` satışdakı ilə eyni olsun.
3. Geri qayıdan mallar üçün `Qty` xanasını mənfi edin. `Qty` sütunu yoxdursa, `Column` → `Qty` xanasını işarələyin. Heç nə qaytarılmadan edilən güzəşt üçün `Qty` xanasını boş saxlayın və məbləği mənfi ədədlə daxil edin.
4. `Create`. Mədaxilin yekunu mənfidir: pul bank hesabından çıxır, gəlir və vergi isə azalır.

::: warning Mal satışı üzrə pulu ödəmə ilə qaytarmayın
Ödəmədə mal-material o deməkdir ki, siz onu alırsınız. Bu yolla daxil edilən qaytarma alış kimi qəbul olunur: satışı və onun maya dəyərini geri çevirmir, üstəlik malın orta maya dəyərini dəyişir. Miqdarı mənfi olan mədaxil isə tərsinə satış kimi qəbul olunur. Mallar `Inventory on hand` hesabına qayıdır və satılmış malların maya dəyəri geri götürülür.
:::

Nağd alan şəxs həm də alıcı kimi yaradılıbsa və pulu geri almaqdansa hesabında kredit qalığının olmasını üstün tutursa, bunun əvəzinə kredit not yaza bilərsiniz.

## Hansından istifadə etməli

| Vəziyyət | Nə etməli |
|---|---|
| Fakturada səhv var və o hələ göndərilməyib | Fakturanı redaktə edin |
| Faktura göndərilib və bir hissəsi geri çevrilməlidir | Həmin hissə üçün kredit not |
| Faktura göndərilib və tamamilə səhvdir | Bütün məbləğ üçün kredit not, sonra yeni düzgün faktura |
| Fakturasız nağd satış üzrə pul qaytarılır | Mənfi mədaxil. Bax [Nağd satış üzrə pulun qaytarılması](#refunding-a-cash-sale) |
| Alıcı səhvən artıq ödəyib | Kredit not lazım deyil. Artıq ödəniş onsuz da kredit qalığıdır. Onu ödəmə ilə qaytarın və ya növbəti fakturaya saxlayın |
| Alıcı heç vaxt ödəməyəcək | Vergi qaydalarınız vergini geri almağa imkan verirsə, kredit not; əks halda ümidsiz borc üzrə [jurnal yazılışı](/accountants/journal-entries/) (Manager-də «Birbaşa Müxabirləşmə») |
