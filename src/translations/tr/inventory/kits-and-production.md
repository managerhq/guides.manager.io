---
title: "Setler ve üretim siparişleri"
description: "Birkaç ürünü tek bir paket olarak satın ve malzemeleri mamule dönüştürün."
sourceHash: "874ed90b192b"
---
Başka ürünlerden oluşan ürünler için iki özellik vardır. Aralarında tek bir fark bulunur: **set** hiçbir zaman kendi başına stokta durmaz, **üretim siparişi** ise stokta duran yeni bir ürün ortaya çıkarır.

| | Envanter seti | Üretim siparişi |
|---|---|---|
| Nedir | Tek satır olarak satılan bir paket | Bir şeyin üretildiğinin kaydı |
| Kendi stok miktarı var mı | Hayır | Evet: biten ürün |
| Bileşenler stoktan ne zaman çıkar | Satış anında | Üretim anında |
| Neye uygundur | Hediye setleri, başlangıç paketleri, satılırken bir araya getirilen paketler | İmalat, stok için montaj, yeniden paketleme |

## Envanter setleri

### Set oluşturma

`Settings` → `Inventory Kits` ekranına gidin, `New Inventory Kit` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Item code`, `Item name` | Setin belgelerde nasıl görüneceği |
| `Unit Name` | İsteğe bağlı |
| `Bill of materials` | Bir setteki envanter ürünleri ve her birinin miktarı |
| `Autofill` alanları | Varsayılan açıklama, satış fiyatı ve vergi kodu |
| `Custom income account` | Set satışları `Inventory - sales` dışında bir hesaba gidecekse |

### Set satma

Seti bir satış faturasında, siparişinde veya teklifinde `Item` alanında seçin. Müşteri tek fiyatlı tek bir satır görür.

Arka planda her bileşenin miktarı, set başına miktarı ile satılan set sayısının çarpımı kadar azalır ve her bileşenin maliyeti satışların maliyetine gider.

::: example
Bir “Kahve başlangıç seti” 1 öğütücü ve 2 paket çekirdek içerir ve 90'a satılır. 3 set satıyorsunuz.

- Gelir: 270.
- Stok: öğütücüler 3 azalır, çekirdek paketleri 6 azalır.
- Satışların maliyeti: 3 × öğütücünün birim maliyeti + 6 × çekirdeğin birim maliyeti.
:::

Montaj adımı yoktur ve setin kendisi için sayılacak bir şey de yoktur.

## Üretim siparişleri

Üretim siparişi şunu söyler: “bu tarihte şu malzemeleri kullandık ve şu üründen şu kadar ürettik”.

### Kurulum

1. Malzemeler ve mamul için envanter ürünleri oluşturun.
2. `Production Orders` sekmesini `Customize` ile etkinleştirin.

### Üretimi kaydetme

`New Production Order` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | Üretimin tamamlandığı tarih |
| `Reference` | İsteğe bağlı |
| `Inventory Location` | Üretimin yapıldığı yer. Malzemeler bu konumdan alınır, mamuller bu konuma konur |
| `Description` | İsteğe bağlı |
| `Finished item`, `Qty` | Ne ürettiğiniz ve kaç adet |
| `Bill of materials` | Her malzeme ve birim başına değil, bütün parti için kullanılan **toplam** miktar |
| `Add non-inventory cost into production` | Malzeme olmayan maliyetleri eklemek için işaretleyin. Her satırda bir `Account` ve bir `Amount` bulunur |

### Ne yapar

- Her malzemenin miktarı azalır.
- Biten ürünün miktarı artar.
- Malzemelerin o tarihteki birim maliyetleri üzerinden maliyeti ile eklediğiniz maliyetlerin toplamı, mamullerin maliyeti olur.

::: example
40 kg meyve (birim maliyet 2.00), 30 kg şeker (birim maliyet 1.00) ve 100 kavanozdan (birim maliyet 0.50) 100 kavanoz reçel yapıyorsunuz. 60 tutarında işçilik ekliyorsunuz.

| | Mik. | Birim maliyet | Maliyet |
|---|--:|--:|--:|
| Meyve | 40 | 2.00 | 80.00 |
| Şeker | 30 | 1.00 | 30.00 |
| Kavanozlar | 100 | 0.50 | 50.00 |
| İşçilik (eklenen maliyet) | | | 60.00 |
| **100 kavanoz reçel** | | | **220.00** |

Her kavanoz reçel 2.20'ye mal olur.
:::

### İşçilik ve genel giderleri ekleme

`Add non-inventory cost into production` seçeneği, bir tutarı başka bir hesaptan çıkarıp mamullerin maliyetine aktarır. Örnekte 60, seçtiğiniz hesabın, tipik olarak ücret gideri hesabınızın alacağına kaydedilir ve `Inventory on hand` hesabının parçası olur. Bu ücret maliyeti kâr ve zarar tablosuna, ödendiği zaman ücret olarak değil, reçel satıldığı zaman satışların maliyeti olarak yansır.

### Ardından Envanter Maliyet Düzeltmesi'ni çalıştırın

Biten ürünün maliyeti malzemelerinin birim maliyetlerine bağlıdır; biten ürünün kendi birim maliyetini ise `Inventory Cost Correction` belirler. Üretim siparişlerini girdikten sonra bu işlemi çalıştırın. Bir üretim siparişinin çıktısının bir başkasının malzemesi olduğu zincirleri de çözer. Bkz. [Stok maliyetlendirme](/inventory/costing/).

### Stoktaki bir ürünün onarımı ve iyileştirilmesi

Üretim siparişi, elinizde zaten bulunan bir ürüne, o üründen yeni adet üretmeden maliyet de ekleyebilir. Ürünü `Finished item` olarak, `Qty` alanına 0 yazarak girin. Kullanılan parçaları `Bill of materials` bölümünde listeleyin ve işçiliği `Add non-inventory cost into production` ile ekleyin.

Parçalar stoktan çıkar. Maliyetleri ve işçilik, biten ürünün değerine eklenir. Ürünün miktarı aynı kalır, dolayısıyla ortalama maliyeti yükselir.

::: example
Bir otomobil satıcısı satılık her arabayı bir envanter ürünü olarak, yedek parçaları da envanter ürünü olarak tutuyor. Kullanılmış bir arabayı satmadan önce atölye stoktan iki yeni lastik takıyor ve 80 tutarında işçilik harcıyor. Üretim siparişinde araba, miktarı 0 olan biten ürün olarak yer alır; ürün reçetesinde iki lastik ve 80 tutarında eklenen maliyet bulunur. Lastikler stoktan çıkar ve arabanın maliyeti, lastiklerin maliyeti artı 80 kadar yükselir. Araba satıldığında bu maliyetin tamamı satışların maliyeti olur.
:::

### Bilinmesi gerekenler

- Üretim tek adımda kaydedilir. Ayrı bir “yarı mamul” aşaması yoktur: üretim siparişini mallar tamamlandığında girin.
- Gerçekte kullanılan malzemeler reçeteden farklıysa gerçekte kullanılanı girin.
- Yeniden paketleme için, örneğin 25 kg'lık bir çuvalı 1 kg'lık torbalara bölmek için üretim siparişi kullanın: malzeme 1 çuval, biten ürün 25 torbadır.

## Hangisini kullanmalıyım?

- Mamulleri rafta tutuyor ve kaç adet olduğunu bilmek istiyorsunuz: üretim siparişi.
- Paketi yalnızca sipariş edildiğinde bir araya getiriyorsunuz: set.
