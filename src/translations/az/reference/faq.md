---
title: "Tez-tez verilən suallar və problemlər"
description: "Ən çox verilən suallara qısa cavablar; hər birində ətraflı bələdçiyə keçid var."
navTitle: "Tez-tez verilən suallar"
---
## İlk addımlar

**Masaüstü versiya həqiqətən pulsuzdur?** Bəli. Onda bütün funksiyalar var, vaxt məhdudiyyəti və qeydiyyat yoxdur. Bax: [Manager nədir?](/start/what-is-manager/).

**Məlumatlarım haradadır?** Hər müəssisə üçün ayrıca faylda, Sənədlər qovluğunuzun içindəki `Manager.io` qovluğunda. Bax: [Müəssisəni köçürmək](/admin/moving-data/).

**Yadda saxla düyməsi haradadır?** Müəssisə üçün belə düymə yoxdur. Hər forma `Create` və ya `Update` düyməsini kliklədikdə yadda saxlanılır.

**Yalnız dörd tab görürəm.** Tabların altındakı `Customize` düyməsini klikləyin və lazım olanları işarələyin. Bax: [Tablarınızı seçin](/start/tabs/).

**Bələdçidə adı çəkilən xananı tapa bilmirəm.** Xanalar istifadə oluna bildikləri zaman görünür. `Tax Code` üçün vergi kodu olmalıdır; `Currency` üçün xarici valyuta; `Division` üçün bölmə; `Control account` üçün fərdi nəzarət hesabı. Digərləri formadakı işarə qutusunun arxasında gizlənir.

**Masaüstü versiyadan eyni vaxtda iki nəfər istifadə edə bilər?** Xeyr. Server və ya bulud versiyasından istifadə edin. Bax: [İstifadəçilər və icazələr](/admin/users-and-permissions/).

## Xülasə tabı

**“Müxbirləşmələrə daxil olmayan Məbləğlər” adlı hesab var.** Nəsə tamamlanmayıb. Qalığı klikləyin və hər əməliyyatı düzəldin. Bax: [“Müxbirləşmələrə daxil olmayan Məbləğlər” hesabı](/accountants/suspense/).

**Mənfəət həddindən artıq yüksək görünür.** Ardıcıllıqla yoxlayın: Xülasə dövrü bir ildən çoxunu əhatə edir ([Xülasə tabı](/reports/summary/)); kreditlər və ya sahibin pulu gəlir kimi qeyd edilib ([Nə gəlir, nə xərc](/concepts/not-income-not-expense/)); alıcıların ödənişləri fakturadan əlavə satış kimi də qeyd edilib ([Ödənişin alınması](/sales/getting-paid/)); mal-materialların vahidinin maya dəyəri yoxdur ([Ehtiyatların maya dəyərinin hesablanması](/inventory/costing/)).

**Mənfəət həddindən artıq aşağı görünür.** Avadanlıq və ya ehtiyatlar xərc kimi qeyd edilib; təchizatçılara ödənişlər alış fakturasından əlavə xərc kimi də qeyd edilib; əmək haqqı ödənişləri hesablanmış əmək haqqı sənədindən əlavə xərc kimi də qeyd edilib.

**Bank qalığım düzdür, amma mənfəət bankdakı pulumla üst-üstə düşmür.** Bunlar fərqli şeylərdir. Bax: [Mənfəət pul deyil](/concepts/profit-vs-cash/).

**Yeni maliyyə ilini necə başlayım?** `Summary` tabında `From` tarixini dəyişin. Başqa heç nə lazım deyil. Bax: [İlin sonu](/accountants/year-end/).

**“Bölüşdürülməmiş mənfəət” hər gün dəyişir.** Ona bu günə qədərki mənfəət daxildir. Manager belə işləyir. Bax: [İlin sonu](/accountants/year-end/).

**“Hesablararası Köçürmələr” hesabında qalıq var.** Köçürmənin bir tərəfi çatışmır. Bax: [Hesablar arasında köçürmələr](/banking/transfers/).

## Bank

**Manager-dəki qalıq bankdakı ilə uyğun gəlmir.** Çıxarışla `Actual balance` göstəricisini deyil, `Cleared balance` göstəricisini müqayisə edin, sonra tutuşdurma aparın. Bax: [Bank çıxarışları ilə tutuşdurma](/banking/reconciliation/).

