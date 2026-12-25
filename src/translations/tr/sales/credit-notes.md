---
title: "Alacak dekontları ve para iadeleri"
description: "İadeler, hatalar veya indirimler nedeniyle müşterinin borcunu azaltın ve parasını geri verin."
sourceHash: "d6652e82c708"
---
Alacak dekontu, faturanın tersidir. Müşterinin size olan borcunu azaltır ve gelirinizi aynı tutarda düşürür. Şu durumlarda kullanın:

- müşteri malları iade ettiğinde,
- fazla fiyat faturaladığınızda,
- faturadan sonra bir indirim üzerinde anlaştığınızda veya
- bir fatura hiç düzenlenmemeliydi ama müşterinin eline çoktan ulaştıysa.

`Customize` ile `Credit Notes` sekmesini açın.

## Alacak dekontu oluşturma

En hızlı yol faturadan başlamaktır: faturayı açın, `Copy to` → `New Credit Note`. Manager müşteriyi ve satırları kopyalar ve alacak dekontunu faturaya bağlar. İade edilmeyen satırları silin, miktarları veya fiyatları düzeltin.

Ya da `Credit Notes` sekmesinde `New Credit Note` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Issue date` | Alacak dekontunun tarihi |
| `Reference` | Alacak dekontunun numarası |
| `Customer` | Dekontun kimin lehine düzenlendiği |
| `Sales Invoice` | İlgili olduğu fatura. Manager'ın tutarı müşterinin en eski faturalarına mahsup etmesi için `Automatic` olarak bırakın |
| Satırlar | Neyin iade edildiği: faturadakiyle aynı ürün veya hesap, miktar ve fiyat |
| `Amounts are tax inclusive` | Faturadaki gibi |
| `Also acts as delivery note` | İade edilen envanter ürünleri için: mallar bu alacak dekontuyla stoka geri girer |

Miktarları ve tutarları pozitif sayı olarak girin. Alacak dekontu zaten “eksi” anlamına gelir.

::: tip Hiçbir şey geri gelmeden yapılan fiyat indirimi
Bir envanter ürününde indirim yapıyorsanız ve mallar müşteride kalıyorsa, o satırda `Qty` alanını boş bırakın ve indirim tutarını `Unit price` alanına girin. Miktar olmadığında alacak dekontu geliri azaltır, stoka dokunmaz.
:::

Sevk irsaliyesi kullanıyorsanız ve `Also acts as delivery note` kutusunu işaretlemiyorsanız, geri gelen malları `Qty` alanı negatif olan bir [sevk irsaliyesi](/sales/delivery-notes/) ile kaydedin.

## Ne yapar

200 artı %10 vergi tutarında bir alacak dekontu:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Satışlar | 200.00 | |
| Ödenecek Vergi | 20.00 | |
| Alacaklar hesabı (müşteri) | | 220.00 |

- Fatura ödenmemişse, ödenecek bakiyesi 220 azalır.
- Fatura zaten ödenmişse, müşterinin hesabında artık 220 tutarında bir alacağı olur. Durumu `Overpaid` olarak değişir.

Envanter ürünlerinde iade edilen mallar `Inventory on hand` hesabına geri döner ve satışların maliyeti ters çevrilir.

## Parayı geri verme

Müşterinin hesabında alacağı varsa ve bunu bir sonraki alışverişe saklamak yerine parasını geri istiyorsa, bir ödeme kaydedin:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`; ardından müşteriyi seçin.
3. Satır: `Account` alanında `Accounts receivable`, sonra müşteri. Tutar: iade edilen para.
4. `Create`.

Müşterinin bakiyesi sıfıra döner. Tutarı pozitif sayı olarak girin. İade tek bir faturaya aitse onu `Invoice` alanında seçin; değilse `Automatic` olarak bırakın.

::: warning Ödeme yalnızca parayı hareket ettirir
`Accounts receivable` hesabına yapılan bir iade ödemesi gelirinizi ve verginizi azaltmaz, malları da stoka geri almaz. Bunu alacak dekontu yapar. Müşteriye bir iade veya fazla faturalama nedeniyle para iadesi borcunuz varsa, önce alacak dekontunu düzenleyin, sonra onun oluşturduğu alacağı ödeyin.
:::

## Peşin satışın iadesi

Fatura kesilmeden yalnızca bir tahsilatla kaydedilen satış `Accounts receivable` hesabından hiç geçmemiştir; dolayısıyla alacak dekontunun azaltacağı bir şey yoktur. Satışı kaydedildiği yoldan ters çevirin: negatif sayılar kullanarak bir tahsilatla.

1. Asıl tahsilatı açıp `Clone` düğmesine tıklayın veya `New Receipt` ile yeni bir tahsilat başlatın.
2. İade edilen her şey için, satıştakiyle aynı `Item` veya `Account` ve aynı `Tax Code` ile birer satır bırakın.
3. Geri gelen mallar için `Qty` alanını negatif yapın. `Qty` sütunu yoksa `Column` → `Qty` seçeneğini işaretleyin. Hiçbir şey iade edilmeden yapılan indirimde `Qty` alanını boş bırakın ve tutarı negatif sayı olarak girin.
4. `Create`. Tahsilatın toplamı negatiftir: para banka hesabından çıkar, gelir ve vergi azalır.

::: warning Ürün satışlarını ödeme ile iade etmeyin
Bir ödemede envanter ürünü, o ürünü satın aldığınız anlamına gelir. Bu şekilde girilen bir iade, satın alma olarak işlem görür: satışı ve maliyetini ters çevirmez, ürünün ortalama maliyetini de değiştirir. Negatif miktarlı bir tahsilat ise ters yönde bir satış olarak işlem görür. Mallar `Inventory on hand` hesabına geri döner ve satışların maliyeti geri alınır.
:::

Peşin alıcı aynı zamanda müşteri olarak kayıtlıysa ve parasını geri almak yerine hesabında alacak olarak kalmasını tercih ediyorsa, bunun yerine bir alacak dekontu düzenleyebilirsiniz.

## Hangisini kullanmalı

| Durum | Yapılacak işlem |
|---|---|
| Faturada hata var ve fatura gönderilmedi | Faturayı düzenleyin |
| Fatura gönderildi ve bir kısmının ters çevrilmesi gerekiyor | O kısım için alacak dekontu |
| Fatura gönderildi ve tümüyle yanlış | Tutarın tamamı için alacak dekontu, ardından doğru yeni bir fatura |
| Faturasız bir peşin satış iade ediliyor | Negatif bir tahsilat. Bkz. [Peşin satışın iadesi](#refunding-a-cash-sale) |
| Müşteri yanlışlıkla fazla ödedi | Alacak dekontu gerekmez. Fazla ödeme zaten müşterinin alacağıdır. Bir ödeme ile iade edin veya bir sonraki faturaya bırakın |
| Müşteri hiçbir zaman ödemeyecek | Vergi kurallarınız vergiyi geri almanıza izin veriyorsa alacak dekontu; aksi hâlde değersiz alacak için bir [yevmiye kaydı](/accountants/journal-entries/) |
