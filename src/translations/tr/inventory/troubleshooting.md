---
title: "Stok sorunları ve çözümleri"
navTitle: "Stok sorunları"
description: "Negatif miktarlar, sıfır görünen satışların maliyeti, Negatif Stok Kapatma İşlemi hesabındaki bakiye ve hiç azalmayan miktarlar."
sourceHash: "2d39c5898243"
---
Stok sorunlarının çoğu üç nedenden birinden kaynaklanır: yanlış sırayla girilen belgeler, “ayrıca … olarak da işlev görür” onay kutusu veya güncel olmayan birim maliyetler. Bu sayfa belirtileri ve her birinin çözümünü listeler.

## Eldeki Miktar hiç azalmıyor (veya hiç artmıyor)

**Belirti.** Aylardır satış yapıyorsunuz ve `Qty on hand` değişmiyor. `Qty to deliver` büyük.

**Neden.** Satış faturalarınızda `Also acts as delivery note` işaretli değil ve sevk irsaliyesi de girmiyorsunuz. Alış tarafındaki karşılığı: satın alma faturalarında `Also acts as goods receipt` işaretli olmadığı için `Qty to receive` büyüktür.

**Çözüm.**

1. Bundan sonrası için, `Sales Invoices` ve `Purchase Invoices` sekmelerindeki `Form Defaults` ekranında kutuyu işaretleyin.
2. Mevcut faturalar için, bu sekmelerdeki `Batch Update` özelliğini kullanarak kutuyu hepsinde aynı anda işaretleyin. Bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).

