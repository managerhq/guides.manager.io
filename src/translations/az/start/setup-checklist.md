---
title: "Real işə hazırlıq"
navTitle: "Sazlama siyahısı"
description: "Real təşkilatı Manager-də sazlamaq üçün yoxlama siyahısı, sonradan ən az yenidən iş tələb edən ardıcıllıqla."
---
Bu siyahını bir dəfə başdan sona keçin. Addımların çoxu bir dəqiqə çəkir. Hər birinin yanında onu izah edən bələdçiyə keçid var.

## Hər hansı məlumat daxil etməzdən əvvəl

| Addım | Harada | Bələdçi |
|---|---|---|
| Təşkilatın adını, ünvanını və loqosunu daxil edin | `Settings` → `Business Details` | [Quraşdırma və təşkilatın yaradılması](/start/install/) |
| Əsas valyutanı təyin edin | `Settings` → `Currencies` → `Base Currency` | [Valyutaların sazlanması](/currencies/setup/) |
| Tarix və rəqəm formatlarını təyin edin | `Settings` → `Date & Number Format` | |
| Sizə lazım olan tabları aktivləşdirin | `Customize` | [Tablarınızı seçin](/start/tabs/) |
| Ölkəniz üçün hazır vergi sazlaması varsa, onu quraşdırın | Yuxarı paneldəki `Extensions` | [Əlavələr](/customize/extensions/) |

## Əsas quruluşu yaradın

| Addım | Harada | Bələdçi |
|---|---|---|
| Gəlir və xərc hesablarını yaradın | `Settings` → `Chart of Accounts` | [Hesablar planı](/accountants/chart-of-accounts/) |
| Vergi hesablayır və ya əvəzləşdirirsinizsə, vergi kodlarını yaradın | `Settings` → `Tax Codes` | [Vergi kodları](/tax/tax-codes/) |
| Bank və kassa hesablarını əlavə edin | `Bank and Cash Accounts` | [Bank və kassa hesabları](/banking/bank-accounts/) |
| Sahibləri əlavə edin | `Capital Accounts` | [Kapital hesabları](/assets/capital-accounts/) |
| Alıcıları və təchizatçıları əlavə edin | `Customers`, `Suppliers` | [Alıcılar](/sales/customers/), [Təchizatçılar](/purchases/suppliers/) |
| Mal ehtiyatı saxlayırsınızsa, mal-materialları əlavə edin | `Inventory Items` | [Mal-material uçotunun əsasları](/inventory/basics/) |
| İşçiləriniz varsa, işçiləri və hesablanmış əmək haqqı maddələrini əlavə edin | `Employees`, `Settings` → `Payslip Items` | [İşçilər](/payroll/employees/) |
| Əsas vəsaitləri əlavə edin | `Fixed Assets` | [Əsas vəsaitlər](/assets/fixed-assets/) |

## İlkin vəziyyətinizi daxil edin

Təşkilat tamamilə yenidirsə, bu hissəni ötürün.

Başlanğıc tarixini seçin; adətən bu, maliyyə ilinin və ya ayın ilk günü olur. Sonra təşkilatın bir gün əvvələ nəyə sahib olduğunu və nə qədər borclu olduğunu daxil edin.

| Addım | Harada |
|---|---|
| Bank qalıqları | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Alıcıların ödənilməmiş fakturaları | Hər birini ilkin tarixi ilə `Sales Invoices` tabına daxil edin |
| Təchizatçıların ödənilməmiş fakturaları | Hər birini ilkin tarixi ilə `Purchase Invoices` tabına daxil edin |
| Mal-materialların miqdarı və maya dəyəri | `Settings` → `Starting Balances` → `Inventory Items` |
| Əsas vəsaitlər: ilkin dəyər və bu günədək hesablanmış köhnəlmə | `Settings` → `Starting Balances` → `Fixed Assets` |
| Kreditlər, sahiblərin qalıqları və digər balans hesabları | `Settings` → `Starting Balances` |

Tam təlimat [İlkin qalıqlar](/accountants/starting-balances/) bələdçisindədir.

## Sənədlərin görünüşünü qaydaya salın

| Addım | Harada | Bələdçi |
|---|---|---|
| Fakturaların avtomatik nömrələnməsini və standart ödəniş şərtlərini aktivləşdirin | `Sales Invoices` tabındakı `Form Defaults` | [Siyahılar və toplu alətlər](/customize/lists-and-bulk-tools/) |
| Fakturalara ödəniş təlimatları əlavə edin | `Settings` → `Footers` | [Mövzular və altyazılar](/customize/themes-and-footers/) |
| E-poçtu sazlayın | `Settings` → `Email Settings` | [E-poçt](/customize/email/) |

## İşinizi qoruyun

| Addım | Bələdçi |
|---|---|
| Ehtiyat nüsxə çıxarın və onu nə qədər tez-tez çıxaracağınızı müəyyən edin | [Ehtiyat nüsxə və bərpa](/admin/backup/) |
| Server və ya bulud versiyasında istifadəçiləri əlavə edin və hər birinin nə edə biləcəyini təyin edin | [İstifadəçilər və icazələr](/admin/users-and-permissions/) |

## Yoxlayın

`Summary` tabını açın.

- `Cash & cash equivalents` başlanğıc tarixinə real bank qalıqlarınızın cəminə, üstəgəl və ya çıxılsın o vaxtdan bəri daxil etdiyiniz məbləğlərə bərabərdirmi?
- `Accounts receivable` və `Accounts payable` alıcıların sizə, sizin isə təchizatçılara olan borcunuzla üst-üstə düşürmü?
- `Suspense` sətri varmı? Varsa, ona klikləyin və içindəkiləri düzəldin. Bax: [“Müxbirləşmələrə daxil olmayan Məbləğlər” hesabı](/accountants/suspense/).
