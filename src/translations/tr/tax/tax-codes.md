---
title: "Vergi kodları"
description: "Satış vergisini, KDV'yi veya GST'yi ayarlayın. Oranlar, bileşik vergiler, ters yükümlülük ve verginin toplandığı hesap."
sourceHash: "c373a0837853"
---
Satış vergisi, KDV veya GST tahsil ediyorsanız ya da satın aldıklarınızın vergisini indirim konusu yapabiliyorsanız, bunu Manager'a vergi kodlarıyla bildirirsiniz. Vergi kodu, bir işlemin satırına koyduğunuz, adı olan bir orandır. Manager bundan sonra vergiyi hesaplar ve vergi dairesine ne kadar borçlu olduğunuzun güncel toplamını tutar.

Böyle bir vergi için kayıtlı mükellef değilseniz bu bölümü atlayın. Vergi kodu yoksa vergi alanları görünmez.

::: tip Önce hazır bir kurulum olup olmadığına bakın
Üst çubuktaki `Extensions` bağlantısını açın. Birçok ülke için, doğru vergi kodlarını ve bazen vergi beyannamesi raporlarını sizin yerinize oluşturan bir paket vardır. Bkz. [Uzantılar](/customize/extensions/).
:::

## Vergi defterlerinizde nasıl işler

Müşterilerden tahsil ettiğiniz vergi sizin geliriniz değildir. Onu devlet adına toplarsınız. Satıcılara ödediğiniz vergi de, indirim konusu yapabiliyorsanız, sizin gideriniz değildir. İkisi de tek bir bilanço hesabına, `Tax payable` hesabına gider:

- Satışlardaki vergi borcunuzu artırır.
- Alışlardaki vergi borcunuzu azaltır.
- Bakiye, vergi dairesine ödemeniz gereken ya da vergi dairesinin size iade etmesi gereken tutardır.

## Vergi kodu oluşturma

