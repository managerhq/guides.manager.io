---
title: "Stokun temelleri"
description: "Envanter ürünü nedir, nasıl oluşturulur ve onu alıp sattığınızda neler olur."
sourceHash: "8b1343ea0c40"
---
Envanter ürünü, satın aldığınız veya ürettiğiniz, elinizde tuttuğunuz ve sattığınız fiziksel bir şeydir. Manager onunla ilgili iki şeyi izler: elinizde **kaç adet** olduğunu ve bunların size **kaça mal olduğunu**.

Miktarları veya her üründen elde ettiğiniz kârı bilmeniz gerekiyorsa envanter ürünlerini kullanın. Yalnızca hizmet satıyorsanız ya da mal alıp hemen kullanıyorsanız bunlara ihtiyacınız yoktur. Tekrar tekrar fatura ettiğiniz hizmetler ve ücretler için stok dışı ürünleri kullanın: bkz. [Satış faturaları](/sales/sales-invoices/).

## Tek paragrafta ana fikir

Stok satın almak bir gider değildir. Parayı malla değiştirirsiniz ve mallar bilançonuzda `Inventory on hand` hesabında durur. Bir ürünü sattığınızda iki şey olur: satış fiyatı gelirdir (`Inventory - sales`) ve o ürünün maliyeti `Inventory on hand` hesabından bir gidere (`Inventory - cost`) aktarılır. Aradaki fark, o satıştan elde ettiğiniz brüt kârdır.

## Ürün oluşturma

`Inventory Items` sekmesini `Customize` ile etkinleştirin. Sekmeyi açın ve `New Inventory Item` düğmesine tıklayın.

| Alan | Ne işe yarar |
|---|---|
| `Item code` | İsteğe bağlı. Stok kodu veya SKU. “kod - ad” biçiminde gösterilir. Seri numarası kullanmayın: her birim ayrı bir ürün olurdu |
| `Item name` | Ürünün belgelerdeki adı |
| `Unit Name` | İsteğe bağlı: adet, kutu, kg, metre. Miktarlardan sonra yazdırılır. Bir ürünün tek bir birimi vardır; bu yüzden ürünü o birimle alın, satın ve sayın |
| `Valuation method` | Kullandığınız yöntemi kaydeden bir etiket. Manager'ın maliyeti nasıl hesapladığı için bkz. [Stok maliyetlendirme](/inventory/costing/) |
| `Division` | Bölüm kullanıyorsanız |
| `Control account` | Stok için özel kontrol hesapları oluşturduysanız |
| `Reorder point` | `Qty desired` alanını, yani elinizde tutmak istediğiniz düzeyi belirlemek için işaretleyin. Manager o zaman kaç adet sipariş vermeniz gerektiğini söyler |
| `Custom income account` | Bu ürünün satışlarını `Inventory - sales` dışında bir hesaba göndermek için işaretleyin |
| `Custom expense account` | Bu ürünün satış maliyetini `Inventory - cost` dışında bir hesaba göndermek için işaretleyin |
| `Autofill` → `Line description` | Ürün seçildiğinde satıra yazılan metin |
| `Autofill` → `Purchases` → `Unit price` | Olağan alış fiyatınız |
| `Autofill` → `Sales` → `Unit price` | Olağan satış fiyatınız |
| `Autofill` → `Tax Code` | Satıra konulan vergi kodu |
| `Hide item name on printed documents` | Yalnızca kodu yazdırır |
| `Inactive` | Artık satmadığınız bir ürünü gizler |

Bir ürünün otomatik doldurma fiyatlarını veya metnini sonradan değiştirmek yalnızca yeni belgeleri etkiler. Daha önce girdiğiniz belgelerdeki rakamlar olduğu gibi kalır.

Yeni bir ürünün miktarı yoktur. Hâlihazırda elinizde bulunan stok için bir başlangıç bakiyesi girin: bkz. [Başlangıç bakiyeleri](/accountants/starting-balances/).

İlk ürününüzü eklediğinizde hesap planınızda dört hesap belirir:

| Hesap | Türü | İçeriği |
|---|---|---|
| `Inventory on hand` | Varlık | Sahip olduğunuz stokun maliyeti |
| `Inventory - sales` | Gelir | Envanter ürünlerinin satışları |
| `Inventory - cost` | Gider | Sattığınız ürünlerin maliyeti |
| `Negative inventory clearing` | Varlık | Genellikle boştur. Bkz. [Stok sorunları](/inventory/troubleshooting/) |

## Stok satın alma

Ürünü bir satın alma faturasının satırında (veya peşin ödüyorsanız bir ödemenin satırında) seçin. Miktarı ve ödediğiniz fiyatı girin.

Tanesi 5.00 olan 10 birimlik bir alış:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Eldeki Stok | 50.00 | |
| Borçlar hesabı | | 50.00 |

Henüz bir gider yok.

## Stok satma

Ürünü bir satış faturasının satırında (veya peşin satışta bir tahsilatın satırında) seçin. Miktarı ve satış fiyatını girin.

Tanesi 5.00'e mal olan 4 birimin tanesi 12.00'den satışı:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Alacaklar hesabı | 48.00 | |
| Stok - Satışlar | | 48.00 |
| Stok - maliyeti | 20.00 | |
| Eldeki Stok | | 20.00 |

Brüt kâr: 28.00. İkinci satır çiftini hiçbir zaman siz yazmazsınız. Manager bunları, ürünün satış tarihindeki birim maliyetini kullanarak kendisi ekler.

