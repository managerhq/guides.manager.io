---
title: "Her işlem hangi kayıtları oluşturur"
description: "Başvuru: vergi, stok ve yabancı para etkileri dahil, Manager'ın her belge türünden türettiği borç ve alacak kayıtları."
sourceHash: "68c539744401"
---
Manager belgeleri saklar ve büyük defteri onlardan türetir. Bu sayfa, her belgenin hangi kayıtları oluşturduğunu listeler. Bir belgenin etkisini öngörmek, bir rakamı açıklamak veya [API](/admin/api/) üzerinden belge oluşturan bir yazılım yazarken bu sayfadan yararlanın.

Kurallar:

- **B** borç, **A** alacak kaydıdır.
- Aksi belirtilmedikçe kayıtların tarihi belgenin tarihidir.
- “Satırın hesabı”, satırda seçilen hesap ya da satırdaki kalemin belirlediği hesap demektir.
- Kontrol hesaplarına her zaman alt hesaplarıyla birlikte kayıt yapılır: müşteri, satıcı, personel, varlık ve benzeri.
- Tutarlar, belgenin döviz kuruyla ana para birimine çevrilir.

## Kayıt oluşturmayan belgeler

Bunlar niyetleri veya fiziksel hareketleri kaydeder. Hiçbir zaman bir hesap bakiyesini etkilemezler.

| Belge | Etki |
|---|---|
| Satış teklifi, satın alma teklifi | Yok |
| Satış siparişi | `Qty reserved` |
| Satın alma siparişi | `Qty on order` |
| Sevk irsaliyesi | `Qty on hand` azalır. `Qty to deliver` azalır; mallar henüz faturalanmamışsa bunun yerine `Qty to invoice` artar |
| Mal makbuzu | `Qty on hand` artar. `Qty to receive` azalır; mallar henüz faturalanmamışsa bunun yerine `Qty awaiting invoice` artar |
| Stok transferi | `Qty on hand` konumlar arasında yer değiştirir |