**Çıxarışı iki dəfə idxal etmişəm.** Tarixi və məbləği mövcud təsdiqlənmiş əməliyyatlarla eyni olan sətirlər ötürülür, ona görə də adətən heç nə təkrarlanmır. Bax: [Bank çıxarışlarının idxalı](/banking/import-bank-statements/).

**Kredit kartını necə qeyd edim?** Öhdəlik tipli nəzarət hesabına bağlı bank hesabı kimi. Bax: [Bank və kassa hesabları](/banking/bank-accounts/).

**Krediti necə qeyd edim?** Alınan pul gəlirə deyil, öhdəlik hesabına yazılır. Bax: [Özəl hesablar](/assets/special-accounts/).

## Satışlar və alışlar

**Ödənişi qeyd etdikdən sonra da faktura ödənilməmiş kimi görünür.** Çox güman ki, mədaxil gəlir hesabına yazılıb. O, `Accounts receivable` → alıcı üzrə yazılmalıdır. Bax: [Ödənişin alınması](/sales/getting-paid/).

**Alıcı qabaqcadan ödəyib.** Mədaxili `Accounts receivable` → alıcı üzrə qeyd edin. O, alıcının növbəti fakturasına aid ediləcək. Bax: [Ödənişin alınması](/sales/getting-paid/).

**Alıcıya pulu necə qaytarım?** Fakturası yazılmış satış üçün: kredit not, sonra `Accounts receivable` hesabına ödəmə. Mədaxil kimi qeyd edilmiş nağd satış üçün: mənfi mədaxil. Bax: [Kredit notlar və geri qaytarmalar](/sales/credit-notes/).

**Fakturaların avtomatik nömrələnməsini necə qurum?** `Automatic reference` seçimini işarələyin və həmişə aktiv olması üçün onu `Form Defaults` vasitəsilə təyin edin. Bax: [Satış fakturaları](/sales/sales-invoices/).

**Avtomatik faktura nömrəsi birdən nəhəng ədədə sıçradı.** Əvvəlki fakturalardan birinin istinadında hərf və ya durğu işarəsi var, məsələn “INV2018-45”. Manager yalnız rəqəmləri oxuyur, ona görə də bu istinad 201845 sayılır. Həmin istinadı sadə ədədlə əvəz edin. Bax: [Siyahılar və toplu alətlər](/customize/lists-and-bulk-tools/).

**Bank rekvizitlərimi fakturalara necə əlavə edim?** Altyazı ilə. Bax: [Mövzular və altyazılar](/customize/themes-and-footers/).

**E-poçtla göndərilən faktura ilə birlikdə başqa fayllar da göndərə bilərəm?** Bəli. Əvvəlcə onları fakturaya qoşun, sonra e-poçt ekranında işarələyin. Bax: [E-poçt](/customize/email/).

**Alıcının e-məktubumu açıb-açmadığını görə bilərəm?** Xeyr. `Emails` nəyin, kimə və nə vaxt göndərildiyini göstərir.

**E-poçt şablonuna alıcının adını qoya bilərəm?** Xeyr. Yeganə yertutan sənədin nömrəsini bildirən `{{reference}}` yertutanıdır. Bax: [E-poçt](/customize/email/).

**Ümidsiz borcu necə silim?** Bax: [Birbaşa müxabirləşmələr](/accountants/journal-entries/).

**Endirimi necə qeyd edim?** Fakturada endirim sütununu aktivləşdirin. Faktura yazıldıqdan sonra isə kredit not tərtib edin.

## Mal-material ehtiyatları

**“Anbarda olan qalığ say ilə” göstəricisi heç vaxt dəyişmir.** Satış fakturalarında `Also acts as delivery note`, alış fakturalarında isə `Also acts as goods receipt` seçimini işarələyin, yaxud qaimə-fakturalardan və mal-materialların mədaxili sənədlərindən istifadə edin. Bax: [Manager-in izlədiyi miqdarlar](/inventory/quantities/).

**Satışların maya dəyəri sıfırdır.** `Inventory Cost Correction` funksiyasını işə salın. Bax: [Ehtiyatların maya dəyərinin hesablanması](/inventory/costing/).

**“Mənfı qalıq malların dəyəri” hesabında qalıq var.** Bax: [Ehtiyatlarla bağlı problemlər](/inventory/troubleshooting/).

**“Anbarda olan qalığ say ilə” və “Əldə olan miqdar” arasında fərq nədir?** Birincisi fiziki olaraq sizdə olan mallardır. İkincisi isə mülkiyyətinizdə olan, yəni sizə məxsus mallardır. Bax: [Manager-in izlədiyi miqdarlar](/inventory/quantities/).

