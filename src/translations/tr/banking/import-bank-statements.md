---
title: "Banka ekstrelerini içe aktarma"
description: "Bankanızdan bir ekstre dosyası indirin, içe aktarın ve satırları kategorize edilmiş tahsilatlara ve ödemelere dönüştürün."
sourceHash: "620e975c6a2b"
---
Her tahsilatı ve ödemeyi elle yazmak yerine bankanızdan bir dosya indirip bunları Manager'a oluşturtabilirsiniz. Ardından Manager'a her birinin ne için olduğunu söylersiniz.

## 1. Bankanızdan bir dosya indirin

İnternet bankacılığınızda “dışa aktar” veya “işlemleri indir” seçeneğini arayın. Sunuluyorsa şu biçimlerden birini seçin:

| Biçim | Dosya uzantısı | Notlar |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Güvenilir |
| QIF | `.qif` | Güvenilir |
| MT940 | `.sta`, `.swi`, `.940` | Güvenilir |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Güvenilir |
| IIF | `.iif` | Güvenilir |
| CSV | `.csv` | Dosyada başlık satırı varsa çalışır. Aşağıya bakın |

PDF ekstreler içe aktarılamaz.

### CSV kullanıyorsanız

CSV dosyası düz bir tablodur ve her banka kendi dosyasını farklı düzenler. Manager'ın şunlara ihtiyacı vardır:

- Sütun başlıklarından oluşan bir ilk satır.
- Başlığı örneğin ``Date`` veya ``Transaction Date`` olan bir tarih sütunu.
- Başlığı örneğin ``Amount`` olan bir tutar sütunu. Ya da ``Debit`` ve ``Credit`` adlı iki sütun.
- İsteğe bağlı olarak ``Description``, ``Payee`` ve ``Reference``.

Bankanızın dosyasındaki başlıklar farklıysa dosyayı bir elektronik tablo programında açın, başlıkları yeniden adlandırın ve yeniden CSV olarak kaydedin.

Bir CSV dosyası 03/04'ün 3 Nisan mı yoksa 4 Mart mı olduğunu söylemez. Manager bunu dosyadaki tüm tarihlerden çıkarır. Yalnızca bir ayın ilk on iki gününü kapsayan bir dosya ona hiçbir ipucu vermez; bu nedenle böyle bir dosyayı içe aktardıktan sonra tarihleri kontrol edin. CSV'yi yalnızca bankanız diğer biçimlerden hiçbirini sunmuyorsa kullanın.

## 2. İçe aktarın

1. `Bank and Cash Accounts` sekmesini açın.
2. `Import bank statement` düğmesine tıklayın.
3. Banka hesabını ve dosyayı seçin. `Next` düğmesine tıklayın.
4. Manager bir özet gösterir: önceki ve sonraki bakiye, kaç işlemin içe aktarılacağı ve kaç tanesini daha önce içe aktarılmış olarak tanıdığı.
5. `Import` düğmesine tıklayın.

Bir hesabın içinden de başlayabilirsiniz: hesabın `Cleared balance` tutarına, ardından `Import bank statement` düğmesine tıklayın. Bu durumda hesap zaten seçilidir.

Giren para tahsilat olur. Çıkan para ödeme olur. Her biri hesapsız oluşturulur, yani **kategorilenmemiştir**.

Her biri ekstredeki tarihi, açıklamayı ve referansı taşır ve kendi tarihinde bankadan geçmiş sayılır. Kimin ödediği veya kime ödendiği boş bırakılır, çünkü ekstre bir adın müşteri mi, satıcı mı, yoksa ikisi de değil mi olduğunu söylemez. `Paid by` veya `Payee` alanını bir banka kuralıyla ya da işlemi düzenleyerek doldurun.

### Çakışan ekstreler sorun yaratmaz

Dosyadaki bir satır, o banka hesabında zaten bulunan ve bankadan geçmiş bir işlemle aynı tarihe ve tutara sahipse, Manager onu daha önce içe aktarılmış sayar ve atlar. Böylece her hafta “son 30 günü” indirebilirsiniz ve mükerrer kayıt oluşmaz.

