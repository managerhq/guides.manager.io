---
title: "On dakikada muhasebe"
navTitle: "On dakikada muhasebe"
description: "Defter tutmanın bütün mantığı, bu konuyu hiç öğrenmemiş olanlar için tek sayfada. Kendiniz işletebileceğiniz küçük bir fırınla birlikte."
sourceHash: "d15c51860822"
---
Manager'ı kullanmak için muhasebeci olmanız gerekmez. Ama ekrandaki sayıların ne anlama geldiğini kabaca bilmeniz gerekir, çünkü Manager onları size ilk günden gösterir. Bu sayfa size o genel resmi verir.

## Defter tutma neyi yanıtlar

Defter tutmak iki soruyu yanıtlar:

1. **İşletme şu anda ne durumda?** Nelere sahip ve bunlar üzerinde kimin hakkı var?
2. **Bir dönem boyunca nasıl bir sonuç aldı?** Tükettiğinden fazlasını kazandı mı?

Her sorunun kendi raporu vardır. Birincisi **bilançodur**. İkincisi **kâr ve zarar tablosudur**. Manager'da ikisi de gördüğünüz ilk ekranda, `Summary` sekmesinde yan yana durur.

## Beş tür hesap

Kaydettiğiniz her şey **hesaplara** ayrılır. Hesap, “bankadaki para” veya “kira” gibi adı olan bir yığından ibarettir. Her hesap şu beş türden birine girer:

| Tür | İçinde ne var | Örnekler | Rapor |
|---|---|---|---|
| **Varlıklar** | İşletmenin sahip oldukları | Bankadaki para, müşterilerin size borçlu olduğu para, stok, ekipman | Bilanço |
| **Yükümlülükler** | İşletmenin başkalarına borçlu oldukları | Ödenmemiş satıcı faturaları, krediler, devlet adına tahsil edilen vergi | Bilanço |
| **Öz kaynak** | Sahiplere kalan | Sahiplerin koyduğu para ve işletmede bırakılan kâr | Bilanço |
| **Gelirler** | İşletmenin kazandıkları | Satışlar, alınan faiz | Kâr ve zarar |
| **Giderler** | İşletmenin bunu kazanmak için tükettikleri | Kira, ücretler, sattığı malların maliyeti | Kâr ve zarar |

## Tek kural

İşletmenin sahip olduğu her şey bir yerden gelmiştir. Ya biri borç vermiştir ya sahipler sağlamıştır ya da işletme kazanmıştır. Dolayısıyla şu her zaman doğrudur:

**Varlıklar = Yükümlülükler + Öz kaynak**

Bu cümleye muhasebe denklemi denir. Bilançonun “denk” olmasının nedeni budur. Doğru olmasını sizin sağlamanız gerekmez: her olay düzgün kaydedilirse yanlış olması mümkün değildir.

Kâr sahiplere aittir, yani **kâr öz kaynağın bir parçasıdır**. İşletme 100 kazandığında varlıkları 100 artar, öz kaynağı da öyle. İki rapor arasındaki bağ budur.

## Her olay iki hesaba dokunur

Denklemin doğru kalması gerektiğinden hiçbir şey yalnızca tek bir yerde değişemez. Bankaya para geldiyse bunun mutlaka bir nedeni vardır: bir müşteri ödemiştir, bir kredi gelmiştir, sahip para koymuştur. Her olayın iki tarafını da kaydetmeye **çift taraflı kayıt yöntemi** denir.

İki tarafın tuhaf adları vardır: **borç** ve **alacak**. Şimdilik bunları “sol taraf” ve “sağ taraf” olarak düşünün. Bir sonraki kılavuz olan [Borç ve alacak](/concepts/debits-and-credits/) bunları gereğince açıklar.

## Deneyin: bir fırın işletin

Aşağıdaki olaylara istediğiniz sırayla tıklayın. İki şeyi izleyin: kaydedilen yevmiye kaydını ve boyları her zaman eşit kalan iki çubuğu.

Örnek, beş olayla küçük başlar. Bu anlaşılır hâle geldiğinde, örneğin üstündeki “+ Ekle” düğmesiyle önce iki raporu, ardından vadeli satışı ve borçlanmayı, sonra da stoku ekleyin.

