---
title: "Muhasebeciler için Manager"
description: "Çift taraflı kaydı zaten biliyorsanız Manager'da neler farklıdır ve neden böyle tasarlanmıştır? Büyük defter, kontrol hesapları, yıl sonu ve daha fazlası."
sourceHash: "aa8c8382c328"
---
Başka muhasebe programları kullandıysanız Manager'ın büyük bölümü size tanıdık gelecektir. Birkaç şey farklı çalışır ve her birinin bir nedeni vardır. Bu sayfa bunların neler olduğunu ve size ne kazandırdığını açıklar, tasarımın işi nerede size bıraktığını açıkça söyler ve ayrıntılara bağlantı verir.

## Büyük defter saklanmaz, türetilir

Manager belgeleri saklar: tahsilatlar, ödemeler, faturalar, maaş bordroları, yevmiye kayıtları. Büyük defter kayıtlarını saklamaz. Büyük defter, bir rakama gerek duyulduğu her seferde belgelerden üretilir. Bu yüzden büyük defter ile belgeler hiçbir zaman birbiriyle çelişemez.

Bunun size kazandırdıkları:

- **Kaydedilmiş bir belge büyük defterdedir.** Deftere işleme adımı, toplu işleme ve peşine düşülecek işlenmemiş bir durum yoktur.
- **Hatayı yapıldığı yerde düzeltirsiniz.** Eski bir faturayı, bir envanter ürününün arkasındaki hesabı, bir müşterinin kontrol hesabını ya da bir vergi kodunun oranını düzeltin; etkilenen her işlem kendi özgün tarihinde doğru olur. Sonradan açıklanması gereken ters kayıtlar ve yeniden girişler yoktur.
- **Denetim izi ters kayıtlar olmadan da eksiksizdir.** `History` ekranı her oluşturma, güncelleme ve silme işlemini önceki ve sonraki değerleriyle kaydeder.
- **Bir dönemin ne zaman kesinleştiğine siz karar verirsiniz.** Bir dönem raporlandıktan sonra [kapanış tarihini](/accountants/lock-date/) belirleyin; o tarihte ya da öncesinde hiçbir şey değiştirilemez.

## Yıl sonunda kapanış kaydı gerekmez

Kâr ve zarar hesapları hiçbir zaman öz kaynağa kapatılmaz, çünkü buna gerek yoktur. Bir kâr ve zarar hesabına yapılan her kayıt, aynı anda bilançodaki `Retained earnings` satırında sayılır. Bu nedenle herhangi bir tarihteki bilanço, dağıtılmamış kârları o tarihe kadarki sonucu içerecek biçimde gösterir ve her zaman denktir.

Kâr ve zarar tablosu herhangi iki tarih arasındaki gelir ve gider hesaplarını toplar; bu yüzden yeni yıl sıfırdan başlar, çünkü siz yeni tarihler seçersiniz. Çalıştırılacak bir kapanış işlemi yoktur; önceki yıla ait bir rakamın düzeltilmesi gerekirse yeniden açılacak bir şey de yoktur. Her dönem aynı biçimde raporlanabilir: bir mali yıl, bir takvim yılı ya da son on iki ay. Bkz. [Yıl sonu](/accountants/year-end/).

## Yardımcı defterler kendiliğinden kontrol hesabıdır

Müşteriler, satıcılar, banka hesapları, personel, envanter ürünleri, duran varlıklar, yatırımlar, sermaye hesapları ve özel hesaplar yardımcı defterlerdir. Her biri, ilk kayıt eklendiğinde Manager'ın oluşturduğu bir kontrol hesabında toplanır: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` ve benzerleri.

- Alt hesabı belirtmeden bir kontrol hesabına kayıt yapamazsınız. `Accounts receivable` seçilen bir satır müşteriyi sorar. Alt hesap eksikse tutar `Suspense` satırına gider.
- Yardımcı defter her zaman kontrol hesabını tutar, çünkü ikisi aynı veridir.
- Ek kontrol hesapları oluşturabilir ve tek tek müşterileri, banka hesaplarını ya da varlıkları bunlara atayabilirsiniz, örneğin bir kredi kartını yükümlülük olarak göstermek için. Bkz. [Kontrol hesapları](/accountants/control-accounts/).

## Hesap planını siz tasarlarsınız

Hesap planının neredeyse hiç sabit yapısı yoktur. Kâr ve zarar düzenini gruplar, iç içe gruplar ve ara toplamlarla kendiniz kurarsınız. Böylece brüt kârı, faaliyet kârını ve raporladığınız başka her ara toplamı içeren çok basamaklı bir tablo yalnızca bir düzenleme işidir. Hesap “türü” alanı yoktur: bir hesabın niteliği, onu koyduğunuz yerden gelir; bilanço tarafında `Assets`, `Liabilities` ya da `Equity` altına, veya kâr ve zarar tarafında bir gelir ya da gider grubuna. Bu nedenle bir hesabın türü ile tablolardaki yeri birbiriyle çelişemez.

