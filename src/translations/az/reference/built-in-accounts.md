---
title: "Daxili hesablar"
description: "Məlumat: Manager-in özü yaratdığı bütün hesablar, onların yeri, nəyə görə yarandıqları və nə üçün lazım olduqları."
sourceHash: "1efad2ad0ded"
---
Siz funksiyalardan istifadə etməyə başladıqca Manager [hesablar planınıza](/accountants/chart-of-accounts/) hesablar əlavə edir. Onların adını dəyişə, onlara kod verə və başqa qrupa köçürə bilərsiniz. Onlara ehtiyacı olan funksiya istifadə edildiyi müddətdə bu hesabları silmək olmur. Funksiya daha istifadə edilmədikdə hesablar özləri yox olur.

## Balans: aktivlər

| Hesab | Nə vaxt yaranır | Nəyi göstərir |
|---|---|---|
| `Cash & cash equivalents` | Bank və ya kassa hesabı əlavə etdikdə | Bütün bank və kassa hesablarının cəmi |
| `Accounts receivable` | Alıcı əlavə etdikdə | Alıcıların sizə olan borcu |
| `Inventory on hand` | Mal-material əlavə etdikdə | Sizə məxsus ehtiyatların maya dəyəri |
| `Negative inventory clearing` | Mal-material əlavə etdikdə | Sizə məxsus miqdarı sıfır və ya mənfi olan malların üzərində qalan maya dəyəri. Adətən boş olur |
| `Fixed assets, at cost` | Əsas vəsait əlavə etdikdə | Əsas vəsaitlərə ödədiyiniz məbləğ |
| `Fixed assets, accumulated depreciation` | Əsas vəsait əlavə etdikdə | Bu günə qədər hesablanmış köhnəlmə (mənfi məbləğ) |
| `Intangible assets, at cost` | Qeyri-maddi aktiv əlavə etdikdə | Qeyri-maddi aktivlərə ödədiyiniz məbləğ |
| `Intangible assets, accumulated amortization` | Qeyri-maddi aktiv əlavə etdikdə | Bu günə qədər hesablanmış amortizasiya |
| `Investments` | İnvestisiya əlavə etdikdə | Bazar dəyəri ilə investisiyalar |
| `Special Accounts` | Özəl hesab əlavə etdikdə | Standart nəzarət hesabına bağlı özəl hesabların cəmi |
| `Billable time` | Alıcıya hesablanacaq iş vaxtını qeyd etdikdə | Görülmüş, lakin hələ fakturası yazılmamış iş |
| `Billable expenses` | Alıcı tərəfindən qarşılanan xərcləri aktivləşdirdikdə | Alıcılardan geri alınacaq xərclər |
| `Withholding tax receivable` | `Settings` → `Withholding tax` bölməsində aktivləşdirdikdə | Alıcıların tutduğu və arayışı gözlənilən vergi |
| `Withholding tax` | Mənbədən vergi mədaxilini qeyd etdikdə | Arayışla təsdiqlənmiş, əvəzləşdirə biləcəyiniz ödəmə mənbəyində tutulan vergi |

## Balans: öhdəliklər

| Hesab | Nə vaxt yaranır | Nəyi göstərir |
|---|---|---|
| `Accounts payable` | Təchizatçı əlavə etdikdə | Təchizatçılara olan borcunuz |
| `Tax payable` | Dərəcəsi olan və standart hesaba bağlı vergi kodu əlavə etdikdə | Yığılmış vergi ilə ödənilmiş verginin fərqi: vergi orqanına olan borcunuz |
| `Employee clearing account` | İşçi əlavə etdikdə | Sizin işçilərə, yaxud işçilərin sizə olan borcu |
| `Expense claims` | Təhtəlhesab xərcləri ödəyən şəxs əlavə etdikdə | Təşkilatın xərclərini öz pulu ilə ödəmiş şəxslərə olan borcunuz |
| `Withholding tax payable` | `Settings` → `Withholding tax` bölməsində aktivləşdirdikdə | Təchizatçılardan tutduğunuz və vergi orqanına ödəməli olduğunuz vergi |
| `Interdivisional loan` | Bölmə əlavə etdikdə | Bölmələrin bir-birinə olan borcu. Təşkilat üzrə cəmi sıfıra bərabər olur |

## Balans: kapital

