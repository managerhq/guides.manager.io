---
title: "Banka mutabakatı"
description: "Kayıtlarınızın banka ekstresiyle uyuştuğunu kanıtlayın, uyuşmadığında da farkı bulun."
sourceHash: "27eb22e19144"
---
Mutabakat, Manager'daki bakiyenin aynı tarihte banka ekstrenizdeki bakiyeyle uyuştuğunu kontrol etmek demektir. Eksik işlemleri, mükerrer kayıtları, yanlış tutarları ve yanlış hesaba girilmiş işlemleri yakalar. Bunu her hesap için, her ekstre geldiğinde yapın.

## Temel fikir

Defterleriniz ve bankanın kayıtları aynı hesabı anlatır; aralarında tek bir fark vardır: **zamanlama**. Siz bir ödemeyi yaptığınız gün kaydedersiniz. Banka ise onu işleme aldığı gün kaydeder.

Manager bunu her işlemdeki bankadan geçiş tarihiyle çözer (bkz. [Banka ve nakit hesapları](/banking/bank-accounts/)):

- **Belirli bir tarihteki bankadan geçmiş bakiye** = bankanın o tarihe kadar işleme aldığı her şey. Ekstreye eşit olması gereken rakam budur.
- **Bekleyen** işlemler defterlerinizdedir, ancak henüz bir ekstrede yer almaz.

Aşağıdaki örnek üzerinde alıştırma yapın. Örnek, defterlerde tek bir hatayla başlar. Onu düzelttikten sonra üstteki “+ Ekle” düğmesiyle önce yanlış yazılmış bir tutarı, ardından bankanın henüz işleme almadığı bir çeki deneyin.

<div data-widget="reconciliation"></div>

## Bir hesabın mutabakatını yapma

`Customize` ile `Bank Reconciliations` sekmesini etkinleştirin.

1. `Bank Reconciliations` sekmesini açın ve `New Bank Reconciliation` düğmesine tıklayın.
2. Şunları girin:
   - `Date`: banka ekstresinin bitiş tarihi.
   - `Bank account`: hesap.
   - `Statement balance`: ekstrede yazılı kapanış bakiyesi.
3. `Create` düğmesine tıklayın.

Manager ekstre bakiyesini, hesapta o tarihte veya daha önce bankadan geçmiş tüm işlemlerin toplamıyla karşılaştırır.

| `Status` | Anlamı |
|---|---|
| `Reconciled` | İkisi uyuşuyor. İşiniz bitti |
| `Not reconciled` | İkisi farklı. `Discrepancy` sütunu farkın ne kadar olduğunu gösterir |

Satırlar tek tek işaretlenmez. Toplamlar ekstre tarihinde uyuşuyorsa hesabın mutabakatı sağlanmıştır.

Hesaplamayı görmek için bir mutabakatta `View` düğmesine tıklayın; bunu kayıtlarınız için yazdırabilirsiniz:

| Satır | Anlamı |
|---|---|
| `Closing balance as per bank statement` | Girdiğiniz rakam |
| `Pending deposit`, `Pending withdrawal` | O tarih itibarıyla defterlerinizde bulunan, ancak bankanın henüz işleme almadığı her işlem için bir satır |
| `Adjusted closing balance as per bank statement` | Bu bekleyen kalemlerden sonraki ekstre bakiyesi |
| `Closing balance as per balance sheet` | Hesabın o tarihte defterlerinizdeki bakiyesi |
| `Discrepancy` | Son ikisi arasındaki fark. Mutabakat sağlandığında sıfırdır |

## Bir farkı bulma

`Discrepancy` tutarına tıklayın. Manager kontrolü sizinle adım adım yapar:

1. Girdiğiniz kapanış bakiyesini ve varsa bir önceki mutabakatın kapanış bakiyesini gösterir. Bunları doğru yazdığınızdan emin olun.
2. Hâlâ bekleyen işlemleri listeler. Bunlardan herhangi birinin aslında ekstre tarihine kadar bankaya ulaşıp ulaşmadığını kontrol edin. Ulaştıysa `Edit` düğmesine tıklayın ve bankadan geçiş tarihini girin.
3. Önceki mutabakattan bu yana bankadan geçmiş işlemleri, eksik satırlar için `New Receipt` ve `New Payment` düğmeleriyle birlikte listeler. Bu işlemlerin net hareketi, iki kapanış bakiyesi arasındaki farka eşit olmalıdır.

Listeyi ekstreyle karşılaştırın.

| Ne bulursunuz | Çözüm |
|---|---|
| Ekstrede olup Manager'da olmayan bir satır | Eksik tahsilatı veya ödemeyi girin. Olağan şüpheliler banka masrafları ve faizdir |
| Manager'da olup ekstrede olmayan bir işlem | Henüz bankaya ulaşmadıysa işlemi düzenleyin ve `Cleared` alanını tarihsiz olarak `On a later date` yapın; böylece beklemede olur. Hiç var olmaması gerekiyorsa silin |
| Aynı işlem iki kez | Birini silin |
| Farklı bir tutar | Manager'daki tutarı düzeltin |
| Tutar doğru, hesap yanlış | İşlemi düzenleyin ve doğru banka hesabını seçin |
| Ekstre aksini söylediği hâlde ekstre tarihinden sonraki veya önceki bir bankadan geçiş tarihi | Bankadan geçiş tarihini düzeltin |

İşe yarar püf noktaları:

- **Fark tek bir işlemin tutarına eşit:** o işlem eksiktir veya iki kez girilmiştir.
- **Fark bir işlemin tutarının iki katı:** bir tahsilat ödeme olarak girilmiştir veya tersi.
- **Fark 9'a bölünebiliyor:** iki rakam yer değiştirmiştir, örneğin 540 yerine 450 yazılmıştır.
- **Liste uzun:** Manager dönemin ortasındaki bir tarih için kapanış bakiyesi almayı önerir. O günün bakiyesini ekstrenizden okuyup girin. Uyuşan yarının mutabakatı artık sağlanmıştır ve yalnızca diğer yarıyı kontrol edersiniz. Tekrarlayın; kısa sürede bir ay yerine birkaç güne bakıyor olursunuz.
- **Fark daha önceki bir ekstreden beri var:** önce o eski tarihin mutabakatını yapın. Mutabakatı sağlanmış son tarihten ileriye doğru ilerleyin.

Nedeni düzelttiğinizde durum kendiliğinden `Reconciled` olarak değişir. Mutabakatı düzenlemeniz gerekmez.

## Yoldaki çekler ve para yatırma işlemleri

28 Haziran'da yazılan ve bankanın 3 Temmuz'da işleme aldığı bir çek her iki yerde de doğrudur:

- Defterlerinizde para 28 Haziran'da çıkmıştır. Haziran ayı kâr ve zarar tablosu ile 30 Haziran bilançosu onu içerir.
- 30 Haziran ekstresinde ise görünmez. Bankadan geçiş tarihi 3 Temmuz'dur, dolayısıyla 30 Haziran mutabakatı onu dışarıda bırakır.

Hesapta `Can have pending transactions` seçeneğinin işaretli olması bu yüzden gerekir: her işleme, kendi tarihinden ayrı bir bankadan geçiş tarihi verir.

## Ne sıklıkla

Her banka hesabı ve kredi kartı için en az ayda bir. Ekstreleri her hafta içe aktarıyorsanız, `Cleared balance` tutarını bankanın bakiyesiyle karşılaştırmak her seferinde birkaç saniye sürer.

## Mutabakattan sonra

`Bank and Cash Accounts` sekmesi tarihi `Last Bank Reconciliation` sütununda gösterir. Bütün bir dönemin mutabakatı yapılıp kontrol edildiğinde [kapanış tarihini](/accountants/lock-date/) belirlemeyi düşünün.