Bkz. [Manager'ın izlediği miktarlar](/inventory/quantities/).

## Banka ve nakit

### Tahsilat

| | Hesap |
|---|---|
| B | Banka veya nakit hesabı (`Cash & cash equivalents` içinde), toplam tutar için |
| A | Satırın hesabı, her satırın net tutarı için |
| A | Vergi kodunun hesabı (normalde `Tax payable`), her satırdaki vergi için |

Ek etkiler:

- Envanter ürünü içeren bir satır peşin satıştır: ayrıca Satış faturası başlığı altında gösterilen satışların maliyeti kayıt çiftini oluşturur; `Qty on hand` ve `Qty owned` değerlerini azaltır.
- Hesabı olmayan bir satır `Suspense` hesabına kaydedilir.
- `Fixed total` seçeneği kullanıldığında, toplam ile satırlar arasındaki her fark `Suspense` hesabına kaydedilir.

### Ödeme

| | Hesap |
|---|---|
| B | Satırın hesabı, her satırın net tutarı için |
| B | Vergi kodunun hesabı, her satırdaki vergi için |
| A | Banka veya nakit hesabı, toplam tutar için |

Envanter ürünü içeren bir satır `Inventory on hand` hesabını borçlandırır; `Qty on hand` ve `Qty owned` değerlerini artırır.

### Hesaplar arası transfer

| | Hesap |
|---|---|
| B | Paranın girdiği banka hesabı |
| A | Paranın çıktığı banka hesabı |

İki banka hesabına doğrudan kayıt yapılır. `Inter Account Transfers` hesabı yalnızca, bir transfer her biri bu hesaba kodlanmış ayrı bir ödeme ve tahsilat olarak kaydedildiğinde kullanılır: bkz. [Hesaplar arası transferler](/banking/transfers/).

### Banka mutabakatı

Kayıt oluşturmaz. Bir ekstre bakiyesini bankadan geçmiş işlemlerle karşılaştırır.

## Satışlar

### Satış faturası

| | Hesap |
|---|---|
| B | `Accounts receivable` (müşteri, bu fatura), toplam tutar için |
| A | Satırın hesabı, her satırın net tutarı için. Envanter ürünü için: `Inventory - sales` veya ürünün özel gelir hesabı |
| A | Vergi kodunun hesabı, vergi için |

Envanter ürünü içeren her satır için ayrıca:

| | Hesap | Tutar |
|---|---|---|
| B | `Inventory - cost` veya ürünün özel gider hesabı | Miktar × ürünün fatura tarihindeki birim maliyeti |
| A | `Inventory on hand` | Aynı tutar |

Seçenekler:

| Seçenek | Kayıt |
|---|---|
| `Rounding` | Yuvarlama farkı `Rounding expense` hesabına |
| `Withholding tax` | Kesilen tutar için B `Withholding tax receivable` (müşteri), A `Accounts receivable` |

Miktarlar: `Qty owned` azalır. `Qty to deliver` artar; `Also acts as delivery note` işaretliyse bunun yerine `Qty on hand` azalır. Mallar faturadan önce teslim edildiyse `Qty to invoice` azalır ve `Qty to deliver` değişmez.

### Alacak dekontu

Satış faturasının tersi.

| | Hesap |
|---|---|
| B | Satırın hesabı, net tutar |
| B | Vergi kodunun hesabı, vergi |
| A | `Accounts receivable` (müşteri; seçilen fatura ya da otomatik olarak eşleştirilen fatura) |

Envanter ürünleri için: alacak dekontu tarihindeki birim maliyetiyle B `Inventory on hand`, A `Inventory - cost`.

### Geç ödeme ücreti

| | Hesap |
|---|---|
| B | `Accounts receivable` (müşteri, fatura) |
| A | `Late payment fees` |

### Faturalanabilir süre

| Ne zaman | B | A |
|---|---|---|
| Girildiğinde | `Billable time` (müşteri) | `Billable time - movement` |
| Faturalandığında, fatura tarihinde | `Billable time - movement` | `Billable time` (müşteri) |
| | (fatura satırı da `Billable time - invoiced` hesabını alacaklandırır) | |
| Silindiğinde, silme tarihinde | `Billable time - movement` | `Billable time` (müşteri) |

### Stopaj vergisi makbuzu

| | Hesap |
|---|---|
| B | `Withholding tax` |
| A | `Withholding tax receivable` (müşteri) |

## Satın almalar

### Satın alma faturası

| | Hesap |
|---|---|
| B | Satırın hesabı, net tutar. Envanter ürünü için: `Inventory on hand` |
| B | Vergi kodunun hesabı, vergi |
| A | `Accounts payable` (satıcı, bu fatura), toplam tutar için |

Seçenekler:

| Seçenek | Kayıt |
|---|---|
| `Freight-in` | Nakliye tutarı, değerleriyle orantılı olarak stok satırlarına eklenir |
| `Withholding tax` | B `Accounts payable`, A `Withholding tax payable` (satıcı) |

Miktarlar: `Qty owned` artar. `Qty to receive` artar; `Also acts as goods receipt` işaretliyse bunun yerine `Qty on hand` artar. Mallar faturadan önce teslim alındıysa `Qty awaiting invoice` azalır ve `Qty to receive` değişmez.

### Borç dekontu

Satın alma faturasının tersi: B `Accounts payable`; A satırın hesabı veya `Inventory on hand`; A vergi.

### Gider talebi

| | Hesap |
|---|---|
| B | Satırın hesabı, net tutar |
| B | Vergi kodunun hesabı, vergi |
| A | `Paid by` alanına bağlıdır: bir personel → `Employee clearing account`; bir sermaye hesabı → `Capital Accounts`; bir gider talebi ödeyeni → `Expense claims` |

## Bordro

### Maaş bordrosu

| | Hesap | Tutar |
|---|---|---|
| B | Her kazanç öğesinin gider hesabı | Kazançlar |
| A | Her kesinti öğesinin hesabı | Kesintiler |
| A | `Employee clearing account` (personel) | Net ödeme = kazançlar − kesintiler |
| B | Her katkı öğesinin gider hesabı | Katkılar |
| A | Her katkı öğesinin yükümlülük hesabı | Katkılar |

## Varlıklar

### Amortisman girişi

| | Hesap |
|---|---|
| B | `Fixed assets - depreciation` veya varlığın özel gider hesabı |
| A | `Fixed assets, accumulated depreciation` (varlık) |

### İtfa girişi

| | Hesap |
|---|---|
| B | `Intangible assets - amortization` |
| A | `Intangible assets, accumulated amortization` (varlık) |

### Bir duran varlığın veya maddi olmayan duran varlığın elden çıkarılması

Bir belge değildir: varlıktaki elden çıkarma onay kutusunun işaretlenmesinin sonucudur. Elden çıkarma tarihinde:

| | Hesap | Tutar |
|---|---|---|
| B | Birikmiş amortisman (varlık) | Birikmiş amortisman |
| B | `Fixed assets - loss on disposal` veya seçilen hesap | Defter değeri |
| A | `Fixed assets, at cost` (varlık) | Maliyet |

Varlığın maliyet hesabına kaydedilen ve tarihi elden çıkarma tarihi veya öncesi olan satış geliri, elden çıkarma zararına giden tutarı azaltır. Bkz. [Duran varlıklar](/assets/fixed-assets/).

## Stok

### Stoktan düşüm

| | Hesap | Tutar |
|---|---|---|
| B | Seçilen düşüm hesabı (varsayılan: stoktan düşümler gider hesabı) | Miktar × o tarihteki birim maliyeti |
| A | `Inventory on hand` | Aynı tutar |

### Üretim siparişi

| | Hesap | Tutar |
|---|---|---|
| A | `Inventory on hand`, her malzeme için | Miktar × birim maliyeti |
| A | Eklenen her stok dışı maliyet hesabı | Girilen tutar |
| B | `Inventory on hand`, bitmiş ürün için | Yukarıdakilerin toplamı |

### Birim maliyeti

Yukarıdaki her “birim maliyeti”, ürünün `Settings` → `Inventory Unit Costs` altındaki, tarihi işlem tarihi veya öncesi olan en son kaydıdır. Kayıt yoksa maliyet sıfırdır. Bkz. [Stok maliyetlendirme](/inventory/costing/).

## Yevmiye kaydı

Tam olarak girilen borçlar ve alacaklar, ayrıca vergi kodu kullanılan yerlerde vergi satırları. Dengelenmeyen fark `Suspense` hesabına kaydedilir.

## Başlangıç bakiyeleri

Her başlangıç bakiyesi kendi hesabına kaydedilir ve karşı tarafını `Retained earnings` hesabından alır. Başlangıç bakiyeleri, tarihli tüm işlemlerden önce gelir. Bkz. [Başlangıç bakiyeleri](/accountants/starting-balances/).

## Vergi

| Satırda | Kayıt |
|---|---|
| Vergi hariç tutar | Net tutar satırın hesabına; vergi eklenir ve vergi kodunun hesabına kaydedilir |
| Vergi dahil tutar | Vergi = tutar ÷ (100 + oran) × oran, tutarın içinden ayrılır; kalanı satırın hesabına |
| `Reverse charged` kodu | Vergi, biri borç biri alacak olmak üzere iki kez kaydedilir; net etkisi sıfırdır |
| `Pass-through (100%)` kodu | Satır tutarının tamamı vergi kodunun hesabına |
| Birden çok oranı olan bir kod | Her bileşen kendi hesabına |

## Manager'ın raporlama sırasında eklediği kayıtlar

Bunlar saklanmaz ve bir belgeye bağlı değildir. Bir rapor her çalıştığında yeniden hesaplanırlar.

| Kayıt | Ne yapar | Bkz. |
|---|---|---|
| Kârın öz kaynağa aktarılması | Bir gelir veya gider hesabına yapılan her kayıt, bilançodaki `Retained earnings` hesabında da sayılır | [Yıl sonu](/accountants/year-end/) |
| Yabancı para değerlemesi | Yabancı para cinsinden her bakiyeyi, rapor tarihi veya öncesindeki en son kurla yeniden değerler; fark `Foreign exchange gains (losses)` hesabına gider | [Kur farkı kazançları ve zararları](/currencies/gains-and-losses/) |
| Yatırım değerlemesi | Her yatırımı miktar × en son piyasa fiyatı üzerinden yeniden değerler; fark `Investment gains (losses)` hesabına gider | [Yatırımlar](/assets/investments/) |
| Negatif stok | Sahip olunan miktarı sıfır veya negatif olan ürünlerin değerini `Inventory on hand` hesabından `Negative inventory clearing` hesabına taşır | [Stok sorunları](/inventory/troubleshooting/) |
| Otomatik fatura eşleştirme | Fatura belirtmeyen tahsilatları, ödemeleri ve alacakları vade tarihi sırasıyla faturalara uygular | [Tahsilat yapma](/sales/getting-paid/) |
| Nakit esası | Bir rapor `Cash basis` yöntemini kullandığında: her faturanın gelirinin, giderinin ve vergisinin ödenmemiş oranını çıkarır | [Kâr nakit değildir](/concepts/profit-vs-cash/) |
| Bölümler arası kredi | Bir işlem birden çok bölümü ilgilendirdiğinde her bölümü dengeler | [Bölümler ve projeler](/accountants/divisions-and-projects/) |
