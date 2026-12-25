---
title: "Tahsilatlar ve ödemeler"
description: "Giren ve çıkan parayı kaydedin. Formlardaki her alan ve sık karşılaşılan durumların adım adım örnekleri."
sourceHash: "1afc8d0c0824"
---
**Tahsilat**, bir banka veya nakit hesabına giren parayı kaydeder. **Ödeme**, böyle bir hesaptan çıkan parayı kaydeder. İkisi birlikte, küçük bir işletmenin kaydettiklerinin çoğunu kapsar.

İki form birbirinin ayna görüntüsüdür; bu nedenle bu kılavuz tahsilatı anlatır ve ödemenin farklılaştığı yerleri belirtir.

## Tahsilat kaydetme

`Receipts` sekmesini açın ve `New Receipt` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | Paranın alındığı gün |
| `Reference` | İsteğe bağlı: bir makbuz numarası veya banka ekstresindeki referans |
| `Paid by` | Kimin ödediği: `Customer`, `Supplier` veya `Other`. `Other` seçeneğiyle istediğiniz adı yazabilirsiniz |
| `Received in` | Paranın girdiği banka veya nakit hesabı |
| `Cleared` | Yalnızca bekleyen işlemleri olabilen hesaplar için. Bkz. [Banka ve nakit hesapları](/banking/bank-accounts/) |
| `Description` | İsteğe bağlı, tahsilatın tümüne ilişkin özet |

Ardından satırlar gelir. Her satır, paranın hangi kısmının ne için olduğunu söyler.

| Sütun | Ne girilir |
|---|---|
| `Item` | İsteğe bağlı. Bir envanter ürünü veya stok dışı ürün. Satırın geri kalanını doldurur |
| `Account` | Paranın ne için olduğu |
| `Description` | İsteğe bağlı ayrıntı |
| `Qty`, `Unit price` | Bu sütunları açarsanız görünür. Aksi hâlde tek bir `Amount` alanı vardır |
| `Tax Code` | Vergi kodlarınız olduğunda görünür |
| `Project`, `Division` | Bunları kullanıyorsanız ve hesap izin veriyorsa görünür |

Bir tahsilatı birkaç hesaba bölmek için `Add line` düğmesine tıklayın. Bitirdiğinizde `Create` düğmesine tıklayın.

**Ödemede** `Paid by` yerine `Payee`, `Received in` yerine `Paid from` bulunur. Geri kalan her şey aynıdır.

## Hesabı seçme

Hesap, “bu para ne içindi?” sorusunu yanıtlar.

| Durum | Seçilecek hesap |
|---|---|
| Peşin satış | Satış geliri hesabınız; ya da envanter ürününü seçin |
| Faturasını ödeyen bir müşteri | `Accounts receivable`, ardından müşteri, ardından fatura |
| Bir satıcının faturasını ödemek | `Accounts payable`, ardından satıcı, ardından fatura |
| Fatura olarak hiç girmediğiniz bir gideri ödemek | Gider hesabı: kira, elektrik, yakıt |
| İşletme sahibinin para koyması veya çekmesi | `Capital Accounts`, ardından işletme sahibi |
| Bir personelin ücretini ödemek | `Employee clearing account`, ardından personel |
| Ekipman satın almak | `Fixed assets, at cost`, ardından varlık |
| Devlete vergi ödemek | `Tax payable` |
| Alınan veya geri ödenen bir kredi | Kredi hesabı |
| Alınan banka faizi, ödenen banka masrafları | Bir gelir hesabı, bir gider hesabı |

Bir şeyin gelir mi gider mi olduğundan, hatta bunlardan biri olup olmadığından emin değilseniz [Gelir veya gider olmayan şeyler](/concepts/not-income-not-expense/) kılavuzunu okuyun.

`Account` alanını boş bırakırsanız tutar, siz geri dönüp bir hesap seçene kadar `Suspense`'a gider.

## Tahsilatlarda ve ödemelerde vergi

Tahsilatlardaki ve ödemelerdeki tutarlar, siz aksini belirtmedikçe vergi **dahil** kabul edilir. 110 aldıysanız ve vergi kodu %10 ise 110 girin; Manager bunun 100'ünün gelir, 10'unun vergi olduğunu hesaplar.

Yazdığınız tutarlar vergi öncesi tutarlarsa `Amounts are tax exclusive` seçeneğini işaretleyin.

Bu, faturaların tersidir: faturalarda `Amounts are tax inclusive` seçeneğini işaretlemediğiniz sürece tutarlar vergi hariçtir. Bkz. [İşlemlerde vergi](/tax/tax-on-transactions/).

## Satırların altındaki seçenekler

| Seçenek | Ne yapar |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Bu sütunları satırlara ekler |
| `Amounts are tax exclusive` | Vergi, tutarların üzerine eklenir |
| `Fixed total` | Bankada gerçekten hareket eden toplamı girersiniz. Satırların toplamı farklıysa fark `Suspense`'a gider. Toplamı bildiğiniz, ancak dağılımını henüz çıkarmadığınız durumlarda işe yarar |
| `Custom title` | Yazdırılan belgedeki başlığı değiştirir |
| `Footers` | Yazdırılan belgenin altına metin ekler |

## Adım adım örnekler

### Peşin satış

Bir müşteri %10 vergi dahil 55.00 tutarında mal alıyor ve nakit ödüyor.

- `Received in`: Dükkân kasası. `Paid by`: `Other`.
- Satır: `Account` Satışlar, `Tax Code` %10, tutar 55.00.

