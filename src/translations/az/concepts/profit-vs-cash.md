---
title: "Mənfəət pul deyil"
description: "Mənfəətlə işləyən biznesin pulu niyə tükənə bilər, hesablama metodu və kassa metodu nə deməkdir və Manager hər ikisini görməyə necə imkan verir."
sourceHash: "eaab2c916b02"
---
Yeni sahibkarlar işlərin necə getdiyini çox vaxt bank qalığına baxıb qiymətləndirirlər. Bunun üçün bu, yanlış rəqəmdir. Biznes mənfəətlə işləyib pul çatışmazlığı çəkə bilər, yaxud bank qalığı yaxşı ola-ola zərərlə işləyə bilər.

## Bu ikisi niyə fərqlənir

Dörd şey mənfəətə toxunmadan pulu, yaxud pula toxunmadan mənfəəti dəyişir:

| Hadisə | Pul | Mənfəət |
|---|---|---|
| Gələn ay ödəyəcək alıcıya faktura yazırsınız | Hələ dəyişmir | İndi artır |
| Təchizatçı sizə faktura yazır və siz gələn ay ödəyirsiniz | Hələ dəyişmir | İndi azalır |
| Avadanlıq və ya mal ehtiyatı alırsınız | İndi azalır | Hələ dəyişmir (sonradan, köhnəlmə kimi və ya mal satılanda xərcə çevrilir) |
| Kredit alırsınız, kredit qaytarırsınız və ya sahib pul qoyur, yaxud götürür | Dəyişir | Heç vaxt dəyişmir |

## Hesablamağın iki yolu

**Hesablama metodu** gəliri qazandığınız zaman (fakturanın tarixi), xərcləri isə çəkdiyiniz zaman (təchizatçı fakturasının tarixi) nəzərə alır. Mühasiblər fəaliyyətin nəticəsini belə ölçür və Manager də uçotunuzu belə aparır.

**Kassa metodu** gəliri pul daxil olanda, xərcləri isə pul çıxanda nəzərə alır. Bəzi vergi orqanları kiçik bizneslərə bu qaydada hesabat verməyə icazə verir.

Aşağıdakı nümunə hər iki üsulla hesablanmış eyni təşkilatdır. O, bir faktura ilə başlayır: onun yazıldığı ayı və ödənildiyi ayı dəyişin. Sonra yuxarıdakı «+ Əlavə et» düyməsi ilə hissə-hissə ödənişləri, ondan sonra isə təchizatçı fakturasını və icarə haqqını əlavə edin.

<div data-widget="cash-accrual"></div>

## Eyni nümunə cədvəldə

Alıcıya yanvarda 4,000 məbləğində faktura yazılır, o, yarısını fevralda, qalanını martda ödəyir. 1,500 məbləğində təchizatçı fakturası yanvar tarixlidir və fevralda ödənilir. İcarə haqqı ayda 500-dür.

| Ay | Hesablama metodu: gəlir | Hesablama metodu: xərclər | Hesablama metodu: mənfəət | Kassa metodu: gəlir | Kassa metodu: xərclər | Kassa metodu: mənfəət |
|---|--:|--:|--:|--:|--:|--:|
| Yanvar | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Fevral | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Mart | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Aprel | 0 | 500 | (500) | 0 | 500 | (500) |
| **Cəmi** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Yekunlar üst-üstə düşür. Fərq yalnız vaxtdadır.

## Manager-də seçimi hər hesabat üçün ayrıca edirsiniz

Manager-ə heç vaxt «bu təşkilat kassa metodu ilə işləyir» demirsiniz. Fakturaları həmişə yazıldıqları tarixlə, mədaxilləri isə pulun daxil olduğu tarixlə daxil edirsiniz. Sonra hər hesabatda `Accounting method` seçirsiniz: `Accrual basis` və ya `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` və vergi hesabatlarının hamısında bu seçim var.
- `Summary` tabının `Edit` formasında `Show balances on cash basis` adlı işarə xanası var.

Kassa metodunda Manager hər fakturanı onun ödənilmiş hissəsinə mütənasib nəzərə alır. Yarısı ödənilmiş faktura gəlirinin yarısını və vergisinin yarısını göstərir. Ödənilməmiş fakturalar `Accounts receivable` və `Accounts payable` hesablarından çıxır.

::: tip Hansından istifadə edim?
Biznesi idarə etmək üçün hesablama metodundan istifadə edin: o, həqiqətən pul qazanıb-qazanmadığınızı göstərir. Kassa metodundan yalnız vergi qaydalarınızın tələb etdiyi yerdə istifadə edin. Hansının sizə aid olduğuna əmin deyilsinizsə, mühasibinizdən və ya vergi orqanından soruşun.
:::

## Pulun izlənməsi

Pulun hara getdiyini görmək üçün bunlardan istifadə edin:

- `Bank and Cash Accounts` tabı hər hesabın qalığını göstərir.
- `Cash Flow Statement` hesabatı dövr ərzində pul vəsaitlərinin dəyişməsini əməliyyat, investisiya və maliyyələşdirmə fəaliyyətlərinə bölərək izah edir.
- `Aged Receivables` hesabatı kimin sizə borclu olduğunu və nə vaxtdan borclu olduğunu göstərir. Ödənilməmiş fakturalar hələ xərcləyə bilmədiyiniz mənfəətdir.

Ətraflı: [Maliyyə hesabatları](/reports/financial-statements/).
