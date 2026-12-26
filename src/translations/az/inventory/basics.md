---
title: "Mal-materialların əsasları"
description: "Mal-material nədir, necə yaradılır və onu alıb-satanda nə baş verir."
sourceHash: "8b1343ea0c40"
---
Mal-material aldığınız və ya istehsal etdiyiniz, saxladığınız və satdığınız fiziki bir şeydir. Manager onun haqqında iki şeyi izləyir: sizdə **neçə ədəd** var və onlar **sizə neçəyə başa gəlib**.

Miqdarları və ya hər məhsul üzrə mənfəəti bilmək lazımdırsa, mal-materiallardan istifadə edin. Yalnız xidmət satırsınızsa və ya malları alıb dərhal istifadə edirsinizsə, onlara ehtiyacınız yoxdur. Dəfələrlə faktura yazdığınız xidmətlər və haqlar üçün qeyri-mal-material maddələrindən istifadə edin: [Satış fakturaları](/sales/sales-invoices/) bölməsinə baxın.

## Bir abzasda əsas fikir

Ehtiyat almaq xərc deyil. Bu zaman pul mala dəyişdirilir və mallar balansınızda `Inventory on hand` hesabında qalır. Mal-materialı satanda iki şey baş verir: satış qiyməti gəlirdir (`Inventory - sales`), həmin mal-materialın maya dəyəri isə `Inventory on hand` hesabından xərcə (`Inventory - cost`) keçir. Aradakı fərq satışdan əldə etdiyiniz ümumi mənfəətdir.

## Mal-material yaradın

`Customize` vasitəsilə `Inventory Items` tabını işə salın. Onu açın və `New Inventory Item` düyməsini basın.

| Xana | Nə edir |
|---|---|
| `Item code` | Məcburi deyil. Anbar kodu və ya SKU. «kod - ad» şəklində göstərilir. Seriya nömrələrindən istifadə etməyin: hər ədəd ayrıca mal-materiala çevrilərdi |
| `Item name` | Mal-materialın sənədlərdəki adı |
| `Unit Name` | Məcburi deyil: ədəd, qutu, kq, metr. Miqdarlardan sonra çap olunur. Mal-materialın bir ölçü vahidi olur, ona görə də onu həmin vahidlə alın, satın və sayın |
| `Valuation method` | İstifadə etdiyiniz üsulu qeyd edən nişan. Manager-in maya dəyərini necə hesabladığı barədə [Mal-materialların maya dəyərinin hesablanması](/inventory/costing/) bölməsinə baxın |
| `Division` | Bölmələrdən istifadə edirsinizsə |
| `Control account` | Mal-materiallar üçün xüsusi nəzarət hesabları yaratmısınızsa |
| `Reorder point` | `Qty desired` xanasını, yəni saxlamaq istədiyiniz səviyyəni təyin etmək üçün işarələyin. Onda Manager neçə ədəd sifariş verməli olduğunuzu göstərir |
| `Custom income account` | Bu mal-materialın satışlarını `Inventory - sales` hesabından başqa hesaba yönəltmək üçün işarələyin |
| `Custom expense account` | Onun satış maya dəyərini `Inventory - cost` hesabından başqa hesaba yönəltmək üçün işarələyin |
| `Autofill` → `Line description` | Mal-material seçiləndə sətrə yazılan mətn |
| `Autofill` → `Purchases` → `Unit price` | Adi alış qiymətiniz |
| `Autofill` → `Sales` → `Unit price` | Adi satış qiymətiniz |
| `Autofill` → `Tax Code` | Sətrə qoyulan vergi kodu |
| `Hide item name on printed documents` | Yalnız kodu çap edir |
| `Inactive` | Artıq satmadığınız mal-materialı gizlədir |

Mal-materialın avtomatik doldurulan qiymətlərini və ya mətnini sonradan dəyişmək yalnız yeni sənədlərə təsir edir. Artıq daxil etdiyiniz sənədlərdə rəqəmlər olduğu kimi qalır.

