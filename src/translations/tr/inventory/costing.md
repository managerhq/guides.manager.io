---
title: "Stok maliyetlendirme"
description: "Manager, sattığınız malların size kaça mal olduğunu nasıl hesaplar. Ortalama maliyet, birim maliyetler ve çalıştırmanız gereken Envanter Maliyet Düzeltmesi."
sourceHash: "88594c6d35e8"
---
Bir ürünü sattığınızda Manager'ın, kârı gösterebilmek için o ürünün size kaça mal olduğunu bilmesi gerekir. Aynı ürünü zaman içinde farklı fiyatlardan aldıysanız hangi fiyat geçerlidir?

## Ortalama maliyet

Manager **hareketli ağırlıklı ortalama** kullanır. Bir ürünün bütün birimleri tek bir havuz olarak ele alınır. Her alış, miktarını ve maliyetini havuza ekler. Bir birimin maliyeti, havuzun toplam maliyetinin miktarına bölünmesiyle bulunur. Her satış, birimleri havuzdan bu ortalama üzerinden çıkarır.

::: example
Tanesi 5.00'ten 10 adet, sonra tanesi 7.00'den 10 adet alıyorsunuz. Elinizde 120.00'ye mal olmuş 20 birim vardır, yani ortalama 6.00'dır. 8 adet satıyorsunuz: maliyetleri 48.00'dir. Elinizde hâlâ tanesi 6.00'dan 12 birim, yani 72.00 değerinde stok vardır.
:::

Deneyin. Farklı fiyatlardan alın, satın ve ortalamayı izleyin.

<div data-widget="average-cost"></div>

Dikkat edilecek noktalar:

- Yeni bir fiyattan yapılan alış, stoktaki her şeyin ortalamasını değiştirir.
- Satış ortalamayı değiştirmez.
- Satış fiyatının maliyetle hiçbir ilgisi yoktur.

## Manager maliyeti nerede tutar: birim maliyetler

Manager her ürünün birim başına maliyetini, `Settings` → `Inventory Unit Costs` altında tarihli bir liste olarak saklar. Her kayıtta bir `Date`, bir `Inventory Item` ve ana para biriminiz cinsinden bir `Unit cost` bulunur.

Bir ürünü sattığınızda, stoktan düştüğünüzde veya üretimde kullandığınızda Manager, ürünün **işlem tarihindeki veya daha önceki** birim maliyetine bakar ve en yenisini kullanır. Bir kayıt, daha sonraki tarihli bir kayıt onun yerini alana kadar geçerli kalır.

| Durum | Sonuç |
|---|---|
| Ürünün satış tarihinde veya daha öncesinde bir birim maliyeti var | Satışın maliyeti = miktar × o birim maliyet |
| Ürünün hiç birim maliyeti yok | Satışın maliyeti = sıfır. Miktarlar yine de hareket eder. Siz düzeltene kadar kârınız olduğundan yüksek görünür |

## Envanter Maliyet Düzeltmesi

Birim maliyetler her alışınızda otomatik olarak **güncellenmez**. Onları `Inventory Cost Correction` işlemini çalıştırarak siz güncellersiniz.

Bu işlem her ürün için bütün alışları, satışları, stoktan düşümleri ve üretim siparişlerini tarih sırasıyla okur, her noktadaki hareketli ortalamayı hesaplar ve sonucu mevcut birim maliyetlerinizle karşılaştırır. Ardından neyi değiştirmeyi önerdiğini size gösterir.

### Çalıştırma

1. `Settings` → `Inventory Unit Costs` ekranına gidin ve `Inventory Cost Correction` düğmesine tıklayın. Ya da `Inventory Items` sekmesinde, `Total cost` sütununun üstündeki `Recalculate` seçeneğine tıklayın.
2. Manager oluşturacağı, güncelleyeceği veya sileceği birim maliyetleri ürün ürün listeler.
3. Kabul ettiklerinizi işaretli bırakın ve `Apply Changes` düğmesine tıklayın.

Raporlarınız anında değişir: satışların maliyeti, kâr ve stok değeri artık yeni birim maliyetleri kullanır.

### Ne zaman çalıştırılır

