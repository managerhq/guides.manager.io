---
title: "Programı tanıyın"
description: "Ekranın bölümleri ve her sekmede aynı şekilde çalışan düğmeler."
sourceHash: "026399421cb0"
---
Manager her ekranda aynı görünür. Bir sekmenin nasıl çalıştığını öğrendiğinizde hepsini öğrenmiş olursunuz.

## Şirketler ekranı

Bu ilk ekrandır. İşletmelerinizi listeler. Birini açmak için adına tıklayın.

Üst kısımda:

| Öğe | Ne işe yarar |
|---|---|
| `Businesses` | İşletme listesine geri döner |
| `Users` | Oturum açabilen kişiler (sunucu ve bulut sürümleri) |
| `Extensions` | Ülkeye özgü vergi kurulumlarını da içeren eklentiler |
| `Support` | Yardım alabileceğiniz yer |

Üst çubukta ayrıca bir dil seçici ve bir koyu mod düğmesi bulunur. Sunucu ve bulut sürümlerinde adınız ve `Logout` da burada görünür.

## Bir işletmenin içinde

| Ekranın bölümü | İçinde ne var |
|---|---|
| Sol üst | İşletmenin adı ve `Rename` |
| Sağ üst | `Backup`, `History`, `Emails` ve, ek dosyalarınız olduktan sonra, `Attachments` |
| Sol taraf | Sekmeler. Bir sekmenin yanındaki sayı, içindeki kayıt sayısıdır |
| Sekmelerin altı | Sekmeleri açıp kapatan `Customize` |
| Sağ taraf | Üzerinde çalıştığınız sekme |
| Her ekranın altı | Çalıştırdığınız Manager versiyonu, gri renkte |

Üzerinde çalıştığınız sekmenin üstündeki satırda iki küçük simge durur:

| Simge | Ne yapar |
|---|---|
| Üç çizgi | Küçük ekranda daha fazla yer açmak için soldaki sekmeleri simgelere küçültür. Sekmenin adını görmek için imleci simgenin üzerine getirin. Adları geri getirmek için çizgilere yeniden tıklayın |
| Maske | Ekranınızı başka biri görebildiğinde, örneğin tezgâhtaki bir müşteri veya masanızdaki bir ziyaretçi, `Summary` sekmesindeki ve listelerdeki rakamları bulanıklaştırır. Bir şeritte şu yazar: `Obscure mode is on. Financial figures are concealed.` Yalnızca tek bir rakamı okumak için imleci onun üzerine getirin. Formlar, görünümler ve raporlar bulanıklaştırılmaz |

Her iki tercih de işletmede saklanmaz, tarayıcınız tarafından hatırlanır.

## Sekme bir listedir

`Customers` gibi bir sekmeye tıkladığınızda bir liste görürsünüz. Bütün listeler aynı şekilde çalışır.

| Denetim | Nerede | Ne yapar |
|---|---|---|
| `New Customer`, `New Receipt`, … | Sağ üstte, mavi | Kayıt eklemek için boş bir form açar |
| `Search` | Sağ üstte | Yazdığınızı içermeyen satırları gizler |
| `Edit` | Her satırın başında | Kaydı değiştirmek için formu açar |
| `View` | Her satırın başında | Yazdırılmaya veya e-postayla gönderilmeye hazır, bitmiş belgeyi gösterir |
| Sütun başlıkları | Listenin üstünde | Sıralamak için tıklayın |
| Mavi rakamlar | Listenin içinde | Nelerden oluştuklarını görmek için tıklayın |
| `Edit columns` | Sağ altta | Listenin hangi sütunları hangi sırayla göstereceğini seçin |
| `Form Defaults` | Sağ altta | Yeni kayıtların başlangıçta alacağı değerleri belirleyin |
| `Batch Operations` | Sağ altta | Birçok kaydı tek seferde oluşturun, değiştirin veya silin |
| `Copy to clipboard` | Sağ altta | Listeyi bir elektronik tabloya yapıştırabilmek için kopyalayın |

Son dördü [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/) kılavuzunda anlatılır.