::: warning Bunun çalışması için yapmanız gereken iki şey
**1. Malların fiziksel olarak ne zaman gelip ne zaman çıktığını Manager'a bildirin.** Fatura, malların sahibini değiştirir. `Also acts as goods receipt` (satın alma faturaları) veya `Also acts as delivery note` (satış faturaları) kutusunu işaretlemediğiniz ya da ayrıca mal makbuzu ve sevk irsaliyesi girmediğiniz sürece malları rafınıza koymaz veya rafınızdan indirmez. Bkz. [Manager'ın izlediği miktarlar](/inventory/quantities/).

**2. Birim maliyetleri güncel tutun.** Bir satışın maliyeti ürünün birim maliyetinden gelir ve birim maliyetler `Inventory Cost Correction` işlemini çalıştırdığınızda güncellenir. Bir ürünün birim maliyeti yoksa satışları sıfır maliyetle kaydedilir. Bkz. [Stok maliyetlendirme](/inventory/costing/).
:::

## İadeler ve değişimler

Fatura kestiğiniz bir müşteriden geri gelen mallar bir [alacak dekontu](/sales/credit-notes/) ile kaydedilir. Size fatura kesmiş bir satıcıya geri gönderdiğiniz mallar bir [borç dekontu](/purchases/debit-notes/) ile kaydedilir.

Mallar için peşin ödeme yapıldığından ortada bir fatura yoksa, değişimi tek bir belgede kaydedebilirsiniz. Her ürüne kendi satırını verin ve iade edilen ürün için **negatif** bir miktar girin.

| Kim | Belge | Pozitif miktar | Negatif miktar |
|---|---|---|---|
| Müşteri bir ürünü değiştiriyor | Tahsilat | Müşterinin aldığı ürün | Müşterinin geri getirdiği ürün |
| Siz bir ürünü satıcıyla değiştiriyorsunuz | Ödeme | Aldığınız ürün | Geri gönderdiğiniz ürün |

İade edilen üründe, ilk satış veya alıştaki fiyatın ve vergi kodunun aynısını kullanın. Toplam, fiyat farkıdır. Negatif bir toplam, paranın ters yönde gittiği anlamına gelir: bir tahsilatta müşteriye para iade ediyorsunuzdur.

::: example
Bir lamba için 195 nakit ödemiş olan müşteri lambayı geri getiriyor ve onun yerine fiyatı 87 olan bir lamba seti alıyor. İki satırlı bir tahsilat girin: lamba seti, miktar 1, fiyat 87 ve lamba, miktar −1, fiyat 195. Toplam −108 olur; bu, geri verdiğiniz tutardır. Lambalar bir adet artar, lamba setleri bir adet azalır.
:::

Müşteri için tahsilat, satıcı için ödeme kullanın; tersini yapmayın. Tahsilat, satırlarını satış olarak ele alır; bu yüzden iade edilen ürün geliri ve satışların maliyetini tersine çevirir. Ödeme ise satırlarını alış olarak ele alır; bu yüzden iade edilen ürün, girdiğiniz fiyat üzerinden `Inventory on hand` hesabından çıkar.

## Envanter Ürünleri sekmesini okuma

Liste şu sütunlarla başlar:

| Sütun | Anlamı |
|---|---|
| `Item name` | |
| `Qty owned` | Kaç adedine sahip olduğunuz |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Sahip olduğunuz stokun size maliyeti. Bu sütunun toplamı `Inventory on hand` hesabınızın bakiyesidir |

Çok daha fazla miktar sütunu vardır. Bunları `Edit columns` ile ekleyin. Hepsi [Manager'ın izlediği miktarlar](/inventory/quantities/) sayfasında açıklanmıştır.

Arkasındaki işlemleri görmek için herhangi bir rakama tıklayın.

## İşe yarayan basit bir kurulum

Sevk irsaliyesine veya mal makbuzuna ihtiyacı olmayan küçük bir dükkân ya da tüccar için:

1. `Inventory Items`, `Suppliers` ve `Purchase Invoices` sekmelerini, vadeli satış yapıyorsanız `Customers` ve `Sales Invoices` sekmelerini de etkinleştirin.
2. Satın alma faturalarının `Form Defaults` ekranında `Also acts as goods receipt` kutusunu işaretleyin. Satış faturalarının `Form Defaults` ekranında `Also acts as delivery note` kutusunu işaretleyin.
3. Ürünlerinizi satış fiyatlarıyla birlikte oluşturun.
4. Alışları ve satışları gerçekleştikçe girin.
5. Ayda bir kez veya kâra bakmadan önce `Inventory Cost Correction` işlemini çalıştırın.
6. Ara sıra stokunuzu sayın ve farkı stoktan düşün. Bkz. [Konumlar, transferler ve stoktan düşümler](/inventory/locations-and-write-offs/).

## Raporlar

| Rapor | Ne gösterir |
|---|---|
| `Inventory Value Summary` | Bir dönem boyunca her ürün için: açılış değeri, alışlar, üretim, düzeltmeler, satışların maliyeti, kapanış değeri |
| `Inventory Quantity Summary` | Aynısı, birim cinsinden |
| `Inventory Profit Margin` | Her ürün için satışlar, satışların maliyeti, kâr ve marj |
| `Inventory Price List` | Satış fiyatlarınız |
| `Inventory Quantity by Location` | Her konumdaki eldeki miktar |
