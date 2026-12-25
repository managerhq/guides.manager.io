---
title: "Listeler ve toplu işlem araçları"
description: "Sütunları seçin, yeni kayıtlar için varsayılanları belirleyin, elektronik tabloya aktarın ve birçok kaydı bir kerede oluşturun, değiştirin veya silin."
sourceHash: "38eaa623057d"
---
Her listenin sağ alt köşesindeki dört küçük düğme çok iş görür: `Edit columns`, `Form Defaults`, `Batch Operations` ve `Copy to clipboard`.

## Sütunları düzenle

Her liste, başlangıçta gösterdiğinden çok daha fazla sütun gösterebilir.

1. `Edit columns` düğmesine tıklayın.
2. Gösterilecek sütunları işaretleyin. Sıralarını değiştirmek için sürükleyin.
3. `Update` düğmesine tıklayın.

Özel alanlar sütun olarak sunulur. Her kaydın en son ne zaman değiştirildiğini gösteren `Timestamp` sütunu da öyle.

Seçim o sekme için kaydedilir.

## Arama

`Search` kutusu, yazdığınız metni içermeyen satırları gizler. Gösterilen her sütunun metninde arar: adlar, referanslar, açıklamalar, tutarlar. Listenin altındaki bir satır, kaç satırın gizlendiğini bildirir ve aramayı temizlemek için bir bağlantı içerir.

Eşleştirme şöyle çalışır:

- Sonucu daraltmak için birkaç kelime yazın. Bir satır, sırası fark etmeksizin bunların hepsini içermelidir: “bob ware” de “ware bob” da “Bob's Hardware” kaydını bulur.
- Kelimelerin parçaları da eşleşir; büyük ve küçük harf fark etmez.
- Sayılar ve tarihler metin olarak eşleştirilir. “55” hem 55 numaralı faturayı hem de 1,550.00 tutarındaki bir bakiyeyi bulur.
- Tırnak işaretlerinin özel bir anlamı yoktur. Onları yazmayın.
- Yalnızca bulunduğunuz sayfada değil, listenin tamamında arama yapılır.
- Yalnızca gösterilen sütunlarda arama yapılır. Başka bir şeye göre aramak için önce `Edit columns` ile o sütunu ekleyin.
- Alttaki sütun toplamları, bulunan satırların toplamına dönüşür.

::: example
Bir müşteri 2015'in başında satın aldığı bir şeyi soruyor. `Sales Invoices` sekmesinde, yalnızca o faturaları görmek için müşterinin adını ve “2015” ifadesini birlikte arayın.
:::

## Sıralama

Listeyi bir sütuna göre sıralamak için o sütunun başlığına tıklayın. Sırayı tersine çevirmek için yeniden tıklayın.

Sıralama ve arama birlikte çalışır: önce sıralayıp sonra arayın ya da tersini yapın, ikisi de geçerli kalır. `Copy to clipboard` düğmesi ve toplu işlemler, listeyi sizin daralttığınız hâliyle kullanır.

## Kayıtlar arasında gezinme

Bir listeden bir kaydı `View` ile açtığınızda, görüntüleme ekranının sağ üst köşesindeki oklar listeye geri dönmeden sizi o listenin ilk, önceki, sonraki ve son kaydına götürür. Okların arasında nerede olduğunuzu görürsünüz, örneğin 5 / 51.

Oklar, arama ve sıralama düzeniniz dahil, listeyi bıraktığınız hâliyle izler. `Sales Invoices` sekmesinde bir müşteriyi arayın, ilk faturayı açın ve yalnızca o müşterinin faturaları arasında gezinin.

Daha hassas filtreler için [gelişmiş sorgu](/reports/custom-reports/) kullanın.

## Varsayılan Formu

`Form Defaults` düğmesi, o sekmedeki yeni bir kaydın neyle başlayacağını belirler. Düğmeye tıklayın, formu yeni bir kaydın görünmesi gerektiği şekilde doldurun ve `Update` düğmesine tıklayın. `Reset` düğmesi varsayılanları temizler.

En yararlı varsayılanlar:

