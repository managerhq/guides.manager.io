---
title: "Debit notlar"
description: "Mal qaytarıldıqda, təchizatçı artıq məbləğ hesabladıqda və ya güzəşt verdikdə təchizatçıya olan borcunuzun azalmasını qeydə alın."
sourceHash: "c7f8e7cf32bd"
---
Debit not kredit notun alış tərəfindəki qarşılığıdır. O, təchizatçıya olan borcunuzu və qeydə aldığınız xərci və ya ehtiyatı azaldır.

Təchizatçılar sizə göndərdikləri sənədi adətən «kredit not» adlandırırlar, çünki onların tərəfindən baxdıqda bu, məhz kredit notdur. Manager-də siz onu debit not kimi daxil edirsiniz.

Debit notdan bu hallarda istifadə edin:

- malı təchizatçıya qaytarırsınız,
- təchizatçı artıq məbləğ hesablayıb və bunu düzəldir, yaxud
- təchizatçı faktura yazıldıqdan sonra sizə güzəşt verir.

`Customize` vasitəsilə `Debit Notes` tabını aktivləşdirin.

## Debit not yaradın

Alış fakturasından: `Copy to` → `New Debit Note`. Aidiyyəti olmayan sətirləri silin, qalanlarını isə düzəldin.

Yaxud `New Debit Note` düyməsini klikləyin.

| Xana | Nə daxil edilir |
|---|---|
| `Issue date` | Təchizatçının kredit sənədindəki tarix |
| `Reference` | Təchizatçının sənədinin nömrəsi |
| `Supplier` | Sənədi kimin göndərdiyi |
| `Purchase Invoice` | Sənədin aid olduğu faktura; yaxud `Automatic` vəziyyətində saxlayın |
| Sətirlər | Fakturadakı mal-materiallar və ya hesablar, geri qaytarılan miqdar və qiymətlərlə |
| `Also acts as goods receipt` | Qaytarılan mal-materiallar üçün: mallar bu debit notla anbarınızdan çıxır |

Müsbət ədədlər daxil edin.

Mal-material mədaxillərindən istifadə edirsinizsə və qaytarılan mallar belə bir mədaxillə qəbul edilmişdisə, bunun əvəzinə `Also acts as goods receipt` xanasını işarələnməmiş saxlaya və malların çıxmasını mənfi miqdarlı mal-material mədaxili ilə qeydə ala bilərsiniz.

Debit not sizin öz uçotunuz üçündür. Adətən onu təchizatçıya göndərmirsiniz.

## Debit not nə edir

100 məbləğində, üstəgəl 10% vergi ilə debit not:

| Hesab | Debit | Kredit |
|---|--:|--:|
| Kreditor Borcları (təchizatçı) | 110.00 | |
| Xərc hesabı və ya Anbarda olan Mal-Materiallar | | 100.00 |
| Ödənilməli vergi | | 10.00 |

- Faktura ödənilməyibsə, onun qalığı azalır.
- Artıq ödəmisinizsə, təchizatçı sizə borclu olur. Onun statusu `Overpaid` olur. Bu kredit təchizatçının növbəti fakturasına sərf edilir.

`Purchase Invoice` xanasında ödənilmiş fakturanı seçmisinizsə, kredit həmin fakturada qalır və fakturanın özü `Overpaid` statusunu göstərir. Kreditin növbəti fakturaya keçməsini istəyirsinizsə, xananı `Automatic` vəziyyətində saxlayın. Bax: [Alış fakturaları](/purchases/purchase-invoices/).

::: note Alış faktura ilə olmayıbsa
Debit not `Accounts payable` hesabını azaldır. Malı adi ödəmə ilə almısınızsa, `Accounts payable` hesabından heç nə keçməyib, ona görə də debit notdan istifadə etməyin. Pul geri qayıdanda alışdakı eyni xərc hesabına və ya mal-materiala mədaxil qeydə alın.
:::

## Pulun geri alınması

Təchizatçı krediti saxlamaq əvəzinə pulu sizə qaytarırsa:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, sonra təchizatçının özünü seçin.
3. Sətir: `Accounts payable` → təchizatçı. Məbləğ: qaytarılan pul.