- Bir dönemin kârına bakmadan önce: en az ayda bir.
- Geçmiş tarihli alışları girdikten veya düzelttikten sonra.
- Üretim siparişlerini girdikten sonra.
- Yıl sonunda, dönemi kilitlemeden önce.

### Neden otomatik değil

Tek bir alıştaki değişiklik, o ürünün sonraki bütün satışlarının ve o üründen üretilen her şeyin maliyetini değiştirebilir. Bunu her belge kaydedişinizde sessizce yapmak, geçmiş rakamların habersizce değişmesine yol açardı. İşlemi kendiniz çalıştırmanız, rakamların ne zaman değişeceğinin kontrolünü sizde bırakır.

İşlem [kapanış tarihine](/accountants/lock-date/) uyar: kilitli bir dönemdeki birim maliyetlere dokunulmaz.

### Birim maliyetleri elle de belirleyebilirsiniz

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Standart maliyetlendirme için veya bir ürüne başladığınız gün ilk maliyetini vermek için kullanışlıdır.

## Aynı örnek, tarihlerle

| Tarih | Belge | Mik. | Değer | Sahip olunan miktar | Toplam maliyet | Ortalama |
|---|---|--:|--:|--:|--:|--:|
| 1 Mart | Satın alma faturası, tanesi 5.00'ten 10 adet | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 Mart | Satın alma faturası, tanesi 7.00'den 10 adet | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 Mart | Satış faturası, tanesi 12.00'den 8 adet | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` işlemi ürün için tek bir birim maliyet oluşturur: 15 Mart, 6.00. Bunun üzerine 15 Mart'taki satış şu kaydı oluşturur:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Alacaklar hesabı | 96.00 | |
| Stok - Satışlar | | 96.00 |
| Stok - maliyeti | 48.00 | |
| Eldeki Stok | | 48.00 |

Siz işlemi çalıştırana kadar ürünün birim maliyeti yoktur ve son iki satır sıfırdır.

## Maliyete neler girer

