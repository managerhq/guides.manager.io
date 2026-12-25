---
title: "Hesap planı"
description: "Hesap listenizi nasıl kurarsınız? Gruplar, ara toplamlar, Manager'ın kendiliğinden eklediği hesaplar ve düzenin raporlarınızı nasıl belirlediği."
sourceHash: "ec0c81c82ef0"
---
Hesap planı, işlemlerinizin dağıtıldığı hesapların listesidir. Manager'da aynı zamanda `Summary` sekmenizin, bilançonuzun ve kâr ve zarar tablonuzun düzenidir: burada belirlediğiniz sıra, oralarda gösterilen sıradır.

Açmak için `Settings` → `Chart of Accounts` yolunu izleyin.

## İki taraf

Ekranda iki bölme vardır.

| Bölme | İçeriği | Düğmeler |
|---|---|---|
| `Balance Sheet` | Üç sabit başlık: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Gelir ve gider gruplarınız ile hesaplarınız | `New Group`, `New Account`, `New Total` |

Her satırda bir `Edit` düğmesi ve satırı yukarı ya da aşağı taşıyan oklar bulunur.

Seçilecek bir “hesap türü” yoktur. Bir hesap, onu `Assets` başlığının altına koyduğunuz için varlıktır. Bir gider grubuna koyduğunuz için giderdir.

`Assets` ve `Liabilities` başlıklarının adı değiştirilemez. `Equity` başlığının adı değiştirilebilir: yanındaki `Edit` düğmesine tıklayarak ona örneğin bir dernek için “Üye fonları”, bir hayır kurumu için “Birikmiş fonlar” adını verebilirsiniz.

## Kurmadan önce planlayın

Raporlarınızın size neler söyleyebileceğini hesap planı belirler. Bu yüzden işlem girmeye başlamadan önce ona birkaç dakika ayırın.

- **Vermek zorunda olduğunuz beyannamelerden yola çıkın.** Vergi beyannameniz taşıt giderlerini ve seyahat giderlerini ayrı ayrı soruyorsa, bunlar için ayrı hesaplar açın. Beyannameyle örtüşen hesaplara kayıt yapmak, tek bir hesabı son gün bölmeye çalışmaktan çok daha kolaydır.
- **Neleri karşılaştırmak isteyeceğinizi düşünün.** Aydan aya ya da yıldan yıla görmek istediğiniz her rakam için bir hesap açın. Hiç kullanmayacağınız ayrıntıyı toplamayın.
- **Kalıcı hesaplar açın.** İşlemi olan bir hesap silinemez. “Etkinlikler” iyi bir hesaptır. “2026 yardım yemeği” iyi bir hesap değildir: yıllar sonra bile tablolarınızda durmaya devam eder. Bir defalık işler için [proje](/accountants/divisions-and-projects/) kullanın ve asla her müşteri için ayrı hesap açmayın.
- **Neyin nereye gittiğini yazın.** Her hesap için, o hesaba hangi işlemlerin ait olduğunu söyleyen tek satırlık bir not, defterleri sizden sonra tutacak kişiye yardımcı olur.

::: tip Bir deneme işletmesinde deneyin
İkinci bir işletme oluşturun, hesap planını orada kurun ve birkaç tipik işlem girin. `Summary` sekmesine ve raporlara bakın. Bir deneme işletmesini atmak, gerçek defterleri yeniden düzenlemekten kolaydır.
:::

## Gelir ya da gider hesabı ekleme

1. `Profit and Loss Statement` tarafında `New Account` düğmesine tıklayın.
2. Formu doldurun ve `Create` düğmesine tıklayın.

| Alan | Ne işe yarar |
|---|---|
| `Name` | Hesabın ekranda ve raporlarda görünen adı |
| `Code` | İsteğe bağlı. Kod kullanıyorsanız hesap listelerde “Kod - Ad” biçiminde görünür |
| `Group` | Hesabın içinde yer aldığı grup. Grubu olmayan bir hesap `Uncategorized` başlığı altında gösterilir |
| `Cash Flow Statement` | Hareketlerin işletme, yatırım ya da finansman faaliyeti olarak sayılacağı |
| `Autofill` → `Line description` | Bu hesap seçildiğinde satıra yazılan metin |
| `Autofill` → `Tax Code` | Bu hesap seçildiğinde satıra konan vergi kodu. Bir vergi kodunuz olduktan sonra görünür |
| `Inactive` | Hesabı, geçmişine dokunmadan listelerden gizler |

::: tip Az hesapla başlayın
Bir hesabı, toplamını bir raporda görmek isteyeceğiniz zaman açın. “Taşıt giderleri” yararlı bir hesaptır. Her taşıt için ayrı bir hesap ise nadiren yararlıdır: bunun için [proje ya da bölüm](/accountants/divisions-and-projects/) veya bir özel alan kullanın.
:::

## Kâr ve zarar tarafında gruplar ve toplamlar

Gruplar, hesapları ara toplamı olan bir başlık altında toplar. Bir grup oluştururken onun `Income group` mu, `Expense group` mu, yoksa başka bir gruba bağlı `Subgroup of` mu olduğunu belirtirsiniz.

`New Total`, gruplar arasına bir ara toplam satırı ekler. Çok basamaklı bir tablo bu şekilde elde edilir:

| Satır | Tür |
|---|---|
| Satışlar | Gelir grubu |
| Satışların maliyeti | Gider grubu |
| **Brüt kâr** | Toplam |
| Faaliyet giderleri | Gider grubu |
| **Faaliyet kârı** | Toplam |
| Diğer gelirler | Gelir grubu |
| Finansman giderleri | Gider grubu |
| **Net Kar (zarar)** | Her zaman bulunan son toplam. Adını değiştirebilirsiniz |