## Vergi

**Qiymətlərimə vergi artıq daxil olduğu halda üstünə yenə vergi gəlir.** Fakturada `Amounts are tax inclusive` seçimini işarələyin. Bax: [Əməliyyatlarda vergi](/tax/tax-on-transactions/).

**Vergi borcumun ödənilməsini necə qeyd edim?** Vergi kodu olmadan `Tax payable` hesabına ödəmə kimi. Bax: [Vergi hesabatları](/tax/tax-reports/).

**Vergi dərəcəsi dəyişib.** Yeni vergi kodu yaradın. Köhnəsini redaktə etməyin. Bax: [Vergi kodları](/tax/tax-codes/).

**Xərcin bir hissəsi şəxsidir.** Onu iki sətrə bölün: müəssisəyə aid hissə vergi kodu ilə, şəxsi hissə isə kodsuz, sahibin hesabına yazılmaqla. Bax: [Əməliyyatlarda vergi](/tax/tax-on-transactions/).

**Xaricdən alıram və vergini özüm hesablamalıyam.** `Reverse charged` seçimi işarələnmiş vergi kodundan istifadə edin. Bax: [Vergi kodları](/tax/tax-codes/).

**Alıcı vergi tutduğu üçün az ödəyib.** Tutulmanı mədaxildə deyil, satış fakturasında qeyd edin. Bax: [Mənbədən tutulan vergi](/tax/withholding-tax/).

## Əmək haqqı

**“İşçilərin əmək haqqı hesabı” durmadan böyüyür.** Çox güman ki, əmək haqqı ödənişləri xərc hesabına yazılır. Onlar `Employee clearing account` → işçi üzrə yazılmalıdır. Bax: [Hesablanmış əmək haqları](/payroll/payslips/).

**Manager əmək haqqından vergiləri hesablayır?** Xeyr. Məbləğləri özünüz daxil edirsiniz. Bax: [Hesablanmış əmək haqları](/payroll/payslips/).

## Valyuta

**Xarici valyutadakı qalıqda nəhəng mənfəət və ya zərər görünür.** Məzənnə ya yoxdur, ya da tərsinə daxil edilib. Bax: [Məzənnə mənfəətləri və zərərləri](/currencies/gains-and-losses/).

**Başqa valyutada necə faktura yazım?** Alıcının `Currency` xanasını təyin edin. Bax: [Valyutaların qurulması](/currencies/setup/).

## Məlumatlar

**Ehtiyat nüsxəni necə çıxarım?** Müəssisənin yuxarı sağ küncündəki `Backup` düyməsi ilə. Bax: [Ehtiyat nüsxə və bərpa](/admin/backup/).

**Nəyisə səhvən silmişəm.** `History` bölməsinə baxın. Bax: [Tarixçə və yeniləmələr](/admin/history-and-updates/).

**Uçot məlumatlarımı mühasibimə necə göndərim?** Ehtiyat nüsxə faylı ilə, yaxud onu istifadəçi kimi əlavə edin. Bax: [Müəssisəni köçürmək](/admin/moving-data/).

**Elektron cədvəldən məlumat idxal edə bilərəm?** Bəli, `Batch Create` ilə. Bax: [Siyahılar və toplu alətlər](/customize/lists-and-bulk-tools/).

**Elektron cədvələ ixrac edə bilərəm?** Bəli: istənilən siyahıda və ya hesabatda `Copy to clipboard` düyməsi ilə.

**Məbləğ xanasına hesablama yaza bilərəm?** Bəli. `1200/12` və ya `(40+25)*2` yazın, Manager nəticəni götürəcək. Bax: [Siyahılar və toplu alətlər](/customize/lists-and-bulk-tools/).

**Axtarış heç nə tapmır, amma qeydin orada olduğunu bilirəm.** Axtarış yalnız göstərilən sütunlara baxır. Sütunu `Edit columns` vasitəsilə əlavə edin. Bax: [Siyahılar və toplu alətlər](/customize/lists-and-bulk-tools/).


**Manager daha yeni versiyanın tələb olunduğunu bildirir.** Fayl daha yeni versiya ilə yadda saxlanılıb. Proqramı yeniləyin. Bax: [Tarixçə və yeniləmələr](/admin/history-and-updates/).

## Hələ də həll olunmadı?

Səhifənin yuxarısındakı xana ilə bu bələdçilərdə axtarış aparın və ya [forumda](https://forum.manager.io) soruşun.
