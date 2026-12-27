---
title: "Hər əməliyyatın yaratdığı yazılışlar"
description: "Məlumat: Manager-in hər sənəd növündən törətdiyi debet və kredit yazılışları, o cümlədən vergi, ehtiyatlar və xarici valyuta üzrə təsirlər."
sourceHash: "68c539744401"
---
Manager sənədləri saxlayır və baş kitabı onlardan törədir. Bu səhifədə hər sənədin hansı yazılışları yaratdığı göstərilir. Ondan sənədin təsirini qabaqcadan bilmək, hansısa rəqəmi izah etmək üçün, yaxud [API](/admin/api/) vasitəsilə sənəd yaradan proqram yazarkən istifadə edin.

Şərti işarələr:

- **Dt** debet, **Kt** kreditdir.
- Başqa cür göstərilməyibsə, yazılışlar sənədin tarixi ilə aparılır.
- «Sətrin hesabı» sətirdə seçilmiş hesab və ya sətirdəki maddədən irəli gələn hesab deməkdir.
- Nəzarət hesabları həmişə öz subhesabı ilə birlikdə yazılır: alıcı, təchizatçı, işçi, aktiv və s.
- Məbləğlər sənədin məzənnəsi ilə əsas valyutaya çevrilir.

## Heç bir yazılış yaratmayan sənədlər

Bunlar niyyətləri və ya fiziki hərəkətləri qeyd edir. Hesab qalıqlarına heç vaxt təsir etmir.

| Sənəd | Təsir |
|---|---|
| Satış təklifi, alış təklifi | Yoxdur |
| Satış sifarişi | `Qty reserved` |
| Alış sifarişi | `Qty on order` |
| Qaimə-faktura | `Qty on hand` azalır. `Qty to deliver` azalır, yaxud mallara hələ faktura yazılmayıbsa, `Qty to invoice` artır |
| Mal-materialın mədaxili | `Qty on hand` artır. `Qty to receive` azalır, yaxud mallara hələ faktura yazılmayıbsa, `Qty awaiting invoice` artır |
| Mal-materialların daxili yerdəyişməsi | `Qty on hand` anbarlar arasında yerini dəyişir |

Bax: [Manager-in izlədiyi miqdarlar](/inventory/quantities/).

## Bank və kassa

### Mədaxil

| | Hesab |
|---|---|
| Dt | Bank və ya kassa hesabı (`Cash & cash equivalents` daxilində), yekun məbləğ üzrə |
| Kt | Sətrin hesabı, hər sətrin xalis məbləği üzrə |
| Kt | Vergi kodunun hesabı (adətən `Tax payable`), hər sətrin vergisi üzrə |

Əlavə təsirlər:

- Mal-material olan sətir nağd satışdır: o, həmçinin «Satış fakturası» başlığı altında göstərilən satışların maya dəyəri üzrə qoşa yazılışı yaradır, `Qty on hand` və `Qty owned` göstəricilərini azaldır.
- Hesabı olmayan sətir `Suspense` hesabına yazılır.
- `Fixed total` seçimi ilə yekun məbləğlə sətirlər arasındakı istənilən fərq `Suspense` hesabına yazılır.

### Ödəmə

| | Hesab |
|---|---|
| Dt | Sətrin hesabı, hər sətrin xalis məbləği üzrə |
| Dt | Vergi kodunun hesabı, hər sətrin vergisi üzrə |
| Kt | Bank və ya kassa hesabı, yekun məbləğ üzrə |

Mal-material olan sətir `Inventory on hand` hesabını debetləşdirir, `Qty on hand` və `Qty owned` göstəricilərini artırır.

### Hesablararası köçürmə

| | Hesab |
|---|---|
| Dt | Pulun daxil olduğu bank hesabı |
| Kt | Pulun ödənildiyi bank hesabı |

Yazılış birbaşa iki bank hesabı arasında aparılır. `Inter Account Transfers` hesabı yalnız köçürmə hər biri bu hesaba aid edilmiş ayrıca ödəmə və mədaxil kimi qeyd edildikdə istifadə olunur: bax [Hesablararası köçürmələr](/banking/transfers/).

### Bank üzləşdirməsi

Heç bir yazılış yaratmır. Çıxarışdakı qalığı təsdiqlənmiş əməliyyatlarla müqayisə edir.

## Satışlar

### Satış fakturası

| | Hesab |
|---|---|
| Dt | `Accounts receivable` (alıcı, bu faktura), yekun məbləğ üzrə |
| Kt | Sətrin hesabı, hər sətrin xalis məbləği üzrə. Mal-material üçün: `Inventory - sales` və ya həmin malın fərdi gəlir hesabı |
| Kt | Vergi kodunun hesabı, vergi üzrə |

Mal-material olan hər sətir üçün əlavə olaraq:

| | Hesab | Məbləğ |
|---|---|---|
| Dt | `Inventory - cost` və ya həmin malın fərdi xərc hesabı | Miqdar × malın faktura tarixinə vahidinin maya dəyəri |
| Kt | `Inventory on hand` | Eyni məbləğ |

Seçimlər:

| Seçim | Yazılış |
|---|---|
| `Rounding` | Yuvarlaqlaşdırma fərqi `Rounding expense` hesabına |
| `Withholding tax` | Dt `Withholding tax receivable` (alıcı), Kt `Accounts receivable`, tutulmuş məbləğ üzrə |

Miqdarlar: `Qty owned` azalır. `Qty to deliver` artır, yaxud `Also acts as delivery note` işarələnibsə, `Qty on hand` azalır. Mallar fakturadan əvvəl çatdırılıbsa, `Qty to invoice` azalır, `Qty to deliver` isə dəyişmir.

### Kredit not

Satış fakturasının əksidir.

| | Hesab |
|---|---|
| Dt | Sətrin hesabı, xalis məbləğ |
| Dt | Vergi kodunun hesabı, vergi |
| Kt | `Accounts receivable` (alıcı; seçilmiş faktura və ya avtomatik uyğunlaşdırılan faktura) |

Mal-materiallar üçün: Dt `Inventory on hand`, Kt `Inventory - cost`, kredit notun tarixinə vahidin maya dəyəri ilə.

### Gec ödəməyə görə cərimə

| | Hesab |
|---|---|
| Dt | `Accounts receivable` (alıcı, faktura) |
| Kt | `Late payment fees` |

### Alıcıya hesablanacaq iş vaxtı

| Nə vaxt | Dt | Kt |
|---|---|---|
| Daxil edildikdə | `Billable time` (alıcı) | `Billable time - movement` |
| Fakturası yazıldıqda, faktura tarixi ilə | `Billable time - movement` | `Billable time` (alıcı) |
| | (faktura sətri isə `Billable time - invoiced` hesabını kreditləşdirir) | |
| Silindikdə, silinmə tarixi ilə | `Billable time - movement` | `Billable time` (alıcı) |

### Mənbədən vergi mədaxili

| | Hesab |
|---|---|
| Dt | `Withholding tax` |
| Kt | `Withholding tax receivable` (alıcı) |

## Alışlar

### Alış fakturası

| | Hesab |
|---|---|
| Dt | Sətrin hesabı, xalis məbləğ. Mal-material üçün: `Inventory on hand` |
| Dt | Vergi kodunun hesabı, vergi |
| Kt | `Accounts payable` (təchizatçı, bu faktura), yekun məbləğ üzrə |

Seçimlər:

| Seçim | Yazılış |
|---|---|
| `Freight-in` | Daşıma məbləği mal-material sətirlərinə onların dəyərinə mütənasib olaraq əlavə edilir |
| `Withholding tax` | Dt `Accounts payable`, Kt `Withholding tax payable` (təchizatçı) |

Miqdarlar: `Qty owned` artır. `Qty to receive` artır, yaxud `Also acts as goods receipt` işarələnibsə, `Qty on hand` artır. Mallar fakturadan əvvəl qəbul edilibsə, `Qty awaiting invoice` azalır, `Qty to receive` isə dəyişmir.

### Debit not

Alış fakturasının əksidir: Dt `Accounts payable`; Kt sətrin hesabı və ya `Inventory on hand`; Kt vergi.

### Xərc iddiası

| | Hesab |
|---|---|
| Dt | Sətrin hesabı, xalis məbləğ |
| Dt | Vergi kodunun hesabı, vergi |
| Kt | `Paid by` xanasından asılıdır: işçi → `Employee clearing account`; kapital hesabı → `Capital Accounts`; təhtəlhesab xərcləri ödəyən şəxs → `Expense claims` |

## Əmək haqqı

### Əmək haqqı vərəqəsi

| | Hesab | Məbləğ |
|---|---|---|
| Dt | Hər qazanc maddəsinin xərc hesabı | Qazanclar |
| Kt | Hər tutulma maddəsinin hesabı | Tutulmalar |
| Kt | `Employee clearing account` (işçi) | Xalis ödəniş = qazanclar − tutulmalar |
| Dt | İşəgötürənin hər ödəniş maddəsinin xərc hesabı | İşəgötürənin ödənişləri |
| Kt | İşəgötürənin hər ödəniş maddəsinin öhdəlik hesabı | İşəgötürənin ödənişləri |

## Aktivlər

### Köhnəlmə əməliyyatı

| | Hesab |
|---|---|
| Dt | `Fixed assets - depreciation` və ya aktivin fərdi xərc hesabı |
| Kt | `Fixed assets, accumulated depreciation` (aktiv) |

### Amortizasiya əməliyyatı

| | Hesab |
|---|---|
| Dt | `Intangible assets - amortization` |
| Kt | `Intangible assets, accumulated amortization` (aktiv) |

### Əsas vəsaitin və ya qeyri-maddi aktivin uçotdan çıxarılması

Bu, sənəd deyil: aktivdə uçotdan çıxarılma qutusunun işarələnməsindən irəli gəlir. Uçotdan çıxarılma tarixində:

| | Hesab | Məbləğ |
|---|---|---|
| Dt | Toplanmış köhnəlmə (aktiv) | Toplanmış köhnəlmə |
| Dt | `Fixed assets - loss on disposal` və ya seçilmiş hesab | Balans dəyəri |
| Kt | `Fixed assets, at cost` (aktiv) | İlkin dəyər |

