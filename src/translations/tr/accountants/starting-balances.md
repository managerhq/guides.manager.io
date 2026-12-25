---
title: "Başlangıç bakiyeleri"
description: "Var olan bir işletme Manager'a nasıl taşınır? Bir başlangıç tarihi seçme ve o gün sahip olduklarınızı ve borçlarınızı girme."
sourceHash: "54928ee58f72"
---
Yepyeni bir işletmenin taşıyacağı bir şey yoktur: bu kılavuzu atlayın. Zaten var olan bir işletmenin ise Manager'ı kullanmaya başladığı gün banka bakiyeleri, ödenmemiş faturaları, stoku, ekipmanı ve borçları vardır. Bunlar onun başlangıç bakiyeleridir.

## Bir başlangıç tarihi seçin

Her işlemin Manager'a girileceği ilk günü seçin. En kolayı bir mali yılın ilk günüdür, çünkü rakamları geçen yılın kapanış bilançosundan alabilirsiniz. Herhangi bir ayın ilk günü de olur.

Başlangıç bakiyeleriniz, **bir önceki günün sonundaki** bakiyelerdir.

Manager'da başlangıç tarihi için bir alan yoktur. Başlangıç bakiyeleri, tarihli her işlemden önceye yerleştirilir. Başlangıç tarihinize, ondan önceki bir tarihle olağan işlem girmeyerek uyarsınız.

## Başlangıç bakiyeleri nereye girilir

`Settings` → `Starting Balances` yolunu izleyin. Ekran, başlangıç bakiyesi olabilen her hesap türü için bir kısım listeler. Bir kısmı açın ve `New Starting Balance` düğmesine tıklayın.

| Kısım | Ne girersiniz |
|---|---|
| `Bank and Cash Accounts` | Hesap ve `Cleared balance` tutarı: başlangıçtaki banka ekstresi bakiyesi |
| `Sales Invoices` | Başlangıçtan önce kısmen ödenmiş bir fatura için: fatura ve `Partial payment` tutarı |
| `Purchase Invoices` | Aynısı, satıcı faturaları için |
| `Inventory Items` | Her ürün için miktarlar ve `Average cost` |
| `Fixed Assets` | Her varlık için `Acquisition cost` ve `Accumulated depreciation` |
| `Intangible Assets` | Edinme maliyeti ve birikmiş amortisman |
| `Investments` | Miktar ve `Market price` |
| `Employees` | Bakiyenin `Debit` mi, `Credit` mi olduğu ve tutar |
| `Capital Accounts` | `Debit` ya da `Credit` ve tutar |
| `Special Accounts` | `Debit` ya da `Credit` ve tutar |
| `Balance Sheet Accounts` | Kendi oluşturduğunuz hesaplar için: `Debit` ya da `Credit` ve tutar |
| `Exchange Rates` | Her yabancı para biriminin başlangıçtaki kuru |

Gelir ve gider hesaplarının başlangıç bakiyesi olmaz. Sıfırdan başlarlar.

::: tip Borç mu, alacak mı?
Varlıklar borç bakiyesi verir. Yükümlülükler ve öz kaynak alacak bakiyesi verir. Dolayısıyla borçlu olduğunuz bir kredi alacak bakiyesidir. Bir personele borçlu olduğunuz ücret alacak bakiyesidir. Bir personelin size borçlu olduğu para borç bakiyesidir.
:::

## Banka hesapları

Başlangıç tarihinizden bir önceki günün sonunda banka ekstresinde görünen bakiyeyi `Cleared balance` alanına girin.

Yazdığınız çekler ya da yatırdığınız paralar henüz ekstrede yer almıyorsa, her birini yazıldığı tarihle olağan bir ödeme ya da tahsilat olarak girin ve beklemede bırakın. Bkz. [Banka mutabakatı](/banking/reconciliation/).

Kontrol etmek için `Bank and Cash Accounts` sekmesine bakın. `Cleared balance` ekstreye, `Actual balance` ise eski defterlerinizdeki bakiyeye eşit olmalıdır. Aradaki farkı `Pending deposits` ve `Pending withdrawals` oluşturur.

## Müşteriler ve satıcılar

Bir müşteri için tek bir “başlangıç bakiyesi” yoktur. Ödemelerin eşleştirilebilmesi, ekstrelerin ve yaşlandırma raporlarının doğru olması için Manager'ın hangi faturaların ödenmemiş olduğunu bilmesi gerekir.

1. Başlangıçta ödenmemiş olan her faturayı, **özgün** düzenleme tarihi, vade tarihi ve numarasıyla `Sales Invoices` sekmesinde oluşturun.
2. Bir fatura kısmen ödenmişse `Settings` → `Starting Balances` → `Sales Invoices` yolunu izleyin, `New Starting Balance` düğmesine tıklayın, faturayı seçin ve o güne kadar tahsil edilen tutarı `Partial payment` alanına girin.

Satıcılar için aynısını `Purchase Invoices` ile yapın.

Size peşin ödeme yapmış ya da kendisine geri ödeme borcunuz olan bir müşteri, alacak dekontu olarak girilir.

