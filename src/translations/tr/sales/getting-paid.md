---
title: "Tahsilat yapma"
description: "Müşterinin ödemesini bir faturaya karşılık kaydedin. Kısmi ödemeler, birkaç fatura için tek ödeme, avanslar ve Manager'ın ödemeleri kendiliğinden nasıl eşleştirdiği."
sourceHash: "1d26f8855b38"
---
Müşteri bir faturayı ödediğinde bir tahsilat kaydedersiniz. Tahsilat bir satış hesabına değil, `Accounts receivable` hesabına gider: satış, faturayı düzenlediğinizde zaten hesaba katılmıştı. Onu yeniden satış olarak kaydetmek, iki kez saymak olur.

## Kısa yol

1. Faturayı `View` ile açın.
2. `Copy to` → `New Receipt` seçeneğine tıklayın.
3. Manager müşteriyi, hesabı, faturayı ve ödenecek bakiyeyi doldurur. `Date` alanını ayarlayın, `Received in` alanında hesabı seçin ve kısmi ödeme ise tutarı değiştirin.
4. `Create` düğmesine tıklayın.

## Uzun yol

Yeni bir tahsilatta:

1. `Paid by`: `Customer`; ardından müşteriyi seçin.
2. Satırda `Account`: `Accounts receivable`.
3. İki alan daha belirir. `Customer`: müşteriyi seçin. `Invoice`: faturayı seçin veya `Automatic` olarak bırakın.
4. Tutarı girin.

## Hesaplarınıza etkisi

| Hesap | Borç | Alacak |
|---|--:|--:|
| Nakit & Nakit Benzerleri (banka hesabı) | 1,100.00 | |
| Alacaklar hesabı (müşteri) | | 1,100.00 |

Kâr etkilenmez.

## Kısmi ödemeler

Gerçekten tahsil ettiğiniz tutarı girin. Fatura, daha küçük bir `Balance due` tutarıyla `Coming due` veya `Overdue` durumunda kalır. Bir sonraki ödemeyi de aynı şekilde kaydedin.

## Birkaç fatura için tek ödeme

Şunlardan birini yapın:

- her fatura için bir satır ekleyin; her satırda `Accounts receivable`, müşteri, fatura ve o faturaya düşen tutar olsun; ya da
- tek satır kullanın, `Invoice` alanını `Automatic` olarak bırakın ve parayı Manager'ın dağıtmasına izin verin.

Bir `Customer Statements (Unpaid Invoices)` raporunda `Copy to` → `New Receipt`, ödenmemiş her fatura için bir satır içeren bir tahsilat oluşturur.

## Otomatik eşleştirme

Bir fatura belirtilmeden müşterinin hesabına para alacak yazıldığında, Manager bunu sizin yerinize mahsup eder:

1. Müşterinin ödenmemiş faturalarını **vade tarihi** sırasıyla, en erken olandan başlayarak alır. Vadesi aynı gün olan faturalar numara sırasına göre işlenir.
2. İlkini kapatır, sonra kalanı bir sonrakine aktarır.
3. Bütün faturalar ödendikten sonra artan tutar, müşterinin hesabında alacak olarak kalır ve bir sonraki faturasında kullanılır.

Satırda bir fatura belirtmek, o tutar için bu kuralın yerine geçer.

Deneyin. Aşağıdaki müşterinin üç ödenmemiş faturası var. Tahsil edilen bir tutar girin ve nereye gittiğine bakın. Sonra üstteki “+ Ekle” düğmesini kullanarak tahsilat satırında bir fatura belirtin.

<div data-widget="allocation"></div>

Aynı eşleştirme, fatura seçilmemiş alacak dekontları için ve satın alma tarafında satıcılara yaptığınız ödemeler için de geçerlidir.

::: tip Fatura ne zaman belirtilmeli
Müşteri borcunu en eskisinden başlayarak ödüyorsa otomatik bırakın. Müşteri hangi faturayı ödediğini size söylüyorsa, özellikle de daha eski bir faturaya itiraz ediyorsa, faturayı belirtin.
:::

## Avanslar ve peşin ödemeler

Müşteri, siz fatura kesmeden önce ödeme yapar.

1. Tahsilatı `Accounts receivable` → müşteri olarak kaydedin. Seçilecek bir fatura yoktur.
2. Müşterinin `Status` değeri `Overpaid` olur ve bakiyesi negatiftir: ona mal veya parasını geri borçlusunuz.
3. Faturayı düzenlediğinizde avans otomatik olarak ona mahsup edilir.