| Sekme | Varsayılan |
|---|---|
| `Sales Invoices` | `Automatic reference` işaretli; her zamanki `Due date` koşullarınız; ödeme bilgilerini içeren bir altbilgi; sevk irsaliyesi kullanmıyorsanız `Also acts as delivery note` |
| `Purchase Invoices` | Mal makbuzu kullanmıyorsanız `Also acts as goods receipt` |
| `Sales Quotes` | `Automatic reference`; gün olarak `Valid for` |
| `Receipts`, `Payments` | Ana banka hesabınız |
| Herhangi bir belge | Bir `Custom theme`; özel alanlar için değerler |

Varsayılanlar yalnızca yeni kayıtları etkiler. Mevcut kayıtları değiştirmek için `Batch Update` işlemini kullanın.

Bilinmesi gerekenler:

- `Form Defaults` düğmesi belgelerin yanı sıra kayıt listelerinde de bulunur: `Customers`, `Suppliers`, `Inventory Items` vb.
- Bir tarih varsayılan olamaz. Yeni kayıtlar bugünün tarihiyle başlar.
- `Clone` ve `Copy to` işlemleri özgün belgenin içeriğini aktarır; bu içerik varsayılanların yerini alır.

### Referans numaraları

Belgedeki `Reference` alanına her türlü metin girilebilir: kendi numaranız, bir çek numarası, satıcının fatura numarası. Bunun yerine `Automatic reference` kutusunu işaretlerseniz, `Create` düğmesine tıkladığınızda numarayı Manager doldurur.

Otomatik numara, o belge türünde daha önce kullanılmış en yüksek numaranın bir fazlasıdır. En yüksek numarayı bulmak için Manager her mevcut referanstaki yalnızca rakamlara bakar; harfleri ve noktalama işaretlerini yok sayar.

::: warning Ön ekler ve otomatik numaralar birbiriyle uyuşmaz
Son faturanız “INV2018-45” olarak yazılmışsa Manager bunu 201845 olarak okur ve sonraki otomatik numara 201846 olur. Otomatik numaralandırdığınız her belge türünde yalın sayılar kullanın.
:::

Her belge türünün kendi numara dizisi vardır. Satış faturalarını otomatik numaralandırırken satın alma faturalarına satıcıların kendi numaralarını yazmaya devam edebilirsiniz.

Bir diziyi belirli bir numaradan başlatmak için o numarayı ilk belgeye yazın ve ikinci belgeden itibaren `Automatic reference` kutusunu işaretleyin.

## Panoya kopyala

`Copy to clipboard` düğmesi listeyi, sütunlarınız, aramanız ve sıralamanızla birlikte gösterildiği hâliyle kopyalar; böylece bir elektronik tabloya yapıştırabilirsiniz. Manager'dan dışa aktarma bu şekilde yapılır. Her listede ve her raporda çalışır.

## Toplu İşlemler

`Batch Operations` açılır listesi şunları sunar:

| İşlem | Ne yapar |
|---|---|
| `Batch Create` | Elektronik tablo satırlarından birçok kayıt oluşturur |
| `Batch Update` | Elektronik tablo satırlarından birçok mevcut kaydı değiştirir |
| `Batch Recode` | Birçok kayıtta bir alanı aynı değere getirir. Tahsilat ve ödeme satırlarını başka bir hesaba taşımak için [Tahsilatlar ve ödemeler](/banking/receipts-and-payments/) kılavuzundaki `Find & recode` işlemine bakın |
| `Batch Delete` | İşaretlediğiniz kayıtları siler |
| `Batch View` | Yazdırmak üzere birçok belgeyi tek sayfada gösterir |

::: warning Önce yedek alın
Toplu işlemler bir kerede çok şeyi değiştirir ve hepsini tek adımda geri almanın bir yolu yoktur. Büyük bir toplu işlemden önce [yedek](/admin/backup/) alın.
:::

### Alım Grubu Oluştur

Müşterileri, satıcıları, envanter ürünlerini, açılış faturalarını veya elektronik tabloda bulunan başka her şeyi içe aktarmak için kullanın.

