---
title: "Müşteriler"
description: "Vadeli satış yaptığınız kişi ve işletmeleri ekleyin, her birinin borcunu okuyun ve hesap ekstresi gönderin."
sourceHash: "810b109ce1fd"
---
Manager'da müşteri, fatura gönderdiğiniz ve daha sonra ödeme yapan kişidir. Hemen ödeme yapan biri için müşteri kaydına ihtiyacınız yoktur: bir [tahsilat](/banking/receipts-and-payments/) kaydedin ve adını yazın.

`Customize` ile `Customers` sekmesini açın.

## Müşteri ekleme

`Customers` sekmesini açın, `New Customer` düğmesine tıklayın, formu doldurun ve `Create` düğmesine tıklayın.

| Alan | Ne işe yarar |
|---|---|
| `Name` | Müşterinin belgelere yazdırılan adı |
| `Code` | İsteğe bağlı. Müşteriyi seçerken ad yerine kodu yazabilirsiniz |
| `Credit limit` | Müşterinin size en fazla ne kadar borçlu olmasına razı olduğunuz. Manager ne kadar kredi kaldığını gösterir. Limiti aşan fatura kesmenizi engellemez |
| `Currency` | Yabancı para birimleriniz varsa görünür. Bu müşterinin her teklifi, siparişi, faturası ve alacak dekontu o para biriminde olur |
| `Billing address` | Tekliflere, siparişlere, faturalara ve alacak dekontlarına otomatik olarak yazılır |
| `Delivery address` | Sevk irsaliyelerine yazılır. `Delivery Notes` sekmesini kullanıyorsanız görünür |
| `Email` | Müşteriye bir belgeyi e-postayla gönderdiğinizde kullanılır |
| `Division` | Bölüm kullanıyorsanız görünür |
| `Control account` | Müşteriler için özel kontrol hesapları oluşturduysanız görünür |
| `Autofill` → `Sales Invoice` → `Due date` | Bu müşteri için ödeme koşullarınız, örneğin `Net` 30 `Days`. Müşterinin yeni faturaları bu koşullarla başlar |
| `Autofill` → `Billable Time` → `Hourly rate` | Faturalanabilir süre kullanıyorsanız görünür |
| `Inactive` | Müşteriyi listelerde gizler. Geçmiş kayıtlar korunur |

::: tip Kodlar ne işe yarar
`Code` alanı, aynı adı taşıyan iki müşteriyi birbirinden ayırır. Ayrıca büyük bir müşterinin her departmanını veya şubesini, kendi faturaları ve bakiyesi olan ayrı bir müşteri olarak tanımlamanıza olanak verir.
:::

Bir müşteri hakkında saklamak istediğiniz başka her şey için, örneğin teslimat güzergâhı veya satış bölgesi, bir [özel alan](/customize/custom-fields/) ekleyin.

Yeni bir müşterinin borcu yoktur. Manager'ı kullanmaya başladığınızda bir müşterinin size zaten borcu varsa, ödenmemiş faturalarını girin: bkz. [Başlangıç bakiyeleri](/accountants/starting-balances/).

## Müşteri silme

Bir müşteriyi yalnızca hiçbir kayıt ona atıfta bulunmuyorken silebilirsiniz: `Edit`, ardından `Delete`. Müşterinin faturaları veya başka işlemleri olduğunda Manager silmeyi reddeder ve ona atıfta bulunan kayıtları listeler. Bunun yerine `Inactive` kutusunu işaretleyin. Müşteri geri dönerse işareti kaldırın.

## Listeyi okuma

Sütunları seçmek için `Edit columns` düğmesini kullanın. En yararlı olanlar:

| Sütun | Anlamı |
|---|---|
| `Accounts receivable` | Müşterinin size şu andaki borcu, kendi para biriminde. Arkasındaki işlemleri görmek için tıklayın |
| `Status` | Bakiye sıfırsa `Paid`, müşteri size borçluysa `Unpaid`, siz müşteriye borçluysanız `Overpaid` |
| `Available credit` | `Credit limit` eksi `Accounts receivable`. Limit belirlenmemişse boştur |
| `Uninvoiced` | Müşteri için henüz faturalamadığınız faturalanabilir süre ve faturalandırılabilir giderler. Faturalamak için tıklayın |
| `Qty to deliver` | Müşteriye faturaladığınız ama henüz teslim etmediğiniz mallar |
| `Qty to invoice` | Müşteriye teslim ettiğiniz ama henüz faturalamadığınız mallar |
| `Withholding tax receivable` | Müşterinin ödemelerden kestiği ve belgesini beklediğiniz vergi |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Müşterinin her birinden kaç tane olduğu. Görmek için sayıya tıklayın |

`Accounts receivable` sütununun toplamı, bilançonuzdaki `Accounts receivable` satırıdır.

## Alacak bakiyesi olan müşteri

`Overpaid` durumu ve negatif bir `Accounts receivable` tutarı, müşteriye borçlu olduğunuz anlamına gelir. Bu şu durumlarda olur:

- siz fatura kesmeden önce müşteri avans ödediyse,
- iki kez veya fazla ödediyse ya da
- müşteri ödeme yaptıktan sonra alacak dekontu düzenlediyseniz.

