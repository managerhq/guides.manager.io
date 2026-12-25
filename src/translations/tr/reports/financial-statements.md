---
title: "Finansal tablolar"
description: "Karşılaştırmalı sütunlarla kâr ve zarar tablosu, bilanço, nakit akış tablosu ve öz kaynak değişim tablosu oluşturun."
sourceHash: "3a6493047119"
---
Finansal tablolar; sahiplere, bankalara ve vergi dairelerine verdiğiniz raporlardır. `Reports` sekmesinde `Financial Statements` başlığı altında yer alırlar.

## Manager'da raporlar nasıl çalışır

Raporlar da belgeler gibi kaydedilir.

1. Bir rapor adına tıklayın. O türden daha önce oluşturduğunuz raporları görürsünüz.
2. `New Report` düğmesine tıklayın.
3. Formu doldurun ve `Create` düğmesine tıklayın.

Rapor her açtığınızda yeniden hesaplanır, dolayısıyla her zaman güncel verilerinizi yansıtır. Bu yılın sürümünü hazırlamak için geçen yılınkini açın, `Clone` düğmesine tıklayın ve tarihleri değiştirin.

Manager'ın kaydettiği şey raporun tanımıdır: tarihleri, başlığı, sütunları ve seçenekleri. Rakamları kaydetmez. Bunun iki sonucu vardır:

- Kaydedilmiş bir raporu silmek hiçbir şey kaybettirmez. İşlemlere dokunulmadığı için raporu yeniden oluşturup aynı rakamları elde edebilirsiniz.
- Bir raporu yılın ilk gününde tüm yıl için ayarlayabilirsiniz. Her açtığınızda, yılın o güne kadarki kısmını gösterir.

Bir rapordaki her rakama tıklayarak ardındaki işlemleri görebilirsiniz. Bir raporu `Print` ile yazdırabilir, `PDF` hâline getirebilir, `Email` ile gönderebilir ya da bir elektronik tabloya yapıştırmak üzere `Copy to clipboard` ile kopyalayabilirsiniz.

## Çoğu raporun ortak seçenekleri

| Seçenek | Ne işe yarar |
|---|---|
| `Title`, `Description` | Raporun üst başlığı |
| Sütunlar | Bir veya daha fazla dönem. Aşağıya bakın |
| `Accounting method` | `Accrual basis` veya `Cash basis`. Bkz. [Kâr nakit değildir](/concepts/profit-vs-cash/) |
| `Rounding` | Rakamları yuvarlar, örneğin tam birimlere veya binlere |
| `Groups to collapse` | Bir hesap grubunu tek satır olarak gösterir |
| `Show account codes` | Hesap adlarının yanında kodları gösterir |
| `Exclude zero balances` | Boş hesapları dışarıda bırakır |
| `Footer` | En alttaki metin |

## Karşılaştırmalı sütunlar

Bir raporun birkaç sütunu olabilir. Her sütunun kendi tarihleri ve bazı raporlarda kendi bölümü vardır.

Sütun eklemek için `Add comparative column` düğmesine tıklayın. Kullanım örnekleri:

| İstediğiniz | Sütunlar |
|---|---|
| Bu yıl ile geçen yılın karşılaştırması | Her yılın tarihleriyle iki sütun |
| Aydan aya | Her ay için bir tane olmak üzere on iki sütun |
| Şubeden şubeye | Aynı tarihlerle, her [bölüm](/accountants/divisions-and-projects/) için bir sütun |
| Dönem ve kümülatif | Ay için bir sütun, yılbaşından bugüne kadar olan dönem için bir sütun |

## Kar ve Zarar Tablosu

Bir dönemin gelirleri eksi giderleri. Her sütunda `From` ve `To` tarihleri, isteğe bağlı bir ad ve isteğe bağlı bir bölüm bulunur.

Brüt kâr gibi ara toplamlar da dahil olmak üzere düzeni, [hesap planınızın](/accountants/chart-of-accounts/) kâr ve zarar tarafından gelir.

