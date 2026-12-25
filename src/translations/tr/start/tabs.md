---
title: "Sekmelerinizi seçin"
description: "Yeni bir işletmede dört sekme bulunur. Diğerlerini ihtiyaç duydukça açın. Yaygın işletme türleri için hangilerini seçmelisiniz."
sourceHash: "6e2cf40a48ff"
---
Manager çok şey yapabilir, ama çoğu işletmenin bunların yalnızca bir kısmına ihtiyacı vardır. Bu yüzden yeni bir işletmede, her zaman yerinde duran dört sekme görünür:

- `Summary`: finansal durumunuz ve kârınız bir bakışta.
- `Journal Entries`: muhasebe düzeltmeleri için.
- `Reports`: bütün raporlar.
- `Settings`: işletmenin nasıl kurulduğu.

Geri kalan her şey `Customize` ile açılır.

## Sekmeleri açma ve kapatma

1. Soldaki sekmelerin altında bulunan `Customize` bağlantısına tıklayın.
2. İstediğiniz sekmeleri işaretleyin.
3. `Update` düğmesine tıklayın.

Bazı sekmeler listede ancak bağlı oldukları sekmeyi işaretledikten sonra görünür. `Receipts` ve `Payments` için `Bank and Cash Accounts` gerekir. `Sales Invoices` için `Customers` gerekir. `Credit Notes` için `Sales Invoices` gerekir.

Bir sekmeyi kapatmak hiçbir şeyi silmez. İçinde kayıt bulunan bir sekme, işaretini kaldırsanız bile görünür kalır.

## İşletme türüne göre öneriler

| Siz | Şu sekmelerle başlayın |
|---|---|
| Serbest çalışan veya danışman | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Bkz. [Tek kişilik hizmet işletmesi](/start/service-business/) |
| Peşin satış yapan bir dükkân | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Ticaret veya toptan satış işletmesi | Yukarıdakilere ek olarak `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Personeli olan bir işletme | `Employees` ve `Payslips` sekmelerini ekleyin |
| Ekipmanı veya taşıtı olan bir işletme | `Fixed Assets` ve `Depreciation Entries` sekmelerini ekleyin |
| Bir ortaklık veya işletmeye para koyup çeken tek sahip | `Capital Accounts` sekmesini ekleyin |

Küçük başlayın. İstediğiniz zaman sekme ekleyebilirsiniz; önceki kayıtlar bundan etkilenmez.

Daha az sekme, programın geri kalanının da daha sade olması demektir. Bir sekmeye ait hesaplar, raporlar, ayarlar ve form alanları ancak o sekme açıldığında görünür.

## İhtiyaç duymayabileceğiniz sekmeler

| Sekme | Şu durumda onsuz yapabilirsiniz |
|---|---|
| `Customers`, `Sales Invoices` | Herkes size anında ödeme yapıyor. Bir tahsilat kaydedin ve alıcının adını yazın |
| `Suppliers`, `Purchase Invoices` | Satıcı size fatura verse bile her şeyin parasını satın alırken ödüyorsunuz. Bir ödeme kaydedin |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Bu evraka ihtiyacınız yok. Hiçbiri hesaplarınızı değiştirmez |
| `Inter Account Transfers` | Tek bir banka veya nakit hesabınız var |
| `Inventory Transfers` | Bütün stok tek bir yerde duruyor |
| `Production Orders` | Sattığınız her şeyi hazır olarak satın alıyorsunuz |
| `Employees`, `Payslips` | Bordronuzu başka biri hazırlıyor ve siz yalnızca toplamları kaydediyorsunuz |
| `Capital Accounts` | İşletme, pay sahipleri olan bir şirket. Bkz. [Sermaye hesapları](/assets/capital-accounts/) |

## Bütün sekmeler

| Sekme | Ne işe yarar | Gerektirdiği |
|---|---|---|
| `Summary` | Bilanço ile kâr ve zarar tek ekranda | Her zaman açık |
| `Bank and Cash Accounts` | Banka hesaplarınız, kasalarınız, kredi kartlarınız | |
| `Receipts` | Alınan para | `Bank and Cash Accounts` |
| `Payments` | Ödenen para | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Kendi hesaplarınız arasında aktarılan para | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Kayıtlarınızın banka ekstreleriyle karşılaştırılması | `Bank and Cash Accounts` |
| `Expense Claims` | Birinin kendi cebinden ödediği işletme giderleri | |
| `Customers` | Vadeli satış yaptığınız kişiler ve işletmeler | |
| `Sales Quotes` | Müşterilere gönderdiğiniz teklifler | `Customers` |
| `Sales Orders` | Müşterilerin verdiği siparişler | `Customers` |
| `Sales Invoices` | Müşterilere gönderdiğiniz faturalar | `Customers` |
| `Credit Notes` | Müşterinin borcunda yapılan indirimler | `Sales Invoices` |
| `Late Payment Fees` | Vadesi geçmiş faturalara uygulanan ücretler | `Sales Invoices` |
| `Delivery Notes` | Müşterilere teslim edilen mallar | `Customers` |
| `Billable Time` | Müşteriler için çalışılan ve daha sonra faturalanacak saatler | `Sales Invoices` |
| `Withholding Tax Receipts` | Müşterilerin ödemelerden kestiği vergiye ilişkin belgeler | `Sales Invoices` |
| `Suppliers` | Vadeli alım yaptığınız kişiler ve işletmeler | |
| `Purchase Quotes` | Satıcılardan aldığınız veya istediğiniz teklifler | `Suppliers` |
| `Purchase Orders` | Satıcılara verdiğiniz siparişler | `Suppliers` |
| `Purchase Invoices` | Satıcılardan aldığınız faturalar | `Suppliers` |
| `Debit Notes` | Bir satıcıya olan borcunuzda yapılan indirimler | `Purchase Invoices` |
| `Goods Receipts` | Satıcılardan gelen mallar | `Suppliers` |
| `Inventory Items` | Satın aldığınız, ürettiğiniz ve sattığınız mallar | |
| `Inventory Transfers` | Konumlar arasında taşınan stok | `Inventory Items` |
| `Inventory Write-offs` | Kaybolan, hasar gören veya kullanılan stok | `Inventory Items` |
| `Production Orders` | Malzemelerin mamule dönüştürülmesi | `Inventory Items` |
| `Projects` | Tek tek işlerin gelirleri ve maliyetleri | |
| `Employees` | Ücret ödediğiniz kişiler | |
| `Payslips` | Her personelin bir ücret döneminde kazandığı tutar | `Employees` |
| `Investments` | İşletmenin elinde tuttuğu hisse senetleri ve diğer menkul kıymetler | |
| `Fixed Assets` | Ekipman, taşıtlar, binalar | |
| `Depreciation Entries` | Duran varlıkların yıllık yıpranması | `Fixed Assets` |
| `Intangible Assets` | Yazılım, lisanslar, patentler | |
| `Amortization Entries` | Maddi olmayan duran varlıkların yıllık tükenmesi | `Intangible Assets` |
| `Capital Accounts` | Her sahibin işletmedeki payı | |
| `Special Accounts` | Krediler, depozitolar ve çok sayıda açmanız gereken diğer hesaplar | |
| `Journal Entries` | Elle girilen borç ve alacak kayıtları | Her zaman açık |
| `Folders` | İlgili kayıtların gruplanması | |
| `Reports` | Bütün raporlar | Her zaman açık |
| `Settings` | Kurulum | Her zaman açık |

Her sekme kendi kılavuzunda anlatılır. Bağlantılar için bkz. [Tüm sekmeler](/reference/tabs/).