Yeni mal-materialın miqdarı olmur. Artıq əlinizdə olan ehtiyat üçün ilkin qalıq daxil edin: [İlkin qalıqlar](/accountants/starting-balances/) bölməsinə baxın.

İlk mal-materialı əlavə edəndə hesablar planınızda dörd hesab yaranır:

| Hesab | Növ | Nəyi əks etdirir |
|---|---|---|
| `Inventory on hand` | Aktiv | Sizə məxsus ehtiyatın maya dəyəri |
| `Inventory - sales` | Gəlir | Mal-materialların satışı |
| `Inventory - cost` | Xərc | Satdığınız mal-materialların maya dəyəri |
| `Negative inventory clearing` | Aktiv | Adətən boş olur. [Mal-materiallarla bağlı problemlər](/inventory/troubleshooting/) bölməsinə baxın |

## Ehtiyat alın

Alış fakturasının (və ya yerindəcə ödəyirsinizsə, ödəmənin) sətrində mal-materialı seçin. Miqdarı və ödədiyiniz qiyməti daxil edin.

Hər biri 5.00 olan 10 ədədin alışı:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Anbarda olan Mal-Materiallar | 50.00 | |
| Kreditor Borcları | | 50.00 |

Hələ heç bir xərc yoxdur.

## Ehtiyat satın

Satış fakturasının (və ya nağd satışda mədaxilin) sətrində mal-materialı seçin. Miqdarı və satış qiymətini daxil edin.

Hər biri 5.00-a başa gəlmiş 4 ədədin 12.00-dan satışı:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Debtor borcları | 48.00 | |
| Mal-Materillar - satış | | 48.00 |
| Mal-Materillar - maya dəyəri | 20.00 | |
| Anbarda olan Mal-Materiallar | | 20.00 |

Ümumi mənfəət: 28.00. İkinci cüt sətri heç vaxt özünüz yazmırsınız. Manager onları mal-materialın satış tarixindəki vahid maya dəyərindən istifadə edərək əlavə edir.

::: warning Bunun işləməsi üçün etməli olduğunuz iki şey
**1. Malların fiziki olaraq nə vaxt gəldiyini və nə vaxt getdiyini Manager-ə bildirin.** Faktura malların kimə məxsus olduğunu dəyişir. `Also acts as goods receipt` (alış fakturaları) və ya `Also acts as delivery note` (satış fakturaları) xanasını işarələməsəniz, yaxud ayrıca mal-material mədaxili və qaimə-faktura daxil etməsəniz, faktura malları rəfinizə qoymur və rəfinizdən götürmür. [Manager-in izlədiyi miqdarlar](/inventory/quantities/) bölməsinə baxın.

**2. Vahid maya dəyərlərini yeni saxlayın.** Satışın maya dəyəri mal-materialın vahid maya dəyərindən götürülür, vahid maya dəyərləri isə `Inventory Cost Correction` əməliyyatını işə salanda yenilənir. Mal-materialın vahid maya dəyəri yoxdursa, onun satışları sıfır maya dəyəri ilə qeydə alınır. [Mal-materialların maya dəyərinin hesablanması](/inventory/costing/) bölməsinə baxın.
:::

## Qaytarmalar və dəyişdirmələr

Faktura yazdığınız alıcıdan geri qayıdan mallar [kredit notu](/sales/credit-notes/) ilə qeydə alınır. Sizə faktura yazmış təchizatçıya geri göndərdiyiniz mallar [debit notu](/purchases/debit-notes/) ilə qeydə alınır.

Malların haqqı yerindəcə ödənildiyi üçün faktura yoxdursa, dəyişdirməni bir sənəddə qeydə ala bilərsiniz. Hər mal-materiala ayrıca sətir ayırın və qaytarılan mal-material üçün **mənfi** miqdar daxil edin.

