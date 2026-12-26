---
title: "İlin sonu və bölüşdürülməmiş mənfəət"
navTitle: "İlin sonu"
description: "Manager-də bağlanış yazılışı yoxdur. Bölüşdürülməmiş mənfəət necə işləyir, maliyyə ilinin sonunda nə etməli və yoxlama siyahısı."
sourceHash: "44fa56712d7b"
---
Bir çox mühasibat sistemində «il bağlanır»: xüsusi əməliyyat ilin mənfəətini bölüşdürülməmiş mənfəətə köçürür və gəlir və xərc hesablarını sıfırlayır. Manager-də belə əməliyyat yoxdur, çünki ona ehtiyac yoxdur.

## Necə işləyir

Gəlir və ya xərc hesabına yazılan hər məbləğ elə həmin anda mühasibat balansındakı `Retained earnings` maddəsində də nəzərə alınır.

Beləliklə:

- **Mühasibat balansı həmişə bu günədək olan mənfəəti əhatə edir.** İstənilən tarixdə `Retained earnings` həmin tarixədək qeydə alınmış bütün mənfəət və zərərdən və `Retained earnings` hesabına birbaşa yazılmış məbləğlərdən ibarətdir.
- **Mənfəət və zərər hesabatı sadəcə tarix aralığını cəmləyir.** 1 yanvardan 31 dekabradək dövr üçün həmin ili göstərir. Yeni il sıfırdan başlayır, çünki siz başqa tarixlər soruşursunuz.

::: owner
Avtomobili təsəvvür edin. Odometr indiyədək gedilmiş hər kilometri göstərir: bu, bölüşdürülməmiş mənfəətdir. Gündəlik yürüş sayğacı isə sonuncu dəfə saymağa başladığınız andan bəri gedilmiş kilometrləri göstərir: bu, mənfəət və zərər hesabatıdır. Yeni ilə başlamaq gündəlik sayğacın düyməsini basmaqdır. Odometrə heç nə olmur.
:::

`Summary` tabında sağdakı `Net profit (loss)` artıq soldakı `Retained earnings` maddəsinin içindədir.

## Manager-də «yeni ilə keçid» nə deməkdir

Bir şey: baxdığınız tarixləri dəyişmək.

1. `Summary` tabında `Edit` düyməsini basın.
2. `Show balances for specified period` xanasını işarələyin.
3. `From` xanasında yeni maliyyə ilinin ilk gününü təyin edin.
4. `Update` düyməsini basın.

Hesabatlar üçün yeni hesabat yaradın və ya ötən ilinkini klonlayıb tarixlərini dəyişin.

## İlin mənfəətini əvvəlki illərdən ayrı görmək

Mühasibat balansı bir `Retained earnings` rəqəmi göstərir. Onun nədən ibarət olduğunu görmək üçün `Reports` → `Statement of Changes in Equity` hesabatından istifadə edin. Bölüşdürülməmiş mənfəət üçün o, dövrün əvvəlinə qalığı, dövrün mənfəətini və ya zərərini, digər hərəkətləri və dövrün sonuna qalığı göstərir.

## Mənfəətin sahiblərə köçürülməsi

Mənfəətə nə olacağı təşkilatın növündən asılıdır. Bunların heç biri avtomatik deyil.

| Təşkilat | Adətən nə olur | Necə |
|---|---|---|
| Fərdi sahibkar | Mənfəət sahibə məxsusdur. Çoxları onu `Retained earnings` hesabında saxlayır; bəziləri sahibin kapital hesabına köçürür | Jurnal yazılışı (Manager-də «Birbaşa Müxabirləşmə»): debet `Retained earnings`, kredit `Capital Accounts` → sahib |
| Ortaqlıq | Mənfəət ortaqlar arasında razılaşmaya uyğun bölünür | Jurnal yazılışı: debet `Retained earnings`, kredit hər ortağın kapital hesabı |
| Şirkət | Dividend elan edilənədək mənfəət `Retained earnings` hesabında qalır | Jurnal yazılışı: debet `Retained earnings`, kredit «Ödəniləcək dividendlər» hesabı |

