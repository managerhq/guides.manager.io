---
title: "Uzantılar"
description: "Ülkenizin vergilerini ayarlayan, hesap planı oluşturan, belge temaları sağlayan ve daha fazlasını yapan eklentiler."
sourceHash: "388f8d754fd8"
---
Uzantılar, Manager'a herkes için yerleşik olarak gelmeyen şeyler ekler: ülkeye özgü vergi ayarları ve beyannameleri, hazır hesap planları, belge tasarımları ve belirli işler için araçlar.

## Uzantı bulma ve açma

Üst çubuktaki `Extensions` bağlantısına tıklayın. Dizin, mevcut uzantıları bölgeye göre gruplandırılmış ve dilinize uygun olarak listeler.

Bulacaklarınız arasında şunlar vardır:

| Tür | Örnekler |
|---|---|
| Kurulum araçları | Hesap planı oluşturucu; ayarları bir işletmeden diğerine kopyalayan bir araç |
| Görünüm | Belge temaları |
| Ülke paketleri | Aralarında Avustralya, Birleşik Krallık, İrlanda, Yeni Zelanda, Hollanda, Güney Afrika, Birleşik Arap Emirlikleri, Suudi Arabistan, Bahreyn, Umman ve Gana'nın da bulunduğu belirli ülkeler için vergi kodları, vergi beyannameleri ve bordro yardımcıları |
| Topluluk | Diğer kullanıcıların yazdığı uzantılar |

Açmak için bir uzantıya tıklayın. Uzantı, çalışmanızın yanındaki bir panelde açılır.

::: tip Kuruluma buradan başlayın
Ülkeniz için bir paket varsa, vergi kodlarını elle oluşturmadan önce onu çalıştırın. Zaman kazandırır ve raporlama kategorilerinin doğru olmasını sağlar.
:::

## Bir uzantı neler yapabilir

Uzantı, Manager'ın programlama arayüzü üzerinden işletmenizin verileriyle çalışan küçük bir web sayfasıdır. **Sizin adınıza** hareket eder: yalnızca kendi kullanıcınızın izinli olduğu şeyleri görebilir ve değiştirebilir. Kendine daha fazla erişim veremez.

Bu aynı zamanda bir uzantının verilerinizi değiştirebileceği anlamına gelir. Değişiklik yapan bir uzantıyı çalıştırmadan önce [yedek](/admin/backup/) alın.

## Özel düğmeler

Özel düğme, bir uzantıyı belirli bir ekrana yerleştirir; böylece ihtiyaç duyduğunuz yerde tek tıkla erişilebilir olur.

`Settings` → `Custom Buttons` bölümüne gidin ve `New Custom Button` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Name` | Düğmenin üzerindeki etiket |
| Kaynak | https ile başlayan harici bir web adresi ya da sayfanın kendi HTML'i |
| `Placement` | Düğmenin görüneceği ekran, örneğin satış faturası görüntüleme ekranı |

## Kendi uzantınızı yazma

Bir web sayfası yazabiliyorsanız uzantı da yazabilirsiniz. Uzantı, [API](/admin/api/) bölümünde anlatılan aynı arayüz üzerinden Manager ile iletişim kurar. Geliştirici belgeleri [www.manager.io](https://www.manager.io/extend/) adresindedir.

## Eski betik uzantıları

Önceki türde uzantı kullanmış olan işletmeler bunları `Settings` → `Obsolete Features` altında bulur. Eski dosyaların çalışmaya devam etmesi için tutulurlar ve yeni hiçbir şey için kullanılmamalıdırlar.
