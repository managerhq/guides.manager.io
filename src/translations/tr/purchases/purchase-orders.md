---
title: "Satın alma teklifleri, siparişleri ve mal makbuzları"
navTitle: "Siparişler ve mal makbuzları"
description: "Satıcılardan fiyat isteyin, sipariş verin ve malların gelişini faturadan ayrı olarak kaydedin."
sourceHash: "a1ae255f2e3c"
---
Bu üç belge satın alma faturasının çevresinde yer alır. Hiçbiri hesaplarınızı etkilemez.

| Belge | Ne söyler | Hesapları etkiler mi | Stok miktarlarını etkiler mi |
|---|---|---|---|
| Satın alma teklifi | “Bu ne kadar tutar?” veya “Satıcının teklifi budur” | Hayır | Hayır |
| Satın alma siparişi | “Bunu sipariş ediyoruz” | Hayır | `Qty on order` |
| Satın alma faturası | “Satıcıya borçluyuz” | Evet | Evet |
| Mal makbuzu | “Mallar geldi” | Hayır | Evet |

Yalnızca ihtiyacınız olanı kullanın. Alışverişini tezgâhtan yapan bir işletmenin bunların hiçbirine ihtiyacı yoktur.

## Zincir

Her biri `Copy to` ile bir sonrakine kopyalanabilir:

1. Satın alma teklifi → `New Purchase Order`
2. Satın alma siparişi → mallar geldiğinde `New Goods Receipt`
3. Satın alma siparişi → fatura geldiğinde `New Purchase Invoice`

Yeni belge, kaynaklandığı belgeye bağlanır.

`Copy to` satıştan satın almaya da geçiş sağlar. Malları ancak müşteri sipariş verdikten sonra satın alıyorsanız satış teklifini, satış siparişini veya satış faturasını açın ve `Copy to` → `New Purchase Order` seçeneğini kullanın. Satırlar aktarılır, satıcıyı siz seçersiniz. Satırlar birden fazla satıcıdan geliyorsa her satıcı için bir kez kopyalayın ve ilgisi olmayan satırları silin.

## Satın alma teklifleri

`Purchase Quotes` sekmesini etkinleştirin. Satıcılardan gelen teklifleri kaydetmek veya teklif talebi göndermek için kullanın.

İstediklerinizi fiyatsız olarak listeleyen ve satıcılara gönderebileceğiniz bir belge oluşturmak için `Request for quotation` kutusunu işaretleyin.

Satıcı yanıt verdiğinde ya talebi düzenleyin, `Request for quotation` kutusunun işaretini kaldırın ve satıcının fiyatlarını girin ya da talebi olduğu gibi bırakıp satıcının teklifini ikinci bir satın alma teklifi olarak girin. İkinci yol her ikisinin de kaydını tutar.

| Durum | Ne zaman |
|---|---|
| `Active` | Açık |
| `Accepted` | Tekliften bir satın alma siparişi veya satın alma faturası oluşturulmuştur |
| `Cancelled` | `Cancelled` kutusunu işaretlemişsinizdir |

## Satın alma siparişleri

`Purchase Orders` sekmesini etkinleştirin. `New Purchase Order` düğmesine tıklayın, satıcıyı ve satırları girin ve siparişi `Email`, `PDF` veya `Print` ile satıcıya gönderin.

| Sütun | Anlamı |
|---|---|
| `Order Amount` | Siparişin değeri |
| `Invoice Amount` | Siparişe bağlı satın alma faturalarının toplamı |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` veya `Invoiced` |
| `Qty on order` | Envanter ürünleri için: henüz gelmemiş olan miktar |
| `Delivery Status` | `Qty on order` sıfır olmadığı sürece `Pending`, sonra `Delivered` |

Envanter ürünleri için verilen bir satın alma siparişi o ürünlerin `Qty on order` değerini artırır; böylece yanlışlıkla yeniden sipariş vermeden önce stokun yolda olduğunu görürsünüz.

Satın alma siparişi satırlarına `Project` atanabilir. [Projeler](/accountants/divisions-and-projects/) sekmesi, faturalandırılmamış satın alma siparişlerini taahhüt edilmiş maliyetler olarak gösterir.

Yerine getirilmeyecek bir siparişte `Cancelled` kutusunu işaretleyin.

## Mal makbuzları

Mal makbuzu, malların fiziksel olarak geldiğini kaydeder. Miktar içerir, fiyat içermez.

### Mal makbuzuna ihtiyacım var mı?

| Durumunuz | Mal makbuzu kullanılır mı? |
|---|---|
| Stok tutmuyorsunuz | Hayır |
| Mallar ve fatura birlikte veya hemen hemen aynı zamanda geliyor | Hayır. Satın alma faturalarında `Also acts as goods receipt` kutusunu işaretleyin |
| Mallar faturadan önce veya sonra geliyor ve nelerin gelmediğini bilmeniz gerekiyor | Evet |
| Birden fazla konumunuz var ve malların nereye gittiğini kaydetmeniz gerekiyor | Evet |

::: warning Envanter ürünü satın alıyorsanız ikisinden birini seçin
Envanter ürünleri için girilen bir satın alma faturası, malları Manager'da sizin yapar ama rafınıza koymaz. Mallar, bir mal makbuzu girilene veya faturada `Also acts as goods receipt` kutusu işaretlenene kadar `Qty to receive` altında bekler.

Mal makbuzu kullanmak istemiyorsanız satın alma faturaları için `Form Defaults` altında `Also acts as goods receipt` kutusunu işaretleyin.
:::

### Mal makbuzu oluşturma

`Goods Receipts` sekmesini etkinleştirin. Satın alma siparişinden veya faturasından kopyalayın ya da `New Goods Receipt` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | Malların geldiği tarih |
| `Reference` | Kendi numaranız veya satıcının irsaliye numarası |
| `From` | Satıcı |
| `To` | Malların konulduğu stok konumu |
| Sipariş ve fatura bağlantıları | Satın alma siparişi ve satın alma faturası |
| Satırlar | `Item`, `Qty` |

`Qty on hand` değerini artırır, `Qty to receive` değerini azaltır. Bkz. [Manager'ın izlediği miktarlar](/inventory/quantities/).

## Eksik teslimatlar

Satıcı, sipariş edilen 100 adedin 80'ini gönderir.

1. 80 adetlik mal makbuzu. `Qty on hand` 80 artar.
2. Satıcı 100 adedin tamamını faturalarsa kalan gelene kadar `Qty to receive` 20 gösterir.
3. Yalnızca 80 adedi faturalarsa sipariş `Partially Invoiced` olarak görünür ve `Qty on order` 20 gösterir.