O zamana kadar bu para gelir değildir. Banka hesabınızdadır, ama karşılığında müşteriye borçlusunuz.

Dikkat edilecekler:

- Avans mal için olsa bile avans satırında **`Item` seçmeyin**. Ürün seçmek bir satış kaydeder. Satış daha sonra, faturayla kaydedilir.
- **Vergi.** Avansta genellikle `Tax Code` bulunmaz, çünkü henüz hiçbir şey teslim edilmemiştir. Bazı vergi idareleri ise avansları tahsil edildiklerinde vergilendirir. Bulunduğunuz yerdeki kuralı kontrol edin.
- **Avansı başka biri ödüyor.** `Paid by` alanını `Other` olarak ayarlayın ve ödeyenin adını yazın. Bu durumda `Accounts receivable` satırında herhangi bir müşteriyi seçebilirsiniz.
- **Avansı yalnızca bir fatura kullanır.** Satışı sonradan bir gelir hesabına düz bir tahsilat olarak kaydederseniz, avans müşterinin hesabında dokunulmadan kalır. Satış için bir fatura düzenleyin ve avansın karşılamadığı kısım için bu faturaya karşılık bir tahsilat kaydedin.
- **Müşterinin daha eski ödenmemiş faturaları var.** Bu şekilde kaydedilen bir avans, vadesi en eski olandan başlayarak önce onlara mahsup edilir; bu da anlaştığınız şey olmayabilir. Bunu önlemek için avansı, aşağıda anlatıldığı gibi `Accounts receivable` hesabının dışında tutun.

### Avansı ayrı tutma

Bir avansın başka faturalarca yutulmaması gerekiyorsa veya avansların bilançoda ayrı bir rakam olarak görünmesini istiyorsanız, avansı bir [özel hesapta](/assets/special-accounts/) tutun.

1. Müşterinin avansı için, yükümlülükler altındaki “Alınan müşteri avansları” gibi bir kontrol hesabında bir özel hesap oluşturun.
2. Tahsilatı `Accounts receivable` yerine bu özel hesaba kaydedin. Müşterinin faturaları ödenmemiş kalır ve özel hesap elinizde tuttuğunuz tutarı gösterir.
3. İşi faturaladığınızda, faturaya aynı özel hesap için avansı negatif tutar olarak içeren bir satır ekleyin. Fatura toplamı, müşterinin hâlâ ödemesi gereken tutardır ve özel hesap sıfıra döner.

::: example
İki ödenmemiş faturası olan bir müşteri, yeni bir sipariş için 5,000 avans öder. `Accounts receivable` hesabına kaydedilseydi bu 5,000 iki eski faturayı kapatırdı. Özel hesaba kaydedildiğinde eski faturalar ödenmemiş kalır. Sipariş daha sonra 12,000 üzerinden, özel hesaba −5,000 tutarında ikinci bir satırla faturalanır; böylece fatura 7,000 ister.
:::

Bu isteğe bağlıdır. Çoğu işletme için yukarıdaki basit yol yeterlidir.

## Fazla ödemeler

Müşteri borcundan fazlasını öderse, tahsil ettiğiniz tutarı kaydedin. Fazlası hesabında alacak olarak kalır. Ya bir sonraki faturaya bırakın ya da [iade edin](/sales/credit-notes/).

## Eşleştirme sizi şaşırttığında

### Yeni bir fatura şimdiden kısmen ödenmiş görünüyor

Bir fatura oluşturuyorsunuz ve `Balance due` tutarı daha ilk andan toplamından düşük çıkıyor. Müşterinin hesabında alacağı vardı ve Manager onu kullandı. Genellikle doğrusu budur: zaten elinizde olan parayı müşteriden istememelisiniz.

Bir alacak beklemiyorduysanız nereden geldiğini bulun:

1. Faturanın `Balance due` tutarına tıklayın. Liste, hangi tahsilatın veya alacak dekontunun mahsup edildiğini gösterir.
2. Resmin tamamı için `Customers` sekmesinde müşterinin `Accounts receivable` rakamına tıklayın veya onun için bir `Customer Statements (Transactions)` raporu oluşturun.

Olağan nedenler:

| Neden | Çözüm |
|---|---|
| Müşteri gerçekten fazla veya peşin ödedi | Hiçbir şey. Bu doğrudur |
| Bir tahsilat yanlış müşteriye kaydedildi | Tahsilatı düzenleyin ve doğru müşteriyi seçin |
| Tek bir fatura için olan bir tahsilat veya alacak dekontu `Automatic` olarak bırakıldı ve o fatura en eskisi değildi | Kaydı düzenleyin ve faturayı seçin |

### Bir fatura `Overpaid` gösteriyor

Faturaya toplamından fazlası mahsup edilmiştir, bu yüzden `Balance due` tutarı negatiftir. Faturaya mahsup edilen her şeyi görmek için `Balance due` tutarına tıklayın, sonra hatalı olan işlemi düzenleyin.

| Neden | Çözüm |
|---|---|
| Müşteri fatura tutarından fazlasını ödedi | Tahsilatı düzenleyin ve iki satıra bölün: fatura seçilmiş olarak fatura tutarı ve `Invoice` alanı `Automatic` bırakılmış olarak kalanı. Kalan tutar müşterinin diğer ödenmemiş faturalarına gider veya alacak olarak kalır |
| Bir tahsilatta yanlış fatura belirtilmiş | Tahsilatı düzenleyin ve doğrusunu seçin |
| Bir alacak dekontunda zaten ödenmiş bir fatura belirtilmiş | Müşterinin bakiyesinde bir yanlışlık yoktur. Alacağın başka faturalara geçebilmesi için alacak dekontunu düzenleyin ve `Sales Invoice` alanını boşaltın |
| Bir tahsilatta bir faturayı belirttiniz, müşteri ise başka birini kastetmişti | Örneğe bakın |

::: example Yanlış faturayı belirtmek
Bir müşterinin iki ödenmemiş faturası var: 5,000 tutarında eski bir fatura ve 150 tutarında daha yeni bir fatura.

1. Ne için olduğunu söylemeden 150 ödüyor. Bunu eski faturaya karşılık kaydediyorsunuz; fatura artık 4,850 ödenecek tutar gösteriyor.
2. 5,000 ödüyor ve bunun eski fatura için olduğunu söylüyor. Siz de öyle kaydediyorsunuz.

Eski fatura artık 150 fazlasıyla `Overpaid` durumundadır, yeni fatura ise müşterinin hiç borcu olmadığı hâlde hâlâ 150 ödenecek tutar gösterir. Hata ilk tahsilattaydı. Onu düzenleyin ve `Invoice` alanını boşaltın. Manager 150'yi hâlâ ihtiyacı olan faturaya aktarır ve her ikisi de `Paid in full` gösterir.
:::

`Overpaid` durumundaki bir fatura, müşterinin toplamının yanlış olduğu anlamına gelmez. Müşterinin `Accounts receivable` tutarı her iki durumda da aynıdır. Bu, paranın yanlış belgeye karşılık durduğu anlamına gelir. Ekstre göndermeden önce bunları düzeltin.

## Para dışında bir şeyle ödeme

| Durum | Nasıl kaydedilir |
|---|---|
| Müşteri mal iade etti veya bir indirim üzerinde anlaştınız | Bir [alacak dekontu](/sales/credit-notes/) |
| Müşteri ödemeden vergi kesti | [Stopaj vergisi](/tax/withholding-tax/) |
| Aynı tarafa satıcı olarak borcunuz var ve mahsuplaşmaya karar verdiniz | Bir yevmiye kaydı: `Accounts payable` → satıcı borç, `Accounts receivable` → müşteri alacak |
| Borç hiçbir zaman ödenmeyecek | Alacağı silin: bkz. [Yevmiye kayıtları](/accountants/journal-entries/) |
| Banka ödemeden bir masraf kesti | Tahsilatta iki satır: fatura tutarının tamamı için `Accounts receivable` ve masraf için bir banka giderleri hesabına negatif bir satır |

## Banka içe aktarımıyla gelen ödemeler

Bir banka ekstresini içe aktardığınızda, müşterinin ödemesi kategorilenmemiş bir tahsilat olarak gelir. Onu `Accounts receivable` → müşteri olarak kategorize edin. Düzenli ödeme yapan müşteriler için bunu bir [banka kuralı](/banking/bank-rules/) yapabilir.

## Kimin ödediğini kontrol etme

- `Sales Invoices` sekmesi: `Status` veya `Days overdue` sütununa göre sıralayın.
- `Customers` sekmesi: `Accounts receivable` sütunu.
- `Reports` → `Aged Receivables`.
