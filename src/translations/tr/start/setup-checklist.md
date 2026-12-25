---
title: "Gerçek kurulum"
navTitle: "Kurulum kontrol listesi"
description: "Gerçek bir işletmeyi Manager'da, en az yeniden işe yol açan sırayla kurmak için bir kontrol listesi."
sourceHash: "f716d3b98d47"
---
Bu listeyi baştan sona bir kez uygulayın. Adımların çoğu bir dakika sürer. Her biri, onu açıklayan kılavuza bağlantı verir.

## Herhangi bir şey girmeden önce

| Adım | Nerede | Kılavuz |
|---|---|---|
| İşletmenin adını, adresini ve logosunu girin | `Settings` → `Business Details` | [Kurulum ve işletme oluşturma](/start/install/) |
| Ana para birimini ayarlayın | `Settings` → `Currencies` → `Base Currency` | [Para birimlerini ayarlama](/currencies/setup/) |
| Tarih ve sayı biçimlerini ayarlayın | `Settings` → `Date & Number Format` | |
| İhtiyaç duyduğunuz sekmeleri açın | `Customize` | [Sekmelerinizi seçin](/start/tabs/) |
| Varsa ülkenizin vergi kurulumunu yükleyin | Üst çubuktaki `Extensions` | [Uzantılar](/customize/extensions/) |

## Çatıyı kurun

| Adım | Nerede | Kılavuz |
|---|---|---|
| Gelir ve gider hesaplarını oluşturun | `Settings` → `Chart of Accounts` | [Hesap planı](/accountants/chart-of-accounts/) |
| Vergi uyguluyor veya indirim konusu yapıyorsanız vergi kodlarını oluşturun | `Settings` → `Tax Codes` | [Vergi kodları](/tax/tax-codes/) |
| Banka ve nakit hesaplarını ekleyin | `Bank and Cash Accounts` | [Banka ve nakit hesapları](/banking/bank-accounts/) |
| Sahipleri ekleyin | `Capital Accounts` | [Sermaye hesapları](/assets/capital-accounts/) |
| Müşterileri ve satıcıları ekleyin | `Customers`, `Suppliers` | [Müşteriler](/sales/customers/), [Satıcılar](/purchases/suppliers/) |
| Stok tutuyorsanız envanter ürünlerini ekleyin | `Inventory Items` | [Stokun temelleri](/inventory/basics/) |
| Personeliniz varsa personeli ve maaş bordrosu öğelerini ekleyin | `Employees`, `Settings` → `Payslip Items` | [Personel](/payroll/employees/) |
| Duran varlıkları ekleyin | `Fixed Assets` | [Duran varlıklar](/assets/fixed-assets/) |

## Açılış durumunuzu aktarın

İşletme yepyeniyse bu bölümü atlayın.

Bir başlangıç tarihi seçin; genellikle bir mali yılın veya bir ayın ilk günü. Ardından işletmenin bir önceki gün sahip olduklarını ve borçlarını girin.

| Adım | Nerede |
|---|---|
| Banka bakiyeleri | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Ödenmemiş müşteri faturaları | Her birini asıl tarihiyle `Sales Invoices` sekmesine girin |
| Ödenmemiş satıcı faturaları | Her birini asıl tarihiyle `Purchase Invoices` sekmesine girin |
| Stok miktarları ve maliyeti | `Settings` → `Starting Balances` → `Inventory Items` |
| Duran varlıklar: maliyet ve o güne kadarki amortisman | `Settings` → `Starting Balances` → `Fixed Assets` |
| Krediler, sahiplerin bakiyeleri ve diğer bilanço hesapları | `Settings` → `Starting Balances` |

Ayrıntılı talimatlar [Başlangıç bakiyeleri](/accountants/starting-balances/) kılavuzundadır.

## Belgelerin düzgün görünmesini sağlayın

| Adım | Nerede | Kılavuz |
|---|---|---|
| Otomatik fatura numaralarını ve varsayılan ödeme koşullarını açın | `Sales Invoices` sekmesindeki `Form Defaults` | [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/) |
| Faturalara ödeme talimatları ekleyin | `Settings` → `Footers` | [Temalar ve altbilgiler](/customize/themes-and-footers/) |
| E-postayı ayarlayın | `Settings` → `Email Settings` | [E-posta](/customize/email/) |

## Emeğinizi koruyun

| Adım | Kılavuz |
|---|---|
| Bir yedek alın ve ne sıklıkla yedek alacağınıza karar verin | [Yedekleme ve geri yükleme](/admin/backup/) |
| Sunucu veya bulut sürümünde kullanıcıları ekleyin ve her birinin neler yapabileceğini belirleyin | [Kullanıcılar ve izinler](/admin/users-and-permissions/) |

## Kontrol edin

`Summary` sekmesini açın.

- `Cash & cash equivalents`, gerçek banka bakiyelerinizin başlangıç tarihindeki toplamına, o tarihten sonra girdiklerinizin eklenip çıkarılmasıyla bulunan tutara eşit mi?
- `Accounts receivable` ve `Accounts payable`, müşterilerin size olan borcuyla ve sizin satıcılara olan borcunuzla tutuyor mu?
- Bir `Suspense` satırı var mı? Varsa tıklayın ve içindekileri düzeltin. Bkz. [Geçici Hesap](/accountants/suspense/).