1. Sekmede `Batch Operations` → `Batch Create` seçeneğini seçin.
2. `Copy to clipboard` düğmesine tıklayın. Bu, Manager'ın beklediği **sütun başlıklarını** kopyalar.
3. Bir elektronik tabloya yapıştırın. Her alan için bir başlık elde edersiniz.
4. Her kayıt için bir satır doldurun. İhtiyacınız olmayan sütunları boş bırakın.
5. Başlıkları ve satırlarınızı seçin, kopyalayın ve Manager'daki kutuya yapıştırın.
6. `Next` düğmesine tıklayın. Manager ne anladığını gösterir.
7. Kontrol edin, ardından `Batch Create` düğmesine tıklayın.

İpuçları:

- Bir sütun, faturadaki müşteri gibi başka bir kayda başvuruyorsa o kaydın **adını veya kodunu** yazabilirsiniz.
- Bir sütunun ne beklediğinden emin değil misiniz? Her şeyi doldurarak elle bir kayıt oluşturun, sonra `Batch Update` işlemini açıp o kaydı dışarı kopyalayın. O satır sizin örneğinizdir.
- Başlık satırını Manager'ın verdiği hâliyle aynen koruyun.
- Önce üç satırla deneyin.
- Tarihler ve sayılar `Settings` → `Date & Number Format` altında ayarlanan biçimde olmalıdır.

### Alım Grubu Güncelle

Aynı gidiş dönüş, bu kez mevcut verilerden başlayarak.

1. `Batch Update` seçeneğini seçin. Yalnızca bazı kayıtları istiyorsanız önce listeyi `Search` kutusuyla veya gelişmiş bir sorguyla daraltın.
2. `Copy to clipboard` düğmesi, her kaydı tanımlayan bir anahtar sütunu dahil, kayıtları tüm alanlarıyla kopyalar.
3. Bir elektronik tabloya yapıştırın ve gerekenleri değiştirin. **Anahtar sütununu değiştirmeyin veya silmeyin** ve değiştirmediğiniz sütunlar dahil diğer tüm sütunları koruyun. Değiştirmek istemediğiniz satırları silebilirsiniz.
4. Her şeyi geri kopyalayın, `Next`, gözden geçirin, `Batch Update`.

Tipik kullanımlar: tüm ürünler için yeni satış fiyatları; birçok müşteri için bir kontrol hesabı; geçmişteki her faturada `Also acts as delivery note` kutusunu işaretlemek.

`Batch Update` işlemi kayıt ekleyemez, çünkü yeni bir satırın anahtarı yoktur. Bunlar için `Batch Create` işlemini kullanın.

### Toplu Yeniden Kodlama

Seçtiğiniz her kayıtta bir alanı tek bir değere getirir. Tipik kullanım: iki hesabı birleştirirken işlemleri bir hesaptan diğerine taşımak.

### Alım Grubu Sil

Kayıtları işaretleyin ve onaylayın. [Kapanış tarihi](/accountants/lock-date/) ile korunan kayıtlar ve başka kayıtların bağlı olduğu kayıtlar silinemez.

Tipik kullanımlar: iki kez veya yanlış hesaba içe aktarılmış bir banka ekstresini kaldırmak ve örnek kayıtları temizlemek. Yalnızca silmek istediğiniz satırların listelenmesi için önce `Search` kutusunu kullanın.

### Toplu Görünüm

Seçilen belgeleri tek bir sayfada art arda gösterir. Hepsini yazdırmak için sayfayı yazdırın: bir ayın faturaları, bir bordro döneminin maaş bordroları, günün sevk irsaliyeleri. Tamamını tek bir PDF olarak almak için yazdırın ve bilgisayarınızın “PDF olarak kaydet” yazıcısını seçin.

::: example
Bir müşteri ödeme yapmayı bıraktı. `Sales Invoices` sekmesinde müşterinin adını arayın, `Batch View` seçeneğini seçin, vadesi geçmiş faturaları işaretleyin ve hatırlatmanızla birlikte göndermek üzere bir takım kopya yazdırın.
:::

