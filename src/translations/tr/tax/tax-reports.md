---
title: "Vergi raporları ve verginin ödenmesi"
description: "Vergi beyannameniz için rakamları alın, kontrol edin ve vergi dairesine yapılan ödemeyi kaydedin."
navTitle: "Vergi raporları"
sourceHash: "b35b156167b0"
---
Her vergi döneminin sonunda iki şeye ihtiyacınız vardır: beyannameye yazılacak rakamlar ve ödemenin ya da iadenin kaydı.

## Raporlar

Bir vergi kodunuz olduğunda raporlar, `Reports` sekmesinde `Tax Codes` başlığı altında yer alır.

| Rapor | Ne gösterir | Ne için kullanılır |
|---|---|---|
| `Tax Summary` | Her vergi kodu için: satışlarda tahsil edilen vergi, alışlarda ödenen vergi ve net tutar | Beyannamenin ana rakamları |
| `Tax Audit` | Her vergi kodu için: net satışlar ve alışlar ile vergi; her işleme kadar ayrıntıya inilebilir | Rakamları kontrol etmek ve onlarla ilgili soruları yanıtlamak |
| `Tax Totals` | Her vergi kodu ve bileşeni için: vergi öncesi toplam, vergi, vergi dahil toplam | Vergiye tabi ciroyu isteyen beyannameler |
| `Tax Transactions` | Dönemdeki vergili her satır | İnceleme veya dışa aktarma için tam bir döküm |
| `Tax Reconciliation` | Vergi hesapları: açılış bakiyesi, vergi kodlarından doğan vergi, ödemeler ve iadeler, kapanış bakiyesi | Bilançonun beyannamelerinizle uyuştuğunu kanıtlamak |
| `Taxable Sales per Customer` | Müşteriye göre gruplandırılmış vergiye tabi satışlar | Müşterileri listeleyen beyannameler |
| `Taxable Purchases per Supplier` | Satıcıya göre gruplandırılmış vergiye tabi alışlar | Satıcıları listeleyen beyannameler |

## Rapor oluşturma

1. Raporun adına, ardından `New Report` düğmesine tıklayın.
2. Dönemi `From` ve `To` alanlarına girin.
3. `Accounting method` alanında yöntemi seçin:
   - `Accrual basis`: vergi fatura tarihinde dikkate alınır.
   - `Cash basis`: vergi, fatura ödendiğinde ve ödenen tutarla orantılı olarak dikkate alınır.
4. `Create` düğmesine tıklayın.

Raporlar kaydedilir. Sonraki dönemde geçen dönemin raporunu açın, `Clone` düğmesine tıklayın ve tarihleri değiştirin.

## Beyanname vermeden önce kontrol edin

1. **`Suspense` hesabını temizleyin** ve içe aktarılan tüm banka işlemlerini kategorize edin. Kategorilenmemiş hiçbir şeyin vergi kodu yoktur.
2. **`Tax Audit` raporunu açın** ve her kodun işlemlerini gözden geçirin. Satış türünde kod taşıyan alışlara ve büyük ya da alışılmadık tutarlara bakın.
3. **Eksik kodları arayın.** `Summary` ekranında bir gelir hesabının bakiyesine tıklayın ve vergi taşıması gereken her satırın taşıdığını kontrol edin.
4. **Mutabakat yapın.** `Tax Reconciliation` raporunda `Tax payable` hesabının kapanış bakiyesi, ödemek üzere olduğunuz tutar ile önceki dönemlerden ödenmemiş kalan tutarların toplamı olmalıdır.

## Ödemeyi kaydetme

Vergi dairesine ödeme yaptığınızda:

1. `Payments` → `New Payment`.
2. `Paid from`: banka hesabınız. `Payee`: `Other`, yani vergi dairesi.
3. Satır: `Account` alanında `Tax payable`. Tutar: ödediğiniz tutar. **Vergi kodu yok.**

| Hesap | Borç | Alacak |
|---|--:|--:|
| Ödenecek Vergi | 1,850.00 | |
| Nakit & Nakit Benzerleri | | 1,850.00 |

Vergi dairesinden gelen bir iade de aynı şekilde `Tax payable` hesabına yapılan bir tahsilattır.

Ödemeden sonra `Tax payable` hesabı yalnızca ödemesini yaptığınız dönemin sonundan bu yana doğan vergiyi göstermelidir.

## Yuvarlama ve düzeltmeler

Beyannameler çoğu zaman tam birimlere yuvarlanır. 1,850 ödediyseniz ve defterler 1,850.37 gösteriyorsa, 0.37 `Tax payable` hesabında kalır. Bunu bir gider veya gelir hesabına yapılan küçük bir yevmiye kaydıyla kapatın.

Vergi dairesinin kestiği cezalar ve faizler vergi değildir: bunları `Tax payable` hesabına değil, bir gider hesabına kaydedin.

## Dönemi kilitleme

Beyannameyi verdikten sonra, bildirdiğiniz rakamların değişmemesi için [kapanış tarihini](/accountants/lock-date/) dönemin son gününe ayarlayın.

## Ülkeye özgü beyannameler

Bazı ülkelerin beyannamelerinde vergi kodlarıyla bire bir eşleşmeyen kutular vardır. Ülkeniz için üst çubuktaki `Extensions` bağlantısına bakın: birçoğu resmî düzende bir çalışma kâğıdı veya beyanname sunar. Bkz. [Uzantılar](/customize/extensions/).
