---
title: "Sunucu sürümü"
description: "Manager'ı kendi bilgisayarınızda çalıştırın; böylece tüm ekibiniz onu tarayıcılarından kullanabilsin. Kurulum, seçenekler ve bakım."
sourceHash: "6dc7d03bb100"
---
Sunucu sürümü, Manager'ın sizin denetiminizdeki bir bilgisayarda özel bir web sitesi olarak çalışan hâlidir. Ekibinizdeki herkes onu bir web tarayıcısında açar ve aynı işletmelerde aynı anda çalışır.

Kendiniz bir sunucu işletmek istemiyorsanız, [bulut sürümü](https://www.manager.cloud) aynı şeyin sizin için barındırılan hâlidir.

## Nelere ihtiyacınız var

- İnsanların erişmesi gerektiği sürece açık kalan bir bilgisayar: Windows, macOS veya Linux.
- Her kişinin cihazında bir web tarayıcısı.

Veritabanı veya başka bir yazılım gerekmez.

## Kurulum ve başlatma

1. Sisteminize uygun sunucu sürümünü [www.manager.io](https://www.manager.io/server-edition/) adresinden indirin ve arşivden çıkarın.
2. Başlatın:
   - Windows: `ManagerServer.exe` dosyasına çift tıklayın.
   - macOS veya Linux: bir terminalde `./ManagerServer` komutunu çalıştırın.
3. Bir pencere sunucunun çalıştığını gösterir. Onu açık bırakın. Kapatırsanız sunucu durur.
4. Aynı bilgisayarda bir tarayıcı açın ve `http://localhost:5000` adresine gidin.

İlk seferde kullanıcı adı olarak `administrator` hazır gelir ve parolasını siz belirlersiniz.

## Başkalarının bağlanmasına izin verme

Ağınızdaki diğer kişiler, `http://` ile başlayıp sunucu bilgisayarının adı veya adresi ve `:5000` ile devam eden adresi açar, örneğin `http://office-pc:5000`.

- Sunucu bilgisayarının güvenlik duvarında o bağlantı noktasına gelen bağlantılara izin verin.
- Her kişi için bir kullanıcı oluşturun: bkz. [Kullanıcılar ve izinler](/admin/users-and-permissions/).

## Seçenekler

Sunucunun çalışma biçimini değiştirmek için onu seçeneklerle başlatın.

| Seçenek | Ne yapar | Örnek |
|---|---|---|
| `--urls` | Dinlenecek adresi ve bağlantı noktasını belirler | `--urls http://*:8080` |
| `--path` | Veri klasörünü belirler | `--path /srv/manager-data` |
| `--smtp` | Kullanıcıların unuttukları parolaları e-postayla sıfırlamasını sağlar | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Bir kapsayıcı imajı vardır.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Veriler kapsayıcının içinde `/data` konumundadır: güncellemelerden sonra da kalması için, yukarıdaki gibi bir birimde (volume) tutun. Kapsayıcının içinde sunucu 8080 numaralı bağlantı noktasını dinler.

## Ofisinizin dışından erişim

Manager bağlantıyı kendisi şifrelemez. İnternetten erişilebilir kılmadan önce onu HTTPS sağlayan bir ters vekil sunucunun (reverse proxy) arkasına koyun veya ona bir VPN üzerinden ulaşın. Bu cümle size bir şey ifade etmiyorsa bunun yerine bulut sürümünü kullanın: bu işi yanlış yapmak hesaplarınızı açıkta bırakır.

Ayrıca her kullanıcı için çok faktörlü kimlik doğrulamayı açın.

## Veriler nerede

Sunucunun başlarken ekrana yazdığı veri klasöründe. Varsayılan olarak bu, sunucuyu çalıştıran hesabın Belgeler klasörünün içindeki `Manager.io` klasörüdür. İçinde neler olduğunu öğrenmek için bkz. [İşletmeyi taşıma](/admin/moving-data/).

## Yedekleme

**Veri klasörünün tamamını** düzenli olarak yedekleyin: işletmeler, ek dosyalar ve kullanıcılar. Onu başka bir makineye veya bulut depolamaya kopyalayın. İşletmeler tek tek, tarayıcıdan `Backup` düğmesiyle de yedeklenebilir. Bkz. [Yedekleme ve geri yükleme](/admin/backup/).

## Güncelleme

1. Veri klasörünü yedekleyin.
2. Sunucuyu durdurun.
3. Program dosyalarını yeni versiyonla değiştirin. Docker kullanıyorsanız yeni imajı çekin ve kapsayıcıyı yeniden oluşturun.
4. Sunucuyu başlatın.

Veri klasörünüz programdan ayrıdır ve ona dokunulmaz. İşletmeler ilk açıldıklarında yükseltilir. Sonrasında eski bir versiyona dönemezsiniz; önce yedek almanızın nedeni budur.

## Unutulan yönetici parolası

1. Sunucuyu durdurun.
2. Veri klasöründe ``Users`` klasörünü açın ve `administrator` adlı dosyayı silin.
3. Sunucuyu başlatın. Sizden yeni bir yönetici parolası oluşturmanız istenir.

Sunucu bu yöntemi her başladığında ekrana yazar.

## Masaüstünden sunucuya geçiş

Her işletme için: masaüstünde `Backup` düğmesine, ardından sunucuda `Add Business` → `Import Business` seçeneğine tıklayın. Bkz. [İşletmeyi taşıma](/admin/moving-data/).
