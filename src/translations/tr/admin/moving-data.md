---
title: "Şirketi taşıma ve verilerinizin bulunduğu yer"
navTitle: "Şirketi taşıma"
description: "Manager verilerinizi nerede saklar, bir şirket başka bir bilgisayara veya başka bir sürüme nasıl taşınır ve muhasebecinizle nasıl paylaşılır."
---
## Verileriniz nerede

Her şirket, adını şirketten alan, `.manager` uzantılı tek bir dosyadır. Tüm sürümler aynı biçimi kullanır.

Masaüstü ve sunucu sürümlerinde dosyalar bir **veri klasöründe** durur. Varsayılan olarak bu, Belgeler klasörünüzün içindeki `Manager.io` adlı klasördür.

| Veri klasörünün içinde | Ne içerir |
|---|---|
| ``Businesses`` | Her şirket için bir `.manager` dosyası |
| ``Blobs``, ``Packs`` | Ek dosyaların içeriği |
| ``Trash`` | Kaldırdığınız şirketler |
| ``Users`` | Kullanıcı hesapları (sunucu sürümü) |

`Businesses` ekranı, her açıldığında ``Businesses`` klasöründe bulduğu `.manager` dosyalarını listeler. Defterlerinize ilişkin hiçbir şey programın kendi içinde saklanmaz.

Daha eski versiyonlardan kalan kurulumlar, verilerini bunun yerine sisteminizin uygulama verileri klasöründe tutuyor olabilir. Manager, şirketlerinizi orada bulursa o klasörü kullanmayı sürdürür.

### Veri klasörünü değiştirme (masaüstü)

Menüyü kullanın: `File` → `Change Data Folder...`. Klasörü seçin ve Manager'ı yeniden başlatın. `File` → `Reset Data Folder` komutu varsayılan klasöre döner.

Klasörü değiştirmek dosyalarınızı taşımaz. Eski klasörün içeriğini, Manager kapalıyken, yeni klasöre kendiniz kopyalayın.

Değiştirmek için nedenler: verilerinizi farklı bir diske veya bir bulut depolama hizmetinin eşitlediği bir klasörün içine koymak.

::: warning Aynı anda tek bilgisayar
Veri klasörünü eşitlemek size başka bir yerde bir kopya sağlar. Manager'ı çok kullanıcılı yapmaz. Aynı şirketi asla iki bilgisayarda aynı anda açmayın: birbiriyle çakışan kopyalar oluşur. Birkaç kişinin aynı anda çalışması için sunucu veya bulut sürümünü kullanın.
:::

## Şirketi başka bir bilgisayara taşıma

1. Eski bilgisayarda: şirketi açın, `Backup` düğmesine tıklayın, ek dosya kullanıyorsanız `Attachments` seçeneğini işaretleyin ve dosyayı kaydedin.
2. Dosyayı yeni bilgisayara aktarın.
3. Yeni bilgisayarda: Manager'ı kurun, ardından `Add Business` → `Import Business` seçeneğine tıklayın ve dosyayı seçin.

Bu işlem Windows, macOS ve Linux arasında çalışır.

Yeni bilgisayardaki Manager aynı versiyon veya daha yeni bir versiyon olmalıdır. Emin değilseniz önce oraya en son versiyonu kurun.

## Sürümler arasında taşıma

Aynı iki adım, bir şirketi masaüstü, sunucu ve bulut sürümleri arasında her yönde taşır:

1. Şirketin şu anda bulunduğu yerde `Backup` düğmesine tıklayın.
2. Gitmesi gereken yerde `Add Business` → `Import Business` seçeneğini kullanın.

| Nereden → nereye | Notlar |
|---|---|
| Masaüstü → Bulut veya Sunucu | Sonrasında ekibiniz için kullanıcılar ekleyin. Kimse yanlış yere veri girmesin diye masaüstü kopyasını kullanmayı bırakın veya kaldırın |
| Bulut veya Sunucu → Masaüstü | Kullanıcı hesapları şirket dosyasının parçası değildir ve masaüstü sürümünde oturum açma yoktur |
| Sunucu → Bulut veya bir sunucu → başka bir sunucu | Kullanıcı hesapları taşınmaz: onları yeniden oluşturun. Her kullanıcı adı için belirlenen izinler şirketin içinde saklanır; bu yüzden aynı kullanıcı adına sahip bir kullanıcıya şirket atandığında izinler yeniden geçerli olur |

## Muhasebecinizle çalışma

| Düzen | Nasıl |
|---|---|
| İkiniz de masaüstü sürümünü kullanıyorsunuz | Bir yedek gönderin. Muhasebeciniz onu içeri aktarır, çalışır ve size bir yedek geri gönderir; siz de onu içeri aktarırsınız. İki kopya birleştirilemediği için **bu süre boyunca yalnızca biriniz veri girebilir** |
| Bulut veya sunucu sürümünü kullanıyorsunuz | Muhasebecinizi kullanıcı olarak ekleyin. İkiniz de aynı şirkette, isterseniz aynı anda çalışırsınız |
| Muhasebecinizin yalnızca bakması gerekiyor | Bir yedek gönderin. İncelemek için içeri aktarır ve size yapılacak değişikliklerin bir listesini gönderir |

Manager'ı bilen bir muhasebeci bulmak için [www.manager.io](https://www.manager.io/accountants/) adresindeki rehbere bakın.

## Şirketi kopyalama

Riskli bir şeyi denemek veya var olan bir şirketle aynı kurulumla yeni bir şirkete başlamak için:

1. Bir yedek alın.
2. Yedeği içeri aktarın. Adının sonunda bir sayı bulunan ikinci bir şirket olarak gelir.
3. Yeniden adlandırın: şirketi açın ve üstteki adın yanında bulunan `Rename` düğmesine tıklayın.

`Extensions` altında ayrıca, kurulumu işlemler olmadan bir şirketten diğerine kopyalayan bir araç da vardır.

## Şirketi yeniden adlandırma

Şirketi açın ve adının yanındaki `Rename` düğmesine tıklayın. Diskteki dosya da yeniden adlandırılır.

Bu, yalnızca `Businesses` listesindeki adı değiştirir. Faturalara ve raporlara yazdırılan ad, `Settings` → `Business Details` altındaki `Business Name` alanıdır ve orada değiştirilir. Bu değişikliklerin hiçbiri muhasebe verilerinize veya daha önce aldığınız yedeklere dokunmaz.

## Açılmayan bir dosya

| İleti | Anlamı | Ne yapmalı |
|---|---|---|
| Daha yeni bir versiyon gerekiyor | Dosya en son, kullandığınızdan daha yeni bir Manager ile kaydedilmiş | Manager'ı güncelleyin |
| Veritabanı bozuk | Dosya, çoğunlukla bir disk sorunu veya yarıda kesilen bir eşitleme yüzünden hasar görmüş | En son yedeğinizi geri yükleyin. İleti ayrıca teknik kullanıcılar için bir kurtarma yöntemini de açıklar |
