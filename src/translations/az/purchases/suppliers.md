---
title: "Təchizatçılar"
description: "Borca mal və xidmət aldığınız təşkilatları əlavə edin və hər birinə nə qədər borcunuz olduğunu izləyin."
sourceHash: "d66bb6988759"
---
Manager-də təchizatçı sizə sonradan ödədiyiniz fakturalar göndərən tərəfdir. Yerindəcə pulunu ödədiyiniz şeylər üçün təchizatçı qeydi lazım deyil: [ödəmə](/banking/receipts-and-payments/) qeydə alın və adı əllə yazın.

`Customize` vasitəsilə `Suppliers` tabını aktivləşdirin.

## Təchizatçı əlavə edin

`Suppliers` tabını açın, `New Supplier` düyməsini klikləyin, formanı doldurun və `Create` düyməsini klikləyin.

| Xana | Nə edir |
|---|---|
| `Name` | Təchizatçının adı |
| `Code` | Məcburi deyil. Adın əvəzinə onu yaza bilərsiniz |
| `Credit limit` | Təchizatçının sizə icazə verdiyi ən böyük borc. Manager nə qədər qaldığını göstərir |
| `Currency` | Xarici valyutalarınız varsa görünür. Onda təchizatçı üzrə sifarişlər, fakturalar və debit notlar həmin valyutada olur |
| `Address` | Alış sifarişlərində çap edilir |
| `Email` | Alış sifarişini e-poçtla göndərəndə istifadə edilir |
| `Division` | Bölmələrdən istifadə edirsinizsə görünür |
| `Control account` | Təchizatçılar üçün fərdi nəzarət hesabları yaratmısınızsa görünür |
| `Inactive` | Təchizatçını siyahılardan gizlədir |

Əməliyyatları olan təchizatçını silmək olmaz, çünki əməliyyatlar təchizatçısız qalardı. Bunun əvəzinə `Inactive` xanasını işarələyin. Aktiv olmayan təchizatçılar `Suppliers` siyahısının sonunda solğun rəngdə qalır; orada onları redaktə edə və işarəni yenidən götürə bilərsiniz.

`Code` yalnız sürətli daxiletmə üçün faydalı deyil: o, eyni adlı iki təchizatçını və ya ayrı-ayrı təchizatçı kimi yaratdığınız bir şirkətin iki sifariş şöbəsini bir-birindən fərqləndirir. Təchizatçı haqqında başqa bir məlumatı, məsələn əlaqələndirici şəxsi qeydə almaq üçün [fərdi xana](/customize/custom-fields/) əlavə edin.

## Siyahını oxuyun

| Sütun | Mənası |
|---|---|
| `Accounts payable` | Hazırda təchizatçıya olan borcunuz, onun valyutasında. Əməliyyatları görmək üçün klikləyin |
| `Status` | Qalıq sıfırdırsa `Paid`, siz ona borclusunuzsa `Unpaid`, o sizə borcludursa `Overpaid` |
| `Available credit` | `Credit limit` çıxılsın `Accounts payable` |
| `Qty to receive` | Təchizatçının fakturasını yazdığı, lakin hələ gəlməmiş mallar |
| `Qty awaiting invoice` | Gəlmiş, lakin təchizatçının hələ fakturasını yazmadığı mallar |
| `Withholding tax payable` | Təchizatçıya ödəmələrdən tutduğunuz və vergi orqanına hələ ödəmədiyiniz vergi |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Hər birindən neçə dənə olduğu. Onları görmək üçün klikləyin |

`Accounts payable` sütununun cəmi mühasibat balansınızdakı `Accounts payable` sətridir.

## Hesabatlar və borcların müddətlər üzrə təhlili

| Hesabat | Nə göstərir |
|---|---|
| `Aged Payables` | Ödənilməmiş təchizatçı fakturaları, nə qədər gecikdiklərinə görə. Ödəmələri planlaşdırmaq üçün istifadə edin |
| `Supplier Summary` | Dövr ərzində hər təchizatçı üzrə ilkin qalıq, faktura yazılmış məbləğ, ödənilmiş məbləğ və son qalıq |
| `Supplier Statements (Unpaid Invoices)` | Bir təchizatçının ödənilməmiş fakturaları |
| `Supplier Statements (Transactions)` | Dövr ərzində bir təchizatçı ilə bütün əməliyyatlar; onun sizə göndərdiyi üzləşmə aktı ilə tutuşdurmaq üçün |

Təchizatçı hesabatları sizin öz istifadəniz üçündür. Onlar nadir hallarda təchizatçıya göndərilir.

`Supplier Statements (Transactions)` hesabatında debet və kredit borcunuzun nöqteyi-nəzərindən göstərilir: faktura kreditdir, çünki borcu artırır, ödəmə isə debetdir.

Hesabatda yalnız `Accounts payable` hesabından keçənlər olur. Xərc hesabına adi ödəmə ilə ödədiyiniz faktura, hətta `Payee` kimi təchizatçını seçmiş olsanız belə, orada olmur.

## Təchizatçılar sizə ümumiyyətlə lazım olmayanda

Hər fakturanı gələn kimi ödəyirsinizsə, `Suppliers` və `Purchase Invoices` tablarından imtina edə və hər fakturanı xərc hesabına ödəmə kimi qeydə ala bilərsiniz. Onda nə qədər borcunuz olduğunu görmək imkanını itirirsiniz, çünki heç vaxt uzun müddət borclu qalmırsınız.

İkisini qarışdıra bilərsiniz: sizə borca satan təchizatçılar üçün fakturalar, mağaza, kommunal xidmətlər və kartla alınan hər şey üçün adi ödəmələr. Unutmayın ki, adi ödəmə təchizatçıda olan depozitinizi və ya kreditinizi sərf etmir və həmin təchizatçının tarixçəsinə düşmür. Bunun üçün alış fakturası daxil edin və onu ödəyin.

Təchizatçılardan və alış fakturalarından bu hallarda istifadə edin:

- fakturaları aldıqdan bir müddət sonra ödəyirsiniz,
- xərclərin ödədiyiniz ayda deyil, aid olduqları ayda nəzərə alınmasını istəyirsiniz,
- anbar mallarını borca alırsınız, yaxud
- borclarınızın siyahısına ehtiyacınız var.
