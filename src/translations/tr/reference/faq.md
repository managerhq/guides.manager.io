---
title: "Sık sorulan sorular ve sorunlar"
navTitle: "Sık sorulan sorular"
description: "En çok sorulan sorulara kısa yanıtlar; her birinde ayrıntılı kılavuzun bağlantısı var."
sourceHash: "2faf14128f93"
---
## Başlarken

**Masaüstü sürümü gerçekten ücretsiz mi?** Evet. Tüm özellikleri içerir; süre sınırı ve kayıt zorunluluğu yoktur. Bkz. [Manager nedir?](/start/what-is-manager/).

**Verilerim nerede?** Her işletme için ayrı bir dosyada, Belgeler klasörünüzdeki `Manager.io` klasöründe. Bkz. [İşletmeyi taşıma](/admin/moving-data/).

**Kaydet düğmesi nerede?** İşletme için böyle bir düğme yok. Her form, `Create` veya `Update` düğmesine tıkladığınızda kaydedilir.

**Yalnızca dört sekme görüyorum.** Sekmelerin altındaki `Customize` bağlantısına tıklayın ve ihtiyacınız olanları işaretleyin. Bkz. [Sekmelerinizi seçin](/start/tabs/).

**Bir kılavuzda sözü edilen alanı bulamıyorum.** Alanlar kullanılabilecekleri zaman görünür. `Tax Code` alanı için bir vergi kodunun var olması gerekir; `Currency` için bir yabancı para birimi, `Division` için bir bölüm, `Control account` için özel bir kontrol hesabı gerekir. Diğerleri formdaki bir onay kutusunun ardındadır.

**Masaüstü sürümünü iki kişi aynı anda kullanabilir mi?** Hayır. Sunucu veya bulut sürümünü kullanın. Bkz. [Kullanıcılar ve izinler](/admin/users-and-permissions/).

## Özet sekmesi

**Geçici Hesap adında bir hesap var.** Bir şey eksik kalmış. Bakiyeye tıklayın ve her işlemi düzeltin. Bkz. [Geçici Hesap](/accountants/suspense/).

**Kâr olması gerekenden çok yüksek görünüyor.** Sırasıyla şunları kontrol edin: Özet dönemi bir yıldan uzun bir süreyi kapsıyor ([Özet sekmesi](/reports/summary/)); krediler veya işletme sahibinin koyduğu para gelir olarak kaydedilmiş ([Ne gelir ne gider](/concepts/not-income-not-expense/)); müşteri ödemeleri faturanın yanı sıra bir de satış olarak kaydedilmiş ([Tahsilat yapma](/sales/getting-paid/)); birim maliyeti olmayan envanter ürünleri var ([Stok maliyetlendirme](/inventory/costing/)).

**Kâr olması gerekenden çok düşük görünüyor.** Ekipman veya stok gider olarak kaydedilmiş; satıcıya yapılan ödemeler satın alma faturasının yanı sıra bir de gider olarak kaydedilmiş; ücret ödemeleri maaş bordrosunun yanı sıra bir de gider olarak kaydedilmiş.

**Banka bakiyem doğru ama kâr, bankadaki paramla aynı değil.** Bunlar farklı şeylerdir. Bkz. [Kâr nakit değildir](/concepts/profit-vs-cash/).

**Yeni bir mali yıla nasıl başlarım?** `Summary` sekmesindeki `From` tarihini değiştirin. Başka bir şey gerekmez. Bkz. [Yıl sonu](/accountants/year-end/).

**Dağıtılmamış Karlar her gün değişiyor.** Bugüne kadarki kârı da içerir. Manager böyle çalışır. Bkz. [Yıl sonu](/accountants/year-end/).

**Hesaplar Arası Transferler hesabında bakiye var.** Bir transferin bir tarafı eksik. Bkz. [Hesaplar arası transferler](/banking/transfers/).

## Banka

**Manager'daki bakiye bankamdakiyle uyuşmuyor.** Hesap ekstresiyle `Actual balance` değerini değil, `Cleared balance` değerini karşılaştırın, ardından mutabakat yapın. Bkz. [Banka mutabakatı](/banking/reconciliation/).