## Bilanço hesabı ekleme

`Balance Sheet` tarafında `New Account` düğmesine tıklayın. Alanlar aynıdır. Kendi bilanço hesaplarınızı, Manager'da özel bir özelliği bulunmayan şeyler için kullanın: örneğin bir kredi, peşin ödenmiş giderler, tahakkuk etmiş giderler ya da verilen bir depozito.

“Dönen varlıklar” ve “Duran varlıklar” gibi başlıklar oluşturmak için `New Group` düğmesini kullanın. Gruplar başka grupların içinde yer alabilir.

Bir bilanço hesabı oluşturmadan önce, Manager'da bunun için zaten bir özellik bulunup bulunmadığına bakın:

| Bunun için | Düz bir hesap yerine bunu kullanın |
|---|---|
| Banka hesapları, nakit, kredi kartları | `Bank and Cash Accounts` sekmesi |
| Müşterilerin size borcu | `Customers` ve `Sales Invoices` |
| Satıcılara borcunuz | `Suppliers` ve `Purchase Invoices` |
| Ekipman ve taşıtlar | `Fixed Assets` |
| Stok | `Inventory Items` |
| Sahiplerin koyduğu ve çektiği tutarlar | `Capital Accounts` |
| Aynı türden çok sayıda kredi ya da depozito | `Special Accounts` |
| Personele borçlu olunan ücretler | `Employees` ve `Payslips` |

Bunların her biri banka hesabı, müşteri, varlık ya da kişi başına ayrı bir bakiye tutar. Düz bir hesap bunu yapamaz.

::: warning Kendi “Alacaklar hesabı”nızı açmayın
Bu adla düz bir hesap oluşturursanız Manager satış faturalarını müşterilere bağlayamaz, alacakları yaşlandıramaz ve bir avansı ya da fazla ödemeyi faturaya mahsup edemez. Aynı şey elle açılmış bir “Borçlar hesabı” için de geçerlidir. Bir müşteri ya da satıcı ekleyin, gerçek hesap kendiliğinden ortaya çıkar.
:::

## Manager'ın sizin için eklediği hesaplar

Bir özelliği kullanmaya başladığınızda, o özelliğin gerek duyduğu hesaplar hesap planında belirir. Bunların adını değiştirebilir, onlara kod verebilir ve onları başka bir gruba taşıyabilirsiniz. Özellik kullanımdayken onları silemezsiniz. Adı değiştirilmiş yerleşik bir hesap, bu ekranda yeni adının yanında özgün adını üstü çizili olarak göstermeye devam eder. Böylece hesabın ne olduğunu her zaman anlayabilirsiniz. Örnekler:

| Hesap | Ne zaman belirir |
|---|---|
| `Retained earnings` | Her zaman |
| `Cash & cash equivalents` | Bir banka ya da nakit hesabı eklediğinizde |
| `Accounts receivable` | Bir müşteri eklediğinizde |
| `Accounts payable` | Bir satıcı eklediğinizde |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Bir envanter ürünü eklediğinizde |
| `Tax payable` | Oranı olan bir vergi kodu eklediğinizde |
| `Employee clearing account` | Bir personel eklediğinizde |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Bir duran varlık eklediğinizde |
| `Capital Accounts` | Bir sermaye hesabı eklediğinizde |
| `Foreign exchange gains (losses)` | Bir yabancı para birimi eklediğinizde |

Tam liste [Yerleşik hesaplar](/reference/built-in-accounts/) sayfasındadır.

::: tip Yerleşik hesapları önceden düzenleyin
Yerleşik bir hesap ancak ilgili özellikte bir kayıt olduğunda belirir. Onu başlamadan önce yerleştirmek, adlandırmak ve kodlamak için şimdi tek bir kayıt ekleyin: bir banka hesabı, bir müşteri, bir duran varlık. Hesap belirir ve onu düzenleyebilirsiniz.
:::

## Sıraya koyma

Hesapları ve grupları taşımak için her satırdaki okları kullanın. Buradaki sıra, `Summary` sekmesindeki ve finansal tablolardaki sıradır. Yaygın uygulama, varlıkları en likit olandan en az likit olana (banka, alacaklar, stok, duran varlıklar), yükümlülükleri ise vadesi en yakın olandan en uzak olana doğru sıralamaktır.

## Hesap planını sonradan değiştirme

- Bir hesabın **adını değiştirmek ya da onu taşımak** her zaman güvenlidir. Önceki dönemlere ait raporlar yeni adı ve yeni yeri kullanır, çünkü büyük defter her seferinde baştan hesaplanır.
- İki hesabı **birleştirmek**: birleştirme düğmesi yoktur. İşlemleri bir hesaptan diğerine taşımak için işlemlerin bulunduğu sekmelerde `Batch Recode` işlevini ya da ara ve yeniden kodla yöntemini kullanın, sonra boş kalan hesabı silin. Bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).
- Bir hesabı **silmek** yalnızca hiçbir şey onu kullanmıyorsa mümkündür. Aksi hâlde onu `Inactive` olarak işaretleyin.

## Hazır hesap planları

Sıfırdan başlamak istemiyorsanız üst çubuktaki `Extensions` bölümüne bakın. Orada bir hesap planı oluşturucu vardır ve bazı ülke paketleri bir hesap planı içerir. Bkz. [Uzantılar](/customize/extensions/).
