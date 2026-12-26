---
title: "İlk əməliyyatlarınız"
description: "Yarım saatlıq addım-addım təlimat. Bank hesabı əlavə edin, bir ödəmə və bir mədaxil qeydə alın, alıcıya faktura yazın, ödənişi alın və nəticəni Xülasə tabında oxuyun."
sourceHash: "a1d2e2c4a81c"
---
Bu təlimat yeni, boş təşkilatda əksər bizneslərin hər həftə gördüyü işləri addım-addım keçir. İstəsəniz, test təşkilatından istifadə edin: `Businesses` ekranında «Məşq» adlı təşkilat yaradın və sonra onu silin. Bax: [Test təşkilatında məşq edin](/start/practice-business/).

## 1. Tabları aktivləşdirin

`Customize` üzərinə klikləyin və `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` və `Sales Invoices` tablarını işarələyin. `Update` düyməsini basın.

## 2. Bank hesabı əlavə edin

1. `Bank and Cash Accounts` tabını açın və `New Bank or Cash Account` düyməsini basın.
2. `Name` xanasına hesabı necə adlandırdığınızı yazın, məsələn, «Təşkilatın cari hesabı».
3. `Create` düyməsini basın.

Hesab sıfırdan başlayır. Real hesabınızda artıq pul varsa, bunu Manager-ə `Settings` → `Starting Balances` altında bildirirsiniz. Bax: [İlkin qalıqlar](/accountants/starting-balances/). Bu təlimat üçün qalığı sıfır saxlayın.

İndi `Summary` tabına baxın. `Assets` altında yeni sətir yaranıb: `Cash & cash equivalents`. Bu hesabı Manager sizin üçün əlavə edib.

## 3. Sahibin qoyduğu pulu qeydə alın

Boş hesabdan xərcləmək olmur, ona görə əvvəlcə sahibin pulunu qeydə alın.

1. `Customize` vasitəsilə `Capital Accounts` tabını aktivləşdirin, onu açın, `New Capital Account` düyməsini basın, sahibin adını daxil edin və `Create` düyməsini basın.
2. `Receipts` tabını açın və `New Receipt` düyməsini basın.
3. `Date` xanasında tarixi təyin edin. `Received in` xanasında bank hesabınızı seçin.
4. Birinci sətirdə `Account` xanasında `Capital Accounts` seçin, sonra sahibi seçin.
5. Məbləğ olaraq 5,000 daxil edin. `Create` düyməsini basın.

`Summary` tabında `Cash & cash equivalents` 5,000.00-dır, `Equity` altındakı `Capital Accounts` da həmçinin. Mənfəət hələ də sıfırdır: sahibin pulu gəlir deyil.

## 4. Xərc hesabı yaradın və hesabı ödəyin

Manager hazır gəlir və xərc hesabları siyahısı ilə gəlmir. Təşkilatınıza lazım olanları özünüz yaradırsınız.

1. `Settings` → `Chart of Accounts` bölümünə keçin.
2. `Profit and Loss Statement` tərəfində `New Account` düyməsini basın.
3. Hesaba «İcarə» adını verin və `Create` düyməsini basın. Eyni qaydada «Satış» və «Dəftərxana ləvazimatı» hesablarını yaradın.

İndi icarə haqqını ödəyin:

1. `Payments` tabını açın və `New Payment` düyməsini basın.
2. `Date` xanasında tarixi təyin edin və `Paid from` xanasında bank hesabını seçin.
3. `Payee` xanasında `Other` seçin və icarəyə verənin adını yazın.
4. Sətirdə `Account` xanasında `Rent` hesabını seçin və 800 daxil edin.
5. `Create` düyməsini basın.

İndi `Summary` tabında xərclər altında `Rent` 800.00, xalis zərər 800.00, bankda isə 4,200.00 göstərilir.

## 5. Alıcıya faktura yazın

