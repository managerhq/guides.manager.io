---
title: "API ve erişim tokenleri"
navTitle: "API"
description: "Başka yazılımların Manager verilerinizi okumasına ve yazmasına izin verin. API neler yapabilir, bir program nasıl oturum açar ve başvuru belgeleri nerededir."
sourceHash: "71ce3c43e84a"
---
Manager'ın bir programlama arayüzü, yani bir API'si vardır. Bu arayüz, başka yazılımların verilerinizle çalışmasını sağlar: fatura oluşturan bir çevrimiçi mağaza, işlemleri içe aktaran bir betik, bakiyeleri okuyan bir raporlama aracı.

API'ye yalnızca siz veya sizin için çalışan bir geliştirici Manager'ı başka bir şeye bağlıyorsa ihtiyacınız olur. En çok, başka yazılımların ağ üzerinden ulaşabildiği sunucu ve bulut sürümlerinde işe yarar.

## Neler yapabilir

Formların yapabildiği hemen her şeyi:

- Listeleri ve tek tek kayıtları **okur**: müşteriler, faturalar, tahsilatlar, envanter ürünleri, ayarlar.
- Bunları **oluşturur, günceller ve siler**.
- **Raporları** ve görünümleri **okur**.
- **Ek dosya yükler.**

Bir kullanıcı olarak oturum açmış program, o kullanıcının yapmasına izin verilenleri yapabilir: ekranda tahsilatları silemeyen bir kullanıcı, API üzerinden de silemez.

Kapanış tarihi ise farklıdır. Onu API değil, ekrandaki formlar denetler; bu nedenle bir program kapatılmış bir döneme yine de yazabilir. Bu sizin için önemliyse, bu denetimi kendi programınıza ekleyin.

## İstekler nasıl görünür

İstekler, JSON gönderip alan sıradan HTTPS istekleridir. Kayıtlar bir anahtarla tanımlanır; faturadaki müşteri gibi başka kayıtlara başvuran alanlar da o kaydın anahtarını tutar.

Ana hatlarıyla:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Oturum açma.** Sunucu ve bulut sürümlerinde, HTTP Basic kimlik doğrulamasını kullanarak her istekle birlikte bir Manager kullanıcısının kullanıcı adını ve parolasını gönderin. Program için bir kullanıcı oluşturun ve ona yalnızca ihtiyaç duyduğu erişimi verin. Masaüstü sürümünde kullanıcı yoktur ve oturum açmak gerekmez.
- **İşletmeyi seçme.** İşletmenin adını ``business`` sorgu parametresinde veya ``Manager-Business`` üstbilgisinde belirtin. ``GET /api4/businesses`` işletmeleri listeler ve işletme adı gerektirmez.

İstekleri sunucunun kabul edeceğinden daha hızlı gönderirseniz, sunucu 429 durum koduyla yanıt verir ve bir saniye sonra yeniden denemenizi ister.

## Başvuru belgeleri

Her işlemin, her kaydın sahip olduğu alanları çoğu geliştirici aracının okuyabildiği OpenAPI biçiminde listeleyen kendi belirtimi vardır. Belirtimler [www.manager.io](https://www.manager.io/extend/) adresinde yayımlanır.

Kendi kurulumunuz da kullandığınız versiyona ait aynı belirtimleri ``/openapi/<operation>.json`` adresinde sunar. Tam yollar ve alan adları için bunlara bakın: doğrudan yazılımın kendisinden üretilirler ve her zaman günceldirler.

## Erişim tokenleri

Erişim tokeni, bir programın oturum açması için daha eski bir yoldur: tek bir işletmeye ait olan ve kullanıcı adı ile parolanın yerini tutan gizli bir anahtar. ``/api4`` adresindeki güncel API erişim tokenlerini kabul etmez. Yeni çalışmalar için kullanıcı adı ve parola kullanın.

Hâlihazırda token kullanan bir programınız varsa:

1. İşletmeyi açın ve `Settings` → `Access Tokens` bölümüne gidin.
2. `New Access Token` düğmesine tıklayın ve tokene ne işe yaradığını anlatan bir ad verin, örneğin “İnternet mağazası”.
3. Tokeni açın. Ekran, isteklerin gönderileceği adresi ve gizli anahtarı gösterir. Gizli anahtar yalnızca bir kez görüntülenir: hemen kopyalayın ve güvenli bir yerde saklayın.

Her programa kendi tokenini verin; böylece birini, diğerlerini etkilemeden geri çekebilirsiniz. Erişimi geri çekmek için tokeni silin.

::: warning Tokene parola gibi davranın
Gizli anahtarı elinde bulunduran herkes defterlerinizi okuyabilir ve değiştirebilir. Onu e-postayla göndermeyin, bir web sayfasına koymayın ve bir kod deposuna işlemeyin. Aynı durum, bir program için oluşturduğunuz kullanıcının parolası için de geçerlidir.
:::

## Geliştiriciler için ipuçları

- **Bir kopya üzerinde geliştirin.** Bir yedeği ikinci bir işletme olarak içe aktarın ve geliştirme sırasında programınızı ona yönlendirin.
- **Önce gerçek bir kayda bakın.** Ekranda bir kayıt oluşturun, API üzerinden okuyun ve sonucu, göndereceğiniz verinin şablonu olarak kullanın.
- **Adlar ve kodlar.** Müşterileri, ürünleri ve hesapları bulmak için kendinize ait sabit bir tanımlayıcıya ihtiyacınız varsa onlara bir `Code` verin.
- **Defter kaydı göndermeyin.** Belge oluşturun: bir satış faturası, bir tahsilat. Manager muhasebe kayıtlarını, elle girilen belgelerde olduğu gibi, bu belgelerden türetir. Bkz. [Her işlem hangi kayıtları oluşturur](/reference/postings/).
- **Kod yazmadan toplu içe aktarma.** İş bir defalık bir içe aktarmaysa, bir elektronik tablodan `Batch Create` işlevini kullanmak yeterli olabilir: bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).

## Uzantılar da aynı API'yi kullanır

Bir [uzantı](/customize/extensions/), Manager'ın içinde gösterilen ve ``/api4`` API'sini oturum açmış kullanıcı adına çağıran bir web sayfasıdır. İstediğiniz şey başka bir sisteme bağlantı değil de Manager'ı kullanan kişiler için bir araçsa, bir uzantı yazın.

## Bu kılavuzlar yapay zekâ ajanlarına açıktır

Bu sitedeki her kılavuz düz Markdown olarak da yayımlanır; dizin [/llms.txt](/llms.txt) adresinde, tümü tek dosya hâlinde [/llms-full.txt](/llms-full.txt) adresindedir. Manager konusunda size yardım eden veya bir entegrasyon yazan bir yapay zekâ asistanı bunları okuyabilir.
