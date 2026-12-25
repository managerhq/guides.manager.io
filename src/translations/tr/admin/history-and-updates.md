---
title: "Geçmiş, güncellemeler ve bakım"
navTitle: "Geçmiş ve güncellemeler"
description: "Kimin neyi ne zaman değiştirdiğini görün, Manager'ı güncel tutun ve versiyon numaralarını anlayın."
sourceHash: "0a3f02673854"
---
## Geçmiş

Manager, bir işletmede yapılan her değişikliği kaydeder: oluşturulan, değiştirilen veya silinen her kaydı.

İşletmeyi açın ve sağ üstteki `History` düğmesine tıklayın. Bunun için işletmeye tam erişiminiz olmalıdır.

| Sütun | Ne gösterir |
|---|---|
| `Timestamp` | Ne zaman |
| `User` | Kim. Masaüstü sürümünde tek bir kullanıcı vardır |
| `Description` | Hangi kayıt |
| `Action` | Oluşturuldu, güncellendi veya silindi |

Kullanıcıya, kayıt türüne veya eyleme göre süzün. Kaydın önceki ve sonraki değerlerini görmek için satırdaki `View` düğmesine tıklayın; eski değerlerin üstü çizili gösterilir.

Yalnızca tek bir kaydın geçmişini görmek için kaydı `View` düğmesiyle açın ve ekranın altındaki küçük `History` düğmesine tıklayın. Böylece “bu fatura ne zaman oluşturuldu ve o günden beri kim değiştirdi?” sorusu, arama yapmadan yanıtlanır.

E-posta göndermek defterlerinizde bir değişiklik değildir, bu yüzden `History` listesinde yer almaz. Gönderilen e-postaların kendi listesi vardır: aşağıya bakın.

Kullanım alanları:

- **Bir şey değişti ve nedenini bilmiyorsunuz.** Kaydı `History` listesinde bulun; kimin değiştirdiğini ve daha önce ne olduğunu görün.
- **Bir şey silindi.** `History` listesi kaydın içeriğini gösterir, böylece onu yeniden girebilirsiniz.
- **Bir değişikliğin geri alınması gerekiyor.** Bir geçmiş sayfasının altındaki `Undo` düğmesi, orada gösterilen değişiklikleri önceki değerlerine döndürür. Tek bir eylem birkaç kaydı değiştirdiyse hepsi birlikte geri alınır. Geri alma işleminin kendisi geri alınamaz; bu yüzden önce sayfada listelenenleri okuyun.
- **Gözden geçirme.** Bir işletme sahibi veya muhasebeci, son baktığından bu yana nelerin girildiğine göz atabilir.

::: warning Geri almadan önce
- `Undo` düğmesi son değişiklikle sınırlı değildir. Listedeki herhangi bir kaydı, istediğiniz sırayla geri alabilirsiniz.
- Yalnızca kayıt hâlâ o değişikliğin bıraktığı durumdaysa çalışır. Kayıt o zamandan beri yeniden değiştirildiyse hiçbir şey olmaz: önce sonraki değişikliği geri alın veya kaydı elle düzenleyin.
- Geri aldığınız bir kayıt `History` listesinden kaybolur.
- Kayıtlar birbirine başvurur. Örneğin bir duran varlığın oluşturulmasını geri almak, o varlığın satın alındığı satın alma faturasını etkiler. Geri aldığınız kayda başka kayıtlar bağlıysa önce bir [yedek](/admin/backup/) alın.
:::

Geçmiş, işletme dosyasının bir parçasıdır; dolayısıyla yedeklerle birlikte taşınır.

## E-postalar ve ek dosyalar

`History` düğmesinin yanında:

- `Emails`, işletmeden gönderilen her e-postayı durumuyla birlikte listeler.
- `Attachments`, en az bir tane olduğunda, herhangi bir kayda eklenmiş her dosyayı listeler.

## Manager'ı güncelleme

Manager sürekli geliştirilir ve sık sık yeni versiyonlar çıkar. Hepsine ihtiyacınız yoktur. Bir versiyon istediğiniz bir şeyi içerdiğinde veya güncel kalmak için bir iki ayda bir güncelleyin.

### Versiyon numaraları

