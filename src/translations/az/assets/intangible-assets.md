---
title: "Qeyri-maddi aktivlər və amortizasiya"
navTitle: "Qeyri-maddi aktivlər"
description: "Proqram təminatı, lisenziyalar, patentlər və qudvil. Əsas vəsaitlərdəki eyni ideya, yalnız əllə toxunmaq mümkün olmayan şeylər üçün."
sourceHash: "d767ff305c8a"
---
Qeyri-maddi aktiv fiziki forması olmayan və bir ildən artıq xidmət edən dəyərli bir şeydir: alınmış proqram təminatı, lisenziya, patent, ticarət nişanı, françayzinq haqqı, biznes alınarkən yaranan qudvil.

Əsas vəsait kimi, onun da dəyəri faydalı istifadə müddəti üzrə bölünür. Qeyri-maddi aktivlərdə bu bölüşdürmə köhnəlmə deyil, **amortizasiya** adlanır. Qalan hər şey eyni cür işləyir.

| Əsas vəsaitlər | Qeyri-maddi aktivlər |
|---|---|
| `Fixed Assets` tabı | `Intangible Assets` tabı |
| `Depreciation Entries` tabı | `Amortization Entries` tabı |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Addımlar

1. `Customize` vasitəsilə `Intangible Assets` və `Amortization Entries` tablarını aktivləşdirin.
2. Aktivi yaradın: `New Intangible Asset`, `Item name` və `Amortization rate` xanalarını doldurun.
3. Alışı ödəmə və ya alış fakturası ilə qeydə alın. Sətirdə `Intangible assets, at cost` hesabını, sonra aktivi seçin.
4. Hər dövrün sonunda amortizasiyanı `New Amortization Entry` ilə qeydə alın və ya hesablamanı `Reports` → `Amortization Calculation Worksheet` hesabatına həvalə edib hesabatda `New Amortization Entry` düyməsini klikləyin.
5. Aktiv satılanda və ya artıq heç bir dəyəri qalmayanda onu redaktə edin, `Disposed intangible asset` xanasını işarələyin və tarixi daxil edin. Aktivi satmısınızsa, əvvəlcə mədaxili, eynilə əsas vəsaitdə olduğu kimi, `Intangible assets, at cost` → aktiv hesabına qeydə alın.

Hər addımın təfərrüatı üçün [Əsas vəsaitlər və köhnəlmə](/assets/fixed-assets/) təlimatını oxuyun və adları yuxarıdakı cədvələ görə əvəz edin.

Aktiv Manager-lə işə başlamazdan əvvəl sizdə olubsa, onun ilkin dəyərini və bu günədək amortizasiyasını `Settings` → `Starting Balances` → `Intangible Assets` altında daxil edin.

::: note Alışdan yaranmayan aktiv
Hər qeyri-maddi aktiv bir əməliyyatla alınmır. Aldığınız biznesin qiymətinin bir hissəsi qudvil və ya alıcı siyahısı ola bilər. Əvvəlcə xərc kimi uçota aldığınız işləmə xərclərini sonradan aktiv kimi, məsələn patent kimi tanımaq lazım gələ bilər. Belə hallarda məbləği [jurnal yazılışı](/accountants/journal-entries/) (Manager-də «Birbaşa Müxabirləşmə») köçürür: debet `Intangible assets, at cost` → aktiv, kredit xərcin hazırda olduğu hesab. Buna nə vaxt icazə verildiyini mühasibat uçotu standartlarınız müəyyən edir.
:::

## Nə qeyri-maddi aktiv sayılır

| Adətən qeyri-maddi aktiv | Adətən xərc |
|---|---|
| Çoxillik lisenziya ilə birdəfəlik alınmış proqram təminatı | Proqram təminatına aylıq abunələr |
| Əldə etmək üçün pul ödədiyiniz patent və ya ticarət nişanı | Yeniləmə haqları |
| Bir neçə ili əhatə edən françayzinq və ya lisenziya haqqı | İllik lisenziya haqları |
| Biznes alınarkən ödənilmiş qudvil | Reklam, təlim |

Qeyri-maddi aktivlər üzrə uçot və vergi qaydaları fərqlidir. Xərclərinizdən hansının uyğun gəldiyini mühasibinizdən soruşun.