Aktivin ilkin dəyəri hesabına yazılmış, tarixi uçotdan çıxarılma günü və ya ondan əvvəl olan satış gəliri silinmədən yaranan zərərə gedən məbləği azaldır. Bax: [Əsas vəsaitlər və köhnəlmə](/assets/fixed-assets/).

## Mal-material ehtiyatları

### Mal-materialın silinməsi

| | Hesab | Məbləğ |
|---|---|---|
| Dt | Seçilmiş silinmə hesabı (standart olaraq: mal-materialların silinmələri üzrə xərc hesabı) | Miqdar × həmin tarixə vahidin maya dəyəri |
| Kt | `Inventory on hand` | Eyni məbləğ |

### İstehsal sifarişi

| | Hesab | Məbləğ |
|---|---|---|
| Kt | `Inventory on hand`, hər material üzrə | Miqdar × vahidin maya dəyəri |
| Kt | Əlavə edilmiş hər qeyri-mal-material xərc hesabı | Daxil edilmiş məbləğ |
| Dt | `Inventory on hand`, hazır məhsul üzrə | Yuxarıdakıların cəmi |

### Vahidin maya dəyəri

Yuxarıda adı çəkilən hər «vahidin maya dəyəri» həmin malın `Settings` → `Inventory Unit Costs` bölməsindəki, tarixi əməliyyat günü və ya ondan əvvəl olan ən son qeydidir. Qeyd yoxdursa, maya dəyəri sıfırdır. Bax: [Mal-materialların maya dəyərinin hesablanması](/inventory/costing/).

## Jurnal yazılışı

Manager-də «Birbaşa Müxabirləşmə» adlanır. Məhz daxil edilmiş debet və kreditlər, üstəgəl vergi kodu istifadə edildiyi yerlərdə vergi sətirləri. Tarazlaşmayan fərq `Suspense` hesabına yazılır.

## İlkin qalıqlar

Hər ilkin qalıq öz hesabına yazılır, qarşı tərəfi isə `Retained earnings` hesabından götürülür. İlkin qalıqlar tarixi olan bütün əməliyyatlardan əvvəl gəlir. Bax: [İlkin qalıqlar](/accountants/starting-balances/).

## Vergi

| Sətirdə | Yazılış |
|---|---|
| Vergisiz məbləğ | Xalis məbləğ sətrin hesabına; vergi əlavə edilir və vergi kodunun hesabına yazılır |
| Vergi daxil məbləğ | Vergi = məbləğ ÷ (100 + dərəcə) × dərəcə, məbləğin içindən çıxarılır; qalanı sətrin hesabına |
| `Reverse charged` kodu | Vergi iki dəfə, debet və kredit kimi yazılır və nəticədə sıfıra bərabər olur |
| `Pass-through (100%)` kodu | Sətrin bütün məbləği vergi kodunun hesabına |
| Bir neçə dərəcəsi olan kod | Hər komponent öz hesabına |

## Manager-in hesabat zamanı əlavə etdiyi yazılışlar

Bunlar saxlanılmır və heç bir sənədə bağlı deyil. Hesabat hər dəfə açıldıqda yenidən hesablanır.

| Yazılış | Nə edir | Bax |
|---|---|---|
| Mənfəətin kapitala aid edilməsi | Gəlir və ya xərc hesabına edilən hər yazılış balansda `Retained earnings` hesabında da nəzərə alınır | [İlin sonu](/accountants/year-end/) |
| Xarici valyutanın yenidən qiymətləndirilməsi | Xarici valyutadakı hər qalığı hesabat tarixinə və ya ondan əvvəlki ən son məzənnə ilə yenidən hesablayır; fərq `Foreign exchange gains (losses)` hesabına | [Məzənnə fərqindən qazanc və zərərlər](/currencies/gains-and-losses/) |
| İnvestisiyaların yenidən qiymətləndirilməsi | Hər investisiyanı miqdar × ən son bazar qiyməti ilə yenidən hesablayır; fərq `Investment gains (losses)` hesabına | [İnvestisiyalar](/assets/investments/) |
| Mənfi ehtiyat | Sizə məxsus miqdarı sıfır və ya mənfi olan malların dəyərini `Inventory on hand` hesabından `Negative inventory clearing` hesabına keçirir | [Mal-materiallarla bağlı problemlər](/inventory/troubleshooting/) |
| Fakturaların avtomatik uyğunlaşdırılması | Faktura göstərilməyən mədaxilləri, ödəmələri və kredit notları ödəmə müddəti sırası ilə fakturalara aid edir | [Ödənişin alınması](/sales/getting-paid/) |
| Kassa metodu | Hesabatda `Cash basis` istifadə edildikdə: hər fakturanın gəlir, xərc və vergisinin ödənilməmiş hissəsini çıxarır | [Mənfəət pul deyil](/concepts/profit-vs-cash/) |
| Bölmələrarası kredit | Əməliyyat bir neçə bölməyə aid olduqda hər bölməni tarazlaşdırır | [Bölmələr və layihələr](/accountants/divisions-and-projects/) |