| Belge | Maliyete etkisi |
|---|---|
| Ürünü içeren satın alma faturası, ödeme veya gider talebi | Satır tutarını, belgenin döviz kuruyla ana para birimine çevirerek `Inventory on hand` hesabına ekler |
| Satın alma faturasındaki `Freight-in` | Nakliye, gümrük vergisi ve benzeri maliyetleri o faturadaki envanter ürünlerine, her satırın değeriyle orantılı olarak paylaştırıp ekler |
| Ürünü içeren ve `Qty` alanı boş olan bir alış satırı | Miktarı değiştirmeden tutarı ürünün değerine ekler. Bkz. [Başkasının faturaladığı nakliye](#freight-billed-by-someone-else) |
| Borç dekontu | İade edilen tutarı çıkarır |
| Üretim siparişi | Biten ürünün maliyeti, kullanılan malzemeler ile eklediğiniz diğer maliyetlerin toplamıdır. Bkz. [Setler ve üretim siparişleri](/inventory/kits-and-production/) |
| Başlangıç bakiyesi | Sahip olunan miktar × girdiğiniz ortalama maliyet |

Geri alabileceğiniz vergi maliyetin parçası değildir.

### Nakliye bedeli örneği

Bir satın alma faturasında iki satır var: 600 tutarında A ürünü ve 400 tutarında B ürünü. Nakliye 100'dür. `Freight-in` kutusunu işaretleyin ve 100'lük bir satır ekleyin.

- A ürününün maliyeti 600 + 60 = 660 olur.
- B ürününün maliyeti 400 + 40 = 440 olur.

### Başkasının faturaladığı nakliye

`Freight-in` seçeneği yalnızca nakliye, mallarla aynı satın alma faturasında yer aldığında çalışır. Çoğu zaman durum böyle değildir: bir nakliye şirketi, bir gümrük müşaviri veya gümrük idaresi size ayrı fatura keser ya da onlara peşin ödeme yaparsınız.

Bu maliyetleri ürünlere kendiniz ekleyin. Nakliyeye ait satın alma faturasında veya ödemede:

1. Bir satır ekleyin ve maliyetin ait olduğu envanter ürününü seçin.
2. `Qty` alanını temizleyin, boş kalsın.
3. Maliyeti tutar olarak girin ve ne olduğunu açıklamada belirtin.

Tutar, ürünün `Inventory on hand` hesabındaki değerine eklenir. Miktar değişmez, dolayısıyla ürünün ortalama maliyeti yükselir. Maliyeti paylaşan her ürün için bir satır ekleyin.

::: example
Bir satıcıdan tanesi 4.00'ten 100 birim alıyorsunuz. Bir kurye bunları teslim etmek için size 20.00 fatura ediyor. Kuryenin faturasına, ürünü içeren, miktarsız ve 20.00 tutarında bir satır ekleyin. Ürün artık 420.00'ye mal olmuş 100 birimden oluşur: ortalama 4.20.
:::

Maliyetin değerle orantılı paylaştırılmaması gerektiğinde aynı türden bir satır, `Freight-in` yerine, satıcının kendi faturasında da kullanılabilir. Ağır ve ucuz bir ürün, hafif ve pahalı bir üründen daha fazla nakliye payı almayı hak edebilir. Paylaşıma siz karar verirsiniz.

İki belgenin tarihleri farklı olabilir. Ek maliyet, nakliye belgesinin tarihinden itibaren hesaba katılır. Ardından `Inventory Cost Correction` işlemini çalıştırın.

## Maliyet ne zaman kaydedilir

Satışların maliyeti teslim tarihinde değil, **fatura tarihinde** (peşin satışta tahsilat tarihinde) kaydedilir. Gelir ve maliyeti aynı döneme düşer.

## Başlangıç bakiyesi için de birim maliyet gerekir

Başlangıç bakiyesi, başladığınız miktarı ve değeri belirler. Birim maliyet oluşturmaz. Başlangıç bakiyelerini girdikten sonra ya birkaç işleminiz olduğunda `Inventory Cost Correction` işlemini çalıştırın ya da her ürün için, başlangıç tarihinizi taşıyan ve başlangıçtaki ortalama maliyetine eşit bir birim maliyet ekleyin.

## Değerleme yöntemi alanı

Her üründe, seçenekleri `First in, first out`, `Weighted average cost` ve `Manual` olan bir `Valuation method` alanı vardır. Bu alan, ürün için hangi yöntemi kullandığınızı kaydeder ve sütun olarak gösterilebilir. `Inventory Cost Correction` işlemi hareketli ağırlıklı ortalama hesaplar.

`Inventory Costing Calculation Worksheet` raporu, belirli bir tarihteki kapanış stokunuzu ilk giren ilk çıkar veya ağırlıklı ortalama yöntemine göre değerleyebilir. Bir hesaplama yardımcısıdır ve hesaplarınızı değiştirmez.

## Muhasebeciler için

::: accountant
- Sistem sürekli envanter yöntemine dayanır. Alışlar stok kontrol hesabında aktifleştirilir; satışların maliyeti, satış tarihinde tarihli birim maliyet üzerinden gidere aktarılır.
- Birim maliyet, işlem düzeyinde bir katman değil, ana veri niteliğinde bir zaman serisidir. Bir birim maliyet kaydını değiştirmek veya silmek, o kaydın geçerli olduğu aralıktaki bütün çıkışları yeniden maliyetlendirir.
- Düzeltme her ürünü kronolojik olarak tarar, yürüyen miktarı ve değeri tutar, çıkış olan her günde birim maliyeti değer ÷ miktar olarak belirler ve art arda gelen eşit maliyetleri tek kayıtta birleştirir. Üretim siparişi zincirleri yakınsasın diye yinelemeli çalışır.
- Miktarı sıfırın altına düşürecek çıkışlar, sonraki girişler miktarı yeniden negatif olmayan bir düzeye getirdiğinde maliyetlendirilir.
- Rapor anında, sahip olunan miktarı sıfır veya negatif olan ve bakiye değeri kalan her ürünün bu değeri `Negative inventory clearing` hesabına aktarılır. Bkz. [Stok sorunları](/inventory/troubleshooting/).
- `Inventory Value Summary` raporu, bilançodaki stok kontrol hesaplarıyla uyuşmalıdır.
:::
