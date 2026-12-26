---
title: "Geri qaytarılmış və ləğv edilmiş ödənişlər"
navTitle: "Geri qaytarılmış ödənişlər"
description: "Alıcının çeki ödənilmədən geri qaytarıldıqda və ya bank artıq qeydə aldığınız mədaxili geri götürdükdə nə etməli."
sourceHash: "15e4fd83a520"
---
Alıcıdan mədaxili qeydə aldınız. Sonra çek ödənilmədən geri qaytarılır və ya bank pulun hesaba daxil olmasını ləğv edir. Alıcının sizə borcu hələ də qalır və uçotunuz bunu göstərməlidir.

Üç düzəliş üsulundan hansını seçəcəyiniz bir sualdan asılıdır: **pul nə vaxtsa bank çıxarışınızda görünübmü?**

| Bankda nə baş verib | Manager-də nə etməli |
|---|---|
| Hələ heç nə. Çek yenidən təqdim olunacaq | Mədaxili gözləmədə saxlayın |
| Heç nə. Çek dəyərsizdir və çıxarışınıza heç vaxt düşməyib | Mədaxili silin |
| Pul çıxarışda görünüb, sonra isə geri götürülüb | Ləğvi ödəmə kimi qeydə alın |

## Gözləmədə saxlayın

Problem müvəqqəti olduqda və bank çeki yenidən qəbul edəcəksə, bu üsuldan istifadə edin.

Mədaxili redaktə edin, `Cleared` xanasında `On a later date` seçin və tarixi boş saxlayın. İndi mədaxilin vəziyyəti `Pending` olur. Çek nəhayət bankdan keçdikdə tarixi daxil edin.

Bu üsul yalnız `Can have pending transactions` işarələnmiş bank hesabı üçün işləyir. Bax [Bank və kassa hesabları](/banking/bank-accounts/).

## Mədaxili silin

Heç vaxt ödənilməmiş çek ümumiyyətlə ödəniş olmaması ilə eynidir. Əgər o, bank çıxarışınızda heç vaxt görünməyibsə, mədaxili silin. Faktura yenidən ödənilməmiş olur.

::: warning Nağd satış üçün deyil
Mədaxil arxasında satış fakturası olmayan nağd satış idisə, mədaxil satışın və anbardan çıxan malların yeganə qeydidir. Onu silmək satışı silir. Bunun əvəzinə onu aşağıda təsvir olunduğu kimi ləğv edin.
:::

## Ləğvi qeydə alın

Bank pulun daxil olmasını qeydə alıb sonra onu geri götürübsə, çıxarışınızda iki sətir olur: pul daxil olub və pul çıxıb. Uçotunuzda hər ikisi olmalıdır, əks halda hesab [üzləşməyəcək](/banking/reconciliation/).

İlkin mədaxili saxlayın. Çıxan pul üçün ödəmə qeydə alın:

| Xana | Nə daxil edilir |
|---|---|
| `Date` | Bankın pulun daxil olmasını ləğv etdiyi tarix |
| `Paid from` | Bank hesabı |
| `Payee` | `Customer`, sonra alıcını seçin |
| `Account` | `Accounts receivable`, sonra alıcı, sonra mədaxilin aid edildiyi eyni faktura |
| Məbləğ | Çekin məbləği |
| `Description` | Məsələn, «1234 nömrəli çek ödənilmədən geri qaytarılıb» |

| Hesab | Debit | Kredit |
|---|--:|--:|
| Debtor borcları (alıcı) | 550.00 | |
| Pul vəsaitləri və onların ekvivalentləri (bank hesabı) | | 550.00 |

Faktura yenidən ödənilməmiş olur və ödəmə müddəti keçibsə, gecikmiş kimi göstərilir.

Bank çıxarışlarını idxal edirsinizsə, ləğv kateqoriyalaşdırılmamış ödəmə kimi özü gəlir. Onu eyni qaydada kateqoriyalaşdırın.

### Faktura olmayıbsa

Nağd satışda yenidən açılacaq faktura yoxdur, ola bilsin, alıcı kartı da yoxdur. Alıcını yaradın, sonra ödəməni faktura seçmədən `Accounts receivable` hesabına və həmin alıcıya qeydə alın. Satış və mal hərəkəti olduğu kimi qalır, alıcının isə indi sizə borcu var.

Alıcı düzgün qaydada ödədikdə `Accounts receivable` hesabına və həmin alıcıya mədaxil qeydə alın. Heç vaxt ödəməsə, qalığı ümidsiz borc kimi silin: bax [Jurnal yazılışları](/accountants/journal-entries/#write-off-a-bad-debt).

## Bankın haqqı

Geri qaytarılmış çekə görə bankın sizdən tutduğu haqq ayrıca ödəmədir: `Payee` bankdır, hesab isə bank xərcləri üzrə xərc hesabınızdır.

Haqqı alıcıya ödətdirirsinizsə, bunun üçün ayrıca satış fakturası yazın. Onu ləğvə əlavə etməyin.
