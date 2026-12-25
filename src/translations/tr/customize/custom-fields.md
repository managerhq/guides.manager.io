---
title: "Özel alanlar"
description: "Formlara kendi alanlarınızı ekleyin: faturalarda sipariş numarası, müşterilerde vergi numarası, satırlarda seri numarası."
sourceHash: "5227818c96b7"
---
Manager'ın formlarında her işletmenin ihtiyaç duyduğu alanlar bulunur. Özel alanlar, yalnızca sizin işletmenizin ihtiyaç duyduğu alanları eklemenizi sağlar.

Örnekler:

- Satış faturalarında “Sipariş numarası”
- Müşterilerde ve satıcılarda “Vergi numarası”
- Satışları kişi bazında raporlamak için satış faturalarında “Satış temsilcisi” açılır listesi
- Faturanın her satırında “Seri numarası”
- Duran varlıklarda “Garanti bitiş tarihi”
- Envanter ürünlerinde ürün fotoğrafı

## Özel alan oluşturma

`Settings` → `Custom Fields` bölümüne gidin. Alanlar türlerine göre düzenlenmiştir:

| Tür | İçeriği | Örnek |
|---|---|---|
| `Text Custom Fields` | Tek satır, bir paragraf veya açılır listeden yapılan bir seçim | Sipariş numarası, notlar, satış temsilcisi |
| `Number Custom Fields` | Bir sayı | Ağırlık, saat |
| `Date Custom Fields` | Bir tarih | Garanti bitiş tarihi |
| `Checkbox Custom Fields` | Evet veya hayır | “İmzalı sözleşme alındı” |
| `Multiple Value Custom Fields` | Bir listeden birden çok seçim | Etiketler |
| `Image Custom Fields` | Bir resim | Ürün fotoğrafı, imza |

İstediğiniz türü açın ve `New Custom Field` düğmesine tıklayın.

| Ayar | Ne işe yarar |
|---|---|
| `Name` | Formda görünen etiket |
| `Placement` | Alanın hangi formlarda görüneceği. Bir alan birden çok forma yerleştirilebilir: örneğin “Vergi numarası” alanı hem müşterilere hem satıcılara |
| `Position` | Bir sayı. Sayısı küçük olan alanlar önce gelir |
| `Description` | Alanın altında gösterilen yardım metni |
| `Show custom field on printed documents` | Alanı belgede yazdırır |
| `Show at the top of printed documents` | Alanı belgenin altı yerine üst kısmında yazdırır |
| `Exclude from copying or cloning` | Belge klonlandığında veya başka bir türe kopyalandığında değer aktarılmaz |
| `Inactive` | Daha önce girilmiş değerleri kaybetmeden alanı gizler |

Metin alanlarında ayrıca türü (tek satır, paragraf, açılır liste) ve açılır liste için her satıra bir tane olmak üzere seçenekleri belirleyebilirsiniz.

## Alanlar nerelere yerleştirilebilir

İşletme ayrıntılarına; banka hesaplarına, müşterilere, satıcılara, personele, envanter ürünlerine, stok dışı ürünlere, duran varlıklara ve maddi olmayan varlıklara, sermaye hesaplarına ve özel hesaplara, vergi kodlarına ve klasörlere; ayrıca hemen hemen her tür belgeye.

Satış teklifleri, siparişler, faturalar, alacak dekontları, sevk irsaliyeleri, borç dekontları, mal makbuzları ve stok transferlerinde bir alanı belgenin bütününe ya da **her satıra** yerleştirebilirsiniz.

## Bir özel alanla neler yapabilirsiniz

| Kullanım | Nasıl |
|---|---|
| Listede sütun olarak göstermek | Sekmedeki `Edit columns` düğmesi |
| Ona göre arama yapmak | `Search` kutusu bu alanın içinde de arar |
| Ona göre filtrelemek ve toplam almak | [Gelişmiş sorgu](/reports/custom-reports/) |
| Belgelerde yazdırmak | `Show custom field on printed documents` seçeneği veya alanı bir [altbilgiye ya da temaya](/customize/themes-and-footers/) koymak |
| Varsayılan bir değer vermek | Sekmedeki `Form Defaults` düğmesi |
| Satışları ona göre raporlamak | `Reports` → `Sales Invoice Totals by Custom Field` |
| Birçok kayıtta bir kerede doldurmak | `Batch Update`: bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/) |

## Müşterilerdeki özel alanlar belgelerine aktarılır

Müşterideki bir alan, örneğin vergi numarası, bir altbilgi veya tema aracılığıyla o müşterinin faturalarında yazdırılabilir. Böylece bilgiyi yalnızca bir kez girersiniz.

## Satırlardaki sayı alanları

Satırlara yerleştirilen bir sayı özel alanı, yazdırılan belgede sütunun altında bir toplam gösterir. “Genişlik” alanında olduğu gibi toplamın bir anlamı yoksa alanda `Hide total amount` kutusunu işaretleyin.

## Özel alan mı, proje mi, bölüm mü, hesap mı?

| İstediğiniz | Kullanın |
|---|---|
| Ek bilgi kaydetmek ve belki ona göre filtrelemek | Özel alan |
| Bir işin kârını görmek | [Proje](/accountants/divisions-and-projects/) |
| Bir şubenin kâr ve zarar tablosunu ve bilançosunu görmek | [Bölüm](/accountants/divisions-and-projects/) |
| Finansal tablolarda bir toplam görmek | Hesap |

## Eski işletmeler

Uzun zaman önce oluşturulmuş işletmelerin alanları `Settings` → `Obsolete Features` → `Classic Custom Fields` altında olabilir. Yeni alanlar `Custom Fields` altında oluşturulmalıdır.