1. `Customers` tabını açın, `New Customer` düyməsini basın, ad daxil edin və `Create` düyməsini basın.
2. `Sales Invoices` tabını açın və `New Sales Invoice` düyməsini basın.
3. `Issue date` xanasında tarixi təyin edin və `Customer` xanasında alıcını seçin.
4. Sətirdə `Description` xanasına təsvir yazın, `Account` xanasında `Sales` hesabını seçin, `Qty` xanasına 1, `Unit price` xanasına 1,500 daxil edin.
5. `Create` düyməsini basın.

İndi fakturanı alıcının görəcəyi şəkildə görürsünüz. Onu göndərmək üçün `Print`, `PDF` və ya `Email` düymələrindən istifadə edin.

`Summary` tabını yoxlayın: `Accounts receivable` 1,500.00, `Sales` də 1,500.00-dır. Mənfəətiniz 700.00-dır, bank qalığı isə dəyişməyib. Ödənişi alıb-almamağınızdan asılı olmayaraq, satış fakturanın tarixindən sayılır.

`Sales Invoices` siyahısında faktura üzrə `Balance due` 1,500.00 göstərilir.

## 6. Ödənişi alın

1. Fakturanı `View` ilə açın.
2. `Copy to` düyməsinə, sonra `New Receipt` üzərinə klikləyin.
3. Manager alıcını, `Accounts receivable` hesabını, fakturanı və hələ ödənilməmiş məbləği özü doldurur. `Received in` xanasında bank hesabını seçin və `Date` xanasında tarixi təyin edin.
4. `Create` düyməsini basın.

Fakturanın statusu indi `Paid in full` olur. `Summary` tabında `Accounts receivable` yenidən sıfırdır, bankda isə 5,700.00 var. Mənfəət hələ də 700.00-dır, çünki ödəniş sadəcə bir aktivi (sizə olan borcu) başqa aktivə (pula) çevirdi.

## 7. Nəticəni oxuyun

`Summary` tabınız belə görünməlidir:

| Balans | | Mənfəət və zərər | |
|---|--:|---|--:|
| Pul vəsaitləri və onların ekvivalentləri | 5,700.00 | Satış | 1,500.00 |
| Kapital Hesabları | 5,000.00 | İcarə | 800.00 |
| Bölüşdürülməmiş mənfəət | 700.00 | Xalis Mənfəət (Zərər) | 700.00 |

`Retained earnings` Manager-də təşkilatın özündə saxladığı mənfəətin adıdır. O, həmişə indiyədək əldə edilmiş bütün mənfəətə bərabərdir, buna görə də balans tarazlaşır: 5,700 aktiv, 5,000 sahibdən, üstəgəl 700 qazanılmış mənfəət.

İstənilən rəqəmə klikləyin. Hər biri arxasında duran əməliyyatları açır.

## Nə öyrəndiniz

- Daxil olan pul **mədaxildir**. Çıxan pul **ödəmədir**. Hər biri üçün bank və ya kassa hesabı, bir də pulun nə üçün olduğunu göstərən hesab lazımdır.
- **Satış fakturası** faktura yazdığınız gün gəliri və alıcının sizə borcunu qeydə alır. `Accounts receivable` hesabına yazılan **mədaxil** bu borcu bağlayır.
- Bəzi hesabları Manager yaradır. Gəlir və xərc hesablarını siz yaradırsınız.
- `Summary` həmişə cari vəziyyəti göstərir. Heç nəyi ayrıca köçürmək və ya bağlamaq lazım deyil.

## Bundan sonra hara

- [Real işə hazırlıq](/start/setup-checklist/)
- [Bank və kassa hesabları](/banking/bank-accounts/)
- [Satış fakturaları](/sales/sales-invoices/)
- [On dəqiqəyə mühasibat uçotu](/concepts/the-big-picture/), əgər yuxarıdakı sözlər sizin üçün yeni idisə
