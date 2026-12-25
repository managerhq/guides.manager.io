---
title: "Faturalanabilir süre ve faturalandırılabilir giderler"
navTitle: "Faturalanabilir süre ve giderler"
description: "Çalıştığınız saatleri ve müşteri adına ödediğiniz masrafları oluştukça kaydedin, sonra tek adımda faturalayın."
sourceHash: "ae06c467bf8b"
---
Saat başına ücret alıyorsanız veya bir müşteri adına masraf ödeyip bunu ona yansıtıyorsanız, fatura kesene kadar bu tutarları toplayacağınız bir yere ihtiyacınız vardır. Manager'da her ikisi için de ayrı bir yer bulunur.

## Faturalanabilir süre

### Kurulum

`Customize` ile `Billable Time` sekmesini açın. Bir müşterinin olağan bir saatlik ücreti varsa, bunu müşteri kaydında `Autofill` → `Billable Time` → `Hourly rate` alanına girin.

### Süre kaydetme

`Billable Time` sekmesini açın ve `New Billable Time` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | İşin yapıldığı gün |
| `Customer` | İşin kimin için yapıldığı |
| `Description` | Ne yapıldığı. Bu metin fatura satırının açıklaması olur |
| `Hourly rate` | Müşteri kaydından otomatik gelir |
| `Hours`, `Minutes` | Harcanan süre |
| `Status` | Başlangıçta `Uninvoiced` olur. Dokunmayın: faturaladığınızda Manager bunu sizin yerinize değiştirir |

Faturalanabilir süre, ücreti alınacak işin kaydıdır. Bir mesai saati sistemi değildir: başlangıç ve bitiş saati içermez, ücret bordrolarına da veri aktarmaz.

İşi kimin yaptığını veya ne tür bir iş olduğunu kaydetmek için faturalanabilir süreye [özel alanlar](/customize/custom-fields/) ekleyin; örneğin bir personelin adı veya hizmet türlerinden oluşan bir liste. Bu alanlar sekmede sütun olarak gösterilebilir; böylece onlara göre arama ve sıralama yapabilirsiniz.

### Faturalama

1. `Customers` sekmesini açın. `Uninvoiced` sütunu, her müşteri için henüz faturalanmamış sürenin tutarını gösterir.
2. Tutara tıklayın. Manager kayıtları listeler.
3. Faturalanacak olanları işaretleyin ve `New Sales Invoice` düğmesine tıklayın.

Manager, her kayıt için bir satır içeren bir fatura oluşturur ve bu kayıtların durumunu `Invoiced` olarak değiştirir. Artık her kayıtta, hangi faturaya aktarıldığı görünür.

Bu fatura sıradan bir faturadır. Göndermeden önce başka satırlar eklemek, bir fiyatı değiştirmek veya indirim yapmak için `Edit` düğmesini kullanın. `Uninvoiced` listesinden başlayın, diğer satırları sonradan ekleyin: faturanın üzerinde süre kayıtlarını içeri çekecek bir düğme yoktur.

### Kaydettiğinizden daha azını faturalama

| Ne zaman | Ne yapılır |
|---|---|
| Faturalamadan önce, hiç faturalamayacaksanız | Kaydı düzenleyin ve `Status` alanını `Written-off` yapın |
| Faturalamadan önce, bir kısmını faturalayacaksanız | Kaydı düzenleyin ve süreyi ya da ücreti azaltın |
| Faturalama sırasında | Yeni faturayı düzenleyin ve fiyatı düşürün ya da satıra bir `Discount` girin |
| Faturalamadan sonra | Fatura seçilmiş olarak, `Billable time - invoiced` hesabına bir satır içeren bir [alacak dekontu](/sales/credit-notes/). Müşteri borcunu ödeyemiyorsa bunun yerine alacağı silin: bkz. [Yevmiye kayıtları](/accountants/journal-entries/) |

### Durumlar

| Durum | Anlamı |
|---|---|
| `Uninvoiced` | Kaydedildi, faturalanmayı bekliyor |
| `Invoiced` | Bir satış faturasında yer alıyor |
| `Written-off` | Faturalanmayacak. Kaydı düzenleyin, durumu ve vazgeçtiğiniz tarihi girin |

### Hesaplarınıza etkisi

::: accountant
Faturalanabilir süre, faturalandığında değil, iş yapıldığında gelir olarak muhasebeleştirilir.

300 tutarında bir kayıt girildiğinde:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Faturalanır süre (varlık) | 300.00 | |
| Faturalandırma Zamanı - Hareket (gelir) | | 300.00 |

Faturalandığında bu kayıt fatura tarihinde ters çevrilir ve fatura satırı `Billable time - invoiced` hesabına alacak yazar:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Alacaklar hesabı | 300.00 | |
| Faturalanır süre - Faturalandı (gelir) | | 300.00 |
| Faturalandırma Zamanı - Hareket (gelir) | 300.00 | |
| Faturalanır süre (varlık) | | 300.00 |

İki adımın sonunda net gelir 300'dür ve işin yapıldığı tarihte muhasebeleştirilmiştir. Bilançodaki `Billable time` hesabı, henüz faturalanmamış devam eden işlerinizdir. Kayıttan vazgeçildiğinde ilk kayıt vazgeçme tarihinde ters çevrilir.