Aynı nedenle şablon bir hesap planı da yoktur. Yeni bir işletme yalnızca birkaç hesapla başlar ve kontrol hesapları özellikler kullanıldıkça ortaya çıkar. Böylece hesap planı, ayıklanacak bir varsayılan liste yerine işletmenin gereksindiklerini içerir. Bunun bedeli, ilk kurulumun elle yaptığınız bir iş olmasıdır. Bkz. [Hesap planı](/accountants/chart-of-accounts/).

Hesap kodları isteğe bağlıdır.

## Eksik kayıtlar reddedilmez, kaydedilir ve işaretlenir

Manager, eksik bir belgeyi kaydetmeyi reddetmek yerine onu kaydeder ve işaretler. Hesabı olmayan bir satır, dengesiz bir yevmiye kaydı ya da kategorilenmemiş bir banka içe aktarımı, açıklanamayan tutarı `Suspense` satırına kaydeder. Tek bir ayrıntı eksik diye yapılan iş hiçbir zaman kaybolmaz, defterler yine denktir ve ilgilenilmesi gereken her şey tek bir yerdedir. `Suspense` satırı `Summary` sekmesinde yalnızca bakiyesi olduğunda görünür; bu yüzden temiz tutulmuş defterlerde görünmez. Bkz. [Geçici Hesap](/accountants/suspense/).

## Defterler tahakkuk esasına göre, nakit esası istendiğinde

Defterler her zaman tahakkuk esasına göre tutulur. Nakit esası, finansal tablolarda ve vergi raporlarında bir raporlama seçeneğidir (`Accounting method`). Her faturanın ödenen tutarla orantılı olarak dikkate alınması yoluyla anında hesaplanır. Tek bir defter seti her iki görünümü de verir. Bkz. [Kâr nakit değildir](/concepts/profit-vs-cash/).

## Siz aksini belirtmedikçe ödemeler kendiliğinden eşleştirilir

Bir müşteri için fatura seçilmeden `Accounts receivable` satırına kaydedilen bir tahsilat, o müşterinin faturalarına vadesi en erken olandan başlanarak uygulanır. Aynısı satıcılar için de geçerlidir. Bunu değiştirmek için satırda bir fatura seçin. Bkz. [Tahsilat yapma](/sales/getting-paid/).

## Yabancı para, kayıtla değil raporlarda yeniden değerlenir

Yabancı para cinsinden bakiyeler (banka hesapları, müşteriler, satıcılar, personel, özel hesaplar), bir rapor her çalıştırıldığında rapor tarihindeki ya da ondan önceki en son döviz kuruyla yeniden hesaplanır. Fark `Foreign exchange gains (losses)` hesabına gider. Bu nedenle herhangi bir tarihteki bilanço zaten yeniden değerlenmiştir: ay sonunda kaydedilecek bir yeniden değerleme yevmiye kaydı da, ertesi ay ters çevrilecek bir kayıt da yoktur.

Kâr ve zarar tablosu kur farkları için tek bir rakam gösterir; gerçekleşmiş ve gerçekleşmemiş tutarlar birliktedir. Toplamı hesaplamak hızlıdır. Ayrımı hesaplamak ise öyle değildir, çünkü dönemdeki her yabancı para işleminin tek tek üzerinden geçmeyi gerektirir. Bu yüzden ayrım yalnızca siz istediğinizde, ayrı bir raporda hesaplanır. Bu, finansal tabloları hızlı tutar ve ayrım, defterlerinizdeki bir kayıt değil, toplamın bir analizi olarak kalır. Bkz. [Kur farkı kazançları ve zararları](/currencies/gains-and-losses/).

## Stok: sürekli envanter ve maliyetler yalnızca siz istediğinizde değişir

Stok, sürekli envanter yöntemiyle izlenir. Alışlar `Inventory on hand` hesabını borçlandırır. Satışlar, tarihli bir birim maliyeti kullanarak satışların maliyetini fatura tarihinde kaydeder. Birim maliyetler, `Inventory Cost Correction` işlevini çalıştırdığınızda güncellenir. Bu işlev işlem geçmişinden hareketli ağırlıklı ortalamayı hesaplar ve herhangi bir şey kaydedilmeden önce neyi değiştirmeyi önerdiğini size gösterir.