Manager 50.00 satış ve 5.00 ödenecek vergi kaydeder.

Peşin satışın banknot ve bozuk parayla ödenmesi gerekmez. Müşterinin anında ödediği, dolayısıyla fatura gerektirmeyen her satış peşin satıştır. Çok sayıda küçük satış yapan bir dükkân, her satış için ayrı tahsilat girmek yerine günün tüm hasılatı için tek bir tahsilat girebilir.

::: note Peşin satışın dışarıda bıraktıkları
Doğrudan bir gelir hesabına veya bir ürüne giden tahsilat `Accounts receivable` bakiyesine hiç dokunmaz. Bu yüzden müşterinin sizdeki alacak bakiyesini kullanmaz ve `Paid by` alanında müşteriyi seçseniz bile müşterinin hesap ekstresinde görünmez. Bunlardan birine ihtiyacınız varsa satış faturası düzenleyin ve tahsilatı o faturaya karşı kaydedin. Aynı şey, bir satıcıdan düz bir ödemeyle yapılan alım için de geçerlidir.
:::

### Bir müşteri fatura ödüyor

Hızlı yol: faturayı açın, `Copy to` → `New Receipt` seçeneğine tıklayın, banka hesabını seçin, `Create` düğmesine tıklayın. Bkz. [Tahsilat yapma](/sales/getting-paid/).

### Birkaç şeyi kapsayan tek ödeme

Bir hırdavatçıya 1,340 ödüyorsunuz: bir iş için 900 tutarında malzeme, 240 tutarında alet ve 200 tutarında temizlik malzemesi.

- Her biri kendi hesabı ve tutarıyla üç satır.

Banka ekstresi 1,340 tutarında tek bir para çıkışı gösterir, Manager da öyle; giderleriniz ise doğru biçimde bölünmüştür.

### Bir satıcıdan gelen iade

- `Paid by`: `Supplier`; satıcıyı seçin.
- Satır: ilk alımın kaydedildiği gider hesabının aynısı. İade o gideri azaltır.

İlk alım, borç dekontu düzenlenmiş bir satın alma faturasıysa bunun yerine `Accounts payable` ile satıcıyı kullanın. Bkz. [Borç dekontları](/purchases/debit-notes/).

### Karşılıksız çıkan bir ödeme

Bir müşterinin çeki ödenmeden iade edilir veya banka yatırılan parayı geri alır. Bkz. [Karşılıksız çıkan ve geri alınan ödemeler](/banking/bounced-payments/).

## Listeler

`Receipts` ve `Payments` listeleri tarihi, işlemin bankadan ne zaman geçtiğini, referansı, kimin ödediğini veya kime ödendiğini, banka hesabını, açıklamayı, kullanılan hesapları ve tutarı gösterir. Bir işlemi tutara, ada veya referansa göre bulmak için `Search` alanını kullanın.

Hesaplar arası transferler bu listelerde yer almaz. Onların kendi sekmesi vardır. `Bank and Cash Accounts` sekmesinde bir hesabın bakiyesine tıkladığınızda üç tür de birlikte görünür.

## Çok sayıda satırı başka bir hesaba taşıma

`Receipts` ve `Payments` sekmelerinin altında bulunan `Find & recode` işlevi, çok sayıda satırdaki hesabı veya vergi kodunu tek seferde değiştirir.

1. `Find & recode` düğmesine tıklayın. Manager tahsilat satırlarını (veya ödeme satırlarını) her satır ayrı bir sırada olacak şekilde listeler; böylece bölünmüş bir işlemin tek bir satırı diğerlerine dokunmadan değiştirilebilir.
2. Listeyi daraltmak için arama kutusuna yazın. Arama tarihte, banka hesabında, açıklamada, hesapta ve vergi kodunda yapılır.
3. Değiştirilecek satırları işaretleyin.
4. En altta yeni `Account` değerini, yeni vergi kodunu veya her ikisini seçin. Boş bıraktığınız olduğu gibi kalır.
5. `Bulk Update` düğmesine tıklayın.

Ürün içeren satırlar listelenmez, çünkü onların hesabını ürün belirler.

::: example Bir gelir hesabını üçe bölme
Bir ikram hizmeti işletmecisi her satışı tek bir “Satışlar” hesabına kaydetmiş. Şimdi düğünleri ve özel etkinlikleri ayrı görmek istiyor. “Satışlar” hesabının adını “Kurumsal ikram” olarak değiştiriyor, iki gelir hesabı ekliyor, `Find & recode` içinde düğün tahsilatlarını buluyor, işaretliyor ve “Düğünler” hesabına taşıyor. Ardından özel etkinlikler için de aynısını yapıyor.
:::

Bu işlev, bir [banka kuralı](/banking/bank-rules/) içe aktarılan satırları yanlış hesaba gönderdiğinde veya muhasebeciniz yıl sonunda bütün bir ödeme grubunun başka bir gider hesabına ait olduğuna karar verdiğinde de hızlı çözümdür.

## Elle yazmadığınız tahsilatlar ve ödemeler

- **İçe aktarılan banka ekstreleri** tahsilatları ve ödemeleri sizin için oluşturur. Bkz. [Banka ekstrelerini içe aktarma](/banking/import-bank-statements/).
- Kira gibi **tekrarlanan** tahsilatlar ve ödemeler bir kez ayarlanabilir. Bkz. [Tekrarlanan işlemler](/customize/recurring-transactions/).
- Bir faturadaki **Şuraya kopyala** işlevi, o fatura için bir tahsilat veya ödeme doldurur.