Faturadaki fiyatı değiştirirseniz yalnızca `Billable time - invoiced` satırı değişir. Ters kayıt her zaman kaydedilen 300 üzerinden yapılır. Süreyi 250 üzerinden faturalarsanız gelir 250 olur: daha önce muhasebeleştirilen 300, eksi ters çevrilen 300, artı faturalanan 250.
:::

Sade bir anlatımla: faturalanmamış süre `Summary` sekmenizde varlık olarak görünür ve şimdiden gelir sayılır.

`Reports` → `Billable Time Summary` raporu müşteri bazında toplamları verir.

## Faturalandırılabilir giderler

Faturalandırılabilir gider, bir müşteri için ödediğiniz ve ona geri yansıtacağınız bir masraftır: bir kurye, bir başvuru harcı, müşterinin işi için alınan malzeme.

### Kurulum

`Settings` → `Billable Expenses` bölümüne gidin ve `Enabled` kutusunu işaretleyin. Manager `Billable expenses` hesabını ekler.

### Gider kaydetme

Masrafa ilişkin ödemeyi, satın alma faturasını veya gider talebini kaydederken satırda hesap olarak `Billable expenses` hesabını, ardından `Customer` alanında müşteriyi seçin.

Bu aşamada masraf sizin gideriniz değildir. Geri alınacak bir tutar olarak bilançoda durur.

Aynısını bir yevmiye kaydı satırında da yapabilirsiniz. Faturalandırılabilir yaptığınız bir masraf için satıcıdan gelen [borç dekontu](/purchases/debit-notes/) da `Billable expenses` hesabına ve aynı müşteriye kaydedilir. Müşteriye yansıtılacak negatif bir tutar olarak görünür.

::: note Masrafın vergisi
- **İndirebileceğiniz vergi** (alışlarınızdaki KDV veya GST): satın alma satırında vergi kodunu her zamanki gibi kullanın. Vergi, vergi hesabınıza gider ve yalnızca net masraf faturalandırılabilir olur.
- **İndiremeyeceğiniz vergi**: vergi kodu kullanmayın ve tam fiyatı girin. Vergi, yansıttığınız masrafın bir parçasıdır.
:::

### Faturalama

Gider, `Customers` sekmesindeki aynı `Uninvoiced` sütununda, faturalanabilir süreyle birlikte görünür. Tutara tıklayın, giderleri işaretleyin ve `New Sales Invoice` düğmesine tıklayın.

::: accountant
Faturalamada fatura satırı `Billable expenses - invoiced` hesabına (gelir) alacak yazar ve asıl masraf, `Billable expenses` varlık hesabından `Billable expenses - cost` hesabına (gider) aktarılır. Böylece kâr ve zarar tablosu yansıtılan tutarı ve maliyetini ayrı satırlarda gösterir.
:::

Listede bir borç dekontundan gelen negatif bir tutar varsa, onu ilgili olduğu masrafla birlikte işaretleyin. Aksi hâlde müşteriye masrafın tamamını faturalar, satıcının verdiği indirimi ise kendinize bırakmış olursunuz.

### Fiyatı artırma ve düşürme

Fatura satırı maliyet tutarıyla başlar. Bir kâr payı ekliyorsanız veya masrafın bir kısmını üstlenmeye karar verdiyseniz fiyatı faturada değiştirin. Yalnızca `Billable expenses - invoiced` hesabına giden tutar değişir. `Billable expenses - cost` hesabına aktarılan tutar her zaman ödediğiniz tutardır; dolayısıyla iki hesap arasındaki fark, yansıtmalardan elde ettiğiniz kâr veya zarardır.

::: example
Bir müşteri için malzemeye 350 ödediniz ve bunu 400 üzerinden faturalıyorsunuz. `Billable expenses - invoiced` hesabı 400, `Billable expenses - cost` hesabı 350 gösterir; kâr 50'dir.
:::

### Geri almayacağınız bir masraf

| Ne zaman | Ne yapılır |
|---|---|
| Faturalamadan önce | Ödemeyi veya satın alma faturasını düzenleyin ve satırdaki hesabı `Billable expenses` yerine sıradan bir gider hesabı yapın. Masraf kendi gideriniz olur |
| Faturalama sırasında | Fiyatı düşürün veya fatura satırına bir `Discount` girin. %100 indirim, masrafı tümüyle bağışlamak demektir |
| Faturalamadan sonra | `Billable expenses - invoiced` hesabına bir satır içeren bir [alacak dekontu](/sales/credit-notes/). Bu, müşterinin borcunu azaltır ve maliyeti olduğu gibi bırakır. Alacak dekontunda doğrudan `Billable expenses` hesabını seçemezsiniz |

### Bir masrafı faturaya elle ekleme

Güvenli yol `Uninvoiced` listesidir. Yansıtılan tutarı faturaya kendiniz yazıyorsanız satırda hesap olarak `Billable expenses - invoiced` hesabını seçin. Ardından Manager'a bunun hangi masrafa ait olduğunu bildirin:

- **Masraf zaten kaydedilmişti.** Ödemeyi veya satın alma faturasını düzenleyin. `Billable expenses` satırında `Invoice` alanını `Uninvoiced` yerine o satış faturası olarak değiştirin.
- **Masraf sonradan gelecek.** Kaydederken `Billable expenses` hesabını, müşteriyi ve `Invoice` alanında o satış faturasını seçin.

::: warning
Bu adımı atlarsanız masraf, hâlâ faturalanacakmış gibi `Billable expenses` hesabında kalır. Bağlantıyı kurana kadar hem varlıklarınız hem de kârınız olduğundan yüksek görünür.
:::
