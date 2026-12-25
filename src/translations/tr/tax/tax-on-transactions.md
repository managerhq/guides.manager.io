---
title: "İşlemlerde vergi"
description: "Satıra vergi kodu koyma, vergi dahil ve vergi hariç tutarlar ve onay kutusunun belgeler arasında nerede farklılaştığı."
sourceHash: "faf4d62d41a2"
---
En az bir [vergi kodunuz](/tax/tax-codes/) olduğunda, işlemlerinizin satırlarında bir `Tax Code` sütunu görünür. Satırda bir kod seçin; Manager o satırın vergisini hesaplar.

## Vergi dahil mi, hariç mi

Bir fiyat vergi **öncesi** (“100 artı vergi”) veya vergi **dahil** (“vergi dahil 110”) olarak verilebilir. Manager'a hangi tür sayıyı yazdığınızı siz söylersiniz.

<div data-widget="tax"></div>

%10 oranında 110 tutarı için hesaplama:

| Yazdığınız | Anlamı | Vergi | Net | Toplam |
|---|---|--:|--:|--:|
| 110, vergi hariç | Vergi öncesi 110 | 110 × %10 = 11.00 | 110.00 | 121.00 |
| 110, vergi dahil | Vergi dahil 110 | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Vergi her satırda ayrı hesaplanır ve yuvarlanır.

## Onay kutusu farklı belgelerde farklıdır

Bu, insanları yanıltır.

| Belge | Tutarlar şöyle kabul edilir | Değiştirmek için işaretleyin |
|---|---|---|
| Satış teklifleri, siparişleri ve faturaları; alacak dekontları | Vergi **hariç** | `Amounts are tax inclusive` |
| Satın alma teklifleri, siparişleri ve faturaları; borç dekontları | Vergi **hariç** | `Amounts are tax inclusive` |
| Gider talepleri | Vergi **hariç** | `Amounts are tax inclusive` |
| Tahsilatlar ve ödemeler | Vergi **dahil** | `Amounts are tax exclusive` |
| Yevmiye kayıtları | Her zaman vergi **dahil** | – |

Gerekçesi şudur: bir fatura genellikle vergi öncesi fiyatlardan oluşturulur. Bir tahsilat veya ödeme ise bankada gerçekten hareket eden tutardan yola çıkar; bu tutar vergiyi içerir.

Hep aynı şekilde çalışıyorsanız onay kutusunu o sekmenin `Form Defaults` ayarında belirleyin.

::: warning Ürün fiyatları dönüştürülmez
Bir envanter ürününde veya stok dışı üründe kayıtlı satış fiyatı ya da alış fiyatı olduğu gibi doldurulur. Onay kutusunu işaretlemek veya işaretini kaldırmak fiyatı yeniden hesaplamaz. Ürün fiyatlarınızın vergi içerip içermediğine karar verin ve onay kutusunu buna göre ayarlayın.
:::

## Neler kaydedilir

Net tutar satırdaki hesaba gider. Vergi ise vergi kodunun hesabına, normalde `Tax payable` hesabına gider.

100 artı %10 vergili bir satış:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Alacaklar hesabı | 110.00 | |
| Satışlar | | 100.00 |
| Ödenecek Vergi | | 10.00 |

100 artı %10 vergili bir alış:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Tamir ve bakım | 100.00 | |
| Ödenecek Vergi | 10.00 | |
| Borçlar hesabı | | 110.00 |

İkisinden sonra `Tax payable` hesabı sıfırdır: 10 tahsil ettiniz ve 10 ödediniz.

## Vergi kodu kullanmamanız gereken satırlar

- **Bir faturanın ödenmesi.** `Accounts receivable` veya `Accounts payable` hesabına yapılan bir tahsilat ya da ödeme satırında vergi kodu olmaz. Vergi faturada işlenmiştir.
- **Satış veya alış olmayan para hareketleri:** transferler, krediler, işletme sahibinin parası, ücretler.
- **Vergi dairesine ödeme.** Bu, `Tax payable` hesabına vergi kodu olmadan yapılan bir ödemedir.
- **Vergisini indirim konusu yapamadığınız alışlar.** Tutarın tamamını vergi kodu olmadan girin; böylece vergi maliyetin bir parçası olur.

## Kısmen özel giderler

Bir alışın bir kısmı işletme sahibinin özel kullanımı içinse, o kısmın vergisi genellikle indirim konusu yapılamaz. Alışı iki satıra bölün: vergi koduyla işletme payı ve vergi kodu olmadan, vergisi dahil, işletme sahibine kaydedilen özel pay.

::: example %10 vergi dahil 110 tutarında yakıt, yarısı özel
Tutarların vergi içerdiği bir ödemeye girilir:

| Satır | Hesap | Tutar | Vergi kodu |
|---|---|--:|---|
| İşletme payı | Motorlu taşıt giderleri | 55.00 | GST 10% |
| Özel pay | İşletme sahibinin sermaye hesabı, çekiş olarak | 55.00 | Yok |

| Hesap | Borç | Alacak |
|---|--:|--:|
| Motorlu taşıt giderleri | 50.00 | |
| Ödenecek Vergi | 5.00 | |
| Sermaye Hesapları (işletme sahibi) | 55.00 | |
| Nakit & Nakit Benzerleri | | 110.00 |

10 tutarındaki verginin yalnızca 5'i indirim konusu yapılır ve vergi raporları 50 tutarında bir alış gösterir.
:::

Aynı bölme bir satın alma faturasında veya gider talebinde de işe yarar. Hangi paya izin verildiğini muhasebecinize sorun.

## Yevmiye kayıtlarında vergi

Bir yevmiye kaydı satırının vergi raporlarında görünmesi gerekiyorsa ona bir vergi kodu verin. Tutar vergi dahil kabul edilir ve Manager vergiyi ayırır. Satırın satış mı yoksa alış mı sayılacağını belirtmek için `For tax purposes, this is` alanını kullanın.

## Tek belgede farklı oranlar

Her satırın kendi vergi kodu vardır; dolayısıyla tek bir faturada genel oranlı, indirimli oranlı ve sıfır oranlı satırlar bir arada bulunabilir.

## Yazdırılan belgelerde vergi sütunu

Her satırın vergisini yazdırmak için belgede `Show tax amount column` kutusunu işaretleyin. Her vergi kodunun toplamları alt kısımda yazdırılır.

## Nakit esasına göre vergi

Vergiyi fatura kestiğinizde değil, ödeme aldığınızda bildiriyorsanız yine her şeyi aynı şekilde girersiniz. Vergi raporlarında `Accounting method` olarak `Cash basis` seçeneğini seçin. Bkz. [Vergi raporları](/tax/tax-reports/).