<div data-widget="ledger"></div>

Denemeye değer şeyler:

Basit sürümde:

- `Owner puts in 10,000` olayına tıklayın. Nakit 10,000 olur ve hiçbir şey kazanılmamıştır. **Para girişi, gelirle aynı şey değildir.**
- `Buy an oven for 3,000` olayına tıklayın. Çubukların boyu değişmez. **Uzun süre kullanılacak bir şey satın almak gider değildir.** Bir varlığı başka bir varlıkla değiştirir.
- Önce `Sell 400 of bread for cash`, sonra `Pay 600 rent` olayına tıklayın. Gelir sahiplerin tarafını büyütür, gider küçültür.

İki raporu ekledikten sonra bu tıklamaları yineleyin ve her olayın hangi rapora düştüğünü izleyin.

Vadeli işlemleri ve kredileri ekledikten sonra:

- `Borrow 5,000 from the bank` olayına tıklayın. Nakit artar, kâr artmaz. Borç almak da gelir değildir.
- `Invoice a café 1,200 for cakes` olayına tıklayın. Hiç para gelmediği hâlde kâr artar. **Geliri, ödemeyi aldığınızda değil, satışı yaptığınızda kazanırsınız.**
- `The café pays 1,200` olayına tıklayın. Nakit artar. Kâr değişmez.
- `Owner takes out 500` olayına tıklayın. Nakit azalır. Kâr değişmez. **Sahibin çektiği para gider değildir.**

Stoku ekledikten sonra:

- `Buy 800 of flour on credit` olayına tıklayın. Henüz gider yoktur: un, rafınızda duran bir varlıktır.
- `Invoice a café 1,200 for cakes` olayına tıklayın. Bu kez satış, 500 tutarındaki malzemeyi de raftan bir gidere taşır; dolayısıyla kâr 1,200 değil, 700 artar.

::: manager Bu, Manager'da nasıl görünür
Yukarıdakiler gibi kayıtları hiçbir zaman elle yazmazsınız. Bir tahsilat, bir ödeme, bir satış faturası veya bir satın alma faturası doldurursunuz ve kaydı Manager oluşturur. Fırının `Cash & cash equivalents`, `Accounts receivable` ve `Accounts payable` hesapları, Manager'ın sizin için oluşturduğu hesaplardır. Bkz. [Manager defterlerinizi sizin yerinize nasıl tutar](/concepts/documents-not-journals/).
:::

## Aynı örnek tablo hâlinde

Tıklamak yerine okumayı yeğliyorsanız, işte fırının bir ayı boyunca izlenebilecek yollardan biri.

| Olay | Varlıklar | Yükümlülükler | Öz kaynak | O ana kadarki kâr |
|---|--:|--:|--:|--:|
| Sahip 10,000 koyar | 10,000 | 0 | 10,000 | 0 |
| Bankadan 5,000 borç alınır | 15,000 | 5,000 | 10,000 | 0 |
| 3,000'e bir fırın satın alınır | 15,000 | 5,000 | 10,000 | 0 |
| Vadeli olarak 800 tutarında un satın alınır | 15,800 | 5,800 | 10,000 | 0 |
| Bir kafeye 1,200 fatura kesilir (pastaların maliyeti 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kafe 1,200 öder | 16,500 | 5,800 | 10,700 | 700 |
| 600 kira ödenir | 15,900 | 5,800 | 10,100 | 100 |

Her satırda varlıklar, yükümlülükler ile öz kaynağın toplamına eşittir.

## Akılda tutulacaklar

- **Bilanço**, belirli bir tarihte çekilmiş bir fotoğraftır. **Kâr ve zarar tablosu**, bir dönemin filmidir.
- Varlıklar = Yükümlülükler + Öz kaynak, her zaman.
- Kâr, öz kaynağın işletmenin kendi kazandığı artışıdır.
- Nakit ve kâr farklı şeylerdir. Nedenini [Kâr nakit değildir](/concepts/profit-vs-cash/) açıklar.