Aynı sınama, nadiren de olsa, mükerrer olmayan bir satırı atlayabilir. Aynı tutarda iki farklı işlem aynı gün bankadan geçtiyse ve bunlardan birini daha önce elle girdiyseniz, Manager dosyadaki satırların ikisinden hangisi olduğunu ayırt edemez. `Import` düğmesine tıklamadan önce daha önce içe aktarılmış olarak tanınan işlemlerin sayısını kontrol edin, sonrasında da `Cleared balance` tutarını ekstreyle karşılaştırın.

### Kapanış tarihi

Tarihi [kapanış tarihinde](/accountants/lock-date/) veya ondan önce olan satırlar atlanır.

## 3. Kategorize edin

İçe aktarmanın ardından `Bank and Cash Accounts` sekmesi, `Uncategorized Receipts` ve `Uncategorized Payments` sütunlarında sayılar gösterir. Siz bunları ele alana kadar tutarları `Suspense` içinde durur.

Bir sayıya tıklayın. Manager o hesabın kategorilenmemiş işlemlerini listeler.

Her satır için üç olasılık vardır:

| Durum | Ne yapılır |
|---|---|
| Bir banka kuralı eşleşiyor | Manager kuralın önerdiği hesabı gösterir. Satırı işaretleyin |
| Hiçbir kural eşleşmiyor ve bu tür işlem yine gelecek | Satırdan bir kural oluşturun. Kural sizin için satırın açıklamasıyla doldurulur. Bkz. [Banka kuralları](/banking/bank-rules/) |
| Tek seferlik bir işlem | İşlemi `Edit` ile açın ve hesabı seçin |

Önerileri doğru olan satırları işaretledikten sonra `Batch Update` düğmesine tıklayın. Manager önerilen hesapları hepsine tek seferde uygular.

Aynısını ödemeler için tekrarlayın.

## 4. Özel satırları ele alın

Bazı satırlar basit bir gelir veya gider değildir.

| Ekstredeki satır | Nasıl kategorize edilir |
|---|---|
| Faturasını ödeyen bir müşteri | `Accounts receivable` → müşteri. Faturayı otomatikte bırakın veya seçin |
| Bir satıcının faturasını ödemeniz | `Accounts payable` → satıcı |
| Başka bir hesabınıza veya başka bir hesabınızdan yapılan transfer | `Inter Account Transfers`. Bkz. [Hesaplar arası transferler](/banking/transfers/) |
| Ödenen ücretler | `Employee clearing account` → personel |
| İşletme sahibinin çektiği veya koyduğu para | `Capital Accounts` → işletme sahibi |
| Birkaç faturayı kapsayan tek bir para girişi | Tahsilatı düzenleyin ve her fatura için bir satır ekleyin |

::: warning İki kez kaydetmeyin
Bir müşteri ödemesi için daha önce elle tahsilat girdiyseniz ve aynı ödeme sonra bir içe aktarmada farklı bir tarihle gelirse, ödeme iki kez kaydedilmiş olur. Belirli bir hesap için ödemeleri ya elle girin ya da içe aktarmaya güvenin. İkisini birden yapıyorsanız, elle girdiğiniz işlemin bankadan geçiş tarihinin ve tutarının ekstreyle aynı olmasına dikkat edin ki Manager satırı daha önce içe aktarılmış olarak tanısın.
:::

::: tip İçe aktarma sizi yazmaktan kurtarır, kontrol etmekten değil
Neyin içe aktarıldığını ve nasıl kategorize edildiğini baştan sona okuyun. Bir kural, onu yazarken aklınızda olmayan bir işlemle eşleşebilir.
:::

## 5. Bakiyeyi kontrol edin

Kategorize ettikten sonra hesabın `Cleared balance` tutarını banka ekstrenizdeki kapanış bakiyesiyle karşılaştırın. İkisi eşit olmalıdır. Ardından bunu bir [banka mutabakatıyla](/banking/reconciliation/) resmî olarak kaydedin.

## Bir içe aktarmayı geri alma

Yanlış dosyayı veya yanlış hesaba içe aktardıysanız, işletmenin sağ üst köşesindeki `History` bölümünü açın ve içe aktarmayı oradan geri alın. Ya da içe aktarmanın oluşturduğu işlemleri kaldırmak için `Receipts` ve `Payments` sekmelerindeki `Batch Delete` işlevini kullanın.
