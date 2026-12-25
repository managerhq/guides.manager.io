---
title: "Yatırımlar"
description: "İşletmenin elinde tuttuğu hisse senetlerini ve diğer menkul kıymetleri kaydedin ve bunları piyasa değeriyle gösterin."
sourceHash: "7a347889c95d"
---
`Investments` sekmesi, işletmenin sahip olduğu menkul kıymetler içindir: hisse senetleri, fon katılma payları, tahviller. Manager her birinin miktarını izler ve bunları bilançoda piyasa değerleriyle gösterir.

Bu sekme vadeli mevduatlar veya tasarruf hesapları için değildir; bunlar [banka hesaplarıdır](/banking/bank-accounts/). İşletmenin kendi ekipmanı için de değildir; o bir [duran varlıktır](/assets/fixed-assets/).

## Kurulum

1. `Customize` ile `Investments` sekmesini etkinleştirin.
2. `New Investment` düğmesine tıklayın. `Name` alanını doldurun; isterseniz `Code` alanına borsa kodu gibi bir kod girin.

İki hesap belirir: `Investments` (varlık) ve `Investment gains (losses)` (gelir).

## Alış

Bir ödeme kaydedin.

1. Miktar sütununu açın: `Column` → `Qty` seçeneğini işaretleyin.
2. Satırda `Investments` hesabını, ardından yatırımı seçin.
3. Satın alınan miktarı `Qty` alanına ve fiyatı girin.

## Satış

Aynı şekilde bir tahsilat kaydedin: `Investments` hesabı, yatırım, satılan miktar için `Qty` ve fiyat. Miktarı pozitif sayı olarak girin. Ödeme elinizdeki paylara ekleme yapar, tahsilat ise onlardan düşer.

## Aracılık komisyonu ve diğer ücretler

Satıştaki bir ücret, elinize geçen parayı azaltır. Bunu tahsilata ikinci bir satır olarak, “Aracılık komisyonları” gibi bir gider hesabına **negatif** tutarla ekleyin.

::: example
10 hisseyi 75.00'ten satıyorsunuz ve aracı kurum 15.00 kesiyor. Tahsilatta `Investments` hesabına 75.00'ten 10 hisselik bir satır ve “Aracılık komisyonları” hesabına −15.00'lik bir satır bulunur. Toplam olan 735.00, banka hesabınıza ulaşan tutardır.
:::

Alıştaki bir ücret, ödemede ikinci ve pozitif bir satırdır. Bunun bir gider hesabına mı gideceği, yoksa `Investments` → yatırım hesabına kaydedilerek yatırımın maliyetine mi ekleneceği vergi ve muhasebe kurallarınıza bağlıdır. Muhasebecinize sorun.

## Piyasa fiyatları

`Settings` → `Investment Market Prices` bölümüne gidin ve `New Investment Market Price` düğmesine tıklayın. `Date` ve `Investment` alanlarını doldurun ve birim başına fiyatı girin. Fiyat yabancı bir para birimiyle kote ediliyorsa para birimini seçin.

Değerlemenin güncellenmesini istediğiniz her seferde bir fiyat ekleyin: örneğin her ay sonunda veya yıl sonunda.

## Yatırımlar nasıl değerlenir

Bilanço her yatırımı, **miktar × rapor tarihindeki veya öncesindeki en son piyasa fiyatı** üzerinden gösterir.

Bu değer ile ödediğiniz tutar arasındaki fark, kâr ve zarar tablosunda `Investment gains (losses)` hesabına gider. Yabancı para birimlerinde olduğu gibi Manager bunu her rapor çalıştırıldığında hesaplar. Hiçbir zaman yeniden değerleme kaydı yapmazsınız.

`Investments` sekmesi her yatırım için `Qty`, `Market price` ve `Market value` değerlerini gösterir.

::: example
20.00'den 100 hisse alıyorsunuz: maliyet 2,000. Yıl sonunda piyasa fiyatı 23.00'tür.

- Bilanço: `Investments` 2,300.
- Kâr ve zarar: `Investment gains (losses)` 300.

Ertesi yıl 100 hissenin tamamını 22.00'den satıyor ve 2,200 alıyorsunuz. O yıl 100 zarar gösterir. İki yılın toplamında kazanç 200'dür; gerçekte kazandığınız da budur.
:::

`Reports` → `Realized investment gains (losses)` raporu, kazançların gerçek satışlardan gelen kısmını gösterir.

Bir yatırım için rapor tarihinde veya öncesinde tarihli bir piyasa fiyatı bulunmadığı sürece yatırım, ona ödediğiniz tutarla gösterilir.

## Temettüler ve faiz

“Temettü geliri” gibi bir gelir hesabına tahsilat kaydedin. Bu, yatırımın miktarını veya değerini değiştirmez.
