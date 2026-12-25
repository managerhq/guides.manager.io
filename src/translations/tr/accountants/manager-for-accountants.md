---
title: "Muhasebeciler için Manager"
description: "Çift taraflı kaydı zaten biliyorsanız Manager'da neler farklıdır? Büyük defter, kontrol hesapları, yıl sonu ve sizi şaşırtacak şeyler."
sourceHash: "4dc3ee6ed1d7"
---
Başka muhasebe programları kullandıysanız Manager'ın büyük bölümü size tanıdık gelecektir. Birkaç tasarım kararı ise, başlamadan önce bilmeye değecek kadar farklıdır. Bu sayfa onları sıralar ve ayrıntılara bağlantı verir.

## Büyük defter saklanmaz, türetilir

Manager belgeleri saklar: tahsilatlar, ödemeler, faturalar, maaş bordroları, yevmiye kayıtları. Büyük defter kayıtlarını saklamaz. Büyük defter, bir rakama gerek duyulduğu her seferde belgelerden üretilir.

Sonuçları:

- **Deftere işleme adımı, toplu işleme ve işlenmemiş durum yoktur.** Kaydedilmiş bir belge büyük defterdedir.
- **Düzenlemeler geçmişi yeniden kaydeder.** Eski bir faturayı, bir envanter ürününün arkasındaki hesabı, bir müşterinin kontrol hesabını ya da bir vergi kodunun oranını değiştirmek, etkilenen her işlem için büyük defteri özgün tarihlerinde değiştirir.
- **Silme, geride ters kayıt bırakmaz.** Denetim izi bir ters kayıtlar zinciri değil, `History` ekranıdır. Bu ekran her oluşturma, güncelleme ve silme işlemini önceki ve sonraki değerleriyle kaydeder.
- **Dönem bütünlüğü sizin işinizdir.** Bir dönem raporlandıktan sonra [kapanış tarihini](/accountants/lock-date/) kullanın.

## Yıl sonu kapanışı yoktur

Kâr ve zarar hesapları hiçbir zaman öz kaynağa kapatılmaz. Bir kâr ve zarar hesabına yapılan her kayıt, aynı anda bilançodaki `Retained earnings` satırında sayılır. Bu nedenle herhangi bir tarihteki bilanço, dağıtılmamış kârları o tarihe kadarki sonucu içerecek biçimde gösterir ve her zaman denktir.

Kâr ve zarar tablosu yalnızca iki tarih arasındaki gelir ve gider hesaplarını toplar. Yeni yıl sıfırdan başlar, çünkü siz yeni tarihler seçersiniz. Bkz. [Yıl sonu](/accountants/year-end/).

## Yardımcı defterler kendiliğinden kontrol hesabıdır

Müşteriler, satıcılar, banka hesapları, personel, envanter ürünleri, duran varlıklar, yatırımlar, sermaye hesapları ve özel hesaplar yardımcı defterlerdir. Her biri, ilk kayıt eklendiğinde Manager'ın oluşturduğu bir kontrol hesabında toplanır: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` ve benzerleri.

- Alt hesabı belirtmeden bir kontrol hesabına kayıt yapamazsınız. `Accounts receivable` seçilen bir satır müşteriyi sorar. Alt hesap eksikse tutar `Suspense` satırına gider.
- Yardımcı defter her zaman kontrol hesabını tutar, çünkü ikisi aynı veridir.
- Ek kontrol hesapları oluşturabilir ve tek tek müşterileri, banka hesaplarını ya da varlıkları bunlara atayabilirsiniz, örneğin bir kredi kartını yükümlülük olarak göstermek için. Bkz. [Kontrol hesapları](/accountants/control-accounts/).

## Hesap planı neredeyse boş başlar

Şablon bir hesap planı da, hesap “türü” alanı da yoktur. Bir hesabın niteliği, onu koyduğunuz yerden gelir: bilanço tarafında `Assets`, `Liabilities` ya da `Equity` altına, veya kâr ve zarar tarafında bir gelir ya da gider grubuna. Kâr ve zarar düzenini gruplar ve ara toplamlarla kendiniz kurarsınız. Bkz. [Hesap planı](/accountants/chart-of-accounts/).

Hesap kodları isteğe bağlıdır.

