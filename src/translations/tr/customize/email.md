---
title: "E-posta"
description: "Faturaları, ekstreleri ve maaş bordrolarını doğrudan Manager'dan gönderin. Posta sunucusunun ayarlanması ve şablonların yazılması."
sourceHash: "ade6c2793dca"
---
E-posta ayarlandıktan sonra belgelerde ve raporlarda bir `Email` düğmesi görünür. Bu düğmeye tıkladığınızda, belgenin PDF olarak eklendiği, gönderilmeye hazır bir ileti açılır.

## Kurulum

`Settings` → `Email Settings` → `SMTP server` bölümüne gidin.

Bir `Protocol` seçin:

### SMTP

Kendi e-posta sağlayıcınızın giden posta sunucusunu kullanın. İletiler kendi adresinizden gönderilir.

| Alan | Ne girilir |
|---|---|
| Sunucu | Sağlayıcınızın giden posta sunucusu, örneğin `smtp.gmail.com` |
| `Port` | Sağlayıcınızın belirttiğine göre 465, 587 veya 25 |
| `Username` | Genellikle e-posta adresinizin tamamı |
| `Password` | E-posta parolanız veya bir uygulama parolası |
| `Email address` | Yalnızca kullanıcı adınız bir e-posta adresi değilse |

E-posta sağlayıcınızın yardım sayfalarında bunlar “SMTP ayarları” başlığı altında yer alır.

Seçenekler:

- `Send a copy of every email to this address`: kendi posta kutunuzda bir kayıt kalmasını sağlar.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: yalnızca kendinden imzalı sertifika kullanan kendi posta sunucunuz için. Gmail, Outlook ve diğer sağlayıcılar için işaretlemeden bırakın.

Sağlayıcınız bir günde gönderebileceğiniz ileti sayısını sınırlayabilir. Çok sayıda ileti gönderiyorsanız veya faturaları kişisel postanızdan ayrı tutmak istiyorsanız, Manager için ayrı bir posta kutusu ya da bir posta aktarma hizmeti kullanın.

::: warning Gmail, Yahoo, Outlook ve iki adımlı oturum açma
İki adımlı doğrulama kullanan sağlayıcılar burada normal parolanızı kabul etmez. E-posta hesabınızın güvenlik ayarlarında bir **uygulama parolası** oluşturun ve onu kullanın.
:::

### HTTP

İletileri kendi posta sunucunuz yerine web üzerinden bir aktarma hizmeti aracılığıyla gönderir. Hizmetin adresini ve yanıtların size ulaşması için bir `Reply-to` adresi girin. Manager, `email.manager.io` adresinde ücretsiz, herkese açık bir hizmet sunar. Ağınız SMTP'yi engelliyorsa veya bir posta kutusu ayarlamak istemiyorsanız kullanışlıdır.

### Test edin

`Update` düğmesine tıklamadan önce `Test email settings` düğmesini kullanın. Test başarısız olursa ileti genellikle nedenini söyler: yanlış parola, yanlış port veya sağlayıcının oturum açmayı reddetmesi.

## Belge gönderme

1. Belgeyi veya raporu `View` ile açın.
2. `Email` düğmesine tıklayın.
3. `To` alanı müşterinin, satıcının veya personelin `Email` alanından doldurulur. Birden çok kişiye göndermek için adresleri virgülle veya noktalı virgülle ayırın.
4. `Subject` alanını ve iletiyi kontrol edin. Her ikisini de yalnızca bu e-posta için değiştirebilirsiniz.
5. `Send` düğmesine tıklayın.

Belge PDF olarak eklenir. İletinin yanında PDF'in bir önizlemesi gösterilir; böylece alıcının tam olarak ne alacağını görürsünüz.

İleti biçimlendirilmiş metin olarak gönderilir. Satır sonları korunur ve basit Markdown çalışır: `**bold**` kalın olarak gönderilir.

