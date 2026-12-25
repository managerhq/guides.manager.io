---
title: "Konumlar, transferler ve stoktan düşümler"
description: "Stoku birden fazla yerde izleyin, yerler arasında taşıyın ve kaybolan, hasar gören veya kullanılan stoku kaydedin."
sourceHash: "83c1ffe0bb75"
---
## Stok konumları

Stoku birden fazla yerde tutuyorsanız, örneğin bir depo ve bir dükkânda, iki depoda ya da bir minibüste, Manager her birindeki eldeki miktarı izleyebilir.

### Konumları ayarlama

`Settings` → `Inventory Locations` ekranına gidin. Her zaman yerleşik bir konum, yani varsayılan konum bulunur; adını değiştirebilirsiniz. Başka konumlar eklemek için `New Inventory Location` düğmesine tıklayın. Her konumun bir `Name` alanı ve isteğe bağlı bir `Code` alanı vardır.

İlk konumlarınızı eklediğinizde elinizde bulunan her şey varsayılan konumdadır. Neyin nerede olduğunu sayın, sonra [stok transferleri](#inventory-transfers) ile taşıyın.

Bir konumu kullanmayı bıraktığınızda onu düzenleyin ve `Inactive` kutusunu işaretleyin. Listelerden kaybolur, geçmişi ise durur.

### Konumları kullanma

Birden fazla konumunuz olduğunda, malları fiziksel olarak hareket ettiren belgeler yeri sorar:

| Belge | Alan |
|---|---|
| Mal makbuzu | `To` |
| Sevk irsaliyesi | `From` |
| `Also acts as delivery note` işaretli satış faturası | `Inventory Location` |
| `Also acts as goods receipt` işaretli satın alma faturası | `Inventory Location` |
| Envanter ürünü içeren tahsilat, ödeme veya gider talebi | `Inventory Location` |
| Stoktan düşüm, üretim siparişi | `Inventory Location` |

Boş bırakırsanız varsayılan konum kullanılır.

### Konuma göre miktarları görme

- `Inventory Items` sekmesinde bir ürünün `Qty on hand` rakamına tıklayın.
- `Reports` → `Inventory Quantity by Location`.

Konumlar yalnızca `Qty on hand` için geçerlidir. Sahiplik ve maliyet, ürünün bütünü için izlenir: ürün nerede olursa olsun ortalama maliyet aynıdır.

## Stok transferleri

Transfer, stoku bir konumdan diğerine taşır. Ne kadarına sahip olduğunuzu veya değerini değiştirmez ve hesaplarınıza dokunmaz.

`Inventory Transfers` sekmesini `Customize` ile etkinleştirin. `New Inventory Transfer` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | Malların taşındığı tarih |
| `Reference` | İsteğe bağlı |
| `From` | Malların çıktığı konum |
| `To` | Malların gittiği konum |
| Satırlar | `Item`, `Qty` |

`Qty on hand` bir konumda azalır, diğerinde artar. Toplam değişmez.

Transfer, ister hâlâ sizin olsun ister bir müşteriye fatura edilmiş olsun, fiziksel olarak orada ne varsa onu taşır.

## Stoktan düşümler

Stoktan düşüm, satış dışında bir nedenle elden çıkmış stoku kayıtlardan çıkarır:

- hasar görmüş, son kullanma tarihi geçmiş veya çalınmış mallar,
- stok sayımında bulunan bir eksik,
- işletmenin kendisinin kullandığı veya numune olarak dağıttığı mallar.

`Inventory Write-offs` sekmesini etkinleştirin. `New Write-off` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | Kaybın gerçekleştiği veya fark edildiği tarih |
| `Reference` | İsteğe bağlı |
| `Inventory Location` | Stokun bulunduğu yer |
| `Description` | Nedeni |
| Satırlar | `Inventory Item`, `Qty` |
| `Account` | Maliyeti üstlenen gider hesabı. Olağan kayıplar için varsayılanı bırakın |
| `Tax Code` | Vergi kurallarınız kendi kullanımınız için alınan mallarda vergi gerektiriyorsa |
| `Project`, `Division` | Kullanıyorsanız |

### Ne yapar

`Qty on hand` ve `Qty owned` azalır. Ürünlerin o tarihteki birim maliyeti üzerinden maliyeti `Inventory on hand` hesabından çıkar.

Birim maliyeti 6.00 olan 3 birimin stoktan düşülmesi:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Stoktan Düşümler | 18.00 | |
| Eldeki Stok | | 18.00 |

### Farklı bir hesap seçme

| Durum | Hesap |
|---|---|
| Dağıtılan numuneler | Bir pazarlama gideri hesabı |
| Ofiste kullanılan mallar | İlgili gider hesabı |
| İşletme için ekipmana dönüştürülen stok | `Fixed assets, at cost`, ardından varlık |
| İşletme sahibinin aldığı mallar | `Capital Accounts` → işletme sahibi, çekiş olarak |

## Bulduğunuz stok: stoka ekleme

Bazen elinizde kayıtlarınızın gösterdiğinden fazlası olur: sayımda fazladan birimler çıkar, bir satıcı fatura ettiğinden fazlasını teslim etmiştir ya da stoktan düştüğünüz mallar yeniden ortaya çıkar. Stoka ekleme için ayrı bir sekme yoktur. Yevmiye kaydı kullanın.

1. `Journal Entries` → `New Journal Entry`.
2. `Column` → `Item` ve `Column` → `Qty` kutularını işaretleyin.
3. İlk satırda envanter ürününü seçin. Hesap `Inventory on hand` olur. Bulunan miktarı `Qty` alanına, bu birimlerin değerini de `Debit` alanına girin.
4. İkinci satırda aynı tutarı, stok düzeltmeleri için kullandığınız hesabın alacağına kaydedin. Genellikle stoktan düşümlerinizin gittiği hesap seçilir; böylece sayımlardan doğan kazanç ve kayıplar tek bir yerde birbirini götürür.

Manager değeri sizin için hesaplamaz. Onu siz seçersiniz:

| Durum | Kullanılacak değer |
|---|---|
| Sayımda bulunan fazla birimler | Miktar × ürünün güncel `Average cost` değeri. Ortalama aynı kalır |
| Daha önce stoktan düşülmüş olup yeniden ortaya çıkan mallar | İlk stoktan düşümün tutarı; böylece o kayıt tam olarak tersine çevrilir |
| Uzun süredir satın alınmamış bir ürün | Muhasebe kurallarınız izin veriyorsa miktar × güncel bir satıcı fiyatı |

Ortalama maliyeti 196.06 olan 2 lambanın stoka eklenmesi:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Eldeki Stok (Masa lambası, Mik. 2) | 392.12 | |
| Stoktan Düşümler | | 392.12 |

Tek bir yevmiye kaydıyla birkaç ürün stoka eklenebilir: her biri için bir borç satırı, toplam için de tek bir alacak satırı ekleyin.

## Stok sayımları

Stokunuzu düzenli olarak sayın: en azından yıl sonunda.

1. `Inventory Items` listesine `Qty on hand` sütununu ekleyin ve listeyi sayım föyü olarak bir elektronik tabloya yapıştırmak için `Copy to clipboard` düğmesine tıklayın.
2. Sayın.
3. Sayımın Manager'daki rakamdan **düşük** çıktığı her ürün için, fark kadar bir stoktan düşüm girin.
4. Sayımın **yüksek** çıktığı her ürün için önce nedenini bulun. Genellikle bir alış veya mal makbuzu girilmemiştir ya da bir satış iki kez girilmiştir. Bunu düzeltin. Bir neden bulamazsanız fazlayı stoka ekleyin. Bkz. [Bulduğunuz stok: stoka ekleme](#stock-you-find-writing-on).
5. `Inventory Cost Correction` işlemini çalıştırın.

Aynı anda çok sayıda stoktan düşüm satırı girmek için `Batch Create` özelliğini kullanın. Bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).
