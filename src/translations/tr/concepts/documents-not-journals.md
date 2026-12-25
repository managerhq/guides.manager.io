---
title: "Manager defterlerinizi sizin yerinize nasıl tutar"
navTitle: "Manager defterleri nasıl tutar"
description: "Olanı bir tahsilat, ödeme veya fatura olarak kaydedersiniz. Manager bunu çift taraflı kayda dönüştürür. İkisinin birbirine nasıl bağlandığı burada anlatılır."
sourceHash: "1e9c951303ec"
---
Eski muhasebe sistemleri ve ders kitaplarının çoğu yevmiye defterinden başlar: bir kayıt yazar, sonra onu büyük deftere işlersiniz. Manager tam tersi yönde çalışır. Bir işletmenin zaten elinde bulunan belge türünü kullanarak **ne olduğunu** kaydedersiniz, kaydı ise Manager türetir.

## Siz belgeleri kaydedersiniz

| Ne oldu | Manager'a ne girersiniz | Sekme |
|---|---|---|
| Bir banka veya nakit hesabına para geldi | Bir tahsilat | `Receipts` |
| Bir banka veya nakit hesabından para çıktı | Bir ödeme | `Payments` |
| Kendi hesaplarınız arasında para aktardınız | Bir hesaplar arası transfer | `Inter Account Transfers` |
| Daha sonra ödeyecek bir müşteriye fatura kestiniz | Bir satış faturası | `Sales Invoices` |
| Bir satıcı size fatura kesti ve daha sonra ödeyeceksiniz | Bir satın alma faturası | `Purchase Invoices` |
| Bir müşteriye para iadesi yaptınız veya borcunu azalttınız | Bir alacak dekontu | `Credit Notes` |
| Bir satıcı borcunuzu azalttı | Bir borç dekontu | `Debit Notes` |
| Biri bir işletme giderini kendi cebinden ödedi | Bir gider talebi | `Expense Claims` |
| Bir personelin ücretini hesapladınız | Bir maaş bordrosu | `Payslips` |
| Başka hiçbir yere uymayan her şey | Bir yevmiye kaydı | `Journal Entries` |

Her sekme yalnızca ihtiyaç duyduğunuzda açılır. Peşin satış yapan ve stoku olmayan bir işletme `Bank and Cash Accounts`, `Receipts` ve `Payments` sekmelerini kullanıp başka hiçbir şey kullanmayabilir. Bkz. [Sekmelerinizi seçin](/start/tabs/).

## Kayıtları Manager oluşturur

Her belgenin sabit bir kalıbı vardır. Her biri vergisiz 100 tutarında olan birkaç örnek:

**Banka hesabından yapılan bir kira ödemesi**

| Hesap | Borç | Alacak |
|---|--:|--:|
| Kira | 100.00 | |
| Nakit & Nakit Benzerleri | | 100.00 |

**Danışmanlık için bir satış faturası**

| Hesap | Borç | Alacak |
|---|--:|--:|
| Alacaklar hesabı | 100.00 | |
| Danışmanlık gelirleri | | 100.00 |

**O müşteriden, faturayı ödeyen bir tahsilat**

| Hesap | Borç | Alacak |
|---|--:|--:|
| Nakit & Nakit Benzerleri | 100.00 | |
| Alacaklar hesabı | | 100.00 |

Belgelerde yalnızca “hangi banka hesabı”, “hangi müşteri” ve “hangi gelir veya gider hesabı” sorularını yanıtladınız. Karşı taraf belgenin türünden belliydi.

Listenin tamamı [Her işlem hangi kayıtları oluşturur](/reference/postings/) kılavuzundadır.

## Büyük defter her zaman günceldir

Manager büyük defter kayıtlarını saklamaz. Bir rakam gösterdiği her seferde bunları belgelerinizden yeniden hesaplar. Bundan üç yararlı sonuç çıkar:

- **“Deftere işleme” adımı yoktur.** Bir belge, kaydettiğiniz anda raporları etkiler.
- **Düzenlemek her şeyi düzeltir.** Eski bir faturadaki tutarı, tarihi veya hesabı değiştirirseniz bütün raporlar değişikliği yansıtır. Ters kayıt atıp yeniden girecek bir şey yoktur.
- **Silmek gerçekten kaldırır.** Silinen bir belge hesaplarda hiçbir iz bırakmaz.

Manager'da bir [kapanış tarihi](/accountants/lock-date/) bulunmasının nedeni de bu serbestliktir: bir dönem kesinleştiğinde, kimse yanlışlıkla değiştirmesin diye onu kilitlersiniz.

## Herhangi bir sayının arkasındaki kayıtları görün

`Summary` sekmesinde her bakiye bir bağlantıdır. `Accounts receivable` yanındaki rakama tıkladığınızda Manager parayı kimin borçlu olduğunu gösterir. Bir müşterinin bakiyesine tıkladığınızda onu oluşturan faturaları ve tahsilatları listeler. Bir gider hesabının yanındaki rakama tıkladığınızda o hesaptaki bütün işlemleri `Debit` ve `Credit` sütunlarıyla görürsünüz.

Bir sayı yanlış göründüğünde nedenini bulmanın yolu budur: ona tıklayın ve belgeye ulaşana kadar tıklamayı sürdürün.

## Hiçbir zaman oluşturmanız gerekmeyen hesaplar

Bazı hesaplar, bir özelliği kullanmaya başladığınızda kendiliğinden ortaya çıkar:

| Şunu eklediğinizde | Manager şu hesabı ekler |
|---|---|
| Bir banka veya nakit hesabı | `Cash & cash equivalents` |
| Bir müşteri | `Accounts receivable` |
| Bir satıcı | `Accounts payable` |
| Bir envanter ürünü | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Bir personel | `Employee clearing account` |
| Bir duran varlık | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Bir vergi kodu | `Tax payable` |

Bunların her biri, bilançoda birçok küçük bakiyeyi toplayan tek bir satırdır. `Accounts receivable`, bütün müşterilerin borçlu olduğu toplam tutardır; her müşterinin tutarı `Customers` sekmesindedir. Muhasebeciler bunlara **kontrol hesapları** der. Adlarını değiştirebilir ve onları bölebilirsiniz, ama özellik kullanımda olduğu sürece silemezsiniz. Ayrıntılar [Kontrol hesapları](/accountants/control-accounts/) kılavuzundadır.

Gelir ve gider hesaplarını tasarlamak ise size kalmıştır. Bkz. [Hesap planı](/accountants/chart-of-accounts/).

## Manager bir şeyi nereye koyacağını bilmediğinde

Bir satırı hesap seçmeden kaydederseniz tutar `Suspense` adlı bir hesaba gider. Bu hesap `Summary` sekmesinde yalnızca içinde bir şey olduğunda görünür. Onu bir yapılacaklar listesi sayın: bakiyeye tıklayın, her işlemi açın ve doğru hesabı seçin. Tamamlanmış bir defter takımında `Suspense` bakiyesi bulunmaz. Bkz. [Geçici Hesap](/accountants/suspense/).
