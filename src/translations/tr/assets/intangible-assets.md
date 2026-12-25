---
title: "Maddi olmayan duran varlıklar ve itfa"
navTitle: "Maddi olmayan duran varlıklar"
description: "Yazılım, lisanslar, patentler ve şerefiye. Duran varlıklarla aynı mantık, ama elle tutulamayan şeyler için."
sourceHash: "d767ff305c8a"
---
Maddi olmayan duran varlık, fiziksel bir biçimi olmayan ve bir yıldan uzun süre dayanan değerli bir şeydir: satın alınmış yazılım, lisans, patent, marka, franchise bedeli, bir işletmeyi satın alırken doğan şerefiye.

Duran varlıkta olduğu gibi maliyeti yararlı ömrüne yayılır. Maddi olmayan duran varlıklarda bu yaymaya amortisman yerine **itfa** denir. Geri kalan her şey aynı şekilde işler.

| Duran varlıklar | Maddi olmayan duran varlıklar |
|---|---|
| `Fixed Assets` sekmesi | `Intangible Assets` sekmesi |
| `Depreciation Entries` sekmesi | `Amortization Entries` sekmesi |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Adımlar

1. `Customize` ile `Intangible Assets` ve `Amortization Entries` sekmelerini etkinleştirin.
2. Varlığı oluşturun: `New Intangible Asset`; `Item name` ve `Amortization rate` alanlarını doldurun.
3. Satın almayı bir ödeme veya satın alma faturasıyla kaydedin. Satırda `Intangible assets, at cost` hesabını, ardından varlığı seçin.
4. Her dönemin sonunda itfa payını `New Amortization Entry` ile kaydedin veya hesaplamayı `Reports` → `Amortization Calculation Worksheet` raporuna bırakıp raporda `New Amortization Entry` düğmesine tıklayın.
5. Varlık satıldığında veya artık hiçbir değeri kalmadığında varlığı düzenleyin, `Disposed intangible asset` kutusunu işaretleyin ve tarihi girin. Sattıysanız önce tahsilatı, tıpkı duran varlıkta olduğu gibi `Intangible assets, at cost` → varlık hesabına kaydedin.

Her adımın ayrıntısı için [Duran varlıklar ve amortisman](/assets/fixed-assets/) kılavuzunu okuyun ve adları yukarıdaki tabloya göre değiştirin.

Varlığa Manager'ı kullanmaya başlamadan önce sahiptiyseniz maliyetini ve o güne kadarki itfa tutarını `Settings` → `Starting Balances` → `Intangible Assets` altında girin.

::: note Satın almadan doğmayan bir varlık
Her maddi olmayan duran varlık tek bir işlemle satın alınmaz. Satın aldığınız bir işletmenin fiyatının bir kısmı şerefiye veya müşteri listesi olabilir. Önce gider olarak kaydettiğiniz geliştirme maliyetlerinin sonradan patent gibi bir varlık olarak gösterilmesi gerekebilir. Bu durumlarda tutarı bir [yevmiye kaydı](/accountants/journal-entries/) taşır: `Intangible assets, at cost` → varlık hesabını borçlandırın, maliyetin şu anda bulunduğu hesabı alacaklandırın. Buna ne zaman izin verildiğini uyguladığınız muhasebe standartları belirler.
:::

## Neler sayılır

| Genellikle maddi olmayan duran varlık | Genellikle gider |
|---|---|
| Çok yıllı lisansla doğrudan satın alınan yazılım | Aylık yazılım abonelikleri |
| Edinmek için ödeme yaptığınız bir patent veya marka | Yenileme ücretleri |
| Birkaç yılı kapsayan bir franchise veya lisans bedeli | Yıllık lisans ücretleri |
| Bir işletme satın alınırken ödenen şerefiye | Reklam, eğitim |

Maddi olmayan duran varlıklara ilişkin muhasebe ve vergi kuralları değişkenlik gösterir. Giderlerinizden hangilerinin bu kapsama girdiğini muhasebecinize sorun.