| Kim | Sənəd | Müsbət miqdar | Mənfi miqdar |
|---|---|---|---|
| Alıcı mal-materialı dəyişdirir | Mədaxil | Alıcının götürdüyü mal-material | Alıcının geri gətirdiyi mal-material |
| Siz təchizatçı ilə mal-materialı dəyişdirirsiniz | Ödəmə | Aldığınız mal-material | Geri göndərdiyiniz mal-material |

Qaytarılan mal-material üçün ilkin satışdakı və ya alışdakı qiymətdən və vergi kodundan istifadə edin. Yekun məbləğ qiymətlər arasındakı fərqdir. Mənfi yekun pulun əks istiqamətdə getdiyini bildirir: mədaxildə siz pulu alıcıya qaytarırsınız.

::: example
Lampa üçün nağd 195 ödəmiş alıcı onu geri gətirir və əvəzində qiyməti 87 olan lampa dəstini götürür. İki sətirli mədaxil daxil edin: lampa dəsti, miqdar 1, qiymət 87 və lampa, miqdar −1, qiymət 195. Yekun −108-dir, yəni geri verdiyiniz məbləğ. Lampaların sayı bir ədəd artır, lampa dəstlərinin sayı bir ədəd azalır.
:::

Alıcı üçün mədaxildən, təchizatçı üçün ödəmədən istifadə edin, əksinə yox. Mədaxil öz sətirlərini satış sayır, ona görə də qaytarılan mal-material gəliri və satışın maya dəyərini geri çevirir. Ödəmə öz sətirlərini alış sayır, ona görə də qaytarılan mal-material `Inventory on hand` hesabından daxil etdiyiniz qiymətlə çıxır.

## «Mal-Material» tabını oxuyun

Siyahı bu sütunlarla başlayır:

| Sütun | Mənası |
|---|---|
| `Item name` | |
| `Qty owned` | Sizə neçə ədəd məxsusdur |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Sizə məxsus ehtiyatın sizə neçəyə başa gəldiyi. Bu sütunun cəmi `Inventory on hand` hesabınızın qalığıdır |

Daha çox miqdar sütunu var. Onları `Edit columns` ilə əlavə edin. Hamısı [Manager-in izlədiyi miqdarlar](/inventory/quantities/) bölməsində izah olunub.

Arxasındakı əməliyyatları görmək üçün istənilən rəqəmi basın.

## İşləyən sadə quraşdırma

Qaimə-fakturaya və mal-material mədaxilinə ehtiyacı olmayan kiçik mağaza və ya ticarətçi üçün:

1. `Inventory Items`, `Suppliers`, `Purchase Invoices` tablarını, nisyə satırsınızsa, `Customers` və `Sales Invoices` tablarını da işə salın.
2. Alış fakturaları üçün `Form Defaults` bölməsində `Also acts as goods receipt` xanasını işarələyin. Satış fakturaları üçün `Form Defaults` bölməsində `Also acts as delivery note` xanasını işarələyin.
3. Mal-materiallarınızı satış qiymətləri ilə yaradın.
4. Alışları və satışları baş verdikcə daxil edin.
5. Ayda bir dəfə və ya mənfəətə baxmazdan əvvəl `Inventory Cost Correction` əməliyyatını işə salın.
6. Vaxtaşırı ehtiyatınızı sayın və fərqi silin. [Anbarlar, yerdəyişmələr və silinmələr](/inventory/locations-and-write-offs/) bölməsinə baxın.

## Hesabatlar

| Hesabat | Nəyi göstərir |
|---|---|
| `Inventory Value Summary` | Dövr ərzində hər mal-material üzrə: ilkin dəyər, alışlar, istehsal, düzəlişlər, satışın maya dəyəri, son dəyər |
| `Inventory Quantity Summary` | Eyni məlumat ədədlə |
| `Inventory Profit Margin` | Hər mal-material üzrə satış, satışın maya dəyəri, mənfəət və marja |
| `Inventory Price List` | Satış qiymətləriniz |
| `Inventory Quantity by Location` | Hər anbardakı faktiki miqdar |
