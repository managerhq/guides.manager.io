---
title: "İlk işlemleriniz"
description: "Yarım saatlik bir uygulama. Bir banka hesabı ekleyin, bir ödeme ve bir tahsilat kaydedin, bir müşteriye fatura kesin, ödemesini alın ve sonucu Özet sekmesinde okuyun."
sourceHash: "a1d2e2c4a81c"
---
Bu uygulama, yeni ve boş bir işletmede çoğu işletmenin her hafta yaptığı işleri adım adım gösterir. İsterseniz bir deneme işletmesi kullanın: `Businesses` ekranından “Alıştırma” adlı bir işletme oluşturun ve sonra kaldırın. Bkz. [Bir deneme işletmesinde alıştırma yapın](/start/practice-business/).

## 1. Sekmeleri açın

`Customize` bağlantısına tıklayın ve `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` ve `Sales Invoices` sekmelerini işaretleyin. `Update` düğmesine tıklayın.

## 2. Bir banka hesabı ekleyin

1. `Bank and Cash Accounts` sekmesini açın ve `New Bank or Cash Account` düğmesine tıklayın.
2. `Name` alanına hesaba verdiğiniz adı yazın, örneğin “İşletme vadesiz hesabı”.
3. `Create` düğmesine tıklayın.

Hesap sıfırdan başlar. Gerçek hesabınızda zaten para varsa bunu Manager'a `Settings` → `Starting Balances` altında bildirirsiniz. Bkz. [Başlangıç bakiyeleri](/accountants/starting-balances/). Bu uygulamada sıfır olarak bırakın.

Şimdi `Summary` sekmesine bakın. `Assets` başlığının altında yeni bir satır belirmiştir: `Cash & cash equivalents`. Bu hesabı Manager sizin için ekledi.

## 3. Sahibin koyduğu parayı kaydedin

Boş bir hesaptan harcama yapamazsınız; bu yüzden önce sahibin parasını kaydedin.

1. `Customize` ile `Capital Accounts` sekmesini açın, sekmeye girin, `New Capital Account` düğmesine tıklayın, sahibin adını girin ve `Create` düğmesine tıklayın.
2. `Receipts` sekmesini açın ve `New Receipt` düğmesine tıklayın.
3. `Date` alanını ayarlayın. `Received in` alanında banka hesabınızı seçin.
4. İlk satırda `Account` alanında `Capital Accounts` seçeneğini, ardından sahibi seçin.
5. Tutar olarak 5,000 girin. `Create` düğmesine tıklayın.

`Summary` sekmesinde `Cash & cash equivalents` 5,000.00 olmuştur; `Equity` altındaki `Capital Accounts` da öyle. Kâr hâlâ sıfırdır: sahibin parası gelir değildir.

## 4. Bir gider hesabı oluşturun ve bir fatura ödeyin

Manager hazır bir gelir ve gider hesapları listesiyle gelmez. İşletmenizin ihtiyaç duyduğu hesapları siz oluşturursunuz.

1. `Settings` → `Chart of Accounts` yolunu izleyin.
2. `Profit and Loss Statement` tarafında `New Account` düğmesine tıklayın.
3. Hesaba “Kira” adını verin ve `Create` düğmesine tıklayın. Aynısını “Satışlar” ve “Ofis malzemeleri” için de yapın.

Şimdi kirayı ödeyin:

1. `Payments` sekmesini açın ve `New Payment` düğmesine tıklayın.
2. `Date` alanını ayarlayın ve `Paid from` alanında banka hesabını seçin.
3. `Payee` alanında `Other` seçeneğini seçin ve ev sahibinin adını yazın.
4. Satırda `Account` alanında `Rent` hesabını seçin ve 800 girin.
5. `Create` düğmesine tıklayın.

`Summary` sekmesi artık giderlerin altında `Rent` 800.00, 800.00 tutarında net zarar ve bankada 4,200.00 gösterir.

## 5. Bir müşteriye fatura kesin

1. `Customers` sekmesini açın, `New Customer` düğmesine tıklayın, bir ad girin ve `Create` düğmesine tıklayın.
2. `Sales Invoices` sekmesini açın ve `New Sales Invoice` düğmesine tıklayın.
3. `Issue date` alanını ayarlayın ve `Customer` alanında müşteriyi seçin.
4. Satırda `Description` alanına bir açıklama yazın, `Account` alanında `Sales` hesabını seçin, `Qty` alanına 1, `Unit price` alanına 1,500 girin.
5. `Create` düğmesine tıklayın.

Şimdi faturayı müşterinin göreceği biçimde görüyorsunuz. Göndermek için `Print`, `PDF` veya `Email` düğmesini kullanın.

`Summary` sekmesini kontrol edin: `Accounts receivable` 1,500.00, `Sales` de 1,500.00 olmuştur. 700.00 kârınız vardır ve banka bakiyesi değişmemiştir. Satış, ödemesini almış olun ya da olmayın, fatura tarihinden itibaren sayılır.

`Sales Invoices` listesinde faturanın `Balance due` sütununda 1,500.00 görünür.

## 6. Ödemenizi alın

1. Faturayı `View` ile açın.
2. Önce `Copy to`, sonra `New Receipt` seçeneğine tıklayın.
3. Manager müşteriyi, `Accounts receivable` hesabını, faturayı ve hâlâ ödenmemiş tutarı doldurur. `Received in` alanında banka hesabını seçin ve `Date` alanını ayarlayın.
4. `Create` düğmesine tıklayın.

Faturanın durumu artık `Paid in full` olmuştur. `Summary` sekmesinde `Accounts receivable` yeniden sıfırdır ve bankada 5,700.00 vardır. Kâr hâlâ 700.00 tutarındadır, çünkü ödeme yalnızca bir varlığı (size olan bir borcu) başka bir varlığa (nakde) dönüştürmüştür.

## 7. Sonucu okuyun

`Summary` sekmenizde şunlar görünmelidir:

| Bilanço | | Kâr ve zarar | |
|---|--:|---|--:|
| Nakit & Nakit Benzerleri | 5,700.00 | Satışlar | 1,500.00 |
| Sermaye Hesapları | 5,000.00 | Kira | 800.00 |
| Dağıtılmamış Karlar | 700.00 | Net Kar (zarar) | 700.00 |

`Retained earnings`, işletmenin elinde tuttuğu kâra Manager'ın verdiği addır. Her zaman o güne kadarki toplam kâra eşittir; bu sayede bilanço denkleşir: 5,700 varlık, 5,000 sahipten artı 700 kazanılan.

Rakamlardan herhangi birine tıklayın. Her biri arkasındaki işlemleri açar.

## Neler öğrendiniz

- Giren para bir **tahsilattır**. Çıkan para bir **ödemedir**. Her biri için bir banka veya nakit hesabı ile paranın ne için olduğunu söyleyen bir hesap gerekir.
- **Satış faturası**, faturayı kestiğiniz gün geliri ve müşterinin size olan borcunu kaydeder. `Accounts receivable` hesabına yapılan bir **tahsilat** borcu kapatır.
- Bazı hesapları Manager oluşturur. Gelir ve gider hesaplarını siz oluşturursunuz.
- `Summary` her zaman güncel durumu gösterir. Hiçbir şeyin deftere işlenmesi veya kapatılması gerekmez.

## Buradan nereye

- [Gerçek kurulum](/start/setup-checklist/)
- [Banka ve nakit hesapları](/banking/bank-accounts/)
- [Satış faturaları](/sales/sales-invoices/)
- Yukarıdaki sözcükler size yabancı geldiyse [On dakikada muhasebe](/concepts/the-big-picture/)
