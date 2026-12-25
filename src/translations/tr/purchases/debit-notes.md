---
title: "Borç dekontları"
description: "İadeler, fazla faturalanan tutarlar ve sonradan verilen indirimler için satıcıya olan borcunuzdaki azalmayı kaydedin."
sourceHash: "c7f8e7cf32bd"
---
Borç dekontu, alacak dekontunun satın alma tarafındaki karşılığıdır. Satıcıya olan borcunuzu ve kaydettiğiniz gideri veya stoku azaltır.

Satıcılar size gönderdikleri belgeye genellikle “alacak dekontu” der, çünkü onların açısından belge budur. Manager'da ise bu belgeyi borç dekontu olarak girersiniz.

Şu durumlarda kullanın:

- satıcıya mal iade ettiğinizde,
- satıcı fazla fatura kesip bunu düzelttiğinde veya
- satıcı faturadan sonra size indirim yaptığında.

`Customize` ile `Debit Notes` sekmesini etkinleştirin.

## Borç dekontu oluşturma

Satın alma faturasından: `Copy to` → `New Debit Note`. Etkilenmeyen satırları silin, kalanları düzeltin.

Ya da `New Debit Note` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Issue date` | Satıcının alacak dekontundaki tarih |
| `Reference` | Satıcının belge numarası |
| `Supplier` | Belgeyi gönderen satıcı |
| `Purchase Invoice` | Dekontun ilgili olduğu fatura; isterseniz `Automatic` olarak bırakın |
| Satırlar | Faturadaki ürünlerin veya hesapların aynısı; geri alınan miktar ve fiyatlarla |
| `Also acts as goods receipt` | İade edilen envanter ürünleri için: mallar stokunuzdan bu borç dekontuyla çıkar |

Sayıları pozitif girin.

Mal makbuzu kullanıyorsanız ve iade edilen mallar bir mal makbuzuyla teslim alınmışsa, bunun yerine `Also acts as goods receipt` kutusunu işaretlemeden bırakabilir ve malların çıkışını negatif miktarlı bir mal makbuzuyla kaydedebilirsiniz.

Borç dekontu kendi kayıtlarınız içindir. Normalde satıcıya gönderilmez.

## Ne yapar

100 artı %10 vergi tutarında bir borç dekontu:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Borçlar hesabı (satıcı) | 110.00 | |
| Gider hesabı veya Eldeki Stok | | 100.00 |
| Ödenecek Vergi | | 10.00 |

- Fatura ödenmemişse faturanın bakiyesi düşer.
- Faturayı zaten ödemişseniz satıcı size borçlu olur. Satıcının durumu `Overpaid` olur. Bu alacak, satıcının bir sonraki faturasında kullanılır.

`Purchase Invoice` alanında ödenmiş bir fatura seçtiyseniz alacak o faturada kalır ve faturanın kendisi `Overpaid` olarak görünür. Alacağın bir sonraki faturaya gitmesini istiyorsanız alanı `Automatic` olarak bırakın. Bkz. [Satın alma faturaları](/purchases/purchase-invoices/).

::: note Satın alma bir fatura değilse
Borç dekontu `Accounts payable` hesabını azaltır. Alımı düz bir ödemeyle yaptıysanız `Accounts payable` hesabından hiçbir şey geçmemiştir; bu yüzden borç dekontu kullanmayın. Para geri geldiğinde, satın almadaki gider hesabına veya ürüne bir tahsilat kaydedin.
:::

## Paranın geri alınması

Satıcı alacak bırakmak yerine parayı size iade ederse:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`; ardından satıcıyı seçin.
3. Satır: `Accounts payable` → satıcı. Tutar: iade edilen tutar.