### Destekleyici dosyaları birlikte gönderme

Kayda eklenmiş dosyalar aynı e-postayla gönderilebilir. Önce bunları belgenin görüntüleme ekranında ekleyin: bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/). E-posta ekranı daha sonra her dosyayı PDF'in yanında bir onay kutusuyla listeler. Eklemek istediklerinizi işaretleyin.

::: example
Bir aydınlatma tesisatı için satış teklifini e-postayla gönderiyorsunuz. Çizim ve sözleşme koşulları teklife eklenmiş olduğundan ikisini de işaretlersiniz ve müşteri üç dosya alır: teklif, çizim ve koşullar.
:::

## Şablonlar

Her seferinde aynı iletiyi yazmamak için her belge türüne varsayılan bir konu ve ileti belirleyin.

`Settings` → `Email Settings` → `Email Templates` bölümüne gidin. Satış teklifleri, siparişleri ve faturaları, alacak dekontları, sevk irsaliyeleri, müşteri ekstreleri, satın alma teklifleri, siparişleri ve faturaları, borç dekontları, tahsilatlar, ödemeler ve maaş bordroları için birer şablon vardır. Her şablon, ilgili sekme açıldığında listelenir.

Her şablonda bir `Subject` ve bir `Message body` alanı bulunur. Göndermeden önce her e-postada ikisini de yine değiştirebilirsiniz.

E-posta oluşturulurken bir yer tutucu değiştirilir: `{{reference}}`, yani belgenin referans numarası. Tam olarak bu şekilde, süslü parantezlerin içinde boşluk bırakmadan yazın. Hem konuda hem iletide çalışır.

::: example Satış faturası şablonu
**Konu:** Northwind Traders'tan {{reference}} numaralı fatura

**İleti:**
Sayın müşterimiz,

Faturanız ektedir. Ödeme bilgileri faturanın alt kısmında yer almaktadır.

Bizi tercih ettiğiniz için teşekkür ederiz.
:::

Müşterinin adı veya tutar için yer tutucu yoktur. Metni genel tutun ya da adı göndermeden önce elle ekleyin.

Finansal rapor gibi şablonu olmayan her şey, konu olarak kendi başlığıyla ve boş bir iletiyle başlar.

## Gönderilen e-postaların günlüğü

Gönderilen her ileti kaydedilir. Neyin, kime ve ne zaman gönderildiğini görmek için işletmenin sağ üst köşesindeki `Emails` bağlantısını açın. E-postayı birden çok kullanıcı gönderiyorsa, bir açılır liste kayıtları kullanıcıya göre filtreler. `View` düğmesi iletiyi gönderildiği hâliyle gösterir. Gönderilmiş e-postalar düzenlenemez.

Günlük, Manager'ın iletiyi posta sunucusuna teslim ettiğini gösterir. Alıcının iletiyi açıp açmadığını söylemez.

## Bir kerede çok sayıda gönderme

Faturalar için toplu bir “hepsine e-posta gönder” düğmesi yoktur. Tüm müşterilere ekstre göndermek için her ekstreyi açıp gönderin. Toplu yazdırma için `Batch View` birçok belgeyi tek sayfada gösterir: bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).

## E-postalar ulaşmıyorsa

| Belirti | Kontrol edin |
|---|---|
| Test, oturum açma hatasıyla başarısız oluyor | Kullanıcı adı, parola, uygulama parolası |
| Test, bağlantı hatasıyla başarısız oluyor | Sunucu adı ve port. Ağınız veya internet sağlayıcınız portu engelliyor olabilir: 587'yi deneyin |
| Gönderildi ama müşterilere ulaşmıyor | Müşterilerin spam klasörü. Kendi alan adınızın adresinden, kendi sağlayıcınız üzerinden göndermek en iyi teslimatı sağlar |
| `Email` düğmesi yok | E-posta ayarları henüz kaydedilmemiş |
