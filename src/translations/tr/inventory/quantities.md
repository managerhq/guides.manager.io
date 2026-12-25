---
title: "Manager'ın izlediği miktarlar"
navTitle: "Miktar türleri"
description: "Eldeki Miktar, Alınmış Miktar, Teslim Edilecek Miktar, Alınacak Miktar, Rezerve edilen miktar ve diğerleri. Her biri ne anlama gelir, onu ne değiştirir ve denemeniz için bir simülatör."
sourceHash: "7a78d14c9cc2"
---
Stok sistemlerinin çoğu ürün başına tek bir sayı tutar: kaç adet olduğunu. Manager birkaç sayı tutar, çünkü “elimizde kaç tane var?” sorusunun birden fazla dürüst yanıtı vardır.

Diyelim ki dün bir müşteriye 10 sandalye fatura ettiniz ve sandalyeler hâlâ deponuzda kuryeyi bekliyor. Kaç sandalyeniz var? On tanesi orada duruyor. Hiçbiri sizin değil. Manager her iki gerçeği de gösterir.

## İki soru

**Kimin malı?** Sahiplik **faturalarla** değişir. Satın alma faturası malları sizin yapar. Satış faturası onları müşterinin yapar. Hesaplarınızı ilgilendiren sahipliktir: bilançonuzdaki stok değeri, sahip olduklarınızın değeridir.

**Nerede?** Yer, **mal makbuzları ve sevk irsaliyeleriyle** değişir. Mal makbuzu malları rafınıza koyar. Sevk irsaliyesi onları raftan indirir. Bu belgeler para taşımaz ve hesaplarınıza hiçbir zaman dokunmaz.

İki soru arasındaki fark iki sayı daha verir: sahip olduğunuz ama henüz gelmemiş mallar ve rafınızda duran ama artık sizin olmayan mallar.

## Miktar sütunları

`Inventory Items` sekmesinde, bunları göstermek için `Edit columns` seçeneğine tıklayın.

| Sütun | Anlamı | Nasıl hesaplanır |
|---|---|---|
| `Qty on hand` | Fiziksel olarak elinizde bulunan | Teslim alınan mallar eksi teslim edilen mallar |
| `Qty to receive` | Size fatura edilmiş, ancak mallar henüz gelmemiş | Satın alma faturaları eksi mal makbuzları |
| `Qty to deliver` | Fatura etmişsiniz, ancak malları henüz teslim etmemişsiniz | Satış faturaları eksi sevk irsaliyeleri |
| `Qty owned` | Size ait olan | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Henüz fatura edilmemiş veya teslim edilmemiş satış siparişlerinde söz verilmiş olan | Satış siparişlerinden |
| `Qty available` | Yeni bir müşteriye hâlâ söz verebileceğiniz miktar | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Henüz fatura edilmemiş veya teslim alınmamış satın alma siparişlerinde bulunan | Satın alma siparişlerinden |
| `Qty to be available` | Yolda olan her şey geldiğinde satabileceğiniz miktar | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Elinizde tutmak istediğiniz stok düzeyi | Üründe belirlenen yeniden sipariş noktası |
| `Qty to order` | İstenen düzeye dönmek için kaç adet almanız gerektiği | `Qty desired` − `Qty to be available`, sonuç sıfırdan büyükse |

Akılda tutulması gereken:

**Alınmış Miktar = Eldeki Miktar + Alınacak Miktar − Teslim Edilecek Miktar**

## Deneyin

Tek bir ürün için belgeler kaydedin ve sayıları izleyin.

Örnek, en çok önem taşıyan dört belge ve dört miktarla başlar. Bir satın alma faturasına, bir mal makbuzuna, bir satış faturasına ve bir sevk irsaliyesine tıklayın, sonra bunları sırasını bozarak deneyin: fatura etmeden önce teslim edin ya da mallar gelmeden önce fatura edin.

Bu netleştiğinde, örneğin üstündeki “+ Ekle” düğmesini kullanarak önce stoku tek adımda hareket ettiren faturaları, sonra siparişleri, sonra da yeniden siparişi ekleyin.

<div data-widget="inventory-qty"></div>

## Her belge neyi değiştirir

`q`, satırdaki miktardır. Tire, değişiklik olmadığı anlamına gelir.

| Belge | Sahip olunan | Eldeki | Alınacak | Teslim edilecek | Rezerve | Siparişteki |
|---|---|---|---|---|---|---|
| Satın alma siparişi | – | – | – | – | – | +q |
| Satın alma faturası | +q | – | +q | – | – | Siparişe bağlıysa −q |
| `Also acts as goods receipt` işaretli satın alma faturası | +q | +q | – | – | – | Bağlıysa −q |
| Mal makbuzu | – | +q | −q | – | – | Bağlıysa ve henüz fatura edilmemişse −q |
| Borç dekontu (satıcıya iade) | −q | – | −q | – | – | – |
| `Also acts as goods receipt` işaretli borç dekontu | −q | −q | – | – | – | – |
| Satış siparişi | – | – | – | – | +q | – |
| Satış faturası | −q | – | – | +q | Siparişe bağlıysa −q | – |
| `Also acts as delivery note` işaretli satış faturası | −q | −q | – | – | Bağlıysa −q | – |
| Sevk irsaliyesi | – | −q | – | −q | Bağlıysa ve henüz fatura edilmemişse −q | – |
| Alacak dekontu (müşteriden iade) | +q | – | – | −q | – | – |
| `Also acts as delivery note` işaretli alacak dekontu | +q | +q | – | – | – | – |
| Bir satırında ürün bulunan tahsilat (peşin satış) | −q | −q | – | – | – | – |
| Ürünü içeren ödeme veya gider talebi (peşin alış) | +q | +q | – | – | – | – |
| Stoktan düşüm | −q | −q | – | – | – | – |
| Stok transferi | – | Bir konumda −q, diğerinde +q | – | – | – | – |
| Üretim siparişi | Biten ürün +, malzemeler − | Aynısı | – | – | – | – |