`Settings` → `Tax Codes` bölümüne gidin ve `New Tax Code` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Name` | Kodu seçerken göreceğiniz ad, örneğin “GST 10%” veya “KDV 20% standart” |
| `Label` | İsteğe bağlı. Belgelerde ad yerine yazdırılan metin |
| Vergi oranı | `Zero (0%)`, `Pass-through (100%)` veya `Custom %` |
| `Rate` | `Custom %` için: yüzde |
| `Account` | Verginin gideceği hesap. Ayrı hesaplara ihtiyacınız yoksa `Tax payable` olarak bırakın |
| `Reverse charged` | Aşağıya bakın |
| `Custom sales invoice title`, `Custom credit note title` | Örneğin bu kodu kullanan faturaların başlığının “Vergi Faturası” olması gerekiyorsa |
| `Inactive` | Artık kullanmadığınız bir kodu gizler |

### Hangi kodlara ihtiyacım var?

Vergi beyannamenizin ayrı olarak bildirmenizi istediği her uygulama için bir kod oluşturun. Tipik bir takım:

| Kod | Oran | Ne için |
|---|---|---|
| Genel oran | Ülkenizdeki oran | Satışların ve alışların çoğu |
| İndirimli oran | Daha düşük bir oran | İndirimli oranda vergilendirilen mal ve hizmetler |
| Sıfır oranlı | `Zero (0%)` | İhracat gibi %0 oranında vergiye tabi olanlar. Yine de bildirilir |
| Muaf | `Zero (0%)` | Beyannameniz toplamlarını istiyorsa, vergiden muaf teslimler |

Sıfır oranlı bir kod vergi hesaplamaz, ancak işlem vergi raporlarında görünür. Hiç vergi kodu olmayan bir satır ise vergi raporlarının dışında kalır. “%0 oranında vergiye tabi” ile “vergiyle hiçbir ilgisi yok” arasındaki fark budur.

## Tek kodda birden çok oran

Bazı yerlerde aynı satış üzerinden iki vergi alınır, örneğin bir federal vergi ve bir eyalet vergisi. `Custom %` seçeneğini, ardından `Multiple rates` seçeneğini seçin ve her bileşen için `Name`, `Rate` ve `Account` bilgileriyle bir satır ekleyin. Oranlar toplanır ve raporlar her bileşeni gösterir.

Her bileşen, satır tutarı üzerinden kendi başına hesaplanır. Bir vergi diğerinin üzerine uygulanıyorsa, o bileşen için efektif oranı girin.

Bileşenler farklı kurumlara veya farklı tarihlerde ödeniyorsa her bileşene kendi yükümlülük hesabını verin. Böylece `Summary` ekranı her kuruma ne kadar borçlu olduğunuzu gösterir ve her birini kendi hesabına yapılan bir ödemeyle ödersiniz.

::: example Eyalet, ilçe ve toplu taşıma vergisi
Bir satış, eyalet tarafından %4, ilçe tarafından %1.5 ve bir toplu taşıma bölgesi tarafından %0.75 oranında vergilendiriliyor. “Satış vergisi 6.25%” adlı tek bir kodun üç bileşeni vardır; bunlar “Ödenecek eyalet satış vergisi”, “Ödenecek ilçe satış vergisi” ve “Ödenecek toplu taşıma vergisi” hesaplarına kaydedilir.

İlçe dışına teslim edilen satışlarda ilçe vergisi yoktur. Bunlar için yalnızca eyalet ve toplu taşıma bileşenlerini içeren, aynı iki hesaba kaydedilen “Satış vergisi 4.75%” adlı ikinci bir kod oluşturun.
:::

Uygulanabilecek her bileşen kombinasyonu için bir kod oluşturun. Bir bileşenin oranı değiştiğinde yeni oranla yeni kodlar oluşturun ve aynı hesapları koruyun.

## Tutarın tamamı vergi (%100)

`Pass-through (100%)` seçeneğinde satır tutarının tamamı vergidir. Gümrüğe veya bir nakliye acentesine ödenen ithalat KDV'si gibi, net tutar olmadan yalnızca vergi ödediğinizde kullanın.

## Ters yükümlülük

Ters yükümlülükte bir şeyi vergi ödemeden satın alırsınız ve vergiyi, hem satıcı hem alıcıymışsınız gibi, kendiniz beyan etmeniz gerekir. Yurt dışından satın alınan hizmetlerde yaygındır.

Bir `Custom %` kodunda `Reverse charged` kutusunu işaretleyin. Manager bu durumda vergiyi hesaplar ve iki kez kaydeder: bir kez borçlanılan vergi, bir kez de indirilecek vergi olarak. İkisi `Tax payable` hesabında birbirini götürür, satıcıya ödediğiniz tutar değişmez ve her iki rakam da vergi raporlarınızda görünür.

::: example Yurt dışından 1,000 tutarında satın alınan yazılım, %5 ters yükümlülükle
| Hesap | Borç | Alacak |
|---|--:|--:|
| Bilgisayar giderleri | 1,000.00 | |
| Ödenecek Vergi | 50.00 | |
| Ödenecek Vergi | | 50.00 |
| Borçlar hesabı | | 1,000.00 |

Satıcıya 1,000 ödersiniz. 50 tutarı, bu kod için hem satışlardaki vergi hem de alışlardaki vergi olarak raporlanır.
:::

Sıfır oranlı bir kod da aynı bakiyeyi bırakırdı, ancak vergi beyannameleri genellikle her iki rakamı da ister. Ters yükümlülük kodu bunun içindir.

## Götürü oran uygulamaları

Götürü oran uygulamasında müşterilerden genel oranı tahsil eder, ancak vergi dairesine daha düşük bir yüzde ödersiniz ve alışlardaki vergiyi indirim konusu yapmazsınız. Aradaki fark gelir olarak sizde kalır.

Bunu iki bileşenli bir `Multiple rates` kodu olarak ayarlayın:

| Bileşen | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Müşterinin gördüğü vergi | Örneğin “GST” | 10 | Vergi hesabınız |
| Sizde kalan kısım | Boş bırakın | -3 | Aynı vergi hesabı |

Müşteriden %10 tahsil edilir. Vergi hesabında yalnızca %7 kalır. Diğer %3, satırdaki gelir hesabına eklenir.

::: example Bu kodla 100 tutarında bir satış
| Hesap | Borç | Alacak |
|---|--:|--:|
| Alacaklar hesabı | 110.00 | |
| Satışlar | | 103.00 |
| Ödenecek Vergi | | 7.00 |
:::

Her iki bileşen de vergi öncesi tutar üzerinden hesaplanır. Uygulamanız yüzdeyi vergi dahil toplamın bir payı olarak belirtiyorsa önce onu dönüştürün. Böyle bir uygulamada alışlarda vergi kodu kullanmayın: alışları, vergi maliyete dahil olacak şekilde girin.

## Ayrı vergi hesapları

Varsayılan olarak her kod `Tax payable` hesabına kaydedilir. Örneğin iki ayrı kuruma ödenen iki farklı vergi için ayrı bakiyelere ihtiyacınız varsa, [hesap planınızda](/accountants/chart-of-accounts/) yükümlülük hesapları oluşturun ve bunları vergi kodundaki `Account` alanında seçin.

## Vergi kodlarının kendiliğinden doldurulmasını sağlama

Her satırda vergi kodunu elle seçmek istediğiniz enderdir.

| Varsayılanı şunda ayarlayın | Nerede | Etkisi |
|---|---|---|
| Bir hesap | `Settings` → `Chart of Accounts` → hesap → `Autofill` → `Tax Code` | Satırda hesabı seçmek kodu doldurur |
| Bir envanter ürünü veya stok dışı ürün | Ürün → `Autofill` → `Tax Code` | Ürünü seçmek kodu doldurur |

## Oran değişikliği

Devlet bir oranı değiştirdiğinde, yeni oran için **yeni bir vergi kodu oluşturun** ve eskisini `Inactive` olarak işaretleyin. Mevcut koddaki oranı düzenlemeyin: bu, o kodu kullanmış geçmişteki her işlemin vergisini yeniden hesaplar.

Aktif olmayan bir kod, satırda vergi kodu seçerken artık sunulmaz. Geçmiş işlemler kodu korur ve kod yeniden kullanılmaya başlanırsa `Inactive` kutusunun işaretini kaldırabilirsiniz. Kullanılmış bir kod silinemez. Eski kodu, örneğin “GST 10% (2025'e kadar)” olarak yeniden adlandırmak eski raporların okunmasını kolaylaştırır.

## Sonraki adımlar

- [İşlemlerde vergi](/tax/tax-on-transactions/): vergi dahil ve vergi hariç tutarlar.
- [Vergi raporları](/tax/tax-reports/): beyannameniz için rakamlar ve verginin ödenmesi.
