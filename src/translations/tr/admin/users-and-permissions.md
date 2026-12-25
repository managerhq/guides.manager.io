---
title: "Kullanıcılar ve izinler"
description: "Sunucu ve bulut sürümlerinde her kişiye kendi oturum açma bilgilerini verin ve neleri görüp yapabileceğine karar verin."
sourceHash: "51271923cc98"
---
Masaüstü sürümünde her şeyi yapabilen tek bir kullanıcı vardır ve oturum açma yoktur. Oradaki `Users` sekmesi yalnızca, çok kullanıcılı erişim için sunucu veya bulut sürümünün gerektiğini bildirir.

**Sunucu ve bulut sürümlerinde** her kişinin kendi kullanıcı adı ve parolası olur ve her birinin neleri görebileceğine siz karar verirsiniz.

## İki rol

| Rol | Neler yapabilir |
|---|---|
| `Administrator` | Her işletmeyi görür. İşletme ekler ve kaldırır. Kullanıcı ekler, değiştirir ve siler |
| `Restricted user` | Yalnızca atadığınız işletmeleri ve her birinin içinde yalnızca izin verdiklerinizi görür |

Yönetici sayısını az tutun.

Kullanıcı adı “administrator” olan kullanıcı yerleşiktir. Her zaman vardır ve her zaman yöneticidir. Kendi eklediğiniz diğer yöneticiler de aynı yetkilere sahiptir.

::: warning Yöneticiler her işletmeyi görür
Birbiriyle ilgisi olmayan birkaç müşterinin defterlerini tek bir sunucuda veya bulut hesabında tutuyorsanız, bir müşterinin personelini yönetici yapmayın: diğer müşterilerinizi görürler. Bir işletmeden sorumlu kişiyi `Restricted user` rolüyle tanımlayın, yalnızca o işletmeyi atayın ve işletme için `Full access` verin.
:::

## Kullanıcı ekleme