## Form bir kayıt oluşturur veya değiştirir

Formlarda yukarıdan aşağıya alanlar, en altta da düğmeler bulunur.

| Düğme | Ne yapar |
|---|---|
| `Create` | Yeni bir kaydı kaydeder |
| `Create & add another` | Kaydı kaydeder ve bir sonraki için boş bir form açar |
| `Update` | Var olan bir kayıttaki değişiklikleri kaydeder |
| `Delete` | Kaydı siler. Manager önce `Are you sure?` diye sorar |

Formlar hakkında bilmeniz gerekenler:

- **Onay kutuları başka alanları ortaya çıkarır.** İsteğe bağlı özelliklerin çoğu bir onay kutusudur. Kutuyu işaretlediğinizde o özelliğin alanları görünür. Bir kılavuzda anlatılan bir alanı bulamıyorsanız o adı taşıyan bir onay kutusu arayın.
- **Alanlar yalnızca kullanılabildiklerinde görünür.** `Tax Code` alanı ancak bir vergi kodu oluşturduktan sonra görünür. `Currency` alanı ancak bir yabancı para birimi ekledikten sonra görünür. `Division` alanı ancak bir bölüm oluşturduktan sonra görünür.
- **Satırlar.** Fatura gibi belgelerde satırlar bulunur. Yeni bir satır için `Add line` düğmesine tıklayın.
- **Kullanımda olan bir şeyi silemezsiniz.** Faturaları olan bir müşteriyi silmeye çalışırsanız Manager bunu reddeder ve faturaları listeler.

## Görünüm bitmiş belgeyi gösterir

Belgeyi müşterinizin göreceği gibi görmek için satırdaki `View` düğmesine tıklayın. Üstteki düğmeler:

| Düğme | Ne yapar |
|---|---|
| `Edit` | Forma geri döner |
| `Clone` | Aynı türde ve aynı içerikte yeni bir belge başlatır |
| `Copy to` | Bu belgeden başka türde bir belge başlatır. Örneğin bir satış teklifi satış siparişine, o da satış faturasına dönüşür |
| `Print` | Belgeyi yazdırır |
| `PDF` | Belgeyi PDF dosyası olarak indirir |
| `Email` | Belgeyi PDF olarak e-postayla gönderir. [E-postayı](/customize/email/) ayarladıktan sonra görünür |

Manager belgeyi, girdiğiniz bilgiler kadar sade tutar. Hiçbir satırın kullanmadığı sütun belgeye konmaz: satırlarında `Qty` bulunmayan bir fatura, miktar ve birim fiyat sütunları olmadan yazdırılır.

Herhangi bir kayda, görünüm ekranından dosya ekleyebilirsiniz; örneğin bir satıcı faturasının taranmış görüntüsünü. Görünümün altındaki küçük `History` düğmesi, o kayıtta yapılan bütün değişiklikleri listeler. Bkz. [Geçmiş](/admin/history-and-updates/).

## Mavi sayılar bağlantıdır

Manager'daki hemen her toplam tıklanabilir. `Summary` sekmesinde bir bakiyeye tıklayarak onu oluşturan işlemleri görün. `Customers` sekmesinde bir müşterinin `Accounts receivable` rakamına tıklayarak faturalarını ve ödemelerini görün. Buna ayrıntıya inme denir ve “bu sayı nereden geliyor?” sorusunu yanıtlamanın en hızlı yoludur.

## Ayarlar

`Settings` sekmesi, alfabetik sırayla dizilmiş kutucuklardan oluşur. Zaten kullandıklarınız en üsttedir. Henüz kullanmadıklarınız bir çizginin altında, soluk renkte durur. Bazı kutucuklar ancak ait oldukları sekmeyi açtıktan sonra görünür: örneğin `Inventory Kits` için `Inventory Items` sekmesi gerekir. Listenin tamamı [Tüm ayarlar](/reference/settings/) kılavuzundadır.

## Yardım alma

- Bu sayfanın üstündeki kutuyla bu kılavuzlarda arama yapın.
- [Forumda](https://forum.manager.io) sorun.