Peşin satışlar ve peşin alışlar malları anında hareket ettirir: müşteri mallarla birlikte çıkıp gittiğinde “teslim edilecek” aşaması yoktur.

### Siparişler nasıl serbest bırakılır

Bir sipariş satırı, fatura edildiği **veya** teslim edildiği anda, hangisi önce gerçekleşirse, rezerve ya da siparişte sayılmaz olur. O andan itibaren miktar `Qty to deliver` veya `Qty to receive` içinde izlenir ya da artık hiç yoktur.

Bunun çalışması için faturanın veya sevk irsaliyesinin siparişe bağlı olması gerekir. Belgeyi siparişten `Copy to` ile oluşturduğunuzda ya da siparişi belgenin formunda seçtiğinizde bağlı olur.

## Her şeyi belirleyen onay kutusu

Satış faturasında: `Also acts as delivery note`.
Satın alma faturasında: `Also acts as goods receipt`.

| | Kutu işaretli | Kutu işaretli değil |
|---|---|---|
| Satış faturası | Mallar `Qty on hand` sütunundan hemen çıkar | Mallar elde kalır ve siz bir sevk irsaliyesi girene kadar `Qty to deliver` sütununda görünür |
| Satın alma faturası | Mallar `Qty on hand` sütununa hemen eklenir | Mallar, siz bir mal makbuzu girene kadar `Qty to receive` sütununda görünür |

Bu, işletme veya ürün için bir ayar değil, her belgede ayrı ayrı yapılan bir seçimdir. Manager, `Delivery Notes` veya `Goods Receipts` sekmelerinin etkin olup olmadığına bakmaz.

::: warning En yaygın stok hatası
Kutuyu hiç işaretlemez ve hiç sevk irsaliyesi veya mal makbuzu girmezseniz `Qty on hand` başladığı yerde kalır, `Qty to deliver` ve `Qty to receive` ise sınırsızca büyür. `Qty owned` yine de doğrudur.

Hangi şekilde çalıştığınıza karar verin, sonra bunu `Form Defaults` ekranında ayarlayın:

- **Mallar faturayla birlikte hareket ediyor:** satış faturaları ve satın alma faturaları için `Form Defaults` ekranında her iki kutuyu da işaretleyin.
- **Mallar ayrı hareket ediyor:** kutuları işaretsiz bırakın ve `Delivery Notes` ile `Goods Receipts` sekmelerini kullanın.
:::

## Uygulamalı örnek

Sandalye satıyorsunuz. Stokta hiçbir şey yok.

| Adım | Belge | Eldeki | Alınacak | Teslim edilecek | Sahip olunan | Rezerve | Siparişteki |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | 20 adetlik satın alma siparişi | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Siparişe bağlı, 20 adetlik satın alma faturası | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | 20 adetlik mal makbuzu | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | 8 adetlik satış siparişi | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Siparişe bağlı, 8 adetlik satış faturası | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | 8 adetlik sevk irsaliyesi | 12 | 0 | 0 | 12 | 0 | 0 |

Dördüncü adımdan sonra `Qty available` 12'dir: yirmisi rafta, sekizi için söz verilmiş. Beşinci adımdan sonra hâlâ 12'dir: yirmisi rafta, sekizi bir müşteriye ait.

## Ayrıntıya inme

Her miktar bir bağlantıdır.

| Tıklayın | Göreceğiniz |
|---|---|
| `Qty on hand` | Her stok konumundaki miktar, ardından işlemler |
| `Qty owned` | Ürünün bütün işlemleri, yürüyen toplamla birlikte |
| `Qty to deliver` | Hangi müşterilerin beklediği |
| `Qty to receive` | Hangi satıcıların henüz teslimat yapmadığı |
| `Qty reserved` | Satış siparişleri |
| `Qty on order` | Satın alma siparişleri |

## Yeniden sipariş

Bir üründe `Reorder point` kutusunu işaretleyin ve `Qty desired` değerini girin. Listeye `Qty to order` sütununu ekleyin. Listeyi bu sütuna göre sıralayın; yoldaki stoku ve söz verilmiş stoku zaten hesaba katan bir alışveriş listeniz olur.

## Negatif Eldeki Miktar

Manager, `Qty on hand` değerinin sıfırın altına inmesine izin verir ve onu kırmızıyla gösterir. Bu, girdiklerinize göre gelenden fazlasının çıktığı anlamına gelir. Olağan nedenler: girilmemiş bir mal makbuzu, satıştan sonra girilmiş bir alış ya da `Also acts as goods receipt` işaretlenmemiş bir satın alma faturası. Bkz. [Stok sorunları](/inventory/troubleshooting/).