Ətraflı nümunələr [Jurnal yazılışları](/accountants/journal-entries/) təlimatındadır.

## Fərdi sahibkarlar üçün daha sadə quruluş

Yeganə sahib sizsinizsə, mənfəətin hamısı sizindir, `Retained earnings` hesabındakı hər şey də. Onda kapital hesabları və ilin sonundakı köçürmələr olmadan tamamilə keçinə bilərsiniz.

1. `Settings` → `Chart of Accounts` bölümünə keçin, `Retained earnings` yanındakı `Edit` düyməsini basın və adını dəyişin, məsələn, «Sahibin kapitalı».
2. Təşkilata pul qoyanda mədaxili həmin hesaba qeyd edin. Pul götürəndə ödəməni həmin hesaba qeyd edin.
3. Bu sətirlərə həmişə eyni təsviri verin, məsələn, «Təsisçilər tərəfindən götürülən vəsait» və «Təsisçilər tərəfindən qoyulan vəsait».

Onda mühasibat balansında tək bir kapital sətri olur. Bu il nə qədər götürdüyünüzü görmək üçün il üzrə `Statement of Changes in Equity` hesabatı yaradın: hesab üzrə hərəkətlər təsvirə görə cəmlənir, ona görə təsviri «Təsisçilər tərəfindən götürülən vəsait» olan bütün sətirlər ilin mənfəətinin yanında bir rəqəm kimi görünür.

Bu, yalnız bir sahibi olan təşkilata uyğundur. Ortaqlar və ya səhmdarlar olduqda hər şəxsin payını bilməlisiniz, [kapital hesabları](/assets/capital-accounts/) da məhz bunun üçündür.

## İlin sonu üçün yoxlama siyahısı

| Addım | Təlimat |
|---|---|
| Hər bank hesabını ilin son gününə olan çıxarışı ilə tutuşdurun | [Bank üzləşdirməsi](/banking/reconciliation/) |
| `Suspense` hesabını və kateqoriyası müəyyən edilməmiş bank əməliyyatlarını sıfırlayın | [Aralıq hesab](/accountants/suspense/) |
| `Aged Receivables` hesabatını nəzərdən keçirin. Ödənilməyəcək borcları silin | [Alıcılar](/sales/customers/) |
| `Aged Payables` hesabatını nəzərdən keçirin. Hələ daxil edilməmiş təchizatçı fakturalarının olub-olmadığını yoxlayın | [Təchizatçılar](/purchases/suppliers/) |
| Mal ehtiyatını sayın. Çatışmazlıqları silin. `Inventory Cost Correction` funksiyasını işə salın | [Mal-materialların maya dəyərinin hesablanması](/inventory/costing/) |
| İl üzrə köhnəlməni daxil edin | [Əsas vəsaitlər və köhnəlmə](/assets/fixed-assets/) |
| Hesablanmış xərcləri və qabaqcadan ödənişləri daxil edin | [Jurnal yazılışları](/accountants/journal-entries/) |
| Xarici valyutalarınız varsa, ilin son gününə məzənnələri daxil edin | [Valyutaların qurulması](/currencies/setup/) |
| `Tax payable` hesabını vergi bəyannamələrinizlə yoxlayın | [Vergi hesabatları](/tax/tax-reports/) |
| Mənfəət və zərər hesabatını, mühasibat balansını və sınaq balansını hazırlayın | [Maliyyə hesabatları](/reports/financial-statements/) |
| Ehtiyat nüsxə yaradın və saxlayın | [Ehtiyat nüsxə və bərpa](/admin/backup/) |
| Qadağa tarixini ilin son gününə təyin edin | [Qadağa tarixi](/accountants/lock-date/) |
| `Summary` dövrünü yeni ilə keçirin | Yuxarıda |