Versiyon numarası bir tarih ve bir derleme numarasından oluşur: `26.5.15.3605`, 15 Mayıs 2026'da yayımlanan versiyondur. Yayımlanan versiyonların listesi, her birinde nelerin değiştiğiyle birlikte [www.manager.io/releases](https://www.manager.io/releases/) adresindedir.

Kullandığınız versiyon her ekranın altında gri renkte gösterilir. Masaüstü sürümünde ayrıca `Help` → `About` altında da yer alır. Yardım isterken bu numarayı belirtin.

### Masaüstü sürümü

1. Her işletmenin bir [yedeğini](/admin/backup/) alın.
2. Güncel versiyonu [www.manager.io/download](https://www.manager.io/download/) adresinden indirin.
3. Eskisinin üzerine kurun. Önce hiçbir şeyi kaldırmayın. macOS'te yeni Manager'ı Uygulamalar klasörüne sürükleyin ve eski kopyanın yerini almasına izin verin.

Kurulum verilerinize dokunmaz. Her işletme, ilk açtığınızda otomatik olarak güncel duruma getirilir.

### Sunucu sürümü

Bkz. [Sunucu sürümü](/admin/server-edition/).

### Bulut sürümü

Her zaman en son versiyonu çalıştırır. Yapmanız gereken bir şey yoktur.

::: warning Geri dönemezsiniz
Daha yeni bir versiyon bir işletmeyi bir kez açtıktan sonra, eski bir versiyon onu açamaz. Bu, iki bilgisayar söz konusu olduğunda önem kazanır: muhasebeciniz güncelleme yapıp işletmenizi size geri gönderirse, içe aktarabilmek için sizin de güncellemeniz gerekir. Bulut sürümü her zaman en son versiyondadır; bu yüzden buluttan alınmış bir yedeği içe aktarmadan önce masaüstü sürümünüzü güncelleyin.

Eski bir versiyona dönmek zorunda kalırsanız, tek yol güncellemeden önce alınmış bir yedeği geri yüklemektir.
:::

## Dil ve görünüm

- Üst çubuktaki dil seçici, Manager ekranlarının dilini sizin için değiştirir. Verilerinizi veya kendi sözcüklerinizle yazdırılanları değiştirmez. Manager yaklaşık yetmiş dilde kullanılabilir.
- Koyu mod düğmesi onun yanındadır.

### Dil değişikliği neyi çevirir, neyi çevirmez

Manager kendi sözcüklerini çevirir: sekme adları, alan etiketleri, düğmeler, rapor başlıkları ve yerleşik hesapların adları. Sizin yazdığınız hiçbir şeyi çevirmez: oluşturduğunuz hesaplar ve gruplar, ürün adları, açıklamalar, özel alan adları, altbilgiler.

Yazdırılan belgelerdeki yerleşik etiketler, o anda çalıştığınız dile uyar. Bir müşteri için Fransızca fatura düzenlemek istiyorsanız Fransızcaya geçin, faturayı açıp yazdırın veya e-postayla gönderin, sonra eski dile dönün.

İki dilde çalışıyorsanız:

- Kendi hesaplarınızı iki dilde adlandırın, örneğin “Donaciones | Donations”. Yerleşik hesaplar sizin için çevrilir.
- Açıklamaları, ödeme koşullarını ve altbilgileri, belgeyi okuyacak kişinin dilinde yazın.
- Herhangi bir belge göndermeden önce diller arasında gidip gelin ve belgelerinize her iki dilde de bakın.

Arapça, Divehi dili, İbranice, Kürtçe, Peştuca, Farsça veya Urduca seçildiğinde tüm ekran ve belgeleriniz sağdan sola doğru düzenlenir.

## Disk alanını geri kazanma

`Businesses` ekranında her işletmenin yanında dosyasının boyutu gösterilir. Boyuta tıklayarak `Vacuum` işlevine ulaşırsınız; bu işlev dosyayı yeniden oluşturur ve silinen kayıtlardan geriye kalan alanı boşaltır. Buna nadiren ihtiyaç duyulur.

## Kapanış tarihi

Tamamlanmış dönemlerin değiştirilmesini önlemek için bkz. [Kapanış tarihi](/accountants/lock-date/).