**Bir ekstreyi iki kez içe aktardım.** Tarihi ve tutarı, bankadan geçmiş mevcut işlemlerle aynı olan satırlar atlanır; bu yüzden genellikle hiçbir şey çift kaydedilmez. Bkz. [Banka ekstrelerini içe aktarma](/banking/import-bank-statements/).

**Kredi kartını nasıl kaydederim?** Bir yükümlülük kontrol hesabına bağlı bir banka hesabı olarak. Bkz. [Banka ve nakit hesapları](/banking/bank-accounts/).

**Krediyi nasıl kaydederim?** Alınan para gelire değil, bir yükümlülük hesabına gider. Bkz. [Özel hesaplar](/assets/special-accounts/).

## Satışlar ve satın almalar

**Ödemeyi kaydettiğim hâlde fatura hâlâ ödenmemiş görünüyor.** Tahsilat büyük olasılıkla bir gelir hesabına kaydedilmiş. `Accounts receivable` → müşteri seçilerek kaydedilmeliydi. Bkz. [Tahsilat yapma](/sales/getting-paid/).

**Bir müşteri peşin ödedi.** Tahsilatı `Accounts receivable` → müşteri seçerek kaydedin. Tutar, müşterinin bir sonraki faturasına uygulanır. Bkz. [Tahsilat yapma](/sales/getting-paid/).

**Müşteriye nasıl para iadesi yaparım?** Faturalı bir satış için: bir alacak dekontu, ardından `Accounts receivable` hesabına bir ödeme. Tahsilat olarak kaydedilmiş peşin bir satış için: negatif bir tahsilat. Bkz. [Alacak dekontları ve para iadeleri](/sales/credit-notes/).

**Fatura numaralarının otomatik verilmesini nasıl sağlarım?** `Automatic reference` kutusunu işaretleyin ve her zaman açık olması için bunu `Form Defaults` altında ayarlayın. Bkz. [Satış faturaları](/sales/sales-invoices/).

**Otomatik fatura numarası birden çok büyük bir sayıya sıçradı.** Daha önceki bir faturanın referansında harf veya noktalama işareti var, örneğin “INV2018-45”. Manager yalnızca rakamları okur, dolayısıyla bunu 201845 olarak sayar. O referansı yalın bir sayıyla değiştirin. Bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).

**Banka bilgilerimi faturalara nasıl eklerim?** Bir altbilgiyle. Bkz. [Temalar ve altbilgiler](/customize/themes-and-footers/).

**E-postayla gönderdiğim faturayla birlikte başka dosyalar gönderebilir miyim?** Evet. Önce dosyaları faturaya ekleyin, sonra e-posta ekranında işaretleyin. Bkz. [E-posta](/customize/email/).

**Müşterinin e-postamı açıp açmadığını görebilir miyim?** Hayır. `Emails` ekranı neyin, kime ve ne zaman gönderildiğini gösterir.

**E-posta şablonuna müşterinin adını koyabilir miyim?** Hayır. Tek yer tutucu, belgenin numarası olan `{{reference}}` ifadesidir. Bkz. [E-posta](/customize/email/).

**Şüpheli bir alacağı nasıl silerim?** Bkz. [Yevmiye kayıtları](/accountants/journal-entries/).

**İndirimi nasıl kaydederim?** Faturada indirim sütununu açın. Fatura kesildikten sonra ise bir alacak dekontu düzenleyin.

## Stok

