---
title: "Özel raporlar ve gelişmiş sorgular"
navTitle: "Özel raporlar"
description: "Sütunları, filtreleri, sıralamayı ve gruplamayı seçerek büyük defterden kendi raporunuzu ya da herhangi bir listenin kendi görünümünüzü oluşturun."
sourceHash: "1ab2f21e90d6"
---
Yerleşik raporlardan hiçbiri sorunuza yanıt vermediğinde, Manager'da kendi raporunuzu tasarlamanızı sağlayan iki araç vardır. İkisi de aynı dört yapı taşını kullanır:

| Yapı taşı | Neyi belirler |
|---|---|
| `Select` | Hangi sütunların gösterileceğini |
| `Where` | Hangi satırların dahil edileceğini |
| `Order by` | Nasıl sıralanacağını |
| `Group by` | Neye göre toplam alınacağını |

`Select` her zaman vardır. Diğer üçü onay kutusudur: satırlarını eklemek için ilgili kutuyu işaretleyin.

| | Özel raporlar | Gelişmiş sorgular |
|---|---|---|
| Neyin üzerinde çalışır | Büyük defter işlemleri: işletmedeki tüm kayıtlar | Satış faturaları veya müşteriler gibi tek bir sekmenin satırları |
| Nerede bulunur | `Reports` → `Custom Reports` | Herhangi bir listede `Search` kutusunun yanındaki açılır menü |
| Ne için uygundur | “Satıcıya göre giderler”, “projeye ve aya göre satışlar” | “1,000 üzerindeki ödenmemiş faturalar”, “tek bir şehirdeki müşteriler” |

## Gelişmiş sorgular

Gelişmiş sorgu, bir listenin kaydedilmiş bir görünümüdür.

### Sorgu oluşturma

1. Sekmeyi açın, örneğin `Sales Invoices`.
2. `Search` kutusunun yanındaki açılır menüyü açın ve `New Advanced Query` seçeneğine tıklayın.
3. `Name` alanına bir ad yazın.
4. `Select` bölümünde sütunları seçin.
5. İsterseniz koşullar, sıralama ve gruplama ekleyin.
6. `Create` düğmesine tıklayın.

Sorgu o sekme için kaydedilir. İhtiyaç duyduğunuzda aynı açılır menüden seçin.

### Koşullar

Her koşul bir sütunu bir değerle karşılaştırır: eşittir, içerir, büyüktür, boştur ve benzeri. Bir satırın gösterilmesi için tüm koşulların sağlanması gerekir.

### Gruplama

Her değer için tek bir satır elde etmek üzere bir sütuna göre gruplayın. Sayısal sütunların toplamı alınır.

### Örnekler

| Sekme | Sorgu | Ayarlar |
|---|---|---|
| `Sales Invoices` | Müşteriye göre vadesi geçmiş faturalar | Koşul: `Status` alanı `Overdue` olsun. `Customer` sütununa göre gruplayın. Seçilecek sütunlar: `Customer`, `Balance due` |
| `Sales Invoices` | Bu ayın faturaları | Koşul: `Issue date` ay içinde olsun. `Issue date` sütununa göre sıralayın |
| `Payments` | Tek bir alıcıya yapılan ödemeler | Koşul: `Payee` alanı adı içersin |
| `Inventory Items` | Yeniden sipariş edilecek ürünler | Koşul: `Qty to order` 0'dan büyük olsun. Seçilecek sütunlar: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Limitini aşan müşteriler | Koşul: `Available credit` 0'dan küçük olsun |

Özel alanlar sütun, koşul ve grup olarak kullanılabilir. Onları eklemenin başlıca nedeni de budur: bkz. [Özel alanlar](/customize/custom-fields/).

Sonucu bir elektronik tabloya aktarmak için `Copy to clipboard` düğmesini kullanın.

## Özel raporlar

Özel rapor büyük defteri sorgular: Manager'ın belgelerinizden türettiği tüm borç ve alacak kayıtlarını.

### Rapor oluşturma

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. `Name` alanına bir ad, `From` ve `To` alanlarına dönemi girin.
3. `Accounting method` alanında yöntemi seçin.
4. Sorguyu `Select` ile, isterseniz koşullar, sıralama ve gruplama da ekleyerek oluşturun.
5. `Create` düğmesine tıklayın.

Her `Select` satırı bir sütun olur. Alan adı uzunsa `Alias` alanına onun için daha kısa bir başlık yazın. `Group by` işaretliyken `Groups to collapse` kutusunu da işaretleyebilirsiniz; bu seçenek her grubu tek bir toplam satırı olarak gösterir.

### Neler sorabilirsiniz

Her büyük defter kaydı; tarihini, hesabını, tutarını, hangi belgeden geldiğini ve ilgili olduğu durumlarda müşteriyi, satıcıyı, envanter ürününü, projeyi, bölümü ve vergi kodunu bilir. Dolayısıyla şu tür sorular sorabilirsiniz:

| Soru | Neye göre gruplanır | Koşul |
|---|---|---|
| Satıcıya göre giderler | Satıcı | Hesap, gider gruplarınızın içinde |
| Projeye göre satışlar | Proje | Hesap, satış hesabınız |
| Bölüme ve hesaba göre harcamalar | Bölüm, hesap | – |

Küçük bir seçim ve kısa bir dönemle başlayın, sonuca bakın, sonra sorguyu geliştirin.

İki nokta kullanıcıları yanıltır:

- **Satırlar belge değil, kayıttır.** Bir envanter ürünü içeren tek bir satış faturası alacaklara, satışlara, vergiye, stoka ve satışların maliyetine kayıt oluşturur; bu yüzden koşul olmadan birkaç kez görünür. İstediğiniz kayıtları tutmak için hesap üzerinde bir `Where` koşulu ekleyin.
- **Koşullar “ve” ile bağlanır.** Bir kaydın her birini sağlaması gerekir. “Veya” yoktur: “şu veya bu” sonucunu elde etmek için geri kalan her şeyi dışarıda bırakın.

Bir raporun farklı bir sürümünü hazırlamak için raporu `View` ile açın, `Clone` düğmesine tıklayın ve kopyayı değiştirin.

## Hangisini ne zaman kullanmalı

| İstediğiniz | Kullanacağınız |
|---|---|
| Bir listede farklı bir sütun kümesi | `Edit columns`: bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/) |
| Filtrelenmiş veya toplamı alınmış bir belge listesi | Gelişmiş sorgu |
| Hesap hareketlerinin bir boyuta göre toplamları | Özel rapor |
| Standart tablolar | [Yerleşik raporlar](/reports/all-reports/) |
