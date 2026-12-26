---
title: "Anbarlar, yerdəyişmələr və silinmələr"
description: "Ehtiyatı bir neçə yerdə izləyin, onu bir yerdən başqasına keçirin və itmiş, zədələnmiş və ya istifadə olunmuş ehtiyatı qeydə alın."
sourceHash: "83c1ffe0bb75"
---
## Mal-material anbarları

Ehtiyatı bir neçə yerdə, məsələn, anbarda və mağazada, iki anbarda və ya furqonda saxlayırsınızsa, Manager hər birindəki faktiki miqdarı izləyə bilər.

### Anbarları quraşdırın

`Settings` → `Inventory Locations` bölməsinə keçin. Həmişə bir hazır anbar, yəni standart anbar olur və onun adını dəyişə bilərsiniz. Başqalarını əlavə etmək üçün `New Inventory Location` düyməsini basın. Hər birində `Name` və məcburi olmayan `Code` xanası var.

İlk anbarlarınızı əlavə edəndə artıq əlinizdə olan hər şey standart anbarda olur. Nəyin harada olduğunu sayın, sonra onu [mal-materialların daxili yerdəyişməsi](#inventory-transfers) ilə keçirin.

Anbardan daha istifadə etmirsinizsə, onu redaktə edin və `Inactive` xanasını işarələyin. O, siyahılardan itir, tarixçəsi isə qalır.

### Onlardan istifadə edin

Birdən çox anbarınız olanda malları fiziki olaraq hərəkət etdirən sənədlər yeri soruşur:

| Sənəd | Xana |
|---|---|
| Mal-material mədaxili | `To` |
| Qaimə-faktura | `From` |
| `Also acts as delivery note` işarələnmiş satış fakturası | `Inventory Location` |
| `Also acts as goods receipt` işarələnmiş alış fakturası | `Inventory Location` |
| Mal-materialın olduğu mədaxil, ödəmə və ya xərc iddiası | `Inventory Location` |
| Mal-materialın silinməsi, istehsal sifarişi | `Inventory Location` |

Onu boş qoysanız, standart anbardan istifadə olunur.

### Anbarlar üzrə miqdarlara baxın

- `Inventory Items` tabında mal-materialın `Qty on hand` rəqəmini basın.
- `Reports` → `Inventory Quantity by Location`.

Anbarlar yalnız `Qty on hand` göstəricisinə aiddir. Mülkiyyət və maya dəyəri bütövlükdə mal-material üzrə izlənir: mal-material harada olursa olsun, orta maya dəyəri eynidir.

## Mal-materialların daxili yerdəyişməsi

Yerdəyişmə ehtiyatı bir anbardan başqasına keçirir. O, sizə nə qədər ehtiyatın məxsus olduğunu və onun dəyərini dəyişmir, hesablarınıza da toxunmur.

`Customize` vasitəsilə `Inventory Transfers` tabını işə salın. `New Inventory Transfer` düyməsini basın.

| Xana | Nə daxil etməli |
|---|---|
| `Date` | Malların yerini dəyişdiyi vaxt |
| `Reference` | Məcburi deyil |
| `From` | Malların çıxdığı anbar |
| `To` | Malların getdiyi anbar |
| Sətirlər | `Item`, `Qty` |

`Qty on hand` bir anbarda azalır, o birində artır. Cəmi dəyişmir.

Yerdəyişmə fiziki olaraq orada nə varsa, onu keçirir: mallar hələ sizə məxsus olsa da, artıq alıcıya faktura yazmış olsanız da.

## Mal-materialların silinməsi

Silinmə satışdan başqa səbəbdən yox olmuş ehtiyatı çıxarır:

- zədələnmiş, yararlılıq müddəti bitmiş və ya oğurlanmış mallar,
- inventarizasiya zamanı aşkar edilmiş əskiklik,
- təşkilatın özünün istifadə etdiyi və ya nümunə kimi pulsuz payladığı mallar.

`Inventory Write-offs` tabını işə salın. `New Write-off` düyməsini basın.

| Xana | Nə daxil etməli |
|---|---|
| `Date` | İtkinin baş verdiyi və ya aşkar edildiyi vaxt |
| `Reference` | Məcburi deyil |
| `Inventory Location` | Ehtiyatın olduğu yer |
| `Description` | Səbəb |
| Sətirlər | `Inventory Item`, `Qty` |
| `Account` | Maya dəyərinin yazıldığı xərc hesabı. Adi itkilər üçün standart hesabı saxlayın |
| `Tax Code` | Vergi qaydalarınız öz ehtiyaclarınız üçün götürülmüş mallara vergi tələb edirsə |
| `Project`, `Division` | Onlardan istifadə edirsinizsə |

### Nə edir

`Qty on hand` və `Qty owned` azalır. Mal-materialların həmin tarixdəki vahid maya dəyəri ilə dəyəri `Inventory on hand` hesabından çıxır.

Vahid maya dəyəri 6.00 olan 3 ədədin silinməsi:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Mal-Materialların Silinmələri | 18.00 | |
| Anbarda olan Mal-Materiallar | | 18.00 |

### Başqa hesabın seçilməsi

| Vəziyyət | Hesab |
|---|---|
| Pulsuz paylanmış nümunələr | Marketinq xərcləri hesabı |
| Ofisdə istifadə olunmuş mallar | Müvafiq xərc hesabı |
| Təşkilat üçün avadanlığa çevrilmiş ehtiyat | `Fixed assets, at cost`, sonra həmin aktiv |
| Sahibin götürdüyü mallar | `Capital Accounts` → sahib, götürülən vəsait kimi |

## Tapılan ehtiyat: mədaxil edilmə

Bəzən əlinizdə uçotdakından çox ehtiyat olur: sayım artıq ədədlər aşkar edir, təchizatçı fakturada yazdığından çox mal çatdırıb və ya sildiyiniz mallar yenidən tapılır. Artığın mədaxili üçün ayrıca tab yoxdur. Jurnal yazılışından istifadə edin (Manager onu «Birbaşa Müxabirləşmə» adlandırır).

1. `Journal Entries` → `New Journal Entry`.
2. `Column` → `Item` və `Column` → `Qty` xanalarını işarələyin.
3. Birinci sətirdə mal-materialı seçin. Hesab `Inventory on hand` olur. Tapılmış miqdarı `Qty` xanasına, həmin ədədlərin dəyərini isə `Debit` xanasına daxil edin.
4. İkinci sətirdə eyni məbləği ehtiyat düzəlişləri üçün istifadə etdiyiniz hesabın kreditinə yazın. Adətən silinmələrinizin getdiyi hesab seçilir ki, sayımlardan yaranan artıqlar və əskikliklər bir yerdə qarşılıqlı əvəzləşsin.

Manager dəyəri sizin əvəzinizə hesablamır. Onu siz seçirsiniz:

| Vəziyyət | İstifadə olunacaq dəyər |
|---|---|
| Sayımda aşkar edilmiş artıq ədədlər | Miqdar × mal-materialın cari `Average cost` göstəricisi. Orta dəyər dəyişmir |
| Əvvəllər silinmiş və sonra tapılmış mallar | İlkin silinmənin məbləği ki, o, dəqiq geri çevrilsin |
| Uzun müddət alınmamış mal-material | Uçot qaydalarınız icazə verirsə, miqdar × təchizatçının cari qiyməti |

Orta maya dəyəri 196.06 olan 2 lampanın mədaxil edilməsi:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Anbarda olan Mal-Materiallar (Stolüstü lampa, Miqdar 2) | 392.12 | |
| Mal-Materialların Silinmələri | | 392.12 |

Bir jurnal yazılışı ilə bir neçə mal-materialı mədaxil etmək olar: hər biri üçün debet sətri, cəmi üçün isə bir kredit sətri əlavə edin.

## İnventarizasiya

Ehtiyatınızı müntəzəm sayın: ən azı ilin sonunda.

1. `Inventory Items` siyahısına `Qty on hand` sütununu əlavə edin və onu sayım tabı kimi elektron cədvələ yapışdırmaq üçün `Copy to clipboard` düyməsini basın.
2. Sayın.
3. Sayım nəticəsi Manager-dəki rəqəmdən **az** olan hər mal-material üçün fərq qədər silinmə daxil edin.
4. Sayım nəticəsi **çox** olan hər mal-material üçün əvvəlcə səbəbini tapın. Adətən alış və ya mal-material mədaxili daxil edilməyib, yaxud satış iki dəfə daxil edilib. Bunu düzəldin. Səbəb tapmasanız, artığı mədaxil edin. [Tapılan ehtiyat: mədaxil edilmə](#stock-you-find-writing-on) bölməsinə baxın.
5. `Inventory Cost Correction` əməliyyatını işə salın.

Bir dəfəyə çoxlu silinmə sətri daxil etmək üçün `Batch Create` funksiyasından istifadə edin. [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/) bölməsinə baxın.
