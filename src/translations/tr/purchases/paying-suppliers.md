---
title: "Satıcılara ödeme yapma"
description: "Satıcı faturalarının ödenmesini, kısmi ödemeleri, peşin ödemeleri ve mahsup işlemlerini kaydedin."
sourceHash: "f6985db32757"
---
Bir satıcının faturasını ödediğinizde `Accounts payable` hesabına bir ödeme kaydedersiniz. Gider, satın alma faturasını girdiğinizde zaten sayılmıştır; bu yüzden ödeme yeniden bir gider hesabına gitmemelidir.

## Kısa yol

1. Satın alma faturasını `View` ile açın.
2. `Copy to` → `New Payment` seçeneğine tıklayın.
3. Manager satıcıyı, hesabı, faturayı ve ödenecek bakiyeyi doldurur. `Date` alanını ayarlayın ve `Paid from` alanında hesabı seçin.
4. `Create` düğmesine tıklayın.

## Uzun yol

Yeni bir ödemede:

1. `Payee`: `Supplier`; ardından satıcıyı seçin.
2. Satırda `Account`: `Accounts payable`. Sonra `Supplier` alanında satıcıyı, `Invoice` alanında faturayı seçin veya bu alanı `Automatic` olarak bırakın.
3. Tutarı girin.

## Ne yapar

| Hesap | Borç | Alacak |
|---|--:|--:|
| Borçlar hesabı (satıcı) | 550.00 | |
| Nakit & Nakit Benzerleri (banka hesabı) | | 550.00 |

## Tek ödemede birden fazla fatura

Her fatura için bir satır ekleyin veya `Invoice` alanı `Automatic` olan tek bir satır kullanın. Otomatik eşleştirme müşterilerde olduğu gibi çalışır: para, satıcının ödenmemiş faturalarına vade tarihi sırasıyla gider. Kural ve deneyebileceğiniz bir örnek için bkz. [Tahsilat yapma](/sales/getting-paid/).

Bir satıcıya olan borcunuzun tamamını, her fatura tek tek belirtilerek ödemek için: `Reports` → `Supplier Statements (Unpaid Invoices)` raporunu açın, satıcının ekstresini görüntüleyin ve `Copy to` → `New Payment` seçeneğine tıklayın. Ödemede her ödenmemiş fatura için bir satır bulunur. Ödemeyeceğiniz satırları silin, `Paid from` alanında hesabı seçin ve `Create` düğmesine tıklayın.

## Kısmi ödemeler

Ödediğiniz tutarı girin. Kalan tutar faturada `Balance due` olarak görünmeye devam eder.

## Peşin ödeme

Bazı satıcılar teslimattan önce avans ister.

1. Fatura seçmeden `Accounts payable` → satıcı hesabına bir ödeme kaydedin.
2. Satıcının durumu `Overpaid` olur: size mal veya para borçludur.
3. Faturası gelip siz de faturayı girdiğinizde avans faturaya otomatik olarak mahsup edilir.

Avans kaydında:

- Avans stok için olsa bile `Item` seçmeyin. Henüz hiçbir şey satın alınmamıştır. Malları satın alma faturası kaydeder.
- Vergi kurallarınız avansın kendisini vergiye tabi saymıyorsa `Tax Code` alanını boş bırakın. Emin değilseniz muhasebecinize sorun.

Satıcı size daha sonra fatura kesecekse aynı yöntem otel kaporası, bir abonelik kurumuna yapılan ön ödeme veya kiracının ev sahibine ödediği depozito için de uygundur. Avansı yalnızca bir satın alma faturası kullanır. Bir gider hesabına yapılan düz ödeme avansı olduğu yerde bırakır.

## Erken ödeme indirimleri

Bir satıcı, 10 gün içinde öderseniz %5 indirim öneriyor. Siz de kabul ediyorsunuz. İndirim fiyatta bir azalmadır ve Manager'a bildirilmesi gerekir; yoksa faturanın %5'i ödenmemiş kalır.

300.00 artı %10 vergi tutarındaki bir fatura 330.00 eder. Siz 313.50 ödersiniz. İndirim 16.50'dir.

**Borç dekontuyla.** Satıcı için bir [borç dekontu](/purchases/debit-notes/) girin ve `Purchase Invoice` alanında faturayı seçin:

- Satır: faturadakiyle aynı gider hesabı veya ne kadar tasarruf ettiğinizi görmek istiyorsanız “Alınan indirimler” gibi ayrı bir hesap. `Unit price` 16.50, aynı `Tax Code` ve `Amounts are tax inclusive` işaretli.

Faturanın bakiyesi 313.50'ye düşer. Bu tutarı ödeyin.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Borçlar hesabı (satıcı) | 16.50 | |
| Gider hesabı | | 15.00 |
| Ödenecek Vergi | | 1.50 |

**Borç dekontu olmadan.** İndirimi, negatif tutarlı ikinci bir satır olarak doğrudan ödemeye ekleyin:

| Satır | Hesap | Vergi kodu | Tutar |
|---|---|---|--:|
| 1 | `Accounts payable` → satıcı → fatura | | 330.00 |
| 2 | Gider hesabı | %10 | −16.50 |

Ödemenin toplamı 313.50 olur, fatura tamamen ödenir ve muhasebe kayıtları aynıdır.

Faturada farklı vergi oranlarına sahip satırlar varsa her oran için ayrı bir indirim satırı kullanın.

::: warning İndirim vergiyi azaltır mı?
Çoğu yerde erken ödeme indirimi fiyatı düşürür; dolayısıyla yukarıdaki gibi indirebileceğiniz vergiyi de düşürür. Bazı yerlerde ise düşürmez. O zaman indirim satırına vergi kodu koymayın. Bulunduğunuz yerdeki kuralı kontrol edin.
:::

## Satıcı size alacak tanırsa

Satıcı borcunuzu azaltırsa bir [borç dekontu](/purchases/debit-notes/) girin. Parayı geri gönderirse satıcıdan `Accounts payable` hesabına bir tahsilat kaydedin.

## Müşteri bakiyesiyle mahsup

Aynı taraf hem müşteri hem satıcıysa ve iki bakiyeyi birbirine mahsup etmek konusunda anlaşırsanız bir yevmiye kaydı kullanın:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Borçlar hesabı → satıcı | 300.00 | |
| Alacaklar hesabı → müşteri | | 300.00 |

## Ödemeleri planlama

`Reports` → `Aged Payables` raporu ödenmemiş faturaları yaşlarına göre gösterir. `Purchase Invoices` sekmesinde `Due date` veya `Days overdue` sütununa göre sıralayın.

## Banka içe aktarımıyla gelen ödemeler

İnternet bankacılığından ödeme yapıp ekstreyi içe aktarırsanız ödeme kategorilenmemiş olarak gelir. Ödemeyi `Accounts payable` → satıcı olarak kategorize edin. Düzenli ödeme yaptığınız satıcılar için bunu bir [banka kuralı](/banking/bank-rules/) yapabilir.
