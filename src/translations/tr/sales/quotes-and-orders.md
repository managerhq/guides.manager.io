---
title: "Satış teklifleri ve satış siparişleri"
navTitle: "Teklifler ve siparişler"
description: "Bir teklif gönderin, onu siparişe, sonra da faturaya dönüştürün. Her belgenin ne işe yaradığı ve durumunun ne anlama geldiği."
sourceHash: "543675053929"
---
Teklifler ve siparişler faturadan önce gelir. Hiçbiri hesaplarınızı etkilemez: satışları değil, niyetleri kaydederler.

| Belge | Ne söyler | Hesapları etkiler mi | Stok miktarlarını etkiler mi |
|---|---|---|---|
| Satış teklifi | “Bu iş şu kadara mal olur” | Hayır | Hayır |
| Satış siparişi | “Müşteri satın almayı kabul etti” | Hayır | Stoku rezerve eder |
| Satış faturası | “Müşteri bize borçlu” | Evet | Evet |
| Sevk irsaliyesi | “Mallar teslim edildi” | Hayır | Evet |

Yalnızca ihtiyacınız olanları kullanın. Birçok işletme doğrudan faturaya geçer.

## Zincir

Her belge, görüntüleme ekranındaki `Copy to` ile bir sonrakine dönüştürülebilir. Manager müşteriyi ve satırları kopyalar ve yeni belgeyi eskisine bağlar.

1. Bir teklif oluşturun. Gönderin.
2. Müşteri kabul eder: teklifi açın, `Copy to` → `New Sales Order`.
3. Faturalamaya hazırsınız: siparişi açın, `Copy to` → `New Sales Invoice`.
4. Sevk ediyorsunuz: faturayı veya siparişi açın, `Copy to` → `New Delivery Note`.

Tarihler ve belge numaraları kopyalanmaz; böylece her belge kendi tarihini ve numarasını alır. Adımları atlayabilirsiniz de: bir teklif doğrudan faturaya kopyalanabilir.

## Satış teklifleri

`Sales Quotes` sekmesini açın. `New Sales Quote` düğmesine tıklayın.

Form faturaya benzer; farkları şunlardır:

| Alan | Anlamı |
|---|---|
| `Valid for` … `Days` | Teklifin ne kadar süre geçerli olduğu. Bu süreden sonra teklif süresi dolmuş olarak görünür |
| `Cancelled` | Müşterinin reddettiği veya sizin geri çektiğiniz bir teklifi belirtmek için işaretleyin |
| `Hide total amount` | Genel toplam olmadan birim fiyatları listeleyen teklifler için |

Düz bir fiyat teklifinin ötesindeki kullanımlar:

- **Henüz müşteri olmayan biri için teklif.** `Customer` alanını boş bırakın, adı ve adresi `Billing address` alanına yazın. Bunlar her zamanki yerde yazdırılır. Teklif işe dönüşürse müşteriyi o zaman oluşturun. Oluşturana kadar, teklifi bir siparişe veya faturaya kopyaladığınızda ad aktarılmaz.
- **Seçenekler arasından seçim.** Her seçeneği kendi satırında listeleyin ve `Hide total amount` kutusunu işaretleyin; böylece teklif, müşterinin yalnızca birini seçeceği alternatifleri toplamaz.
- **Proforma fatura, teklif mektubu veya fiyat listesi.** `Custom title` kutusunu işaretleyin ve belgenin taşıması gereken adı yazın.
- **Tekrarlanan bir sipariş için güncel fiyatlar.** Önceki faturayı açın ve `Copy to` → `New Sales Quote`.

### Teklifin durumu

Durumu Manager belirler. Siz ayarlamazsınız.

| Durum | Ne zaman |
|---|---|
| `Active` | Teklif açıktır ve geçerlilik süresi içindedir |
| `Accepted` | Tekliften bir satış siparişi veya satış faturası oluşturulmuştur |
| `Expired` | Geçerlilik süresi sipariş veya fatura olmadan dolmuştur |
| `Cancelled` | `Cancelled` kutusunu işaretlediniz |

Bir teklif yalnızca bir siparişe veya faturaya olan bağlantısı yoluyla `Accepted` olur. Bağlantıyı `Copy to` kurar. Siparişi veya faturayı kendiniz yazıyorsanız, teklifi o belgenin `Sales Quote` alanında seçin.

`Active` ve `Expired` teklifler, karar bekleyen tekliflerdir. Listeyi gerçeğe uygun tutun: müşteri hayır dediğinde teklifi silmek yerine `Cancelled` kutusunu işaretleyin; böylece ne teklif ettiğinizin kaydı elinizde kalır.

## Satış siparişleri

