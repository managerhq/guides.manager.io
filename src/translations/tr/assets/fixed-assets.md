---
title: "Duran varlıklar ve amortisman"
description: "Ekipmanı, taşıtları ve binaları kaydedin, maliyetlerini kullandığınız yıllara yayın ve satılmaları veya hurdaya ayrılmaları durumunda yapılacakları öğrenin."
sourceHash: "60f9b8881bfa"
---
Duran varlık, işletmenin birkaç yıl kullanmak üzere satın aldığı bir şeydir: taşıt, makine, bilgisayar, mobilya, bina. Maliyeti, satın aldığınız yılın gideri değildir. Yararlı ömrüne yayılır. Her yıl gidere yazılan kısma **amortisman** denir.

::: owner
20,000'e bir kamyonet alıyorsunuz ve onu beş yıl kullanmayı bekliyorsunuz. 20,000'in tamamı bu yılın kârından düşülseydi, kamyonet her yıl aynı ölçüde çalıştığı hâlde bu yıl çok kötü, sonraki dört yıl ise olduğundan iyi görünürdü. Amortisman her yıla bir pay yazar.
:::

## Üç hesap

| Hesap | Türü | İçeriği |
|---|---|---|
| `Fixed assets, at cost` | Varlık | Varlıklar için ödediğiniz tutar |
| `Fixed assets, accumulated depreciation` | Varlık (negatif) | Bugüne kadar ayrılan tüm amortisman |
| `Fixed assets - depreciation` | Gider | Dönemde ayrılan amortisman |

**Defter değeri** = maliyet − birikmiş amortisman. Varlığın bilançoda gösterildiği değerdir.

## 1. Varlığı oluşturun

