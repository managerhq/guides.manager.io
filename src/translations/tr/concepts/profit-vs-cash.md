---
title: "Kâr nakit değildir"
description: "Kârlı bir işletmenin parası neden tükenebilir, tahakkuk esası ve nakit esası ne demektir ve Manager ikisini de görmenizi nasıl sağlar."
sourceHash: "eaab2c916b02"
---
İşe yeni başlayan işletme sahipleri, işletmenin gidişatını değerlendirmek için çoğu zaman banka bakiyesine bakar. Bu iş için yanlış sayıdır. Bir işletme kârlı olup nakit sıkıntısı çekebilir ya da banka bakiyesi sağlıklıyken zarar ediyor olabilir.

## İkisi neden farklıdır

Dört şey, kâra dokunmadan nakdi ya da nakde dokunmadan kârı değiştirir:

| Olay | Nakit | Kâr |
|---|---|---|
| Gelecek ay ödeyecek bir müşteriye fatura kesersiniz | Henüz değişmez | Şimdi artar |
| Bir satıcı size fatura keser ve gelecek ay ödersiniz | Henüz değişmez | Şimdi azalır |
| Ekipman veya stok satın alırsınız | Şimdi azalır | Henüz değişmez (daha sonra, amortisman olarak veya stok satıldığında gidere dönüşür) |
| Kredi alırsınız, kredi geri ödersiniz veya sahip para koyar ya da çeker | Değişir | Hiçbir zaman değişmez |

## İki sayma yöntemi

**Tahakkuk esası**, geliri kazandığınızda (satış faturasının tarihi), gideri de katlandığınızda (satıcı faturasının tarihi) sayar. Muhasebeciler performansı böyle ölçer ve Manager defterlerinizi böyle tutar.

**Nakit esası**, geliri para geldiğinde, gideri de para çıktığında sayar. Bazı vergi idareleri küçük işletmelerin bu şekilde beyanda bulunmasına izin verir.

Aşağıdaki örnek, aynı işletmenin iki yöntemle de sayılmış hâlidir. Tek bir faturayla başlar: faturanın düzenlendiği ayı ve ödendiği ayı değiştirin. Ardından üstteki “+ Ekle” düğmesiyle kısmi ödemeleri, sonra da bir satıcı faturası ile kirayı ekleyin.

<div data-widget="cash-accrual"></div>

## Aynı örnek tablo hâlinde

Bir müşteriye ocakta 4,000 tutarında fatura kesilir; müşteri yarısını şubatta, kalanını martta öder. 1,500 tutarındaki bir satıcı faturası ocak tarihlidir ve şubatta ödenir. Kira ayda 500'dür.

| Ay | Tahakkuk: gelirler | Tahakkuk: giderler | Tahakkuk: kâr | Nakit: gelirler | Nakit: giderler | Nakit: kâr |
|---|--:|--:|--:|--:|--:|--:|
| Ocak | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Şubat | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Mart | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Nisan | 0 | 500 | (500) | 0 | 500 | (500) |
| **Toplam** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Toplamlar birbirini tutar. Yalnızca zamanlama farklıdır.

## Manager'da her rapor için ayrı seçersiniz

Manager'a hiçbir zaman “bu işletme nakit esasına göre çalışır” demezsiniz. Faturaları her zaman düzenlendikleri tarihle, tahsilatları da paranın geldiği tarihle girersiniz. Sonra her raporda `Accounting method` alanında bir seçim yaparsınız: `Accrual basis` veya `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` raporlarında ve vergi raporlarında bu seçenek vardır.
- `Summary` sekmesinin `Edit` formunda `Show balances on cash basis` adlı bir onay kutusu bulunur.

Nakit esasında Manager her faturayı, ne kadarının ödendiğiyle orantılı olarak sayar. Yarısı ödenmiş bir fatura, gelirinin yarısını ve vergisinin yarısını gösterir. Ödenmemiş faturalar `Accounts receivable` ve `Accounts payable` hesaplarından çıkar.

::: tip Hangisini kullanmalıyım?
İşletmeyi yönetmek için tahakkuk esasını kullanın: gerçekten para kazanıp kazanmadığınızı o söyler. Nakit esasını yalnızca vergi kurallarınız gerektirdiğinde kullanın. Hangisinin sizin için geçerli olduğundan emin değilseniz muhasebecinize veya vergi dairesine sorun.
:::

## Nakdi izleme

Nakdin nereye gittiğini görmek için şunları kullanın:

- `Bank and Cash Accounts` sekmesi her hesabın bakiyesini gösterir.
- `Cash Flow Statement` raporu, bir dönemdeki nakit değişimini işletme, yatırım ve finansman faaliyetlerine ayırarak açıklar.
- `Aged Receivables` raporu kimin size ne kadar süredir borçlu olduğunu gösterir. Ödenmemiş faturalar, henüz harcayamayacağınız kârdır.

Ayrıntılar [Finansal tablolar](/reports/financial-statements/) kılavuzundadır.