Bu alacak, müşterinin bir sonraki faturasında otomatik olarak kullanılır. Bunun yerine parayı geri vermek için bkz. [Alacak dekontları ve para iadeleri](/sales/credit-notes/).

## Hesap ekstreleri

Hesap ekstresi, müşteriye ne kadar borcu olduğunu hatırlatmak için gönderdiğiniz bir özettir. İkisi de `Reports` altında bulunan iki türü vardır:

| Rapor | Ne gösterir | Ne zaman kullanılır |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Ödenmemiş her faturayı, vade tarihi ve bakiyesiyle | Ödemeyi takip etmek için |
| `Customer Statements (Transactions)` | Bir dönemdeki her faturayı, alacak dekontunu ve ödemeyi, yürüyen bakiyeyle | Müşteri kendi kayıtlarını sizinkilerle karşılaştırmak istediğinde |

Rapora, ardından `New Report` düğmesine tıklayın, müşteriyi ve tarihleri seçin ve `Create` düğmesine tıklayın. Ekstreden `Print` ile yazdırabilir, `PDF` oluşturabilir veya `Email` ile gönderebilirsiniz.

Ekstrenin hesaplarınıza hiçbir etkisi yoktur. İşlem ekstresinde faturalar borç (müşterinin borcu artar), ödemeler alacak (müşterinin borcu azalır) olarak görünür.

::: note Peşin satışlar ekstrelerde yer almaz
Ekstre, müşterinin `Accounts receivable` bakiyesinden geçen işlemleri gösterir. Yalnızca bir gelir hesabına tahsilat olarak kaydedilen satış bu bakiyeye hiç dokunmamıştır; bu yüzden `Paid by` alanında müşteriyi seçmiş olsanız bile ekstrede görünmez.
:::

## Kim borçlu ve ne kadar gecikmiş

`Reports` → `Aged Receivables` raporu, ödenmemiş faturaları ne kadar geciktiklerine göre listeler. Her hafta bakın. Bkz. [Tüm raporlar](/reports/all-reports/).

## Müşteri portalı

Sunucu ve bulut sürümlerinde, bir müşterinin kendi belgelerine çevrimiçi bakmasına izin verebilirsiniz.

### Portal oluşturma

`Settings` → `Customer Portals` bölümüne gidin, `New Customer Portal` düğmesine tıklayın, müşteriyi seçin ve neleri görebileceğini işaretleyin: satış teklifleri, satış siparişleri, satış faturaları, alacak dekontları, sevk irsaliyeleri.

### Müşteriye erişim verme

Kullanıcı adı veya parola yoktur. Portal, uzun ve rastgele bir tanımlayıcı içeren bir web adresidir; adresi bilen herkes onu açabilir.

1. `Settings` → `Customer Portals` bölümünde portalın yanındaki `View` düğmesine tıklayın.
2. `Customer Portal` alanında `Go to Customer Portal` adlı bir bağlantı görünür. Bağlantının adresini kopyalayın.
3. Adresi müşteriye gönderin.

### Müşteri ne görür

- Adının, fatura adresinin, sevk adresinin ve e-posta adresinin sizdeki kayıtlı hâliyle yer aldığı bir `Summary` sayfası.
- İşaretlediğiniz her belge türü için bir liste. Fatura listesi, her faturanın toplamını, ödenecek bakiyesini ve ödenip ödenmediğini gösterir.
- Her belge açılabilir ve yazdırılabilir.

Portal salt okunurdur. Müşteri hiçbir şeyi değiştiremez; tahsilatları, ekstreleri veya raporları da göremez. Portal canlı verilerinizi okur, bu yüzden yeni veya düzenlenmiş bir fatura müşteri bir sonraki bakışında görünür.

### Bilinmesi gerekenler

- Müşterinin tarayıcısı Manager'ınıza ulaşabilmelidir. Bulut sürümünde bu her zaman mümkündür. Sunucu sürümünde sunucunuza internetten erişilebilmelidir. Masaüstü sürümünde bağlantı yalnızca kendi bilgisayarınızda açılır.
- Müşterinin gördüklerini değiştirmek için portalı düzenleyin ve belge türlerini işaretleyin veya işaretlerini kaldırın.
- Portalı kapatmak için onu düzenleyin ve `Delete` düğmesine tıklayın. Adres anında çalışmaz olur.

::: warning Bağlantıya anahtar gibi davranın
Adresi ele geçiren herkes, üzerlerinde fiyatlarınızla birlikte aynı belgeleri görür. Adres tahmin edilemez, ama başkasına iletilebilir. Yalnızca müşterinin ihtiyaç duyduğu belge türlerini işaretleyin; adres yanlış ellere geçerse portalı silin.
:::

## Aynı zamanda müşteri olan satıcı

Onu her iki sekmede de birer kez oluşturun. Müşterinin `View` ekranında `Copy to` → `New Supplier` bilgileri karşıya kopyalar. İki bakiyesi ayrı ayrı tutulur. Birini diğerine mahsup etmek için bkz. [Satıcılara ödeme yapma](/purchases/paying-suppliers/).