::: warning Eski faturalar ve bu yılın kârı
Başlangıç tarihinizden önceki bir tarihi taşıyan fatura, gelirini o önceki tarihte taşır. `Summary` sekmeniz tüm zamanları gösteriyorsa bu gelir kâr rakamına dahildir. Onu dışarıda bırakmak için Özet dönemini cari mali yılınıza ayarlayın: `Summary` sekmesinde `Edit` düğmesine tıklayın, `Show balances for specified period` kutusunu işaretleyin ve tarihleri belirleyin. Bkz. [Özet sekmesi](/reports/summary/).
:::

## Stok

Her ürün için, `Settings` → `Starting Balances` → `Inventory Items` altında:

1. `Inventory Item` alanında ürünü seçin.
2. `Qty on hand` kutusunu işaretleyin ve her konumdaki miktarı girin.
3. Satın aldığınız ama henüz gelmemiş mallar varsa `Qty to receive` kutusunu işaretleyin ve bunları satıcıya göre girin. Sattığınız ama henüz teslim etmediğiniz mallar varsa `Qty to deliver` kutusunu işaretleyin ve bunları müşteriye göre girin.
4. Birim başına `Average cost` tutarını girin. Manager `Qty owned` ve `Total cost` değerlerini gösterir.

Ardından, ilk satışlarınızın bir maliyet alması için ürüne bir birim maliyeti ekleyin: bkz. [Stok maliyetlendirme](/inventory/costing/).

::: warning Eski faturalar stoku da hareket ettirir
Özgün tarihiyle girdiğiniz ödenmemiş bir fatura, içindeki envanter ürünlerini yine de sayar. Eski bir satış faturası birimlerini stoktan çıkarır, eski bir satın alma faturası ise birimlerini başlangıç bakiyesinin üzerine stoka ekler. Dolayısıyla bir ürünün başlangıç miktarı, bu faturalardan **önceki** miktardır:

- eski, ödenmemiş satış faturalarındaki birimleri saydığınız miktara ekleyin ve
- eski, ödenmemiş satın alma faturalarındaki birimleri dışarıda bırakın.

Mallar zaten teslim edilmiş ya da teslim alınmışsa eski faturada `Also acts as delivery note` ya da `Also acts as goods receipt` kutusunu işaretleyin. Sonra `Inventory Items` sekmesindeki `Qty on hand` değerinin, başlangıç tarihinizde rafta gerçekten bulunan miktara eşit olduğunu kontrol edin.
:::

## Duran varlıklar

Önce her varlığı `Fixed Assets` sekmesinde oluşturun. Sonra `Starting Balances` → `Fixed Assets` altında özgün `Acquisition cost` tutarını ve başlangıç tarihine kadarki `Accumulated depreciation` tutarını girin. Aradaki fark, varlığın defter değeridir.

## Bilançodaki diğer her şey

Krediler, borçlu olunan vergi, tahakkuk etmiş giderler, peşin ödemeler: hesabı hesap planında oluşturun, sonra bakiyesini `Balance Sheet Accounts` altında girin.

`Tax payable` için en basit yol, başlangıçta vergi dairesine borçlu olduğunuz tutarı bu hesaba alacak olarak girmektir.

## Nasıl dengelenir

Her başlangıç bakiyesi, karşı tarafını kendiliğinden `Retained earnings` hesabına kaydeder. Hiçbir zaman bir denkleştirme rakamı girmezsiniz ve işin ortasındayken hiçbir şey “denge dışı” olmaz.

Her şeyi girdiğinizde `Retained earnings`, başlangıçtaki varlıklar eksi yükümlülükler eksi sahiplerin sermayesine eşit olur. Olması gereken de budur.

## Çalışmanızı kontrol edin

1. `Reports` → `Balance Sheet` yolunu açın ve başlangıç tarihinizden bir önceki günün tarihini taşıyan bir rapor oluşturun.
2. Onu eski sisteminizdeki kapanış bilançosuyla satır satır karşılaştırın.
3. `Accounts receivable` toplamını eski ödenmemiş müşteri faturaları listenizle, `Accounts payable` toplamını da ödenmemiş satıcı faturalarıyla karşılaştırın.

`Retained earnings` eski sistemden farklıysa bir şey eksiktir ya da yanlış tarafa girilmiştir, ya da eski bilanço denk değildi. Nedenini bulun ve o başlangıç bakiyesini düzeltin. Rakamları zorla tutturmak için `Retained earnings` hesabına bir düzeltme kaydetmeyin: bu, hatayı gizler ve başka bir hesabı yanlış bırakır.

## Eski sisteminiz bir mizan dışa aktarabiliyorsa

Onu kontrol listeniz olarak kullanın. Üzerindeki her bilanço satırı, yukarıdaki kısımlardan biri aracılığıyla Manager'a girmiş olmalıdır. Yıl sonu mizanındaki kâr ve zarar satırları zaten dağıtılmamış kârların içindedir ve girilmez.

Yılın ortasında başlıyorsanız ve bu yılın o güne kadarki gelir ve giderlerini Manager'da görmek istiyorsanız, ya yıl başından bu yana olan işlemleri girin, ya da başlangıç tarihinizden bir önceki günün tarihiyle, her gelir ve gider hesabının yıl başından o güne kadarki toplamlarını içeren ve `Retained earnings` hesabıyla dengelenen tek bir yevmiye kaydı yapın.