1. Üst çubuktaki `Users` düğmesine tıklayın.
2. `New User` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Name` | Kişinin adı |
| `Email address` | Parolanın e-postayla sıfırlanması için gerekir |
| `Username` | Oturum açarken yazdıkları ad. Küçük harflerle saklanır |
| `Password` | İlk parolaları. Sonradan değiştirebilirler |
| `Role` | `Administrator` veya `Restricted user` |
| `Businesses` | Kısıtlı kullanıcı için: hangi işletmeleri açabileceği |
| `Enforce multi-factor authentication` | Oturum açarken bir kimlik doğrulama uygulamasından kod girilmesini zorunlu kılar |

3. `Create` düğmesine tıklayın.

Kendisine bir işletme atanmış kısıtlı kullanıcı o işletmeyi açabilir, ama siz izinlerini belirleyene kadar içinde hiçbir şey görmez.

Bir kullanıcının tek bir kişi olması gerekmez. Görevleri paylaşan bir ekip aynı oturum açma bilgilerini paylaşabilir, ancak o zaman `History` listesi bir değişikliği içlerinden hangisinin yaptığını size söyleyemez.

## İzinleri belirleme

`Users` ekranında, kullanıcının adının altındaki bir işletmeye tıklayın. Ya da işletmenin içinde `Settings` → `User Permissions` bölümüne gidin.

`Access type` alanını seçin:

| Erişim türü | Ne sağlar |
|---|---|
| `Full access` | `Backup`, `History`, `Rename` ve `Customize` dahil, o işletmedeki her şeyi |
| `Custom access` | Yalnızca işaretlediklerinizi |

`Custom access` seçeneğinde tek tek **sekmeleri**, tek tek **raporları** ve tek tek **ayarları** işaretlersiniz. Her sekme için bir düzey seçersiniz:

| Düzey | Kullanıcı ne yapabilir |
|---|---|
| `View` | Bakabilir |
| `View, Create` | Bakabilir ve ekleyebilir |
| `View, Create, Update` | Bakabilir, ekleyebilir ve değiştirebilir |
| `View, Create, Update, Delete` | O sekmedeki her şeyi yapabilir |

`Bank and Cash Accounts` sekmesine erişim verirseniz, kullanıcıyı belirli hesaplarla da sınırlayabilirsiniz.

### İzinleri kim belirleyebilir

Yöneticiler ve işletme için `Full access` yetkisi olan her kısıtlı kullanıcı. Böyle bir kullanıcı işletmeyi, diğer kullanıcılarının izinleri de dahil, bütünüyle yönetir; bunu `Settings` → `User Permissions` altında yapar: `New User Permissions` düğmesine tıklayın ve `Username` alanına kişinin kullanıcı adını tam olarak yazın. Yapamadıkları şey, kullanıcı oluşturmak veya kullanıcılara işletme atamaktır. Bunu yalnızca bir yönetici yapabilir.

İzinler işletmenin içinde, kullanıcı adına bağlı olarak saklanır. Kullanıcıya işletme verilmeden önce de bunları hazırlayabilirsiniz. Bir yönetici işletmeyi atadığında yürürlüğe girerler.

`Custom access` yetkisi olan bir kullanıcı `User Permissions` ekranını açamaz. Tam erişimli bir kullanıcı kendi erişimini `Custom access` olarak değiştirirse onu geri değiştiremez. Bunu bir yöneticinin yapması gerekir.

### Örnekler

| Kişi | İzinler |
|---|---|
| Fatura kesen bir satış görevlisi | `Customers`: Göster, Oluştur, Güncelle. `Sales Invoices` ve `Sales Quotes`: Göster, Oluştur, Güncelle. Başka hiçbir şey |
| Bir depo çalışanı | `Inventory Items`: Göster. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Göster, Oluştur |
| Bir üretim müdürü | `Inventory Items`: Göster. `Production Orders`: Göster, Oluştur |
| Ödemeleri takip eden bir alacak takip sorumlusu | `Customers` ve `Sales Invoices`: Göster. `Receipts`: Göster, Oluştur. `Credit Notes` ve `Late Payment Fees`: Göster, Oluştur, Güncelle. Alacak yaşlandırma raporu. `Summary` yok |
| Personel kayıtlarıyla ilgilenen biri | Yalnızca `Employees` |
| Bir muhasebe elemanı | Sekmelerin çoğu için Göster, Oluştur, Güncelle, Sil. Raporlar. `Settings` → `Lock Date` yok |
| Muhasebeciniz | `Full access` |
| Yalnızca bakmak isteyen bir işletme sahibi | `Summary` ve raporlar: Göster |

`Update` olmadan `View, Create` düzeyi, tahsilatlar gibi girildikten sonra değiştirilmemesi gereken kayıtlara uygundur: kişi kayıt ekleyebilir, ama düzeltilmesi için başka birinden istemesi gerekir. `Capital Accounts` ve `Payslips` gibi hassas sekmeler işletme sahiplerine bırakılabilir.

Bir sekmeye erişimi olmayan kişi o sekmeyi görmez. `Summary` sekmesine ve raporlara erişimi olmayan kişi kârınızı göremez.

## Kullanıcının ne gördüğünü kontrol etme

`Users` ekranındaki `Impersonate` düğmesi, sizi o kullanıcı olarak oturum açmış duruma getirir; böylece tam olarak ne gördüğünü görürsünüz. Kendi hesabınıza dönmek için oturumu kapatın.

## Oturum açma

Kullanıcılar sunucunuzun veya bulut hesabınızın adresine gider, kullanıcı adlarını girer, `Next` düğmesine tıklar, ardından parolalarını girip `Login` düğmesine tıklar.

### Çok faktörlü kimlik doğrulama

`Enforce multi-factor authentication` seçeneği işaretliyse, kullanıcıya bir sonraki oturum açışında bir QR kodu gösterilir. Bu kodu telefonundaki bir kimlik doğrulama uygulamasıyla tarar. O andan itibaren oturum açmak için uygulamadaki altı haneli kod da gerekir.

Bunu en azından yöneticiler için açın.

### Parolalar

- Kullanıcılar kendi parolalarını, üst çubuktaki adlarına tıklayarak değiştirir.
- Bir yönetici, `Users` ekranında herkes için yeni bir parola belirleyebilir.
- Sunucu sürümünde, sunucu e-posta gönderecek şekilde ayarlanmışsa oturum açma ekranında bir `Forgot password?` bağlantısı görünür. Bkz. [Sunucu sürümü](/admin/server-edition/).

## Biri ayrıldığında

`Users` ekranında kullanıcısını silin veya parolasını değiştirin. Girdiği kayıtlar kalır ve `History` listesi bunların karşısında adını göstermeyi sürdürür.

## Kim ne yaptı

Her işletmenin sağ üstündeki `History` düğmesi, her oluşturma, değiştirme ve silme işlemini kullanıcının adı ve saatiyle birlikte kaydeder. Bkz. [Geçmiş, güncellemeler ve bakım](/admin/history-and-updates/).

## Oturum açma ekranında logonuz

`Users` ekranında, `New User` düğmesinin yanındaki resim düğmesi, oturum açma sayfasında gösterilecek bir logo yüklemenizi sağlar. Dosya 1 MB'tan küçük bir PNG olmalıdır.

Tüm kurulum için tek bir oturum açma logosu vardır. Onu her işletmenin her kullanıcısı görür; bu sayede müşterilerini barındıran bir muhasebe bürosu orada kendi logosunu gösterebilir. Bir işletmenin belgelerine yazdırılan logoyla hiçbir ilgisi yoktur; o logo `Settings` → `Business Details` altında belirlenir.

## Kendi faturalarına bakan müşteriler

Bu farklı bir özelliktir: müşteri portalı. Bkz. [Müşteriler](/sales/customers/).
