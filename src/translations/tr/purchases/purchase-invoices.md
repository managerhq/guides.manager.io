---
title: "Satın alma faturaları"
description: "Satıcıların size gönderdiği faturaları girin; böylece gider doğru tarihte sayılır ve ne kadar borcunuz olduğunu bilirsiniz."
sourceHash: "508da6b0f6c5"
---
Satın alma faturası, bir satıcıdan gelen ve daha sonra ödeyeceğiniz faturadır. Onu siz düzenlemezsiniz: satıcı düzenler. Defterlerinizin gideri ve borcu göstermesi için faturayı Manager'a girersiniz.

::: note Anında mı ödediniz? Satın alma faturasına ihtiyacınız yok
Satın alırken ödüyorsanız kaydedilecek bir borç yoktur. Bunun yerine bir ödeme girin ve satırında gider hesabını ya da ürünü seçin: bkz. [Hesabı seçme](/banking/receipts-and-payments/#choosing-the-account). Bunun istisnası stopaj vergili satın alımdır; hemen ödense bile fatura olması gerekir.
:::

`Customize` ile `Suppliers` ve `Purchase Invoices` sekmelerini etkinleştirin.

## Satın alma faturası girme

`Purchase Invoices` sekmesini açın ve `New Purchase Invoice` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Issue date` | Satıcının faturasında yazan tarih |
| `Due date` | `Immediate`, gün sayısıyla birlikte `Net` veya bir tarihle birlikte `By` |
| `Reference` | Satıcının fatura numarası |
| `Supplier` | Faturayı gönderen satıcı |
| `Purchase Quote`, `Purchase Order` | İsteğe bağlı bağlantılar |
| `Description` | İsteğe bağlı |

Satırlar:

| Sütun | Ne girilir |
|---|---|
| `Item` | Kullanıyorsanız bir envanter ürünü veya stok dışı ürün. Stok dışı ürünler satın almalarda da işe yarar: düzenli olarak aldığınız bir şey için `Settings` → `Non-inventory Items` altında bir ürüne satın alma hesabı ve fiyat tanımlayın; ürünü seçtiğinizde satır kendiliğinden dolar |
| `Account` | Satın almanın ne olduğu: bir gider hesabı veya `Fixed assets, at cost` gibi bir varlık hesabı |
| `Description` | İsteğe bağlı ayrıntı |
| `Qty`, `Unit price` | Miktar ve birim fiyat |
| `Discount` | İndirim sütunu açıksa |
| `Tax Code` | Geri alabiliyorsanız satırdaki vergi |
| `Project`, `Division` | Kullanıyorsanız |

Satırların altındaki seçenekler:

| Seçenek | Ne yapar |
|---|---|
| `Amounts are tax inclusive` | Yazdığınız fiyatlara vergi dahildir |
| `Freight-in` | Nakliye ve benzeri giderleri faturadaki envanter ürünlerinin maliyetine ekler. Bkz. [Stok maliyetlendirme](/inventory/costing/). Nakliyeyi malların satıcısından başka biri faturalıyorsa bkz. [Başka birinin faturaladığı nakliye](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Bu satıcıya ödeme yaparken vergi kesintisi yapmanız gerekiyorsa |
| `Also acts as goods receipt` | Envanter ürünleri için: mallar bu faturayla birlikte gelmiştir. Bkz. [Manager'ın izlediği miktarlar](/inventory/quantities/) |
| `Closed invoice` | Faturayı, fatura seçtiğiniz listelerde gizler |

`Create` düğmesine tıklayın.

::: warning Ya satıcının numaraları ya sizinkiler, ikisi birden değil
`Reference` alanına satıcının fatura numarasını yazabilir veya `Automatic reference` kutusunu işaretleyip faturaları Manager'ın numaralandırmasını sağlayabilirsiniz. Otomatik numaralandırma, kullanılmış en yüksek numarayı alıp bir ekler; bu yüzden 884213 gibi tek bir satıcı fatura numarası, sonraki otomatik numaranın 884214 olmasına yol açar. Bir yöntem seçin ve ona bağlı kalın.
:::

Daha önce girdiğinize benzer bir fatura için önceki faturayı açın ve `Clone` düğmesine tıklayın. Satın alma siparişi verdiyseniz siparişi açın ve `Copy to` → `New Purchase Invoice` seçeneğini kullanın. Bkz. [Satın alma teklifleri, siparişleri ve mal makbuzları](/purchases/purchase-orders/).

::: tip Aslını ekleyin
Kaydettikten sonra, görüntüleme ekranından satıcı faturasının taranmış kopyasını veya fotoğrafını ekleyin. Onu her zaman bulabilirsiniz, muhasebeciniz de size sormadan görebilir.
:::

## Hesaplarınıza etkisi

500 tutarında onarım artı %10 vergi içeren bir fatura:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Tamir ve bakım | 500.00 | |
| Ödenecek Vergi | 50.00 | |
| Borçlar hesabı (satıcı) | | 550.00 |

Ödediğiniz vergi, vergi dairesine olan borcunuzu azaltır; `Tax payable` hesabına borç yazılmasının nedeni budur.

Bir satırda envanter ürünü varsa tutar gider yerine `Inventory on hand` hesabına gider. Mallar satıldığında gidere dönüşür.

## Hesap olarak ne seçilir

| Fatura ne için | Hesap |
|---|---|
| Cari bir gider: kira, elektrik, telefon, onarım | Gider hesabı |
| Stok olarak izlediğiniz, yeniden satış amaçlı mallar | Satırda envanter ürününü seçin |
| Ekipman, taşıt, mobilya | `Fixed assets, at cost`, ardından varlık. Varlığı önce `Fixed Assets` sekmesinde oluşturun |
| Bir müşteriye yansıtacağınız bir şey | `Billable expenses`, ardından müşteri. Bkz. [Faturalanabilir süre ve giderler](/sales/billable-time/) |
| Yıllık sigorta gibi gelecek ayları kapsayan bir gider | Bir “Peşin ödenmiş giderler” varlık hesabı; her ay bir [yevmiye kaydıyla](/accountants/journal-entries/) gidere aktarılır |

## Durumlar

Satış faturalarındakilerin aynısıdır, ama sizin tarafınızdan bakılarak:

| Durum | Anlamı |
|---|---|
| `Coming due` | Ödenmemiş, vadesi henüz gelmemiş |
| `Overdue` | Ödenmemiş, vadesi geçmiş |
| `Paid in full` | Ödenecek bir şey kalmamış |
| `Overpaid` | Fatura toplamından fazlasını ödemişsiniz |

Ödeme konusu [Satıcılara ödeme yapma](/purchases/paying-suppliers/) kılavuzunda anlatılır.

### Fazla ödenmiş görünen bir fatura

Bir faturadaki `Overpaid` durumu, faturaya toplamından fazlasının mahsup edildiği anlamına gelir. Faturaya uygulanan her işlemi görmek için faturanın `Balance due` tutarına tıklayın. Neden çoğunlukla şunlardan biridir:

| Neden | Çözüm |
|---|---|
| Ödeme yanlış tutarla yazılmıştır | Ödemeyi düzenleyin |
| Ödeme yanlış faturaya uygulanmıştır | Ödemeyi düzenleyin ve doğru faturayı seçin |
| Gerçekten fazla ödemişsinizdir | Ödemeyi düzenleyin ve iki satıra bölün: biri fatura seçilmiş olarak fatura toplamı için, diğeri `Invoice` alanı `Automatic` bırakılmış olarak fazlalık için. Fazlalık, vade tarihi en eski olandan başlayarak satıcının diğer ödenmemiş faturalarına gider veya bir sonraki fatura için alacak olarak bekler |
| Fatura ödendikten sonra bir borç dekontu gelmiştir | Ya para iadesi alıp tahsilatı faturaya karşı kaydedin ya da borç dekontunu düzenleyip `Purchase Invoice` alanını boşaltın; böylece alacak bir sonraki fatura için bekletilir |

Satıcıya hangisini istediğinizi söyleyin: para iadesi mi, yoksa alacağın hesabınızda tutulması mı.

## Toplamınız satıcınınkinden bir kuruş farklıysa

Manager indirimi ve vergiyi satır satır hesaplar ve her satırı yuvarlar. Bazı satıcılar ise önce satırları toplar, sonra indirimi veya vergiyi bir kez uygular. İki yöntem arasında bir iki kuruş fark çıkabilir.

::: example
%3 indirimli, 11.55 ve 24.59 tutarında iki satır.

- Satır satır: 11.20 + 23.85 = **35.05**
- Toplam üzerinden: 36.14 × 0.97 = 35.0558, yuvarlanınca **35.06**
:::

Faturanız satıcınınkiyle aynı olmalıdır; yoksa satıcının ekstresi ile sizin `Accounts payable` hesabınız hiçbir zaman tutmaz. Bu durumda yüzde indirimi kullanmayın. Bunun yerine:

- indirimli fiyatları `Unit price` alanına yazın ve eksik kuruşu bunlardan birine ekleyin veya
- `Discount` sütununu `Exact amount` olarak değiştirin ve toplamı satıcının rakamını veren indirimler girin.

Kuruşun hangi satıra eklendiği önemli değildir.

Fark vergiden kaynaklanıyorsa `Amounts are tax inclusive` kutusunu işaretleyin ve satıcının faturasındaki vergi dahil fiyatları girin.

## Tekrarlanan faturalar

Kira, abonelik ve kiralama ödemeleri `Settings` → `Recurring Transactions` altında tekrarlanan satın alma faturaları olarak tanımlanabilir. Bkz. [Tekrarlanan işlemler](/customize/recurring-transactions/).

## Çok sayıda faturayı hızlıca girme

`Purchase Invoices` sekmesindeki `Batch Create` düğmesi, bir elektronik tablodan satırlar yapıştırmanıza olanak tanır. Bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).