**Eldeki Miktar hiç değişmiyor.** Satış faturalarında `Also acts as delivery note`, satın alma faturalarında `Also acts as goods receipt` kutusunu işaretleyin ya da sevk irsaliyeleri ve mal makbuzları kullanın. Bkz. [Manager'ın izlediği miktarlar](/inventory/quantities/).

**Satışların maliyeti sıfır.** `Inventory Cost Correction` işlemini çalıştırın. Bkz. [Stok maliyetlendirme](/inventory/costing/).

**Negatif Stok Kapatma İşlemi hesabında bakiye var.** Bkz. [Stok sorunları](/inventory/troubleshooting/).

**Eldeki Miktar ile Alınmış Miktar arasındaki fark nedir?** Eldeki miktar, fiilen yanınızda olandır. Alınmış miktar, size ait olandır. Bkz. [Manager'ın izlediği miktarlar](/inventory/quantities/).

## Vergi

**Fiyatlarıma vergi zaten dahil olduğu hâlde üstüne vergi ekleniyor.** Faturada `Amounts are tax inclusive` kutusunu işaretleyin. Bkz. [İşlemlerde vergi](/tax/tax-on-transactions/).

**Vergi borcumu ödediğimi nasıl kaydederim?** `Tax payable` hesabına, vergi kodu olmadan bir ödeme olarak. Bkz. [Vergi raporları](/tax/tax-reports/).

**Vergi oranı değişti.** Yeni bir vergi kodu oluşturun. Eskisini düzenlemeyin. Bkz. [Vergi kodları](/tax/tax-codes/).

**Bir giderin bir kısmı özel harcama.** Gideri iki satıra bölün: işletmeye ait pay vergi koduyla, özel pay vergi kodu olmadan ve işletme sahibine kaydedilerek. Bkz. [İşlemlerde vergi](/tax/tax-on-transactions/).

**Yurt dışından alım yapıyorum ve vergiyi kendim beyan etmem gerekiyor.** `Reverse charged` kutusu işaretli bir vergi kodu kullanın. Bkz. [Vergi kodları](/tax/tax-codes/).

**Bir müşteri vergi kestiği için eksik ödedi.** Stopajı tahsilatta değil, satış faturasında kaydedin. Bkz. [Stopaj vergisi](/tax/withholding-tax/).

## Bordro

**Personele Borçlar Hesabı sürekli büyüyor.** Ücret ödemeleri büyük olasılıkla bir gider hesabına gidiyor. `Employee clearing account` → personel seçilerek kaydedilmeleri gerekir. Bkz. [Maaş bordroları](/payroll/payslips/).

**Manager bordro vergilerini hesaplar mı?** Hayır. Tutarları siz girersiniz. Bkz. [Maaş bordroları](/payroll/payslips/).

## Para birimi

**Yabancı para cinsinden bir bakiye çok büyük bir kazanç veya zarar gösteriyor.** Bir döviz kuru eksik ya da ters girilmiş. Bkz. [Kur farkı kazançları ve zararları](/currencies/gains-and-losses/).

**Başka bir para biriminde nasıl fatura keserim?** Müşterinin `Currency` alanını ayarlayın. Bkz. [Para birimlerini ayarlama](/currencies/setup/).

## Veriler

**Nasıl yedek alırım?** İşletmenin sağ üst köşesindeki `Backup` düğmesiyle. Bkz. [Yedekleme ve geri yükleme](/admin/backup/).

**Bir şeyi yanlışlıkla sildim.** `History` ekranına bakın. Bkz. [Geçmiş ve güncellemeler](/admin/history-and-updates/).

**Defterlerimi muhasebecime nasıl gönderirim?** Bir yedek dosyasıyla ya da muhasebecinizi kullanıcı olarak ekleyerek. Bkz. [İşletmeyi taşıma](/admin/moving-data/).

**Bir elektronik tablodan veri aktarabilir miyim?** Evet, `Batch Create` ile. Bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).

**Elektronik tabloya dışa aktarabilir miyim?** Evet: herhangi bir listede veya raporda `Copy to clipboard` ile.

**Tutar alanına bir hesaplama yazabilir miyim?** Evet. `1200/12` veya `(40+25)*2` yazın, Manager sonucu kullanır. Bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).

**Arama hiçbir şey bulmuyor, ama kaydın orada olduğunu biliyorum.** Arama yalnızca gösterilen sütunlara bakar. Sütunu `Edit columns` ile ekleyin. Bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).


**Manager daha yeni bir versiyonun gerektiğini söylüyor.** Dosya daha yeni bir versiyonla kaydedilmiş. Güncelleyin. Bkz. [Geçmiş ve güncellemeler](/admin/history-and-updates/).

## Hâlâ çözemediniz mi?

Sayfanın üstündeki kutuyla bu kılavuzlarda arama yapın ya da [forumda](https://forum.manager.io) sorun.
