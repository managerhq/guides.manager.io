---
title: "Manager'ı kurun ve bir işletme oluşturun"
navTitle: "Kurulum ve işletme oluşturma"
description: "Masaüstü sürümünü indirin, kurun, ilk işletmenizi oluşturun ve bilgilerini girin."
sourceHash: "33e4dbfb909d"
---
Bu kılavuzda ücretsiz masaüstü sürümü kullanılmaktadır. Bulut veya sunucu sürümünü kullanıyorsanız [Bir işletme oluşturun](#create-a-business) bölümüne geçin: oradan sonrası her sürümde aynıdır.

## İndirin ve kurun

1. [www.manager.io/download](https://www.manager.io/download/) adresine gidin.
2. Bilgisayarınıza uygun dosyayı indirin ve açın.

| Sistem | Gereken | Dosya |
|---|---|---|
| Windows | Windows 10 (64 bit) veya daha yenisi | `Manager-x64.appx` |
| macOS | macOS 12 veya daha yenisi | Apple Silicon için `Manager-arm64.dmg`, Intel için `Manager-x64.dmg` |
| Linux | Ubuntu 20.04, Fedora 38 veya daha yenisi (64 bit) | `Manager-x86_64.AppImage` |

Kullanmak için hesap, lisans anahtarı veya internet bağlantısı gerekmez.

## Bir işletme oluşturun

Manager açıldığında `Businesses` ekranını görürsünüz. Bu ekran, Manager'da tuttuğunuz bütün işletmeleri listeler. İlk açılışta boştur.

1. Önce `Add Business`, sonra `Create New Business` düğmesine tıklayın.
2. `Business Name` alanına işletmenin adını yazın.
3. `Create New Business` düğmesine tıklayın.

Manager yeni işletmeyi açar. Sol tarafta alt alta dört sekme vardır: `Summary`, `Journal Entries`, `Reports` ve `Settings`.

::: tip Tek işletme mi, birkaç işletme mi?
Manager'da bir “işletme”, tek bir defter takımı demektir. İki ayrı tüzel kişiliği yönetiyorsanız iki işletme oluşturun. Birkaç şubesi veya faaliyeti olan tek bir tüzel kişiliği yönetiyorsanız tek bir işletme oluşturun ve [bölümleri](/accountants/divisions-and-projects/) kullanın.
:::

## İşletme bilgilerinizi girin

1. `Settings` sekmesine gidin.
2. `Business Details` kutucuğuna tıklayın.
3. Adı ve adresi girin. Bunlar faturalarınızın ve diğer belgelerinizin en üstüne yazdırılır.
4. Logo eklemek için `Image` alanını kullanın.
5. `Update` düğmesine tıklayın.

`Address` tek bir kutudur ve yazdığınız gibi yazdırılır. Müşterilerin sizden ihtiyaç duyduğu her şeyi buraya yazın: posta adresi, telefon numarası, e-posta adresi. Vergi numarası veya ticaret sicil numarası da buraya ya da `Business Details` formuna yerleştirilen bir [özel alana](/customize/custom-fields/) yazılabilir.

::: note İki ad
Bir işletmenin iki adı vardır. İşletmeyi oluştururken yazdığınız ad, dosyasının adıdır ve `Businesses` ekranında görünen de odur. `Business Details` altındaki `Business Name` ise faturalara ve raporlara yazdırılan addır. İkisi farklı olabilir: listede kısa bir ad, belgelerde tam ticaret unvanı. `Business Name` alanını boş bırakırsanız belgelerde ilk ad görünür.
:::

## Para biriminizi ve biçimleri ayarlayın

Yine `Settings` sekmesinde:

- `Currencies` → `Base Currency`: kodu (örneğin USD), adı ve simgeyi girin. Ana para birimi, raporlarınızın düzenlendiği para birimidir. İşlem girmeye başlamadan önce ayarlayın.
- `Date & Number Format`: tarihlerin, saatlerin ve sayıların nasıl gösterileceğini ve tarih seçtiğiniz takvimde haftanın hangi gün başlayacağını seçin. Bu biçimler bu işletmeye aittir. Başka bir işletme farklı biçimler kullanabilir.

Birden fazla para birimiyle çalışıyorsanız [Çoklu para birimi](/currencies/how-it-works/) kılavuzunu daha sonra okuyun. Şimdilik buna ihtiyacınız yok.

## Verileriniz siz çalışırken kaydedilir

İşletmenin tamamı için bir Kaydet düğmesi yoktur. Bir formda `Create` veya `Update` düğmesine her tıkladığınızda değişiklik diske yazılır.

Her işletme tek bir dosyadır; dosya işletmenin adını taşır ve uzantısı `.manager` olur. Masaüstü sürümünde bu dosyalar, Belgeler klasörünüzün içindeki `Manager.io` adlı klasörde durur. Onları güvende tutmak için yedek alın: bkz. [Yedekleme ve geri yükleme](/admin/backup/).

## Sıradaki adımlar

- [Programı tanıyın](/start/tour/)
- [Sekmelerinizi seçin](/start/tabs/)
- [İlk işlemleriniz](/start/first-transactions/)
- [Bir deneme işletmesinde alıştırma yapın](/start/practice-business/)
