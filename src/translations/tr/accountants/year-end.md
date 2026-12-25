---
title: "Yıl sonu ve dağıtılmamış kârlar"
navTitle: "Yıl sonu"
description: "Manager'da kapanış kaydı yoktur. Dağıtılmamış kârlar nasıl çalışır, bir mali yılın sonunda ne yapılır ve bir kontrol listesi."
sourceHash: "44fa56712d7b"
---
Birçok muhasebe sisteminde “yıl kapatılır”: bir işlem yılın kârını dağıtılmamış kârlara aktarır ve gelir ile gider hesaplarını sıfırlar. Manager'da böyle bir işlem yoktur, çünkü buna gerek duymaz.

## Nasıl çalışır

Bir gelir ya da gider hesabına kaydedilen her tutar, aynı anda bilançodaki `Retained earnings` satırında da sayılır.

Dolayısıyla:

- **Bilanço her zaman o güne kadarki kârı içerir.** Herhangi bir tarihte `Retained earnings`, o tarihe kadar kaydedilmiş bütün kâr ve zarar ile doğrudan `Retained earnings` hesabına kaydedilmiş her şeyin toplamıdır.
- **Kâr ve zarar tablosu yalnızca bir tarih aralığını toplar.** 1 Ocak ile 31 Aralık arası için o yılı gösterir. Yeni yıl sıfırdan başlar, çünkü siz başka tarihler istersiniz.

::: owner
Bir araba düşünün. Kilometre sayacı bugüne kadar gidilen her kilometreyi gösterir: bu, dağıtılmamış kârlardır. Günlük sayaç ise saymaya en son başlattığınız andan bu yana gidilen kilometreyi gösterir: bu, kâr ve zarar tablosudur. Yeni bir yıla başlamak, günlük sayacın düğmesine basmaktır. Kilometre sayacına hiçbir şey olmaz.
:::

`Summary` sekmesinde sağdaki `Net profit (loss)` tutarı, soldaki `Retained earnings` tutarının zaten içindedir.

## Manager'da “yılı devretmek” ne demektir

Tek bir şey: baktığınız tarihleri değiştirmek.

1. `Summary` sekmesinde `Edit` düğmesine tıklayın.
2. `Show balances for specified period` kutusunu işaretleyin.
3. `From` alanına yeni mali yılın ilk gününü girin.
4. `Update` düğmesine tıklayın.

Raporlar için yeni bir rapor oluşturun ya da geçen yılınkini klonlayıp tarihlerini değiştirin.

## Yılın kârını önceki yıllardan ayrı görme

Bilanço tek bir `Retained earnings` rakamı gösterir. Bu rakamın nelerden oluştuğunu görmek için `Reports` → `Statement of Changes in Equity` raporunu kullanın. Rapor, dağıtılmamış kârlar için dönem başı bakiyesini, dönemin kârını ya da zararını, diğer hareketleri ve dönem sonu bakiyesini gösterir.

## Kârı sahiplere aktarma

Kâra ne olacağı işletmenin türüne bağlıdır. Bunların hiçbiri otomatik değildir.

| İşletme | Genellikle ne olur | Nasıl |
|---|---|---|
| Şahıs işletmesi | Kâr sahibine aittir. Birçoğu onu `Retained earnings` hesabında bırakır, bazıları sahibin sermaye hesabına aktarır | Yevmiye kaydı: `Retained earnings` borç, `Capital Accounts` → sahip alacak |
| Adi ortaklık | Kâr, sözleşmeye göre ortaklar arasında paylaştırılır | Yevmiye kaydı: `Retained earnings` borç, her ortağın sermaye hesabı alacak |
| Şirket | Kâr, temettü dağıtımına karar verilene kadar `Retained earnings` hesabında kalır | Yevmiye kaydı: `Retained earnings` borç, bir “Ödenecek temettüler” hesabı alacak |

Çözümlü örnekler [Yevmiye kayıtları](/accountants/journal-entries/) sayfasındadır.

## Şahıs işletmeleri için daha basit bir düzen

Tek sahip sizseniz kârın tamamı sizindir, `Retained earnings` hesabındaki her şey de öyle. Bu durumda sermaye hesaplarından ve yıl sonu aktarımlarından tümüyle vazgeçebilirsiniz.

1. `Settings` → `Chart of Accounts` yolunu izleyin, `Retained earnings` satırının yanındaki `Edit` düğmesine tıklayın ve adını değiştirin, örneğin “Sahibin öz kaynağı” yapın.
2. İşletmeye para koyduğunuzda tahsilatı bu hesaba kaydedin. Para çektiğinizde ödemeyi bu hesaba kaydedin.
3. Bu satırlara hep aynı açıklamayı yazın, örneğin “Çekişler” ve “Konulan sermaye”.

Böylece bilançoda tek bir öz kaynak satırı olur. Bu yıl ne kadar çektiğinizi görmek için yıla ait bir `Statement of Changes in Equity` raporu oluşturun: hesaptaki hareketler açıklamaya göre toplanır, böylece açıklaması “Çekişler” olan bütün satırlar yılın kârının yanında tek bir rakam olarak görünür.

Bu yalnızca tek sahipli bir işletmeye uygundur. Ortaklar ya da pay sahipleri varsa her kişinin payını bilmeniz gerekir, [sermaye hesapları](/assets/capital-accounts/) da bunun içindir.

## Yıl sonu kontrol listesi

| Adım | Kılavuz |
|---|---|
| Her banka hesabının, yıl sonu tarihi itibarıyla ekstresiyle mutabakatını yapın | [Banka mutabakatı](/banking/reconciliation/) |
| `Suspense` bakiyesini ve kategorilenmemiş banka işlemlerini temizleyin | [Geçici Hesap](/accountants/suspense/) |
| `Aged Receivables` raporunu gözden geçirin. Ödenmeyecek alacakları silin | [Müşteriler](/sales/customers/) |
| `Aged Payables` raporunu gözden geçirin. Henüz girilmemiş satıcı faturası olup olmadığına bakın | [Satıcılar](/purchases/suppliers/) |
| Stok sayımı yapın. Noksanları stoktan düşün. `Inventory Cost Correction` işlevini çalıştırın | [Stok maliyetlendirme](/inventory/costing/) |
| Yılın amortismanını girin | [Duran varlıklar ve amortisman](/assets/fixed-assets/) |
| Tahakkukları ve peşin ödemeleri girin | [Yevmiye kayıtları](/accountants/journal-entries/) |
| Yabancı para biriminiz varsa yıl sonu tarihi için döviz kurlarını girin | [Para birimlerini ayarlama](/currencies/setup/) |
| `Tax payable` bakiyesini vergi beyannamelerinizle karşılaştırın | [Vergi raporları](/tax/tax-reports/) |
| Kâr ve zarar tablosunu, bilançoyu ve mizanı hazırlayın | [Finansal tablolar](/reports/financial-statements/) |
| Bir yedek alın ve saklayın | [Yedekleme ve geri yükleme](/admin/backup/) |
| Kapanış tarihini yıl sonu tarihine ayarlayın | [Kapanış tarihi](/accountants/lock-date/) |
| `Summary` dönemini yeni yıla taşıyın | Yukarıda |
