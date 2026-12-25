---
title: "Yabancı para birimi işlemleri"
description: "Yabancı para birimi içeren faturalar, tahsilatlar, ödemeler ve transferler; ana para birimindeki bir banka hesabından yabancı bir faturanın ödenmesi dahil."
sourceHash: "0b6732fe6993"
---
Yabancı para birimli bir işlemi girmek, bir iki ek alan dışında başka herhangi bir işlemi girmekle aynıdır. Hangi alanların görüneceği, işlemde yer alanların para birimlerine bağlıdır.

## Her iki tarafta aynı para birimi

Euro müşterisi euro banka hesabınıza ödeme yapar. Euro satıcısına bu hesaptan ödeme yapılır.

Belge euro cinsindendir. Üstte bir `Exchange rate` alanı belirir.

- Boş bırakırsanız Manager, `Exchange Rates` tablonuzdaki belge tarihinde veya ondan önceki en son kuru doldurur.
- Ya da gerçek kuru yazın.

Kur belgeye kaydedilir ve onunla kalır. Tabloyu sonradan değiştirmek kaydedilmiş belgeleri etkilemez.

Aynısı faturalar için de geçerlidir: euro müşterisine kesilen satış faturası euro cinsindendir ve bir `Exchange rate` alanı vardır.

## Farklı para birimleri: döviz tutarı alanı

Çoğu zaman iki taraf farklı para birimlerindedir. Euro müşterisi öder ve para dolar banka hesabınıza dolar olarak girer.

Bir satırın hesabı, para birimi belgenin para biriminden farklı olan birine aitse, o satırda diğer para biriminin koduyla etiketlenmiş ek bir alan belirir. Buna **döviz tutarı** diyelim.

Bu durumda her iki tutarı da girersiniz; bu tam olarak banka ekstrenizde ve faturada yer alan bilgidir:

| Alan | Ne girilir |
|---|---|
| Satırın tutarı | Banka hesabında hareket eden tutar, banka hesabının para biriminde |
| Döviz tutarı | Bunun kapattığı tutar, müşterinin veya satıcının para biriminde |

Döviz kuru bu iki tutardan kendiliğinden ortaya çıkar. Onu hiçbir zaman hesaplamanız gerekmez.

Bu alan `Accounts receivable`, `Accounts payable`, `Employee clearing account` satırlarında, özel hesaplara ve banka hesaplarına ait satırlarda görünür.

### Örnek: dolar hesabına ödenen euro faturası

Euro müşterisine 1,000 EUR fatura kestiniz. Bankanız hesabınıza 1,150 USD alacak kaydediyor.

Tahsilatta:

- `Received in`: USD banka hesabı.
- Satır: `Accounts receivable` → müşteri → fatura.
- Tutar: 1,150.00.
- Döviz tutarı (EUR): 1,000.00.

Fatura euro olarak tamamen ödenmiştir. Banka hesabınız 1,150 dolar artmıştır.

### Örnek: euro satıcısına dolar hesabından ödeme

Satıcının faturası 2,000 EUR'dur. Bankanız hesabınıza 2,240 USD borç kaydediyor.

Ödemede:

- `Paid from`: USD banka hesabı.
- Satır: `Accounts payable` → satıcı → fatura.
- Tutar: 2,240.00.
- Döviz tutarı (EUR): 2,000.00.

### Örnek: ana para birimindeki bir müşteri yabancı para hesabına ödüyor

Dolar müşterisi, faturasının 500 USD'lik kısmını euro hesabınıza ödüyor; hesaba 455 EUR alacak kaydediliyor.

- `Received in`: EUR banka hesabı. Tutar: 455.00.
- Döviz tutarı (USD): 500.00.

### Döviz tutarını boş bırakırsanız

Manager, belge tarihindeki `Exchange Rates` tablosunu kullanarak çevirir. Sonuç faturayla nadiren tam olarak örtüşür ve faturada küçük bir bakiye kalır. Döviz tutarını bildiğiniz her durumda girin.

## Kendi hesaplarınız arasında transferler

Farklı para birimlerindeki hesaplar arasında yapılan bir [hesaplar arası transferde](/banking/transfers/), `Received in` alanının yanında ikinci bir `Amount` alanı belirir. Bir hesaptan çıkanı ve diğerine ulaşanı girin.

| Hesaplar | Ne girersiniz |
|---|---|
| Ana para birimi ↔ yabancı para birimi | Her iki tutar. Kur bunlardan ortaya çıkar |
| Yabancı ↔ farklı bir yabancı para birimi | Her iki tutar, ayrıca transferin ana para biriminde değerlenebilmesi için ödemenin yapıldığı para birimine ait bir `Exchange rate` |

## Banka masrafları ve bankanın kur marjı

Bankanızın kuru genellikle piyasa kurundan daha kötüdür ve banka ayrıca masraf alabilir. Gerçekte olanı kaydedin: hesabınıza gerçekten ulaşan veya hesabınızdan gerçekten çıkan tutarı. Bankanın marjı, ek bir işlem gerekmeden `Foreign exchange gains (losses)` hesabında toplanır. Ekstrede ayrıca gösterilen bir masraf ise banka giderleri hesabına yapılan ayrı bir ödeme veya aynı ödemede ikinci bir satırdır.

## Yevmiye kayıtları ve gider talepleri

Bu ikisinin kendi `Currency` alanı vardır. Bir yabancı para birimi seçtiğinizde belgedeki tüm tutarlar o para biriminde olur ve belgedeki `Exchange rate` değeriyle çevrilir.

## Yabancı para biriminde satın alınan stoklar ve duran varlıklar

Stoklar ve duran varlıklar her zaman ana para biriminde izlenir. Yabancı para birimli bir satın alma faturası kendi döviz kuruyla çevrilir ve bu ana para birimi değeri ürünün veya varlığın maliyeti olur. Sonradan yeniden değerlenmez. Böyle bir faturadaki döviz kurunun doğru olduğundan emin olun, çünkü maliyetinizi o belirler.

## Yabancı bir faturayı ana para birimi toplamıyla yazdırma

Yabancı bir müşteriye kesilen satış faturasında, toplamı kendi para biriminizde de yazdırmak için `Total amount in base currency` seçeneğini işaretleyin. Bazı vergi idareleri bunu zorunlu tutar.