| Hesab | Nə vaxt yaranır | Nəyi göstərir |
|---|---|---|
| `Retained earnings` | Həmişə | Bu günə qədərki bütün mənfəət və zərər, üstəgəl ilkin qalıqların qarşı tərəfi və birbaşa yazılışlar |
| `Capital Accounts` | Kapital hesabı əlavə etdikdə | Sahiblərin payları |
| `Inter Account Transfers` | Bank və ya kassa hesabı əlavə etdikdə | Ayrı-ayrı ödəmə və mədaxil kimi qeyd edilən köçürmələr üçün tranzit hesab. Sıfır olmalıdır |
| `Suspense` | Həmişə, lakin yalnız qalığı olduqda göstərilir | Manager-in yerləşdirə bilmədiyi məbləğlər. Sıfır olmalıdır |

## Mənfəət və zərər: gəlirlər

| Hesab | Nə vaxt yaranır | Nəyi göstərir |
|---|---|---|
| `Inventory - sales` | Mal-material əlavə etdikdə | Mal-materialların satışı |
| `Billable time - invoiced` | Alıcıya hesablanacaq iş vaxtını qeyd etdikdə | Fakturası yazılmış vaxt |
| `Billable time - movement` | Alıcıya hesablanacaq iş vaxtını qeyd etdikdə | Qeyd edilmiş vaxt ilə fakturası yazılmış və ya silinmiş vaxtın fərqi |
| `Billable expenses - invoiced` | Alıcı tərəfindən qarşılanan xərcləri aktivləşdirdikdə | Alıcıya yenidən hesablanmış xərclər |
| `Late payment fees` | Gec ödəməyə görə cərimə qeyd etdikdə | Alıcılara hesablanmış cərimələr |
| `Investment gains (losses)` | İnvestisiya əlavə etdikdə | İnvestisiyaların bazar dəyərindəki dəyişiklik |

## Mənfəət və zərər: xərclər

| Hesab | Nə vaxt yaranır | Nəyi göstərir |
|---|---|---|
| `Inventory - cost` | Mal-material əlavə etdikdə | Satılmış mal-materialların maya dəyəri |
| Mal-Materialların Silinmələri | Mal-materialın silinməsini qeyd etdikdə | Silinmiş ehtiyatların maya dəyəri |
| `Billable expenses - cost` | Alıcı tərəfindən qarşılanan xərcləri aktivləşdirdikdə | Alıcıya yenidən hesablanmış xərclərin maya dəyəri |
| `Fixed assets - depreciation` | Əsas vəsait əlavə etdikdə | Dövr üzrə köhnəlmə |
| `Fixed assets - loss on disposal` | Əsas vəsaiti uçotdan çıxardıqda | Uçotdan çıxarılmış aktivlərin balans dəyəri ilə satışdan gələn vəsaitin fərqi |
| `Intangible assets - amortization` | Qeyri-maddi aktiv əlavə etdikdə | Dövr üzrə amortizasiya |
| `Intangible assets - loss on disposal` | Qeyri-maddi aktivi uçotdan çıxardıqda | Uçotdan çıxarılmış qeyri-maddi aktivlərin balans dəyəri ilə satışdan gələn vəsaitin fərqi |
| `Foreign exchange gains (losses)` | Xarici valyuta əlavə etdikdə | Reallaşdırılmış və reallaşdırılmamış məzənnə mənfəətləri və zərərləri |
| `Rounding expense` | Satış fakturasında `Rounding` seçimindən istifadə etdikdə | Yuvarlaqlaşdırma fərqləri |

## Nəzarət hesabları və onların fərdi variantları

Yuxarıdakı balans hesablarının çoxu nəzarət hesabıdır (Manager onları «Müxabirləşmə üçün Xüsusi Hesablar» adlandırır): bu, köməkçi kitabın cəmini göstərən bir sətirdir. `Settings` → `Control Accounts` bölməsində hər növdən əlavə nəzarət hesabları yarada və qeydləri onlara bağlaya bilərsiniz. Standart hesabdan heç nə istifadə etmədikdə o yox olur. Bax: [Nəzarət hesabları](/accountants/control-accounts/).

## Özünüz yaratdığınız hesablar

Qalan hər şey: xidmətlər üzrə satış hesablarınız, bütün adi xərclər, kreditlər, nizamnamə kapitalı, hesablanmış öhdəliklər və qabaqcadan ödənişlər. Bax: [Hesablar planı](/accountants/chart-of-accounts/).