Nasıl okunur:

| Satır | Yanıtladığı soru |
|---|---|
| Satışlar eksi satışların maliyeti = brüt kâr | Mallarınızı size maliyetinden daha yükseğe satıyor musunuz? |
| Brüt kâr eksi faaliyet giderleri | Bu marj, işletmeyi yürütmenin maliyetini karşılıyor mu? |
| `Net profit (loss)` | Geriye ne kaldığı |

`Profit and Loss Statement by Group` raporu tek bir grubun ayrıntısını gösterir; ana raporda o grup daraltılmış olduğunda işe yarar.

## Bilanço

Belirli bir tarihteki varlıklar, yükümlülükler ve öz kaynak. Her sütunda tek bir `Date` bulunur.

`Layout` seçeneği yerleşimi belirler:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` hesabı, rapor tarihine kadarki tüm kârı içerir. Ayrı bir “cari yıl kârı” satırı yoktur: bu dökümü görmek için Öz Kaynak Değişim Tablosunu kullanın.

`Balance Sheet by Group` raporu tek bir grubun ayrıntısını gösterir.

## Nakit Akış Tablosu

Banka bakiyesinin bir dönem boyunca neden değiştiğini üç bölümde açıklar:

| Bölüm | Tipik içerik |
|---|---|
| İşletme Faaliyetleri | Müşterilerden gelen para, satıcılara ve personele giden para, vergi |
| Yatırım Faaliyetleri | Ekipman ve yatırım alım satımı |
| Finansman Faaliyetleri | Alınan ve geri ödenen krediler, sahiplerin koydukları ve çektikleri |

İki biçimi vardır: tahsil edilen ve ödenen nakdi listeleyen `Direct method` ile kârdan başlayıp nakit olmayan kalemler için düzeltme yapan `Indirect method`.

Bir hesabın hareketlerinin hangi bölüme düşeceği, hesabın kendisinde `Cash Flow Statement` alanında belirlenir. Tablonun grupları `Settings` → `Cash Flow Statement Groups` altında oluşturulur.

## Özkaynak Değişim Tablosu

Bir dönem boyunca her öz kaynak hesabı için: dönem başı bakiyesi, hareketler, dönem sonu bakiyesi. `Retained earnings` hesabı için dönemin kârını veya zararını ayrı bir satır olarak gösterir. Yılın kârını önceki yılların kârından ayrı olarak burada görürsünüz.

## Mizan ve büyük defter

`General Ledger` başlığı altında:

| Rapor | Ne gösterir |
|---|---|
| `Trial Balance` | Borç veya alacak bakiyesiyle birlikte her hesap. Borçların toplamı alacakların toplamına eşittir |
| `General Ledger Summary` | Her hesap için: açılış bakiyesi, borçlar, alacaklar, kapanış bakiyesi |
| `General Ledger Transactions` | Tüm hesaplar veya tek bir hesap için bütün kayıtlar |

Bir muhasebecinin veya denetçinin isteyeceği raporlar bunlardır.

## Elinizde hazır bulunan rakamlardan tablo hazırlama

Bazen Manager'a hiç girilmemiş bir dönem için tabloya ihtiyaç duyarsınız: bir banka geçen yılın kâr ve zarar tablosunu ister ya da önceki yılları karşılaştırmalı sütun olarak görmek istersiniz. Toplamları, örneğin bir elektronik tablodan biliyorsanız, her işlemi tek tek girmeniz gerekmez.

1. Tarihi dönemin son günü olan tek bir yevmiye kaydı oluşturun.
2. Her gelir hesabını dönem toplamı kadar alacaklandırın, her gider hesabını da dönem toplamı kadar borçlandırın.
3. Kaydı `Retained earnings` hesabıyla dengeleyin: dönem kârla kapandıysa borç olarak.
4. O dönem için `Profit and Loss Statement` raporunu oluşturun. Önceki her dönem için tekrarlayın ve bunları karşılaştırmalı sütun olarak ekleyin.

Bilanço etkilenmez, çünkü kâr zaten `Retained earnings` hesabının bir parçasıdır. Bkz. [Yevmiye kayıtları](/accountants/journal-entries/).

## Bütçeler ve tahminler

`Reports` sekmesinde `Forecasts` başlığı altında iki rapor vardır. Bunlar farklı çalışır.

### Bütçe

Bütçe, gerçekte olanlarla karşılaştırdığınız, tek bir döneme ait bir plandır. Doğrudan raporun içine yazılır.

1. `Profit and Loss Statement (Actual vs Budget)` raporuna, ardından `New Report` düğmesine tıklayın.
2. `From` ve `To` tarihlerini girin, `Accounting method` alanında yöntemi seçin; bütçe tek bir bölüm içinse `Division` alanında bölümü de seçin.
3. Bütçelediğiniz her gelir ve gider hesabı için, döneme ait `Amount` değeriyle birlikte bir satır ekleyin. Gelirleri pozitif, giderleri negatif sayı olarak girin.
4. İsterseniz `Exclude zero balances` ve `Round decimals` kutularını işaretleyin. `Create` düğmesine tıklayın.

Rapor, o dönemin gerçekleşen ve bütçelenen rakamlarını yan yana gösterir. Bir rapor tek bir bütçe içerir. Her ay için ayrı bütçe istiyorsanız ilkini oluşturun, ardından izleyen her ay için `Clone` ile klonlayıp tarihleri ve tutarları değiştirin.

Önce [hesap planınızı](/accountants/chart-of-accounts/) oluşturun: yalnızca var olan hesaplar için bütçe yapabilirsiniz.

### Tahmin

Tahmin, bir başlangıç tutarı ve bir büyüme oranından yola çıkarak gelir ve giderleri geleceğe doğru öngörür.

1. `Settings` → `Forecasts` yolunu izleyin ve `New Forecast` düğmesine tıklayın.
2. İlk tahmin tutarının tarihini `Date` alanına girin ve `Repeat` alanında ne sıklıkla tekrarlanacağını seçin: `Every day` ile `Every year` arasında bir seçenek ya da tek bir tutar için `Never`.
3. Tekrarlanıyorsa `Growth` değerini girin: her tutarın bir öncekinden yüzde kaç büyük olacağı. Düşüş için negatif bir rakam kullanın.
4. Her hesap için başlangıç `Amount` değeriyle birlikte bir satır ekleyin. Gelirler pozitif, giderler negatiftir.
5. `Reports` → `Forecast Profit & Loss Statement` → `New Report` yolunu izleyin ve görmek istediğiniz her dönem için bir sütun ekleyin. Bu rapor, bir tahmininiz olduğunda görünür.

::: example
Tarihi 1 Nisan olan, `Every month` tekrarlanan, `Growth` değeri %5 ve satışları 10,000 olan bir tahmin; nisanda 10,000, mayısta 10,500 ve haziranda 11,025 verir.
:::

Bilmeniz gerekenler:

- **Her tahmin, her tahmin raporunda hesaba katılır.** Bir raporun hangilerini kullanacağını seçemezsiniz. Bir tahmini dışarıda bırakmak için o tahminde `Inactive` kutusunu işaretleyin.
- Bunu lehinize kullanabilirsiniz. %5 büyüyen gelirler için bir tahmin, %2 büyüyen giderler için başka bir tahmin oluşturun; rapor ikisini birleştirir.
- `Repeat` ayarını, raporlamayı düşündüğünüz sütunlarla uyumlu seçin. Aylık sütunlar için `Every month` tekrarlanan aylık tutarlar girin.

Bir tahminden memnun kaldığınızda, gerçekleşen sonuçları ona göre izlemek için rakamlarını bir bütçe raporuna yazın.

## Tabloları paylaşma

Raporlara anlaşılır başlıklar verin ve dönemi belirtin. Her ay aynı rapor setini gönderiyorsanız, her türden bir kayıtlı rapor tutun ve her ay onu klonlayın.