## Klon ve Şuraya kopyala

Bir belgenin görüntüleme ekranında:

- `Clone` düğmesi, aynı içerikle aynı türde yeni bir belge başlatır.
- `Copy to` düğmesi, o belgeden başka türde bir belge başlatır: tekliften siparişe, siparişten faturaya, faturadan alacak dekontuna, faturadan tahsilata, herhangi bir belgeden tekrarlanan işleme.

Siz `Create` düğmesine tıklayana kadar ikisi de hiçbir şey kaydetmez; yani önce yeni belgeyi değiştirebilirsiniz.

Klon, referans dışında her şeyi kopyalar. Referans boş başlar ya da form varsayılanınız buysa `Automatic reference` olarak başlar; dolayısıyla bir klon asla özgün belgenin numarasını yinelemez. Kaydetmeden önce tarihi kontrol edin.

`Copy to` yalnızca sekmesi açık olan belge türlerini listeler. Ürünler bir satış belgesinden bir satın alma belgesine veya tersine kopyalandığında, yeni belgedeki fiyatları ve hesapları kontrol edin.

Raporlarda da `Clone` düğmesi vardır. Raporun rakamlarını değil, ayarlarını kopyalar: geçen dönemin raporunu klonlayın ve tarihleri değiştirin.

## Sayı alanlarında aritmetik

Formlardaki `Qty`, `Unit price` ve `Amount` gibi sayı alanları, sayı yerine bir hesaplama kabul eder. `3*12.5`, `1200/12` veya `(40+25)*2` yazın; Manager sonucu kullanır. `+`, `-`, `*`, `/` ve parantez kullanın; eşittir işareti kullanmayın.

Formdaki toplamlar siz yazdıkça güncellenir. Hesaplama tamamlanmamışsa veya geçerli değilse, siz düzeltene kadar alan hatalı olarak işaretlenir. Yalnızca sonuç kaydedilir: kaydı daha sonra düzenlediğinizde hesaplamayı değil, sayıyı görürsünüz.

## Ek dosyalar

Bir belgenin ve müşteri, satıcı, envanter ürünü gibi kayıtların görüntüleme ekranında dosya ekleyebilirsiniz: taranmış bir fatura, imzalı bir sözleşme, bir makbuzun fotoğrafı.

- Dosya eklemek için görüntüleme ekranının altındaki `New Attachment` düğmesine tıklayıp dosyayı seçin veya dosyayı o alana sürükleyin.
- Bir ek dosyayı açmak için adına tıklayın. Dosyayı kayıttan kaldırmak, bilgisayarınızdaki özgün dosyaya dokunmaz.
- İşletmenin sağ üst köşesindeki `Attachments` bağlantısı, eklenmiş her dosyayı ait olduğu kayıtla birlikte listeler. Bir dosyayı yeniden adlandırmak için oradaki `Edit` düğmesini kullanın.
- Bir belgeyi [e-postayla](/customize/email/) gönderirken ek dosyalarını da birlikte gönderebilirsiniz.

Ek dosyalar, işletme verilerinizin geri kalanından ayrı saklanır. [Yedek](/admin/backup/) alırken `Attachments` kutusunu işaretleyin; yoksa yedeğe dahil edilmezler.

## Klasörler

Bazı dosyalar herhangi bir tek işleme ait değildir: yılın vergi beyannamesi, bir kira sözleşmesi, bir sigorta poliçesi. Klasör, bunları ekleyebileceğiniz bir yerdir.

`Customize` ile `Folders` sekmesini açın, `New Folder` düğmesine tıklayın ve klasöre “2025 vergi belgeleri” gibi bir `Description` verin. Ardından klasörü `View` ile açın ve diğer kayıtlarda olduğu gibi dosya ekleyin.

Klasörün hesaplarınız üzerinde hiçbir etkisi yoktur. Her klasör hakkında daha fazla bilgi kaydetmek için klasörlere yerleştirilmiş bir [özel alan](/customize/custom-fields/) ekleyin ve onu sütun olarak gösterin.