## Doğrulama hataları yerine Geçici Hesap

Manager, eksik bir belgeyi kaydetmeyi reddetmek yerine onu kaydedip işaretlemeyi yeğler. Hesabı olmayan bir satır, dengesiz bir yevmiye kaydı ya da kategorilenmemiş bir banka içe aktarımı, açıklanamayan tutarı `Suspense` satırına kaydeder. Bu satır `Summary` sekmesinde yalnızca bakiyesi olduğunda görünür. Bkz. [Geçici Hesap](/accountants/suspense/).

## Defterler tahakkuk esasına göre, nakit esası istendiğinde

Defterler her zaman tahakkuk esasına göre tutulur. Nakit esası, finansal tablolarda ve vergi raporlarında bir raporlama seçeneğidir (`Accounting method`). Her faturanın ödenen tutarla orantılı olarak dikkate alınması yoluyla anında hesaplanır. Tek bir defter seti her iki görünümü de verir. Bkz. [Kâr nakit değildir](/concepts/profit-vs-cash/).

## Siz aksini belirtmedikçe ödemeler kendiliğinden eşleştirilir

Bir müşteri için fatura seçilmeden `Accounts receivable` satırına kaydedilen bir tahsilat, o müşterinin faturalarına vadesi en erken olandan başlanarak uygulanır. Aynısı satıcılar için de geçerlidir. Bunu değiştirmek için satırda bir fatura seçin. Bkz. [Tahsilat yapma](/sales/getting-paid/).

## Yabancı para, kayıtla değil raporlarda yeniden değerlenir

Yabancı para cinsinden bakiyeler (banka hesapları, müşteriler, satıcılar, personel, özel hesaplar), bir rapor her çalıştırıldığında rapor tarihindeki ya da ondan önceki en son döviz kuruyla yeniden hesaplanır. Fark `Foreign exchange gains (losses)` hesabına gider. Hiçbir zaman yeniden değerleme yevmiye kaydı yapmazsınız. Gerçekleşmiş ve gerçekleşmemiş tutarlar kâr ve zarar tablosunda ayrılmaz. Gerçekleşmiş kısmı ayrı bir rapor verir. Bkz. [Kur farkı kazançları ve zararları](/currencies/gains-and-losses/).

## Stok: sürekli envanter, sizin çalıştırdığınız bir maliyetlendirme adımıyla

Stok, sürekli envanter yöntemiyle izlenir. Alışlar `Inventory on hand` hesabını borçlandırır. Satışlar, tarihli bir birim maliyeti kullanarak satışların maliyetini fatura tarihinde kaydeder. Bu birim maliyetler kendiliğinden güncel tutulmaz: `Inventory Cost Correction` işlevini siz çalıştırırsınız. Bu işlev işlem geçmişinden hareketli ağırlıklı ortalamayı hesaplar ve birim maliyetleri günceller. Siz bunu yapana kadar, birim maliyeti olmayan bir ürünün satışları sıfır maliyet kaydeder. Bkz. [Stok maliyetlendirme](/inventory/costing/).

Miktarlar iki boyutta, mülkiyet ve fiziksel konum olarak izlenir. Böylece faturalanmış ama teslim edilmemiş mallar görülebilir. Bkz. [Manager'ın izlediği miktarlar](/inventory/quantities/).

## Amortisman planlanmaz, girilir

Otomatik amortisman çalıştırması yoktur. Bir çalışma tablosu raporu, tutarları azalan bakiyeler yöntemine göre hesaplar ve kaydı sizin için oluşturabilir. Bunun dışındaki her şeyi tutar olarak siz girersiniz. Bkz. [Duran varlıklar ve amortisman](/assets/fixed-assets/).

## Başlangıç bakiyelerinin tarihi yoktur

Başlangıç bakiyeleri `Settings` → `Starting Balances` altında girilir. Tarihli her işlemden önce yer alırlar ve her birinin karşılığı `Retained earnings` hesabıdır. Bu yüzden denkleştirilmesi gereken bir açılış yevmiye kaydı yoktur. Alacaklar ve borçlar, ödenmemiş faturalar olarak tek tek alınır. Bkz. [Başlangıç bakiyeleri](/accountants/starting-balances/).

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