`Customize` ile `Fixed Assets` sekmesini etkinleştirin. `New Fixed Asset` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Item code` | İsteğe bağlı: bir varlık numarası |
| `Item name` | Örneğin “Teslimat kamyoneti, ABC-123” |
| `Description` | İsteğe bağlı: seri numarası, bulunduğu yer |
| `Depreciation rate` | Yıllık yüzde. Amortisman hesaplama çalışma sayfası bunu kullanır |
| `Division` | Bölüm kullanıyorsanız |
| Kontrol hesapları | Özel kontrol hesapları oluşturduysanız; maliyet için ve birikmiş amortisman için |
| `Custom depreciation expense account` | Bu varlığın amortismanını başka bir gider hesabına yazmak için |

Maliyet alanı yoktur. Maliyet, varlığı satın aldığınız işlemden gelir.

## 2. Satın almayı kaydedin

Varlığın ödemesinde veya satın alma faturasında:

1. Satırda `Fixed assets, at cost` hesabını seçin.
2. Beliren `Fixed asset` alanında varlığı seçin.
3. Tutarı girin.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Duran Varlıklar, maliyeti (Teslimat kamyoneti) | 20,000.00 | |
| Nakit & Nakit Benzerleri | | 20,000.00 |

Varlığın `Acquisition cost` değeri artık `Fixed Assets` sekmesinde görünür.

Varlığı oluşturmak hesaplarınıza hiçbir şey kaydetmez. Siz satın almayı girene kadar varlık `Fixed Assets` sekmesinde maliyetsiz durur. Hangi belgeyi kullanacağınız nasıl ödediğinize bağlıdır:

| Nasıl satın aldınız | Kayıt |
|---|---|
| Bir banka veya kasa hesabından peşin ödediniz | Ödeme |
| Bir satıcıdan vadeli aldınız | [Satın alma faturası](/purchases/purchase-invoices/) |
| Biri kendi cebinden ödedi | [Gider talebi](/purchases/expense-claims/) |
| Satıcıya doğrudan ödenen bir krediyle aldınız | [Yevmiye kaydı](/accountants/journal-entries/): `Fixed assets, at cost` → varlık hesabını borçlandırın, kredi hesabını alacaklandırın |

::: note Kredi geri ödemeleri varlığın parçası değildir
Bir varlığın parası krediyle ödeniyorsa önce kredi için bir yükümlülük hesabı oluşturun. Geri ödemeler bu kredi hesabına, faiz ise bir gider hesabına gider. Bunlar varlığın maliyetini, amortismanını veya defter değerini değiştirmez.
:::

Yeni bir motor gibi varlığı iyileştiren sonraki maliyetler de aynı şekilde eklenir. Onarım ve bakım ise olağan giderlerdir.

Varlığa Manager'ı kullanmaya başlamadan önce sahiptiyseniz maliyetini ve o güne kadarki amortismanını `Settings` → `Starting Balances` → `Fixed Assets` altında girin.

## 3. Amortismanı kaydedin

Manager amortismanı otomatik olarak ayırmaz. Amortismanı siz girersiniz; genellikle yılda bir veya ayda bir kez.

`Depreciation Entries` sekmesini etkinleştirin. `New Depreciation Entry` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | Dönemin son günü |
| `Reference`, `Description` | İsteğe bağlı |
| Satırlar | Her varlık için `Fixed asset` ve `Amount` |

| Hesap | Borç | Alacak |
|---|--:|--:|
| Duran Varlıklar - Amortisman | 4,000.00 | |
| Duran varlıklar, birikmiş amortisman (Teslimat kamyoneti) | | 4,000.00 |

Manager girdiklerinizi toplar. Bir varlık için yapılan tüm girişleri görmek üzere `Fixed Assets` sekmesinde varlığın `Depreciation` rakamına tıklayın.

::: example Doğrusal yöntem, aylık
Bir paketleme makinesi 10,500 tutuyor ve 10 yıl, yani 120 ay dayanması bekleniyor. Her ay 10,500 ÷ 120 = 87.50 girersiniz.
:::

### Hesaplamayı Manager'a bırakın

`Reports` → `Depreciation Calculation Worksheet` tutarları sizin için hesaplar.

1. `New Report` düğmesine tıklayın ve dönemi girin.
2. Rapor her varlık için hesapladığı amortismanı, dönem için daha önce girdiğiniz amortismanı ve aradaki farkı gösterir.
3. Raporda `New Depreciation Entry` düğmesine tıklayın. Manager, farkları içeren ve dönemin son günü tarihli bir amortisman girişi doldurur. Rakamları kontrol edin, gerekenleri değiştirin ve `Create` düğmesine tıklayın.

Çalışma sayfası **azalan bakiyeler** yöntemini kullanır: her dönemde varlığın `Depreciation rate` değerini, gün sayısıyla orantılı olarak dönem başındaki defter değerine uygular. Dönem içinde satın alınan varlıklar için amortisman satın aldığınız günden itibaren ayrılır.

Bilinmesi gereken iki şey:

- **Tarih sırasıyla çalışın.** Çalışma sayfası her varlığın dönemin ilk günündeki defter değerinden yola çıkar. Daha önceki bir dönemin amortismanı henüz girilmemişse bu defter değeri olması gerekenden yüksektir, sonuç da öyle olur. Önce önceki dönemleri girin.
- **Oran 365 gün içindir.** Bir günlük amortisman, yıllık oran ÷ 365'tir; bu yüzden artık yıl, normal bir yıla göre çok az daha yüksek çıkar.

### İki yöntemin karşılaştırması

| Yöntem | Her yılın amortismanı | Seyir |
|---|---|---|
| Doğrusal | Maliyet × oran | Her yıl aynı, sıfıra kadar |
| Azalan bakiyeler | Defter değeri × oran | Başta daha büyük, sonra daha küçük, hiçbir zaman tam sıfır değil |

<div data-widget="depreciation"></div>

Doğrusal yöntemi veya vergi kurallarınızın öngördüğü herhangi bir yöntemi kullanıyorsanız tutarları kendiniz hesaplayın ve amortisman girişine yazın. Çalışma sayfası bir kolaylıktır, zorunluluk değil.

## Duran Varlıklar sekmesini okuma

| Sütun | Anlamı |
|---|---|
| `Acquisition cost` | Ödediğiniz tutarın toplamı |
| `Depreciation` | Birikmiş amortisman |
| `Book value` | Maliyet eksi amortisman |
| `Status` | `Active` veya `Disposed` |

`Reports` → `Fixed Asset Summary` raporu bir dönem için maliyeti, amortismanı ve defter değerini gösterir: bir duran varlık defteri.

## 4. Varlığı satın veya hurdaya ayırın

Bir varlık satıldığında, hurdaya ayrıldığında, kaybolduğunda veya başkasına verildiğinde onu bilançodan çıkarın. Yoksa maliyet ve birikmiş amortisman, artık sahip olmadığınız varlıklarla büyümeye devam eder.

Şu sırayla yapın:

1. Politikanız bunu gerektiriyorsa elden çıkarma tarihine kadar **amortisman ayırın**.
2. **Varlığı sattıysanız önce satışı kaydedin.** Elden çıkarma tarihinde veya daha öncesinde tarihli bir tahsilat (alıcı sonra ödeyecekse bir satış faturası) girin. Satırda `Fixed assets, at cost` hesabını, ardından varlığı seçin ve satış fiyatını girin. Bu, varlığın defterlerinizde göründüğü tutarı azaltır.
3. **Elden çıkarıldı olarak işaretleyin.** Varlığı düzenleyin, `Disposed fixed asset` kutusunu işaretleyin, `Date of disposal` alanını doldurun ve `Update` düğmesine tıklayın.

Manager, elden çıkarma tarihinde varlık için `Fixed assets, at cost` ve `Fixed assets, accumulated depreciation` hesaplarında kalan tutarları siler ve aradaki farkı `Fixed assets - loss on disposal` gider hesabına yazar. Başka bir hesap kullanmak için, tarihin yanında beliren `Account` alanında o hesabı seçin.

Satış fiyatı varlıktan zaten düşüldüğü için `Fixed assets - loss on disposal` hesabına ulaşan tutar, defter değeri eksi satış fiyatıdır: satıştaki zararınız. Defter değerinden yükseğe sattıysanız bu negatif bir giderdir, yani kazançtır. Varlığı hurdaya ayırdıysanız ve karşılığında hiçbir şey almadıysanız defter değerinin tamamıdır.

::: example
Kamyonetin maliyeti 20,000, birikmiş amortismanı 12,000'dir; yani defter değeri 8,000'dir. Onu 9,500'e satarsınız.

Tahsilat:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Nakit & Nakit Benzerleri | 9,500.00 | |
| Duran Varlıklar, maliyeti (Teslimat kamyoneti) | | 9,500.00 |

Manager'ın yaptığı elden çıkarma kaydı:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Duran varlıklar, birikmiş amortisman (Teslimat kamyoneti) | 12,000.00 | |
| Duran Varlıklar, maliyeti (Teslimat kamyoneti) | | 10,500.00 |
| Duran Varlıklar - Elden Çıkarma Zararı | | 1,500.00 |

Bir gider hesabında 1,500 alacak: satıştan 1,500 kazanç.
:::

::: warning Kutuyu işaretlemeden önce satışı kaydedin
Elden çıkarılmış bir varlık artık yeni işlemlerde seçilemez ve elden çıkarma kaydına yalnızca elden çıkarma tarihinde veya daha öncesinde tarihli tutarlar dahil edilir. Varlığı zaten elden çıkardıysanız ya kutunun işaretini kaldırın, satışı girin ve kutuyu yeniden işaretleyin ya da tahsilatı doğrudan `Fixed assets - loss on disposal` hesabına kaydedin. Kâr rakamı her iki durumda da aynıdır.
:::

`Reports` → `Fixed Asset Summary` raporu bir dönemin bütün hikâyesini gösterir. Her varlık için satın almalar `Acquisition cost` altında, yukarıdaki gibi kaydedilen bir satış `Consideration received` altında ve elden çıkarmada silinen tutarlar `Profit (loss)` altında görünür. Doğrudan `Fixed assets - loss on disposal` hesabına kaydedilen bir satış bu raporda görünmez, çünkü varlığa kaydedilmemiştir.

Elden çıkarılmış bir varlık `Fixed Assets` sekmesinde `Disposed` durumuyla kalır ve geçmişi saklanır.

## Maliyetin tamamını ilk yılda gidere yazma

Bazı vergi kuralları, bir varlığın maliyetinin tamamını satın aldığınız yılda indirmenize izin verir. Yine de varlığı oluşturun ve satın almayı yukarıdaki gibi kaydedin. Ardından maliyetin tamamı için bir amortisman girişi yapın. Varlık, sıfır defter değeriyle defterinizde kalır; istediğiniz de budur: varlık hâlâ sizindir ve onu ileride satarsanız satış fiyatı kazançtır.

Bu tür kurallar varlığın belirli sayıda yıl boyunca kullanımda kalmasını gerektiriyorsa bunu duran varlıklardaki [özel alanlarla](/customize/custom-fields/) izleyin; örneğin kullanıma alındığı tarih, uygulanan yöntem ve sürenin bittiği tarih. Sütun olarak gösterildiklerinde `Fixed Assets` sekmesini, herhangi bir şeyi elden çıkarmadan önce bakabileceğiniz bir deftere dönüştürürler.

## Düşük değerli kalemler

Çoğu işletme, yıllarca dayansa bile altında kalan bir alımın doğrudan gider sayıldığı bir eşik belirler: bir zımba, bir sandalye. Bu eşiği vergi kurallarınız sizin yerinize belirlemiş olabilir.
