---
title: "Satış faturaları"
description: "Fatura oluşturun, formdaki her seçeneği anlayın ve fatura durumlarını okuyun."
sourceHash: "dc61139d94e2"
---
Satış faturası, müşteriye size ne kadar ve ne zamana kadar borçlu olduğunu bildirir. Defterlerinizde düzenleme tarihinde iki şey yapar: geliri kaydeder ve müşterinin size borçlu olduğunu kaydeder.

::: note Anında mı ödendi? Faturaya ihtiyacınız yok
Fatura, daha sonra ödeyen müşteri içindir. Müşteri satış sırasında ödüyorsa bunun yerine bir tahsilat kaydedin ve satırında satış hesabınızı ya da ürünü seçin: bkz. [Peşin satış](/banking/receipts-and-payments/#a-cash-sale). Bunun istisnası stopaj vergili satıştır; hemen ödense bile fatura olması gerekir.
:::

`Customize` ile `Customers` ve `Sales Invoices` sekmelerini açın.

## Fatura oluşturma

`Sales Invoices` sekmesini açın ve `New Sales Invoice` düğmesine tıklayın.

### Formun üst kısmı

| Alan | Ne girilir |
|---|---|
| `Issue date` | Faturanın tarihi. Gelir bu tarihten itibaren sayılır |
| `Due date` | `Immediate`, düzenleme tarihinden belirli bir gün sayısı sonrası için `Net` veya sabit bir tarih için `By` |
| `Reference` | Fatura numarası. `Automatic reference` kutusunu işaretlerseniz Manager, kullanılmış en yüksek numaradan sonraki numarayı kullanır. Mevcut numaraların yalnızca rakamları okunur; bu yüzden otomatik numaralandırmada INV- gibi ön eklerden kaçının: bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Kime fatura kestiğiniz. Ödeme koşulları ve fatura adresi doldurulur |
| `Sales Quote`, `Sales Order` | Bu faturanın kaynaklandığı teklife veya siparişe isteğe bağlı bağlantılar. Müşteriyi seçtikten sonra görünür |
| `Billing address` | Müşteri kaydından gelir. Bu fatura için değiştirebilirsiniz |
| `Exchange rate` | Yalnızca yabancı para birimindeki müşteriler için |
| `Description` | Faturanın tamamı için isteğe bağlı başlık |

### Satırlar

| Sütun | Ne girilir |
|---|---|
| `Item` | Bir envanter ürünü, stok dışı ürün veya envanter seti. Birini seçmek açıklamayı, fiyatı, hesabı ve vergi kodunu doldurur |
| `Account` | Satırın gelir hesabı. Ürün seçtiyseniz doldurulmuş gelir |
| `Description` | Neyin bedelini aldığınız |
| `Qty` | Miktar |
| `Unit price` | Bir birimin fiyatı |
| `Discount` | İndirim sütununu açarsanız görünür. Yüzde veya tutar |
| `Tax Code` | Vergi kodlarınız olduğunda görünür |
| `Project`, `Division` | Bunları kullanıyorsanız görünür |

Satır toplamı = `Qty` × `Unit price` − `Discount`. Daha fazla satır için `Add line` düğmesine tıklayın.

`Discount` sütununa girilen indirim kendine ait bir hesaba kaydedilmez. Satırı küçültür; dolayısıyla tıpkı daha düşük bir fiyat yazmışsınız gibi daha az gelir kaydedilir. Verilen indirimleri hesaplarınızda bir rakam olarak görmek istiyorsanız bunun yerine ayrı bir satır ekleyin: “Verilen indirimler” gibi bir hesap seçin, indirimi açıklayın ve negatif bir `Unit price` olarak girin.

Ürün kullanmak zorunda değilsiniz. Basit bir işletmede bir açıklama yazın, satış hesabınızı seçin ve bir fiyat girin. Aynı şeyleri tekrar tekrar sattığınızda ürünler sizi yazmaktan kurtarır: aşağıdaki [Stok dışı ürünler](#non-inventory-items) bölümüne bakın.

### Seçenekler

Satırların altında bir onay kutuları listesi vardır. Her biri bu fatura için bir özelliği açar.

| Seçenek | Ne işe yarar |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Bu sütunları gösterir |
| `Amounts are tax inclusive` | Yazdığınız fiyatlar zaten vergi içerir. İşaretli değilse vergi üstüne eklenir |
| `Rounding` | Fatura toplamını yuvarlar. Fark `Rounding expense` hesabına gider |
| `Withholding tax` | Size ödeme yaparken vergi kesmek zorunda olan müşteriler için. Bkz. [Stopaj vergisi](/tax/withholding-tax/) |
| `Early payment discount` | Belirli bir gün sayısı içinde ödenirse indirim sunar |
| `Late payment fees` | Geç ödenirse aylık bir yüzde uygular. Bkz. [Geç ödeme ücretleri ve erken ödeme indirimleri](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Yabancı para birimli faturalarda toplamı kendi para biriminizde de yazdırır |
| `Custom title` | En üstteki “Fatura” sözcüğünün yerine başka bir başlık koyar, örneğin “Vergi Faturası” |
| `Custom theme` | Farklı bir düzen kullanır. Bkz. [Temalar ve altbilgiler](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Bunları yazdırılan faturada göstermez |
| `Show item images`, `Show tax amount column` | Bunları yazdırılan faturaya ekler |
| `Also acts as delivery note` | Envanter ürünü içeren faturalar için: mallar bu faturayla stokunuzdan çıkar. Bkz. [Manager'ın izlediği miktarlar](/inventory/quantities/) |
| `Footers` | En alttaki metin, örneğin banka bilgileri |
| `Closed invoice` | Mevcut faturalarda bulunur. Faturayı, fatura seçtiğiniz listelerde gizler |

`Create` düğmesine tıklayın. Tamamlanmış faturayı görürsünüz.

::: tip Bir kez ayarlayın
Her faturada aynı seçenekleri işaretliyorsanız bunları varsayılan olarak ayarlayın. `Sales Invoices` listesinde `Form Defaults` düğmesine tıklayın, formu yeni bir faturanın başlaması gerektiği şekilde doldurun ve `Update` düğmesine tıklayın. Otomatik numaralandırma, ödeme koşulları ve altbilgiler en sık ayarlananlardır. Bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).
:::

## Mevcut bir belgeden başlama

Bir faturayı sıfırdan yazmanız nadiren gerekir.

| Başlangıç noktası | Nasıl |
|---|---|
| Aynı şey için daha önceki bir fatura | Açın ve `Clone` düğmesine tıklayın |
| Bir teklif, sipariş veya sevk irsaliyesi | Açın, `Copy to` → `New Sales Invoice`. Bkz. [Teklifler ve siparişler](/sales/quotes-and-orders/) |
| Yeniden sattığınız mallara ait bir satın alma faturası | Açın, `Copy to` → `New Sales Invoice`. Satırlar satış fiyatlarınızla aktarılır. Müşteriyi seçin |
| Faturalanabilir süre ve giderler | `Customers` sekmesindeki `Uninvoiced` sütunundan. Bkz. [Faturalanabilir süre ve giderler](/sales/billable-time/) |

::: tip Eski bir fiyatı güncelleme
Klonlanan veya kopyalanan bir fatura, kaynaklandığı belgenin fiyatlarını taşır. O zamandan beri bir ürünün fiyatını değiştirdiyseniz, satırdaki `Item` alanını boşaltın ve aynı ürünü yeniden seçin. Manager ürünün güncel fiyatını, olağan açıklaması, miktarı ve vergi koduyla birlikte doldurur; bu yüzden sonrasında bunları kontrol edin. Bu, ürün içeren her formda işe yarar.
:::

## Faturayı gönderme

Faturanın görüntüleme ekranında:

- `Print` onu yazdırır.
- `PDF` onu indirir.
- `Email`, [e-posta](/customize/email/) ayarlandıktan sonra, onu PDF eki olarak gönderir.

## Faturanın hesaplarınıza etkisi

1,000 artı %10 vergi tutarında bir fatura:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Alacaklar hesabı (müşteri) | 1,100.00 | |
| Satışlar | | 1,000.00 |
| Ödenecek Vergi | | 100.00 |

Satırlarda envanter ürünleri varsa, bu malların maliyeti aynı tarihte `Inventory on hand` hesabından `Inventory - cost` hesabına geçer. Bkz. [Stok maliyetlendirme](/inventory/costing/).

## Durumlar

`Status` sütunu her faturanın ne durumda olduğunu gösterir.

| Durum | Anlamı |
|---|---|
| `Coming due` | Ödenmemiş ve vade tarihi henüz geçmemiş |
| `Overdue` | Ödenmemiş ve vade tarihi geçmiş |
| `Paid in full` | Ödenecek bir şey kalmamış |
| `Overpaid` | Faturaya karşılık toplamından fazlası tahsil edilmiş |

`Balance due` hâlâ ödenmemiş olan tutarı gösterir. Faturaya mahsup edilen ödemeleri ve alacakları görmek için ona tıklayın. `Days to Due Date` ve `Days overdue` sütunları aciliyete göre sıralamanıza yardımcı olur.

Ödemenin kaydedilmesi [Tahsilat yapma](/sales/getting-paid/) bölümünde anlatılır.

## Faturayı değiştirme veya iptal etme

- **Bir hata var ve müşteri henüz faturaya göre işlem yapmadı:** `Edit` ile faturayı açın ve düzeltin.
- **Fatura müşterinin elinde:** faturaya dokunmayın ve bir [alacak dekontu](/sales/credit-notes/) düzenleyin; böylece sizin kayıtlarınız da müşterininkiler de aynı belgeleri gösterir.
- **Yanlışlıkla oluşturuldu:** `Edit`, ardından `Delete`. Karşılığında ödeme bulunan bir fatura, ödeme değiştirilene kadar silinemez.

Faturanın tarihi kilitli bir döneme düşüyorsa bkz. [Kapanış tarihi](/accountants/lock-date/).

## Stok dışı ürünler

Aynı hizmetleri tekrar tekrar faturalıyorsanız, bunları `Settings` → `Non-inventory Items` altında bir kez oluşturun. Her birinin bir adı, varsayılan açıklaması, satış fiyatı, gelir hesabı ve vergi kodu vardır. Bir satırda ürünü seçmek bunların hepsini doldurur.

Stok dışı ürünün stok miktarı ve maliyeti yoktur. Stokta tuttuğunuz mallar için [envanter ürünlerini](/inventory/basics/) kullanın.

## Tekrarlanan faturalar

Her ay aynı tutarı faturaladığınız bir müşteri için `Settings` → `Recurring Transactions` altında tekrarlanan bir satış faturası tanımlayın veya mevcut bir faturayı açıp `Copy to` → `New Recurring Sales Invoice` seçeneğini kullanın. Bkz. [Tekrarlanan işlemler](/customize/recurring-transactions/).

## Yararlı raporlar

| Rapor | Ne gösterir |
|---|---|
| `Aged Receivables` | Yaşına göre ödenmemiş faturalar |
| `Sales Invoice Totals by Customer` | Bir dönemde en çok kime satış yaptığınız |
| `Sales Invoice Totals by Item` | En çok neyi sattığınız |
| `Sales Invoice Totals by Custom Field` | Satış temsilcisi gibi kendi belirlediğiniz bir alana göre gruplanmış satışlar |

Üç toplam raporu yalnızca satış faturalarını sayar. Faturasız, tahsilat olarak kaydedilen bir satış bunlarda yer almaz; bu yüzden toplamları satış hesaplarınızdan düşük olabilir.

`Sales Invoice Totals by Custom Field` raporu faturadaki, fatura satırındaki, müşterideki, envanter ürünündeki veya stok dışı üründeki bir özel alana göre gruplayabilir. Bu, çoğu soruyu karşılar: satış temsilcisine göre satışlar (faturadaki bir alan), ülkeye göre satışlar (müşterideki bir alan), markaya göre satışlar (üründeki bir alan). Alanın boş olduğu satışlar rapora alınmaz. Bkz. [Özel alanlar](/customize/custom-fields/).
