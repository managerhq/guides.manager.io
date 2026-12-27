---
title: "Sevk irsaliyeleri"
description: "İşyerinizden çıkan malları, faturalamadan ayrı olarak kaydedin."
sourceHash: "e7ca13e9f2eb"
---
Sevk irsaliyesi, müşteriye teslim edilen malları listeler. Üzerinde miktarlar bulunur, fiyat bulunmaz. Mallarla birlikte gider ve müşteri onu imzalar.

Manager'da sevk irsaliyesi yalnızca stok miktarlarını değiştirir. Hesaplarınıza hiçbir zaman dokunmaz.

## Sevk irsaliyesine ihtiyacım var mı?

| Durumunuz | Sevk irsaliyesi kullanılmalı mı? |
|---|---|
| Hizmet satıyorsunuz | Hayır |
| Mallar fatura kestiğinizde veya hemen hemen aynı anda çıkıyor | Hayır. Bunun yerine faturalarınızda `Also acts as delivery note` kutusunu işaretleyin |
| Malları faturadan önce veya sonra sevk ediyorsunuz ve nelerin hâlâ teslim edileceğini bilmeniz gerekiyor | Evet |
| Birkaç deponuz var ve malların hangisinden çıktığını kaydetmeniz gerekiyor | Evet |

::: warning Envanter ürünü satıyorsanız ikisinden birini seçin
Envanter ürünleri için kesilen bir fatura, Manager'da malları tek başına rafınızdan düşmez. Müşteriye mal borçlu olduğunuzu kaydeder (`Qty to deliver`). Mallar, bir sevk irsaliyesi girdiğinizde veya faturada `Also acts as delivery note` kutusu işaretliyse `Qty on hand` miktarından düşer.

İkisini de yapmazsanız `Qty on hand` hiç azalmaz. Sevk irsaliyesi kullanmak istemiyorsanız, satış faturaları için `Form Defaults` bölümünde `Also acts as delivery note` kutusunu işaretleyin; böylece her yeni faturada işaretli gelir.
:::

## Sevk irsaliyesi oluşturma

`Delivery Notes` sekmesini açın. Olağan yol, faturadan veya satış siparişinden başlamaktır: belgeyi açın ve `Copy to` → `New Delivery Note`.

| Alan | Ne girilir |
|---|---|
| `Delivery date` | Malların çıktığı tarih |
| `Reference` | Sevk irsaliyesinin numarası |
| `From` | Malların çıktığı stok konumu |
| `To` | Müşteri |
| `Order number`, `Invoice number` | Satış siparişine ve satış faturasına bağlantılar |
| `Delivery address` | Müşteri kaydından gelir |
| Satırlar | `Item`, `Description`, `Qty` |

Form hakkında bilinmesi gerekenler:

- `Delivery address` alanı yalnızca müşterinin kaydında bir `Delivery address` varsa doldurulur. Manager bunun yerine fatura adresini kullanmaz; alan boşsa adresi elle yazın.
- Bir sevk irsaliyesi malları tek bir stok konumundan çıkarır. İki konumdan çıkan mallar için iki sevk irsaliyesi gerekir.
- Manager'ın siparişin `Qty reserved` değerini serbest bırakabilmesini ve `Status` bilgisini hesaplayabilmesini sağlayan şey, satış siparişine olan bağlantıdır. `Copy to` bağlantıları sizin için doldurur. Sevk irsaliyesini sıfırdan yazıyorsanız siparişi ve faturayı kendiniz seçin.
- `Custom title` belgenin adını değiştirir, örneğin “Çeki Listesi” yapar.
- Müşteriden geri gelen mallar: [alacak dekontuna](/sales/credit-notes/) eşlik etmek üzere `Qty` alanı negatif olan bir sevk irsaliyesi girin; alacak dekontunda `Also acts as delivery note` kutusu işaretliyse buna gerek yoktur.

## Ne yapar

İrsaliyedeki her envanter ürünü için:

- `Qty on hand` azalır.
- Mallar müşteriye zaten faturalanmışsa `Qty to deliver` azalır.
- Faturalanmamışsa `Qty to invoice` artar. Siz faturaladığınızda yeniden azalır.

`Qty owned` değişmez: mülkiyet müşteriye teslimatla değil, faturayla geçer. Bu konu, üzerinde deneme yapabileceğiniz bir örnekle [Manager'ın izlediği miktarlar](/inventory/quantities/) bölümünde açıklanır.

## Hâlâ teslim edilecek olanları görme

- `Customers` sekmesi, `Qty to deliver` sütunu: ürünleri görmek için bir rakama tıklayın.
- `Inventory Items` sekmesi, `Qty to deliver` sütunu: müşterileri görmek için bir rakama tıklayın.
- `Sales Orders` sekmesi, `Qty reserved` sütunu: siparişlerde yer alan, ne faturalanmış ne de teslim edilmiş mallar.

## Hâlâ faturalanacak olanları görme

Faturalamadan önce teslim ettiğiniz malları unutmak kolaydır. Manager onları göz önünde tutar:

- `Customers` sekmesi, `Qty to invoice` sütunu: ürünleri görmek için bir rakama tıklayın.
- `Inventory Items` sekmesi, `Qty to invoice` sütunu: müşterileri görmek için bir rakama tıklayın.
