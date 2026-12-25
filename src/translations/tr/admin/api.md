---
title: "API ve erişim tokenleri"
navTitle: "API"
description: "Başka yazılımların Manager verilerinizi okumasına ve yazmasına izin verin. API neler yapabilir, erişim tokeni nasıl alınır ve başvuru belgeleri nerededir."
sourceHash: "c3dd9efe36f1"
---
Manager'ın bir programlama arayüzü, yani bir API'si vardır. Bu arayüz, başka yazılımların verilerinizle çalışmasını sağlar: fatura oluşturan bir çevrimiçi mağaza, işlemleri içe aktaran bir betik, bakiyeleri okuyan bir raporlama aracı.

API'ye yalnızca siz veya sizin için çalışan bir geliştirici Manager'ı başka bir şeye bağlıyorsa ihtiyacınız olur. En çok, başka yazılımların ağ üzerinden ulaşabildiği sunucu ve bulut sürümlerinde işe yarar.

## Neler yapabilir

Formların yapabildiği hemen her şeyi:

- Listeleri ve tek tek kayıtları **okur**: müşteriler, faturalar, tahsilatlar, envanter ürünleri, ayarlar.
- Bunları **oluşturur, günceller ve siler**.
- **Raporları** ve görünümleri **okur**.
- **Ek dosya yükler.**

Ekranlarla aynı kurallara uyar. Kapanış tarihine ve kullanıcı izinlerine saygı gösterir; ekranda reddedilecek bir kayıt API üzerinden de reddedilir.

## Erişim tokenleri

Bir program kendini bir erişim tokeni ile tanıtır: kullanıcı adı ve parolanın yerini tutan gizli bir anahtar.

1. İşletmeyi açın ve `Settings` → `Access Tokens` bölümüne gidin.
2. `New Access Token` düğmesine tıklayın ve tokene ne işe yaradığını anlatan bir ad verin, örneğin “İnternet mağazası”.
3. Tokeni açın. Ekran, isteklerin gönderileceği adresi ve gizli anahtarı gösterir. Gizli anahtar yalnızca bir kez görüntülenir: hemen kopyalayın ve güvenli bir yerde saklayın.

Her programa kendi tokenini verin; böylece birini, diğerlerini etkilemeden geri çekebilirsiniz. Erişimi geri çekmek için tokeni silin.

::: warning Tokene parola gibi davranın
Gizli anahtarı elinde bulunduran herkes defterlerinizi okuyabilir ve değiştirebilir. Onu e-postayla göndermeyin, bir web sayfasına koymayın ve bir kod deposuna işlemeyin.
:::

## Başvuru belgeleri

`Access Tokens` ekranındaki `API` düğmesi, kendi kurulumunuza ait başvuru belgelerini açar. Burada her işlem, her kaydın sahip olduğu alanlarla birlikte, çoğu geliştirici aracının okuyabildiği OpenAPI biçiminde listelenir.

Belirtimler ayrıca [www.manager.io](https://www.manager.io/extend/) adresinde de yayımlanır.

## İstekler nasıl görünür

İstekler, JSON gönderip alan sıradan HTTPS istekleridir. Erişim tokeninin gizli anahtarı her istekte `X-API-KEY` üstbilgisinde gönderilir. Kayıtlar bir anahtarla tanımlanır; faturadaki müşteri gibi başka kayıtlara başvuran alanlar da o kaydın anahtarını tutar.

Ana hatlarıyla:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Kullandığınız versiyonun tam yolları ve alan adları için başvuru belgelerine bakın: bunlar doğrudan yazılımın kendisinden üretilir ve her zaman günceldir.

İstekleri sunucunun kabul edeceğinden daha hızlı gönderirseniz, sunucu 429 durum koduyla yanıt verir ve bir saniye sonra yeniden denemenizi ister.

## Geliştiriciler için ipuçları

- **Bir kopya üzerinde geliştirin.** Bir yedeği ikinci bir işletme olarak içe aktarın ve geliştirme sırasında programınızı ona yönlendirin.
- **Önce gerçek bir kayda bakın.** Ekranda bir kayıt oluşturun, API üzerinden okuyun ve sonucu, göndereceğiniz verinin şablonu olarak kullanın.
- **Adlar ve kodlar.** Müşterileri, ürünleri ve hesapları bulmak için kendinize ait sabit bir tanımlayıcıya ihtiyacınız varsa onlara bir `Code` verin.
- **Defter kaydı göndermeyin.** Belge oluşturun: bir satış faturası, bir tahsilat. Manager muhasebe kayıtlarını, elle girilen belgelerde olduğu gibi, bu belgelerden türetir. Bkz. [Her işlem hangi kayıtları oluşturur](/reference/postings/).
- **Kod yazmadan toplu içe aktarma.** İş bir defalık bir içe aktarmaysa, bir elektronik tablodan `Batch Create` işlevini kullanmak yeterli olabilir: bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).

## Uzantılar da aynı API'yi kullanır

Bir [uzantı](/customize/extensions/), Manager'ın içinde gösterilen ve bu API'yi oturum açmış kullanıcı adına çağıran bir web sayfasıdır. İstediğiniz şey başka bir sisteme bağlantı değil de Manager'ı kullanan kişiler için bir araçsa, bir uzantı yazın.

## Bu kılavuzlar yapay zekâ ajanlarına açıktır

Bu sitedeki her kılavuz düz Markdown olarak da yayımlanır; dizin [/llms.txt](/llms.txt) adresinde, tümü tek dosya hâlinde [/llms-full.txt](/llms-full.txt) adresindedir. Manager konusunda size yardım eden veya bir entegrasyon yazan bir yapay zekâ asistanı bunları okuyabilir.
