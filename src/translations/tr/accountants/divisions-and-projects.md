---
title: "Bölümler ve projeler"
description: "İşletmenin bir parçasının kârını görmenin iki yolu. Şubeler gibi kalıcı parçalar için bölümler, başı ve sonu olan işler için projeler."
sourceHash: "bb71ad9292a0"
---
Tek bir defter seti yine de “Sydney şubesi nasıl gidiyor?” ya da “Smith tadilatından para kazandık mı?” sorularını yanıtlayabilir. Manager'da bunun için iki araç vardır.

| | Bölümler | Projeler |
|---|---|---|
| Ne için | İşletmenin kalıcı parçaları: şubeler, departmanlar, fonlar, ürün grupları | Başı ve sonu olan işler: bir inşaat sözleşmesi, bir etkinlik, bir müşteri işi |
| Neyi izler | Gelirleri, giderleri ve ayrıca varlıkları ve yükümlülükleri | Yalnızca gelirleri ve giderleri |
| Nerede kurulur | `Settings` → `Divisions` | `Projects` sekmesi |
| Size ne verir | Bölüm başına, yan yana bir kâr ve zarar tablosu ile bir bilanço | Proje başına bir kâr rakamı |

İkisini aynı anda kullanabilirsiniz.

## Bölümler

### Bölüm oluşturma

`Settings` → `Divisions` → `New Division`. `Name` alanını ve isterseniz `Code` alanını doldurun.

Bir bölüm kapandığında onu düzenleyin ve `Inactive` kutusunu işaretleyin. Bölüm artık yeni işlemlerde sunulmaz, önceki dönemlere ait raporlarda ise kalır.

### İşlemleri etiketleme

Bir bölüm oluşturulduktan sonra, iki tür yerde bir `Division` alanı belirir.

**İşlem satırlarında**: satırdaki hesap bir gelir ya da gider hesabı, sizin oluşturduğunuz bir bilanço hesabı ya da `Retained earnings` olduğunda. O satırın bölümünü siz seçersiniz.

**Kayıtlarda**: bütünüyle tek bir bölüme ait olan şeyler için. Bölümü kayıtta bir kez belirlersiniz, o kayda ait her işlem bunu izler:

- banka ve nakit hesapları
- müşteriler ve satıcılar
- personel
- maddi ve maddi olmayan duran varlıklar
- envanter ürünleri
- sermaye hesapları ve özel hesaplar
- gider talebi ödeyenleri

Bölümü olmayan bir kayıt, işletmenin bütününe aittir. Bakiyesi işletmenin bütününe ait tablolarda görünür, hiçbir bölümün sütununda görünmez.

Bir maliyeti bölümler arasında paylaştırmak için onu birkaç satıra girin: her bölüm için bir satır, her satırda tutarın o bölüme düşen payı.

::: tip Var olan bir işletmeye bölüm ekleme
Baştan başlamanız gerekmez. Bölümleri oluşturun, sonra her banka hesabını, müşteriyi, satıcıyı, varlığı ve diğer kayıtları düzenleyip bölümünü seçin. Daha önceki işlemleri de bunu izler.
:::

### Bölümler birbiriyle iş yaptığında

Bir bölümün banka hesabı başka bir bölümün giderini öderse, birinci bölüm ikincisine borç vermiş olur. Manager aradaki farkı `Interdivisional loan` adlı bir hesaba kaydederek her bölümü dengede tutar. Bu hesap bölümün bilançosunda görünür ve işletmenin bütününde sıfırlanır.

### Bölüme göre raporlama

`Profit and Loss Statement`, `Balance Sheet` ve `Trial Balance` raporlarında her sütun bir bölüme ayarlanabilir. Bölümleri yan yana karşılaştırmak için her bölüme bir sütun ekleyin, işletmenin bütününü göstermek için de bir sütunda daha `Division` alanını boş bırakın. Bkz. [Finansal tablolar](/reports/financial-statements/).

Bir bölümün sütununda yalnızca o bölümle etiketlenmiş olanlar yer alır. Etiketlenmemiş gelir ve giderler yalnızca işletmenin bütününü gösteren sütunda görünür. Bu yüzden bölüm sütunlarının toplamı o sütunu tutmayabilir.

`Reports` → `Division Exception Report`, etiketlemeyi unuttuklarınızı bulur. Bir dönem için, bölümü olmayan tutarlar içeren gelir ve gider hesaplarını listeler. İşlemleri görmek için bir tutara tıklayın ve bölümü eklemek için her birini `Edit` ile açın. Rapor size yalnızca bölümün eksik olduğunu söyleyebilir, seçilen bölümün doğru olup olmadığını söyleyemez.

## Projeler

### Proje oluşturma

`Customize` ile `Projects` sekmesini açın. `New Project` düğmesine tıklayın ve `Name` alanını doldurun.

### İşlemleri etiketleme

Tahsilatların, ödemelerin, satış ve satın alma faturalarının, alacak ve borç dekontlarının, yevmiye kayıtlarının, gider taleplerinin, maaş bordrolarının, stoktan düşümlerin ve satın alma siparişlerinin satırlarında bir `Project` alanı belirir. Alan, satır bir gelir ya da gider olduğunda sunulur. Bir faturanın ödenmesi gibi, yalnızca bilanço hesapları arasında para taşıyan satırlar etiketlenmez. Gelir ya da gider zaten faturada etiketlenmiştir, ödemeyi de etiketlemek onu iki kez saymak olur.

Bir proje için hesap planınıza hesap eklemeyin. Projeler biter, hesaplar ise tablolarınızda sonsuza kadar kalır.

### Projeler sekmesini okuma

| Sütun | Anlamı |
|---|---|
| `Income` | Projeye etiketlenen gelirler |
| `Expenses` | Projeye etiketlenen giderler |
| `Profit` | Gelirler eksi giderler. Projenin kâr tablosunu görmek için tıklayın |
| `Purchase Orders` | Projeye ait, henüz faturalanmamış satın alma siparişleri: taahhüt altına girdiğiniz maliyetler |
| `Revised profit` | Kâr eksi bu taahhütler |

Bir proje bittiğinde, projede `Inactive` kutusunu işaretleyin. Proje listelerden kaybolur ve geçmişini korur.

## Hangisini kullanmalıyım?

- Onun için bir gün **bilanço** isteyebilecekseniz ya da işletme var oldukça o da var olacaksa: bölüm.
- Bir sonu varsa ve yalnızca para kazandırıp kazandırmadığını bilmek istiyorsanız: proje.
- Yalnızca bir şeyleri etiketlemek istiyorsanız, örneğin bir satışı hangi satış temsilcisinin yaptığını, bunun yerine bir [özel alan](/customize/custom-fields/) kullanın.
