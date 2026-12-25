---
title: "Temalar ve altbilgiler"
description: "Faturaların ve diğer belgelerin görünümünü değiştirin ve alt kısma banka bilgileri ve koşullar gibi metinler ekleyin."
sourceHash: "6bffc3093548"
---
Yazdırılan bir belgenin görünümünü üç şey belirler:

| Ne | Neyi belirler | Emek |
|---|---|---|
| İşletme ayrıntıları | Üst kısımdaki adınız, adresiniz ve logonuz | Bir dakika |
| Altbilgiler | Alt kısımdaki metin: ödeme bilgileri, koşullar, notlar | Birkaç dakika |
| Temalar | Bütün sayfa düzeni | Daha fazla. HTML bilgisi veya yardım gerekir |

Çoğu işletmeye yalnızca ilk ikisi yeter.

## İşletme ayrıntıları

`Settings` → `Business Details`. Adınızı ve adresinizi girin ve `Image` alanına logonuzu ekleyin. Bunlar her belgede görünür.

## Altbilgiler

Altbilgi, belgenin alt kısmında yazdırılan bir metin bloğudur. Tipik altbilgiler:

- Ödeme için banka hesabı bilgileri
- Ödeme koşulları ve gecikme ücreti politikası
- Bir teşekkür notu
- Ülkenizin faturalarda bulunmasını zorunlu kıldığı yasal metin

### Altbilgi oluşturma

1. `Settings` → `Footers` bölümüne gidin.
2. Belge türünü seçin: satış faturaları, satış teklifleri, satın alma siparişleri, maaş bordroları vb. Her türün kendi listesi vardır.
3. `New Footer` düğmesine tıklayın.
4. Kendi kullanımınız için bir `Name` ve altbilginin metni için `Content` girin.

`Content` alanı düz metin veya HTML olabilir. Form, ekleyebileceğiniz birleştirme etiketlerini listeler: bunlar, belge yazdırılırken belgedeki değerlerle değiştirilen yer tutuculardır.

Düz metin satır sonlarını korur. HTML ise görünümü denetlemenizi sağlar:

| İstediğiniz | İçerik |
|---|---|
| Küçük gri harflerle koşullar | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| İmza için boş bir kutu | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Banka bilgileri ve koşullar gibi her belgede aynı olan metinler için altbilgi kullanın. Bir belgeden diğerine değişen şeyler için [özel alan](/customize/custom-fields/) kullanın. Biçimlendirilmiş metni bir açıklamaya veya metin özel alanına değil, altbilgiye koyun: açıklama ve metin özel alanları yazıldığı gibi yazdırılır, dolayısıyla oradaki HTML kod olarak görünür.

### Altbilgi kullanma

Belgede, altbilgiyi `Footers` alanında seçin. Birden fazla seçebilirsiniz: art arda yazdırılırlar.


O türdeki her yeni belgede bir altbilgi bulunması için onu sekmedeki `Form Defaults` içinde ayarlayın: `Sales Invoices` sekmesini açın, `Form Defaults` düğmesine tıklayın, altbilgiyi seçin, `Update` düğmesine tıklayın.

### Altbilgilerde resimler

İmza veya ödeme QR kodu gibi bir resim eklemek için resmin, altbilginin HTML'ine Base64 biçiminde bir `<img>` etiketi olarak gömülmesi gerekir.

## Başlıklar

Her belge türünde bir `Custom title` onay kutusu vardır. Varsayılan başlığı değiştirmek için onu işaretleyin: “Fatura” yerine “Vergi Faturası”, bir teklif için “Proforma”.

## Temalar

Tema, belgelerin standart sayfa düzenini kendi tasarımınızla değiştirir.

### Hazır bir tema edinme

Üst çubuktaki `Extensions` bağlantısını açın ve tema uzantısını arayın. Hiçbir şey yazmadan yükleyebileceğiniz tasarımlar sunar. Bkz. [Uzantılar](/customize/extensions/).

### Kendi temanızı oluşturma

1. `Settings` → `Themes` bölümüne gidin ve `New Theme` düğmesine tıklayın.
2. Temaya bir `Name` verin.
3. `Template` alanı tasarımı içerir. Yeni bir tema, çalışan bir iskeletle başlar.

Tema, kendi stilleri ve betiği olan eksiksiz bir HTML sayfasıdır. Bir belge gösterildiğinde sayfa belgenin verilerini yükler ve yerleştirir. İskeletteki yorumlar verileri açıklar ve iskeleti, istediğiniz tasarımın tarifiyle birlikte bir yapay zekâ asistanına vermenizi önerir; bu, HTML öğrenmeden tema elde etmenin pratik bir yoludur.

Liquid şablon diliyle yazılmış eski sürüm temaları (`{{ business.name }}` gibi etiketlerden tanınır) hâlâ çalışır, ancak yeni temalar güncel biçimi kullanmalıdır.

### Tema uygulama

- Tek bir belgede: `Custom theme` kutusunu işaretleyin ve temayı seçin.
- Bir türdeki her yeni belgede: o sekmedeki `Form Defaults` içinde ayarlayın.

Temanın kendine ait bir önizlemesi yoktur. Temayı kullanan bir belgeyi ikinci bir tarayıcı sekmesinde açık tutun ve her değişiklikten sonra yenileyin.

## Belgede neler görünür

Yazdırılan bir belgedeki birçok şey temayla değil, belgenin kendisindeki onay kutularıyla belirlenir:

| Onay kutusu | Etkisi |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Bu sütunları gösterir |
| `Show tax amount column` | Satır başına vergiyi gösterir |
| `Show item images` | Her satırda ürünün resmini gösterir |
| `Hide` → `Due date`, `Balance due` | Bunları belgeye koymaz |
| `Total amount in base currency` | Yabancı para birimli faturalara kendi para biriminizde bir toplam ekler |
| `Hide item name on printed documents` (üründe) | Yalnızca ürün kodunu yazdırır |

Her zaman istediklerinizi `Form Defaults` içinde ayarlayın.

Tarih ve sayı biçimleri `Settings` → `Date & Number Format` bölümünden gelir.
