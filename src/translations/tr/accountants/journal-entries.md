---
title: "Yevmiye kayıtları"
description: "Yevmiye kaydı ne zaman kullanılır, ne zaman kullanılmaz, form nasıl doldurulur ve çözümlü örneklerle sık yapılan düzeltmeler."
sourceHash: "f523927e0799"
---
Yevmiye kaydı, Manager'da borç ve alacak tutarlarını kendiniz yazdığınız tek yerdir. Başka hiçbir belgenin karşılamadığı düzeltmeler içindir.

## Ne zaman kullanılır, ne zaman kullanılmaz

Bir iş için özel olarak tasarlanmış bir sekme varsa onu kullanın. O sekme size, yevmiye kaydının vermediği numaralandırmayı, durumları, ekstreleri ve raporları verir.

| Yevmiye kaydını bunun için kullanmayın | Bunun yerine kullanın |
|---|---|
| Alınan ya da ödenen para | `Receipts`, `Payments` |
| Hesaplarınız arasında para aktarma | `Inter Account Transfers` |
| Vadeli satışlar ve alışlar | `Sales Invoices`, `Purchase Invoices` |
| Ücretler | `Payslips` |
| Amortisman | `Depreciation Entries` |
| Stok kayıpları | `Inventory Write-offs` |
| Başlangıç bakiyeleri | `Settings` → `Starting Balances` |

Yevmiye kaydını şunlar için kullanın:

- Dönem sonundaki tahakkuklar ve peşin ödemeler
- Asıl belgeyi düzenleyemediğinizde, yanlış hesaba yazılmış bir tutarı düzeltme
- Kârı ortakların sermaye hesaplarına dağıtma
- Temettü dağıtımına karar verme
- Bir krediye eklenen faizi kaydetme
- Değersiz bir alacağı silme
- Bilanço hesapları arasında yeniden sınıflandırma

## Formu doldurma

`Journal Entries` sekmesini açın ve `New Journal Entry` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | Düzeltmenin ait olduğu tarih |
| `Reference` | Bir numara. Kayıtları Manager'ın sizin yerinize numaralandırması için `Automatic reference` kutusunu işaretleyin |
| `Narration` | Kaydın neden yapıldığı. Onu iki yıl sonra okuyacak kişi için yazın |
| `Currency` | Yalnızca kayıt yabancı para birimindeyse |

Her satırda şunlar bulunur:

| Sütun | Ne girilir |
|---|---|
| `Account` | Hesap. Kontrol hesapları müşteriyi, satıcıyı, personeli, varlığı ve benzerini sorar |
| `Description` | Satır için isteğe bağlı ayrıntı |
| `Debit` ya da `Credit` | Tutar, yalnızca bir tarafta |
| `Tax Code` | Yalnızca satırın vergi raporlarında görünmesi gerekiyorsa. Bkz. [Vergi kodu olan satırlar](#lines-with-a-tax-code) |
| `Project`, `Division` | Bunları kullanıyorsanız ve hesap izin veriyorsa |

Daha fazla satır için `Add line` düğmesine tıklayın. Bir kayıtta en az iki satır olmalıdır.

**Borç toplamı alacak toplamına eşit olmalıdır.** Siz çalışırken Manager farkı `Out of balance` olarak gösterir. Listede bir `Status` sütunu `Balanced` ya da `Unbalanced` değerini gösterir. Dengesiz bir kayıttaki fark, defterlerin bütün olarak yine de dengede kalması için `Suspense` satırına kaydedilir.

Satırların altındaki seçenekler:

- `Column` → `Item`, `Description`, `Qty`: [bulduğunuz stoku kayda alma](/inventory/locations-and-write-offs/#stock-you-find-writing-on) gibi, envanter ürünlerini hareket ettiren kayıtlar için ek sütunlar.
- `For tax purposes, this is`: vergi kodu olan satırların vergi raporlarında satış olarak mı, alış olarak mı sayılacağı.
- `Cash transaction for cash flow statement purposes`: kayıt bir nakit hareketini temsil ediyorsa işaretleyin.

### Vergi kodu olan satırlar

Bir yevmiye kaydında, vergi kodu olan bir tutar her zaman vergi **dahil** tutardır. Manager onu böler: net kısım satırdaki hesaba, vergi kısmı ise aynı tarafta vergi hesabına gider. Vergi kodu olmayan satırlar tam tutarıyla kaydedilir.

Herhangi bir satırda vergi kodu olduğunda `For tax purposes, this is` seçeneği belirir. Verginin vergi raporlarınızda doğru tarafa düşmesi için `sale or sale adjustment` ya da `purchase or purchase adjustment` seçeneğini seçin.

::: example Vergili bir gideri duran varlığa aktarma
Yeni bir kamyon için alınan bir raf, %10 vergi dahil 100.00 tuttu ve vergisi indirilerek taşıt gideri olarak kaydedildi. Muhasebeciniz, vergi dahil 100.00 tutarın tamamının kamyonun maliyetine ait olduğuna ve verginin indirilemeyeceğine karar veriyor.

| Hesap | Vergi Kodu | Borç | Alacak |
|---|---|--:|--:|
| Duran Varlıklar, maliyeti → kamyon | | 100.00 | |
| Motorlu taşıt giderleri | %10 | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Kamyonun maliyeti 100.00 artar. Gider 90.91 azalır, bu da ona en başta kaydedilen tutardır. İndirilen 9.09 tutarındaki vergi ise ters çevrilir.
:::

## Çözümlü örnekler

Tutarlar örnektir. Manager'ın yerleşik hesapları dışındaki hesap adları, sizin oluşturacağınız hesaplardır.

### Bir gideri tahakkuk ettirme

Aralık ayında kullanılan 400 tutarındaki elektrik, Ocak ayında faturalanacak.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Elektrik | 400.00 | |
| Tahakkuk etmiş giderler | | 400.00 |

Kaydın tarihi 31 Aralık. Fatura Ocak ayında geldiğinde, satın alma faturasını `Electricity` yerine “Tahakkuk etmiş giderler” hesabına girin.

### Peşin ödemeyi kaydetme

1 Ekim'de bir yıllık sigorta için 1,200 ödediniz ve ödemeyi “Peşin ödenmiş giderler” hesabına kaydettiniz. 31 Aralık'ta üç ayı tüketilmiş durumda.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Sigorta | 300.00 | |
| Peşin ödenmiş giderler | | 300.00 |

### Değersiz bir alacağı silme

Bir müşteri, 950 tutarındaki 1042 numaralı faturayı hiçbir zaman ödemeyecek.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Değersiz alacaklar | 950.00 | |
| Alacaklar hesabı → müşteri → 1042 numaralı fatura | | 950.00 |

Fatura bundan sonra ödenmiş olarak görünür. Gelir ilk kaydedildiği yerde kalır. Böylece satış rakamlarınız satışı göstermeye devam eder, “Değersiz alacaklar” hesabındaki gider de onu götürür.

Alacak silme, tahsil edemeyeceğiniz paralar içindir. İade edilen mallar, fiyat indirimleri ve garanti kapsamındaki geri ödemeler değersiz alacak değil, [alacak dekontudur](/sales/credit-notes/).

**Fatura vergi içeriyorsa** kayıt, tabi olduğunuz vergi kurallarına bağlıdır. Hangisinin geçerli olduğunu muhasebecinize sorun. 350.00 artı %10 vergi, toplam 385.00 tutarında bir fatura ele alalım.

*Size hiç ödeme yapılmamış olsa da vergi yine de ödenecektir.* 385.00 tutarın tamamını vergi kodu olmadan silin. 35.00 tutarındaki vergi zararınızın bir parçası olur.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Değersiz alacaklar | 385.00 | |
| Alacaklar hesabı → müşteri → fatura | | 385.00 |

*Vergi geri alınabilir.* Aynı tutarları girin, faturanın vergi kodunu “Değersiz alacaklar” satırına koyun ve `For tax purposes, this is` seçeneğini `sale or sale adjustment` olarak ayarlayın. Manager “Değersiz alacaklar” hesabına 350.00 kaydeder ve `Tax payable` hesabından 35.00 düşer.

| Hesap | Vergi Kodu | Borç | Alacak |
|---|---|--:|--:|
| Değersiz alacaklar | %10 | 385.00 | |
| Alacaklar hesabı → müşteri → fatura | | | 385.00 |

**Müşteri sonunda öderse** silme kaydını silmeyin. Bunu öğrendiğiniz gün ters kaydı yapın: müşteri ve fatura için `Accounts receivable` borç, “Değersiz alacaklar” alacak, vergi kodu kullandıysanız aynı vergi koduyla. Fatura yeniden ödenmemiş duruma gelir ve tahsilatı ona her zamanki gibi kaydedersiniz.

### Müşterinin size borcunu sizin ona borcunuzla mahsup etme

Bir işletme hem müşteriniz hem de satıcınız. Bir satış faturasından size 1,000 borçlu, siz de bir satın alma faturasından ona 200 borçlusunuz. Birini diğerine mahsup etmek için anlaşıyorsunuz.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Borçlar hesabı → satıcı → satın alma faturası | 200.00 | |
| Alacaklar hesabı → müşteri → satış faturası | | 200.00 |

Tutar, iki bakiyeden küçük olanıdır. Satın alma faturası ödenmiş olarak görünür, satış faturasında ise tahsil edilecek 800 kalır.

Birden fazla fatura söz konusuysa, her iki satırda da `Invoice` alanını `Automatic` olarak bırakın. Manager tutarı önce vadesi en erken olan faturalara uygular.

Yevmiye kaydı, karşı tarafa gönderilecek hiçbir şeyi olmayan bir iç kayıttır. Bu yüzden mahsup konusunda onunla yazılı olarak anlaşın. Belge alışverişi yapmayı tercih ederseniz, ona müşteri olarak bir [alacak dekontu](/sales/credit-notes/) düzenleyin ve onun için satıcı olarak bir [borç dekontu](/purchases/debit-notes/) girin. Her ikisi de mahsup edilen tutar kadar olsun.

### Bir krediye faiz ekleme

Banka kredi bakiyenize 85 faiz ekledi.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Faiz gideri | 85.00 | |
| Banka kredisi | | 85.00 |

### Kârı ortaklar arasında paylaştırma

Yılın 60,000 tutarındaki kârı iki ortak arasında eşit olarak bölünüyor.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Dağıtılmamış Karlar | 60,000.00 | |
| Sermaye Hesapları → Ortak A → Kâr payı | | 30,000.00 |
| Sermaye Hesapları → Ortak B → Kâr payı | | 30,000.00 |

Bkz. [Sermaye hesapları](/assets/capital-accounts/).

### Temettü dağıtımına karar verme

| Hesap | Borç | Alacak |
|---|--:|--:|
| Dağıtılmamış Karlar | 10,000.00 | |
| Ödenecek temettüler | | 10,000.00 |

Temettünün daha sonra ödenmesi, “Ödenecek temettüler” hesabına kaydedilen bir ödemedir.

## Tekrarlanan yevmiye kayıtları

Peşin ödenmiş bir gideri döneme aktarmak gibi, her ay yaptığınız bir kayıt için `Settings` → `Recurring Transactions` altında tekrarlanan bir yevmiye kaydı tanımlayın. Bkz. [Tekrarlanan işlemler](/customize/recurring-transactions/).

## Bir kaydı ters çevirme

Manager'da “ters çevir” düğmesi yoktur. Bir tahakkuku sonraki dönemde ters çevirmek için kaydı `View` ile açın, `Clone` düğmesine tıklayın, tarihi değiştirin ve borç ile alacak tutarlarının yerini değiştirin.
