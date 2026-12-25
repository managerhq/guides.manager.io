---
title: "Yedekleme ve geri yükleme"
description: "Bir hatadan, bozulan bir bilgisayardan veya hırsızlıktan sonra geri yükleyebileceğiniz bir işletme kopyası oluşturun. Ne sıklıkta yedeklenir, yedek nerede saklanır ve nasıl geri alınır."
sourceHash: "2274e2bbb696"
---
Yedek, bir işletmenin tek bir dosyadaki kopyasıdır. Onunla, bir disk arızasından, çalınan bir dizüstü bilgisayardan veya geri alamadığınız bir hatadan sonra defterlerinizi geri getirebilirsiniz. Yedek yoksa her şeyi kaybedebilirsiniz.

Masaüstü ve sunucu sürümlerinde **yedekleme sizin sorumluluğunuzdadır**. Yedekleri sizin yerinize hiçbir şey almaz.

## Yedek alma

1. İşletmeyi açın.
2. Sağ üstteki `Backup` düğmesine tıklayın.
3. Seçenekleri belirleyin:

| Seçenek | Ne yapar |
|---|---|
| `Timestamp` | Dosya adına bugünün tarihini ekler, örneğin `Northwind (2026-03-31).manager`. Yedeklerin birbirinin üzerine yazılmaması için işaretleyin |
| `Attachments` | Kayıtlara eklediğiniz dosyaları yedeğe dahil eder. Bu durumda yedek, işletmeyi ve ek dosyalarını içeren bir `.tar` dosyası olur |

4. Dosyayı kaydedin.

Bir yedek tek bir işletmeyi içerir. Birden fazla işletmeniz varsa her birini ayrı ayrı yedekleyin.

::: warning Ek dosyalar ayrıdır
`.manager` dosyası tüm muhasebe verilerinizi içerir: işlemler, ayarlar, geçmiş ve gönderilen e-postaların günlüğü. Taranmış faturalar gibi eklenmiş dosyaları ise **içermez**. Ek dosya kullanıyorsanız `Attachments` seçeneğini işaretleyin; aksi hâlde bunlar yedeğinizde yer almaz.
:::

## Yedekler nerede saklanır

Asıl dosyayla aynı diskte duran bir yedek sizi hatalardan korur, ama bilgisayarı kaybetmekten korumaz. Kopyaları başka bir yerde saklayın:

- işiniz bitince çıkardığınız harici bir diskte,
- bir bulut depolama hizmetinde,
- başka bir bilgisayarda.

Birden fazla yedek saklayın. Bir şey üç hafta önce ters gittiyse ve siz bunu ancak bugün fark ettiyseniz, dünkü yedekte de aynı sorun vardır.

## Ne sıklıkta

Ölçüt basittir: son yedekten bu yana kaydedilen her şeyi yeniden girmeye razı olacağınız ve bunu yapabileceğiniz sıklıkta yedek alın.

| Faaliyet | Yedek alın |
|---|---|
| Günlük kullanım | Veri girdiğiniz her gün veya en az haftada bir |
| Toplu bir işlemden veya banka içe aktarımından önce | Her seferinde |
| Manager'ı güncellemeden önce | Her seferinde |
| Bir ayı veya yılı tamamladıktan sonra | O yedeği kalıcı olarak saklayın |

Basit bir düzen: `Timestamp` seçeneğini işaretleyin ve her iş gününün sonunda, bulut depolama hizmetinizin eşitlediği bir klasöre yedek alın.

## Yedeği geri yükleme

Geri yüklemek, yedeği bir işletme olarak içe aktarmak demektir.

1. `Businesses` ekranına gidin.
2. `Add Business` → `Import Business` seçeneğine tıklayın.
3. Yedek dosyasını seçin: bir `.manager` dosyası veya ek dosyaları içeriyorsa bir `.tar` dosyası.
4. `Import Business` düğmesine tıklayın.

İçe aktarma, var olan bir işletmenin **üzerine asla yazmaz**. Aynı adda bir işletme varsa, içe aktarılan işletme adının sonuna bir sayı eklenerek kaydedilir, örneğin “Northwind(1)”. İstediğiniz işletmenin o olduğunu kontrol edin, sonra eskisini silin ve yenisini yeniden adlandırın.

İçe aktarılan işletme adını dosyadan alır. Bu yüzden `Timestamp` seçeneğiyle alınmış bir yedek, adında tarihle birlikte gelir, örneğin “Northwind (2026-03-31)”; bu da hangi kopyaya baktığınızı gösterir. Tarihi kaldırmak için dosyayı içe aktarmadan önce yeniden adlandırın veya sonradan `Rename` düğmesini kullanın. Belgelerinize yazdırılan ad bundan etkilenmez: o ad, `Settings` → `Business Details` altındaki `Business Name` alanıdır.

İçe aktarılan işletmeyi açın ve ona güvenmeden önce `Summary` ekranına bakın. Ardından yalnızca tek bir kopyanın kullanıldığından emin olun. Adları neredeyse aynı olan iki işletme, kayıtların yanlış işletmeye girilmesine davetiye çıkarır.

İhtiyacınız olmadan önce, bir kez geri yükleme denemesi yapın.

Manager'ın daha yeni bir versiyonuyla alınmış bir yedek, daha eski bir versiyonla açılamaz. Önce Manager'ı güncelleyin.

## Yedek olmadan geri alma

Tek bir hata için yedeğe hiç ihtiyacınız olmayabilir:

- Yanlış işlemi **düzenleyin veya silin**. Raporlar kendiliğinden düzelir.
- İşletmenin sağ üstündeki **Geçmiş**, her değişikliği kimin ne zaman yaptığıyla birlikte listeler ve bir kaydın daha önce nasıl göründüğünü gösterir. Bkz. [Geçmiş, güncellemeler ve bakım](/admin/history-and-updates/).
- **Kaldırılan bir işletme** silinmiş olmaz. Çöp kutusuna gider ve oradan geri yükleyebilirsiniz.

## İşletmeyi kaldırma

`Businesses` ekranında `Remove Business` düğmesine tıklayın, işletmeyi seçin ve onaylayın. İşletme çöp kutusuna taşınır.

Kaldırılan işletmeleri görmek için çöp kutusu simgesine tıklayın. Oradan `Restore Business` işlemini yapabilirsiniz. Kalıcı silme, ancak işletme çöp kutusunda 30 günden uzun süre kaldıktan sonra mümkündür.

## Bulut sürümü

Bulut sürümünde yedekleri sizin için hizmet tutar. Yine de `Backup` düğmesiyle kendi yedeğinizi indirebilirsiniz; bunu her yıl sonunda yapmak akıllıca olur.

## Masaüstü: iş yeri dışında otomatik bir kopya

Masaüstü sürümü tüm işletmeleri tek bir veri klasöründe tutar. Bu klasörü, bir bulut depolama hizmetinin eşitlediği bir klasörün içine taşırsanız her değişiklik otomatik olarak bilgisayarınızın dışına kopyalanır: bkz. [İşletmeyi taşıma](/admin/moving-data/). Bu yararlı bir ek önlemdir, ama tarihli yedeklerin yerini tutmaz; çünkü yapılan bir hata da eşitlenir.