Bu, bilerek konmuş bir adımdır. Maliyetler kendiliğinden yeniden hesaplansaydı, geriye dönük tarihli bir alış sonraki ayların satışların maliyetini sessizce değiştirirdi; belki de zaten raporladığınız dönemlerde. Birçok sistem bundan, geriye dönük tarihli bir kayıttan sonra maliyetleri hiç yeniden hesaplamayarak kaçınır; bu da gerçek bir hatayı düzeltmeniz için size hiçbir yol bırakmaz. Manager geriye dönük düzeltme yapmanıza izin verir, ama yalnızca siz istediğinizde ve değişiklikleri gördükten sonra. Birim maliyetler saklanan rakamlar olduğundan, defterleriniz yalnızca Manager'ın yeni bir sürümü maliyeti farklı hesaplıyor diye de değişmez.

Sizden istediği: bunu düzenli olarak ve raporlamadan önce çalıştırın. Siz bunu yapana kadar, birim maliyeti olmayan bir ürünün satışları sıfır maliyet kaydeder. Bkz. [Stok maliyetlendirme](/inventory/costing/).

Miktarlar iki boyutta, mülkiyet ve fiziksel konum olarak izlenir. Böylece faturalanmış ama teslim edilmemiş mallar da, teslim edilmiş ama faturalanmamış mallar da görülebilir.

Mülkiyet malların hareketini değil, faturayı izler. Satış faturası satışı ve satışların maliyetini kaydeder. Sevk irsaliyesi hiçbir şey kaydetmez. Bu nedenle teslim ettiğiniz ama faturalamadığınız mallar `Inventory on hand` hesabında kalır ve onlar için henüz gelir kaydedilmez. Alış tarafında, teslim aldığınız ama size faturalanmamış mallar `Inventory on hand` hesabında yer almaz ve bir borç kaydedilmez.

Bu, bilerek yapılmış bir sadeleştirmedir. Her kaydı tek bir belge belirler; bu yüzden bir sevk irsaliyesi veya mal makbuzu hiçbir hesap bakiyesini oynatmadan girilebilir, değiştirilebilir ya da hiç girilmeyebilir ve bunları hiç kullanmayan bir işletmenin defterleri yine de doğrudur.

Sizden istediği: bir satışın mallar çıktığında muhasebeleştirilmesi gerekiyorsa faturaya o günün tarihini verin. `Qty to invoice` ve `Qty awaiting invoice`, fatura olmadan neyin hareket ettiğini gösterir; böylece raporlamadan önce bunu denetleyebilirsiniz. Bkz. [Manager'ın izlediği miktarlar](/inventory/quantities/).

## Amortisman planlanmaz, girilir

Manager her varlık için bir amortisman planı tutmaz ve amortismanı kendiliğinden kaydetmez. Her dönemin amortismanını siz girersiniz; böylece görmediğiniz hiçbir şey defterlere girmez. Bir çalışma tablosu raporu, tutarları azalan bakiyeler yöntemine göre hesaplar ve kaydı sizin için oluşturabilir. Başka herhangi bir yöntem için tutarı siz hesaplar ve girersiniz. Çok sayıda varlık olduğunda bu, planlanmış bir çalıştırmadan daha fazla iştir. Bkz. [Duran varlıklar ve amortisman](/assets/fixed-assets/).

## Başlangıç bakiyelerinin tarihi yoktur

Başlangıç bakiyeleri `Settings` → `Starting Balances` altında girilir. Tarihli her işlemden önce yer alırlar ve her birinin karşılığı `Retained earnings` hesabıdır. Bu yüzden denkleştirilmesi gereken bir açılış yevmiye kaydı yoktur ve bakiyeleri bölüm bölüm, istediğiniz sırayla girebilirsiniz. Alacaklar ve borçlar, ödenmemiş faturalar olarak tek tek alınır. Bkz. [Başlangıç bakiyeleri](/accountants/starting-balances/).

## Müşterilerle çalışma

- Masaüstü sürümünü kullanan bir müşteri size bir yedek dosyası gönderebilir. Siz onu içe aktarır, çalışır ve bir yedeği geri gönderirsiniz. Aynı anda yalnızca biriniz veri girmelidir.
- Sunucu ya da bulut sürümünde müşteri sizi kullanıcı olarak ekler. Bkz. [Kullanıcılar ve izinler](/admin/users-and-permissions/).
- Toplu değişiklikler, bir listeyi bir elektronik tabloya kopyalayıp düzenleyerek ve geri yapıştırarak yapılır. Bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).

## Hızlı başvuru

| Yapmak istediğiniz | Gidilecek yer |
|---|---|
| Mizanı görmek | `Reports` → `Trial Balance` |
| Tek bir hesabın defterini görmek | `Summary` sekmesinde bakiyesine tıklayın ya da `Reports` → `General Ledger Transactions` |
| Bir düzeltme kaydetmek | `Journal Entries` |
| Bir belgenin neyi kaydettiğini görmek | [Her işlem hangi kayıtları oluşturur](/reference/postings/) |
| Bir dönemi kilitlemek | `Settings` → `Lock Date` |
| Kimin neyi değiştirdiğini görmek | `History`, işletmenin içinde sağ üstte |
