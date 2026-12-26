---
title: "Nəzarət hesabları"
description: "Alıcılarınızı, təchizatçılarınızı, bank hesablarınızı və digər köməkçi kitabları cəmləyən balans sətirləri və onları necə bölmək olar."
sourceHash: "9ddcd3f29660"
---
Nəzarət hesabı mühasibat balansında çoxlu ayrı-ayrı qalıqları təmsil edən bir sətirdir. Manager ekranda nəzarət hesabını «Müxabirləşmə üçün Xüsusi Hesab» adlandırır.

::: owner
Mühasibat balansınızdakı `Accounts receivable` deyir ki, alıcılar sizə cəmi 12,400 borcludur. Kimin borclu olduğunu isə demir. Bunu `Customers` tabı deyir: hər alıcının öz qalığı var və qalıqların cəmi 12,400 edir. Mühasibat balansındakı sətir nəzarət hesabıdır. Onun arxasındakı alıcılar siyahısı isə köməkçi kitab adlanır.
:::

## Manager-in yaratdığı nəzarət hesabları

| Köməkçi kitab (tab) | Standart nəzarət hesabı | Harada yerləşir |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Aktivlər |
| `Customers` | `Accounts receivable` | Aktivlər |
| `Suppliers` | `Accounts payable` | Öhdəliklər |
| `Inventory Items` | `Inventory on hand` | Aktivlər |
| `Fixed Assets` | `Fixed assets, at cost` və `Fixed assets, accumulated depreciation` | Aktivlər |
| `Intangible Assets` | `Intangible assets, at cost` və `Intangible assets, accumulated amortization` | Aktivlər |
| `Investments` | `Investments` | Aktivlər |
| `Employees` | `Employee clearing account` | Öhdəliklər |
| `Capital Accounts` | `Capital Accounts` | Kapital |
| `Special Accounts` | `Special Accounts` | Aktivlər |

Hər biri öz tabında ilk qeydi əlavə edəndə yaranır.

## Əməliyyatda nəzarət hesabından istifadə

Sətirdə nəzarət hesabı seçəndə Manager hansı subhesabı nəzərdə tutduğunuzu soruşur:

- `Accounts receivable` hesabı `Customer` xanasını, istəyə görə `Invoice` xanasını da soruşur.
- `Accounts payable` hesabı `Supplier` xanasını, istəyə görə `Invoice` xanasını da soruşur.
- `Fixed assets, at cost` hesabı `Fixed asset` xanasını soruşur.
- `Capital Accounts` hesabı kapital hesabını soruşur.
- `Employee clearing account` hesabı `Employee` xanasını soruşur.

Subhesabı boş qoysanız, Manager kimin qalığını dəyişməli olduğunu bilmir və məbləği `Suspense` hesabına yazır.

## Niyə birdən çox nəzarət hesabı lazım ola bilər

Standart halda hər köməkçi kitab üçün bir sətir alırsınız. Bəzən bu kifayət etmir:

| Vəziyyət | Yaradılası fərdi nəzarət hesabları |
|---|---|
| Kredit kartı aktiv deyil, borcdur | Bank hesabları üçün öhdəliklərdə «Kredit kartları» nəzarət hesabı |
| Hər bankın ayrıca sətirdə göstərilməsini istəyirsiniz | Hər bank üçün bir nəzarət hesabı |
| Əlaqəli tərəflərə verilən və onlardan alınan, özəl hesablar kimi aparılan kreditlər | Aktivlərdə «Verilmiş kreditlər», öhdəliklərdə «Alınmış kreditlər» |
| Nəqliyyat vasitələri və maşın-avadanlıq ayrı göstərilir | «Nəqliyyat vasitələri, ilkin dəyəri ilə», «Maşın və avadanlıq, ilkin dəyəri ilə» və onlara uyğun toplanmış köhnəlmə hesabları |
| Xammal və hazır məhsul ayrı göstərilir | Mal-materiallar üçün iki nəzarət hesabı |
| Ticarət və qeyri-ticarət debitor borcları | Alıcılar üçün iki nəzarət hesabı |
| Ödənilməli əmək haqqı və işçilərə verilən borclar | İşçilər üçün iki nəzarət hesabı |

## Fərdi nəzarət hesabı yaradın

1. `Settings` → `Control Accounts` bölümünə keçin.
2. Hesabın hansı növ köməkçi kitab üçün olduğunu seçin.
3. `New Control Account` düyməsini basın.
4. `Name` xanasını, istəyə görə `Code` xanasını doldurun və mühasibat balansında hesabın aid olduğu qrupu `Group` xanasında seçin. `Create` düyməsini basın.

## Qeydləri ona təyin edin

Köməkçi kitab üçün ən azı bir fərdi nəzarət hesabı yarandıqdan sonra həmin köməkçi kitabdakı hər qeydin formasında `Control account` xanası olur.

1. Qeydi `Edit` düyməsi ilə açın: bank hesabı, alıcı, əsas vəsait və s.
2. `Control account` xanasında nəzarət hesabını seçin.
3. `Update` düyməsini basın.

Xananı boş qoysanız, qeyd standart nəzarət hesabında qalır. Əsas vəsaitlərin iki xanası var: biri ilkin dəyər, digəri toplanmış köhnəlmə üçün.

Qeydin keçmiş və gələcək bütün əməliyyatları dərhal yeni nəzarət hesabına keçir. Standart nəzarət hesabından daha heç bir qeyd istifadə etmirsə, o, hesablar planından yox olur. Yenə də standart olaraq qalır: `Control account` xanası boş olan yeni qeyd onu geri qaytarır.

::: example Kateqoriyalar üzrə əsas vəsaitlər
Bir təşkilat torpaq və binaların, avtomobillərin və mebelin ayrı-ayrı sətirlərdə, hər birinin öz toplanmış köhnəlməsi ilə göstərilməsini istəyir.

1. `Settings` → `Control Accounts` altında ilkin dəyəri ilə əsas vəsaitlər üçün üç nəzarət hesabı yaradın: «Torpaq və binalar», «Avtomobillər» və «Mebel».
2. Toplanmış köhnəlmə üçün daha üçünü yaradın: «Torpaq və binalar, toplanmış köhnəlmə» və digər ikisi üçün eyni qaydada.
3. Altısını da eyni balans qrupuna qoyun ki, hər ilkin dəyər sətri öz köhnəlmə sətri ilə yanaşı dursun.
4. `Fixed Assets` tabında hər aktivi redaktə edin və onun iki nəzarət hesabını seçin.
:::

::: example Kredit kartı
1. `Settings` → `Control Accounts`, növ: bank hesabları, `New Control Account`, ad «Kredit kartları», qrup `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, ad «Şirkətin Visa kartı», `Control account`: «Kredit kartları».
3. Kartla alışları «Şirkətin Visa kartı» hesabından ödəmələr kimi qeyd edin. Kart borcunun ödənilməsini bank hesabınızdan «Şirkətin Visa kartı» hesabına hesablararası köçürmə kimi qeyd edin.

İndi kartın qalığı öhdəliklər altında görünür.
:::

## Hesab daha lazım olmayanda

Nəzarət hesabını `Edit` düyməsi ilə açın və `Inactive` xanasını işarələyin. O, seçim siyahılarından gizlədilir və tarixçəsini saxlayır. Yalnız özünüz yaratdığınız nəzarət hesablarını qeyri-aktiv etmək olar, daxili hesabları yox.
