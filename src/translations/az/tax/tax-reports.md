---
title: "Vergi hesabatları və verginin ödənilməsi"
description: "Vergi bəyannaməniz üçün rəqəmləri əldə edin, onları yoxlayın və vergi orqanına ödənişi qeyd edin."
navTitle: "Vergi hesabatları"
sourceHash: "b35b156167b0"
---
Hər vergi dövrünün sonunda sizə iki şey lazımdır: bəyannaməyə yazılacaq rəqəmlər və ödənişin, yaxud geri qaytarılan məbləğin qeydi.

## Hesabatlar

Vergi kodunuz olan kimi onlar `Reports` tabında `Tax Codes` başlığı altında görünür.

| Hesabat | Nə göstərir | Nə üçün istifadə edilir |
|---|---|---|
| `Tax Summary` | Hər vergi kodu üzrə: satışlardan yığılan vergi, alışlarda ödənilən vergi və xalis məbləğ | Bəyannamə üçün əsas rəqəmlər |
| `Tax Audit` | Hər vergi kodu üzrə: xalis satışlar və alışlar, vergi və hər əməliyyata qədər təfərrüata keçid | Rəqəmləri yoxlamaq və onlarla bağlı suallara cavab vermək |
| `Tax Totals` | Hər vergi kodu və komponent üzrə: vergidən əvvəl yekun, vergi, vergi daxil yekun | Vergiyə cəlb olunan dövriyyəni tələb edən bəyannamələr |
| `Tax Transactions` | Dövr ərzində vergi tutulmuş hər sətir | Yoxlama və ya ixrac üçün tam siyahı |
| `Tax Reconciliation` | Vergi hesabları: ilkin qalıq, vergi kodlarından yaranan vergi, ödənişlər və geri qaytarılan məbləğlər, son qalıq | Mühasibat balansının bəyannamələrinizlə üst-üstə düşdüyünü sübut etmək |
| `Taxable Sales per Customer` | Alıcılar üzrə qruplaşdırılmış vergiyə cəlb olunan satışlar | Alıcıların siyahısını tələb edən bəyannamələr |
| `Taxable Purchases per Supplier` | Təchizatçılar üzrə qruplaşdırılmış vergiyə cəlb olunan alışlar | Təchizatçıların siyahısını tələb edən bəyannamələr |

## Hesabat yaratmaq

1. Hesabatın adını, sonra `New Report` düyməsini klikləyin.
2. Dövrü `From` və `To` xanalarına daxil edin.
3. `Accounting method` seçin:
   - `Accrual basis`: vergi fakturanın tarixində nəzərə alınır.
   - `Cash basis`: vergi faktura ödəniləndə, ödənilən məbləğə mütənasib olaraq nəzərə alınır.
4. `Create` düyməsini klikləyin.

Hesabatlar yadda saxlanılır. Növbəti dövrdə ötən dövrün hesabatını açın, `Clone` düyməsini klikləyin və tarixləri dəyişin.

## Təqdim etməzdən əvvəl yoxlayın

1. **`Suspense` hesabını təmizləyin** və idxal olunmuş bütün bank əməliyyatlarını təsnifləşdirin. Təsnifləşdirilməmiş heç bir əməliyyatın vergi kodu olmur.
2. **`Tax Audit` hesabatını açın** və hər kodun əməliyyatlarını gözdən keçirin. Satış tipli kodla yazılmış alışları, böyük və ya tanış olmayan məbləğləri axtarın.
3. **Çatışmayan kodları axtarın.** `Summary` tabında gəlir hesabının qalığını klikləyin və vergi daşımalı olan hər sətirdə kodun olduğunu yoxlayın.
4. **Tutuşdurun.** `Tax Reconciliation` hesabatında `Tax payable` hesabının son qalığı ödəmək üzrə olduğunuz məbləğə, üstəgəl əvvəlki dövrlərdən ödənilməmiş qalan məbləğə bərabər olmalıdır.

## Ödənişi qeyd etmək

Vergi orqanına ödəniş edəndə:

1. `Payments` → `New Payment`.
2. `Paid from`: bank hesabınız. `Payee`: `Other`, yəni vergi orqanı.
3. Sətir: `Account` xanasında `Tax payable`. Məbləğ: ödədiyiniz məbləğ. **Vergi kodu olmadan.**

| Hesab | Debit | Kredit |
|---|--:|--:|
| Ödənilməli vergi | 1,850.00 | |
| Pul vəsaitləri və onların ekvivalentləri | | 1,850.00 |

Vergi orqanından geri qaytarılan məbləğ eyni qaydada `Tax payable` hesabına yazılan mədaxildir.

Ödənişdən sonra `Tax payable` yalnız ödədiyiniz dövrün sonundan bəri yaranmış vergini göstərməlidir.

## Yuvarlaqlaşdırma və düzəlişlər

Bəyannamələr çox vaxt tam vahidlərə qədər yuvarlaqlaşdırılır. 1,850 ödəyirsinizsə, uçotda isə 1,850.37 göstərilirsə, 0.37 `Tax payable` hesabında qalır. Onu xərc və ya gəlir hesabına kiçik bir jurnal yazılışı (Manager-də «Birbaşa Müxabirləşmə») ilə silin.

Vergi orqanının hesabladığı cərimələr və faizlər vergi deyil: onları `Tax payable` hesabına deyil, xərc hesabına yazın.

## Dövrü bağlamaq

Bəyannaməni təqdim etdikdən sonra [qadağa tarixini](/accountants/lock-date/) dövrün son gününə təyin edin ki, bəyan etdiyiniz rəqəmlər dəyişə bilməsin.

## Ölkəyə xas bəyannamələr

Bəzi ölkələrin bəyannamələrində vergi kodlarına birəbir uyğun gəlməyən xanalar olur. Ölkəniz üçün yuxarı paneldəki `Extensions` bölməsinə baxın: bir neçə əlavə rəsmi formada işçi cədvəl və ya bəyannamə təqdim edir. Bax [Əlavələr](/customize/extensions/).