`Sales Orders` sekmesini açın. `New Sales Order` düğmesine tıklayın veya bir tekliften kopyalayın.

Satış siparişi, müşterinin taahhütte bulunduğunu kaydeder. En çok, siparişle fatura arasında zaman olduğunda işe yarar: üretilecek veya tedarik edilecek mallar ya da aşamalı teslimat.

### Sipariş sütunları

| Sütun | Anlamı |
|---|---|
| `Order Amount` | Siparişin değeri |
| `Invoice Amount` | Siparişe bağlı faturaların toplamı |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` veya `Invoiced` |
| `Qty reserved` | Envanter ürünleri için: henüz ne faturalanmış ne de teslim edilmiş olan miktar |
| `Status` | `Pending`, `Completed` veya `Cancelled` |

`Status`, siparişin hâlâ ilgi gerektirip gerektirmediğini söyler:

- Üzerindeki herhangi bir envanter ürünü ne faturalanmış ne de teslim edilmişse `Pending`.
- Üzerindeki her envanter ürünü faturalandığında veya teslim edildiğinde, hangisi önce gerçekleşirse, `Completed`.
- `Cancelled` kutusunu işaretlediyseniz `Cancelled`.

İkisinden biri yeterlidir, çünkü o andan itibaren Manager malları sipariş için değil, müşteri için izler. Faturalanmış ama henüz teslim edilmemiş mallar `Qty to deliver` sütununda görünür. Teslim edilmiş ama henüz faturalanmamış mallar `Qty to invoice` sütununda görünür. İkisi de `Customers` ve `Inventory Items` sekmelerindeki sütunlardır. Yani `Completed` durumundaki bir siparişin hâlâ yapılacak teslimatı veya kesilecek faturası olabilir ve bunun için bakılacak yer orasıdır. Bunun nedenleri için bkz. [Neden böyle çalışır](/inventory/quantities/#why-it-works-this-way).

Envanter ürünü içermeyen bir sipariş, bağlı faturalarının toplamı `Order Amount` tutarına ulaştığında `Completed` olur. Bir siparişte hem envanter ürünleri hem de başka satırlar varsa `Status` yalnızca envanter ürünlerini izler; bu yüzden `Invoice Status` sütununa da bakın.

Sipariş durumları ödeme hakkında hiçbir şey söylemez: ödeme faturada izlenir.

Gerçekleşmeyecek bir siparişte `Cancelled` kutusunu işaretleyin.

### Siparişler ve stok

Envanter ürünleri için verilen bir satış siparişi onları rezerve eder. Ürünün `Qty reserved` değeri artar, `Qty available` değeri azalır; böylece raftaki stokun zaten söz verilmiş olduğunu görebilirsiniz. Siparişe karşılık fatura kestiğinizde veya teslimat yaptığınızda rezervasyon kalkar ve mallar `Qty to deliver` veya `Qty to invoice` sütununa geçer. Bkz. [Manager'ın izlediği miktarlar](/inventory/quantities/).

### Siparişin bir kısmını faturalama

Siparişi bir faturaya kopyalayın ve henüz faturalamadığınız satırları silin veya azaltın. Sipariş `Partially Invoiced` gösterir. Kalanı için daha sonra aynısını yapın. Her fatura siparişle bağlantısını korumalıdır: faturadaki `Sales Order` alanı.

`Invoice Status` satırları değil, tutarları karşılaştırır. Sipariş, bağlı faturalarının toplamı en az `Order Amount` kadar olduğunda `Invoiced` olur. Sonunda siparişte yazandan daha azını faturalarsanız, örneğin bir fiyat değişikliğinden sonra, siz siparişi buna uyacak şekilde düzenleyene kadar sipariş `Partially Invoiced` olarak kalır. Sıfırdan yazılan ve siparişe bağlanmayan bir fatura hiç hesaba katılmaz.

### Aşamalı teslimat

Siparişi, şimdi sevk ettikleriniz için bir sevk irsaliyesine kopyalayın. Daha sonra her sevk irsaliyesini bir faturaya kopyalayın veya en sonda siparişin tamamını faturalayın. O zamana kadar teslim ettikleriniz müşterinin `Qty to invoice` sütununda görünür.

## İpuçları

- Tekliflere, siparişlere ve faturalara kendi numara serilerini verin. Her sekmede `Form Defaults` içinde `Automatic reference` seçeneğini açın.
- Gözden geçirmek istediğiniz bir teklif: `Clone` ile kopyalayın, kopyayı değiştirin ve asıl teklifte `Cancelled` kutusunu işaretleyin.
- Teklifler ve siparişler yinelenebilir. Bkz. [Tekrarlanan işlemler](/customize/recurring-transactions/).