Bkz. [Manager'ın izlediği miktarlar](/inventory/quantities/).

## Satışların maliyeti sıfır veya kâr fazla yüksek görünüyor

**Belirti.** `Inventory - cost` sıfır veya fazlasıyla düşük. `Inventory Profit Margin` raporu %100'e yakın bir marj gösteriyor.

**Neden.** Ürünlerin birim maliyeti yok veya birim maliyetler güncel değil.

**Çözüm.** `Inventory Cost Correction` işlemini çalıştırın: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, ardından `Apply Changes`. Bkz. [Stok maliyetlendirme](/inventory/costing/).

## Alınmış Miktar veya Eldeki Miktar negatif

**Belirti.** Bir miktar sıfırın altında ve kırmızıyla gösteriliyor.

**Neden.** Kayıtlarınıza göre, bugüne kadar aldığınızdan veya teslim aldığınızdan fazlasını satmış ya da teslim etmişsiniz. Manager buna izin verir, çünkü gerçek hayatta satış çoğu zaman alıştan önce girilir. Olağan nedenler:

| Neden | Çözüm |
|---|---|
| Alış henüz girilmemiş | Girin |
| Alışın tarihi satıştan sonra | Tarihi düzeltin |
| Alış başka bir ürünün altına girilmiş | Alışı düzenleyin ve doğru ürünü seçin |
| Bir satış iki kez girilmiş | Mükerrer olanı silin |
| Manager'ı kullanmaya başlamadan önce stok vardı | Ürün için bir başlangıç bakiyesi girin |
| Birimler uyuşmuyor: kutuyla alınmış, tek tek satılmış | Tek bir birimi tutarlı biçimde kullanın veya bir üretim siparişiyle dönüştürün |

İşlemleri tarih sırasıyla görmek ve miktarın ilk olarak nerede negatife düştüğünü bulmak için miktara tıklayın.

::: note Henüz elinizde olmayan malların peşin satışı
Tahsilat, malları her zaman anında raftan indirir. Stokta olmayan bir şey için ödeme alırsanız ürün negatife düşer ve müşterinin hâlâ beklediğini size hatırlatacak hiçbir şey `Qty to deliver` sütununda görünmez. Neyi borçlu olduğunuzun notunu kendiniz tutun. Ya da satışı `Also acts as delivery note` işaretlenmemiş bir satış faturası ve o faturaya karşılık bir tahsilat olarak kaydedin: mallar o zaman, siz teslim edene kadar `Qty to deliver` sütununda görünür.
:::

## Negatif Stok Kapatma İşlemi hesabında bakiye var

**Belirti.** `Negative inventory clearing` adlı bir hesap `Summary` sekmesinde bakiye gösteriyor.

**Nedir.** Bir ürünün sahip olunan miktarı sıfır veya negatif olduğunda, rafta `Inventory on hand` hesabının değerleyebileceği bir şey yoktur. Ürüne hâlâ bağlı duran maliyet tutarı bunun yerine `Negative inventory clearing` hesabında gösterilir; böylece `Inventory on hand` her zaman yalnızca gerçekten sahip olduğunuz stokun değerini gösterir.

Buradaki bir bakiye şu anlama gelir: bu ürünlerin miktarı sıfır veya daha azdır ve maliyetleri henüz denkleştirilmemiştir.

**Çözüm.**

1. Bakiyeye tıklayın. Manager ilgili ürünleri listeler.
2. Nedeni giderin: genellikle, yukarıdaki tabloda olduğu gibi, eksik veya geç girilmiş bir alıştır.
3. `Inventory Cost Correction` işlemini çalıştırmak için `Recalculate` seçeneğine tıklayın.

Ürün yeniden stoka kavuştuğunda ve maliyetleri yeniden hesaplandığında bakiye kendiliğinden kapanır.

Artık stokta tutmadığınız bir ürün için küçük bir tutar kalırsa, aynı ekranda bir `New Journal Entry` düğmesi bulunur. Bu düğme, seçilen bakiyeleri `Inventory - cost` hesabına aktaran bir kayıt hazırlar.

## Envanter Ürünleri sekmesindeki Toplam Maliyet bilançoyla uyuşmuyor

**Kontrol edin.**

- `Negative inventory clearing`: buradaki tutarlar `Inventory on hand` hesabında yer almaz.
- Özel kontrol hesapları: başka bir kontrol hesabına atanmış ürünler bilançonun farklı bir satırındadır.
- Tarihler: sekme bugünkü durumu gösterir; bilançonuz başka bir tarihe ait olabilir.

`Reports` → `Inventory Value Summary` raporu, her ürün için açılış değerini, hareketleri ve kapanış değerini mutabık kılar.

## Bir ürünün ortalama maliyeti yanlış görünüyor

Bütün işlemleri tutarlarıyla birlikte listelemek için ürünün `Total cost` veya `Qty owned` rakamına tıklayın.

| Gördüğünüz | Anlamı |
|---|---|
| Miktarı olup tutarı olmayan veya tutarı olup miktarı olmayan bir alış | Yanlış girilmiş bir satır. Belgeyi düzenleyin |
| Tuhaf bir değeri olan yabancı para cinsinden bir alış | O faturadaki döviz kuru yanlıştır |
| Fiyatları vergi dahil olan ve vergi kodu bulunmayan bir satın alma faturası | Vergi maliyete dahil edilmiştir |
| Yakın tarihlerde çok farklı birim maliyetlerle maliyetlendirilmiş satışlar | Birim maliyetler elle girilmiştir veya bir düzeltmenin zamanı geçmiştir. `Inventory Cost Correction` işlemini çalıştırın |

## Eski bir alışı değiştirdim ama satışların maliyetinde hiçbir şey olmadı

Birim maliyetler yalnızca `Inventory Cost Correction` işlemini çalıştırdığınızda güncellenir. Çalıştırın.

Dönem kilitliyse o dönemdeki birim maliyetler değiştirilmez. Bkz. [Kapanış tarihi](/accountants/lock-date/).

## Bir envanter ürününü silemiyorum

Ürün en az bir belgede kullanılmıştır. Manager bu belgeleri listeler. Bunun yerine üründe `Inactive` kutusunu işaretleyin: ürün listelerden kaybolur, geçmişi ise durur.
