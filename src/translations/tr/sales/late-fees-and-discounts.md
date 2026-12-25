---
title: "Geç ödeme ücretleri ve erken ödeme indirimleri"
description: "Geç ödeyen müşterilerden ücret alın, erken ödeyenleri ödüllendirin."
sourceHash: "6f0ed76f5a3a"
---
## Geç ödeme ücretleri

Geç ödeme ücreti, vadesi geçmiş bir faturaya eklenen ek bir bedeldir. Manager'da bu, müşterinin o fatura için olan borcunu artıran, başlı başına küçük bir belgedir.

### Kurulum

1. `Customize` ile `Late Payment Fees` sekmesini açın.
2. Ücret işletilmesi gereken her faturada `Late payment fees` kutusunu işaretleyin ve aylık yüzdeyi girin. Her yeni faturada işaretli gelmesi için bunu satış faturalarının `Form Defaults` bölümünde ayarlayın.

### Ücretleri tahakkuk ettirme

Manager ücretleri sessizce eklemez. Hangilerinin vadesinin geldiğini hesaplar ve size sorar.

1. `Late Payment Fees` sekmesini açın. Vadesi gelen ücretler varsa Manager, bekleyenlerin sayısını içeren bir bildirim gösterir.
2. Bekleyenler listesini açın. Her satır, Manager'ın hesapladığı ücretle birlikte vadesi geçmiş bir faturadır.
3. Tahakkuk ettirmek istediklerinizi işaretleyin ve `New Late Payment Fee` düğmesine tıklayın.

Ücret şöyle hesaplanır:

- İlk ücretin vadesi, faturanın vade tarihinden sonraki gün gelir.
- Sonraki her ücretin vadesi, bir öncekinden bir ay sonra gelir.
- Tutar, faturanın o andaki ödenecek bakiyesinin aylık yüzdeyle çarpımıdır.

::: example Ücretler bileşik işler
100.00 tutarındaki bir faturada ayda %1.5 ücret uygulanıyor. Vadesinin ertesi günü Manager 1.50 tutarında bir ücret önerir ve ödenecek bakiye 101.50 olur. Bir ay sonra fatura hâlâ ödenmemiştir; bu yüzden sonraki ücret 101.50'nin %1.5'i, yani 1.52'dir. Her ücret, önceki ücretler dahil borçlu olunan tutar üzerinden hesaplanır.
:::

Bilinmesinde yarar olan ayrıntılar:

- **Fatura başına her seferinde tek ücret.** Bir fatura birkaç ay gecikmişse, bekleyenler listesi yalnızca sıradaki ücretini gösterir. Onu oluşturun, liste bir sonrakini gösterir. Bekleyen kalmayıncaya kadar tekrarlayın. Bu gereklidir, çünkü her ücret bir öncekine bağlıdır.
- **Kısa aylar.** “Bir ay sonra” takvime uyar. 31 Ekim tarihli bir ücreti 30 Kasım, ardından 30 Aralık izler.
- **Süre, faturadaki en son ücretten itibaren işler**; elle girdiğiniz ücret de buna dahildir. Bugün tarihli elle girilmiş bir ücret, bir sonraki otomatik ücreti bugünden bir ay sonrasına iter.
- **Ödenmiş bir faturaya başka ücret işlemez.** Ödenecek bakiye sıfıra ulaştığında ücretler durur.
- `Closed invoice` olarak işaretlenmiş bir fatura artık ücret üretmez.

::: tip Daha azına anlaşma
Eski bir faturanın ödenmesini sağlamak için daha düşük bir ücrette anlaşırsanız, daha önce tahakkuk ettirilen ücretleri `Late Payment Fees` sekmesinde silin, anlaşılan tutarı elle tek bir ücret olarak girin ve başka ücret önerilmemesi için faturadaki `Late payment fees` kutusunun işaretini kaldırın.
:::

Ücreti elle de girebilirsiniz: `New Late Payment Fee`, ardından `Date`, `Customer`, `Sales Invoice` ve `Amount`.

### Ne yapar

| Hesap | Borç | Alacak |
|---|--:|--:|
| Alacaklar hesabı (müşteri, o fatura için) | 15.00 | |
| Geç Ödeme Ücreti (gelir) | | 15.00 |

Faturanın ödenecek bakiyesi ücret kadar artar. `Late payment fees` gelir hesabını hesap planınıza Manager ekler. `Settings` → `Chart of Accounts` altında adını değiştirebilir veya onu başka bir gruba taşıyabilirsiniz.

## Erken ödeme indirimleri

Erken ödeme indirimi bir tekliftir: şu kadar gün içinde öde, daha az öde.

### İndirimi teklif etme

Faturada `Early payment discount` kutusunu işaretleyin. İndirimi yüzde veya tutar olarak, gün sayısını da `If paid within` alanına girin.

Teklif faturaya yazdırılır. Hesaplarınızda henüz hiçbir şey değişmez, çünkü müşterinin teklifi kabul edip etmeyeceğini bilmiyorsunuz.

Günler faturanın düzenleme tarihinden itibaren sayılır. Yüzde, vergi dahil fatura toplamı üzerinden hesaplanır.

Bu, satırlardaki `Discount` sütunuyla aynı şey değildir. Satır indirimi fiyatı herkes için ve hemen düşürür. Erken ödeme indirimi ise koşulludur ve faturanın tamamını kapsar.

### Müşteri indirimi kullandığında

Müşteri indirimli tutarı zamanında öder. Gerçekten tahsil ettiğiniz tutar için tahsilatı kaydedin.

Faturada şimdi küçük bir bakiye kalmıştır: indirim. Manager, faturanın indirim süresi içinde ödendiğini fark eder ve onu `Credit Notes` sekmesinde bekleyen indirim olarak listeler. Bekleyenler listesini açın, faturayı işaretleyin ve `New Credit Note` düğmesine tıklayın. Alacak dekontu kalan bakiyeyi kapatır ve gelirinizi indirim kadar azaltır.

İndirime hak kazanmak için müşterinin son güne kadar indirim dışındaki her şeyi ödemiş olması gerekir. Daha küçük bir kısmi ödeme indirimi kazandırmaz.

::: example
300.00 artı %10 vergi tutarındaki bir faturanın toplamı 330.00'dır ve 10 gün içinde ödenirse %5 indirim sunar. İndirim 16.50'dir.

Müşteri 8. günde 313.50 öder. Faturaya karşılık 313.50 tutarında bir tahsilat kaydedersiniz; geriye 16.50 ödenecek tutar kalır. Manager faturayı bekleyen indirim olarak listeler. `New Credit Note` şunu oluşturur:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Satışlar | 15.00 | |
| Ödenecek Vergi | 1.50 | |
| Alacaklar hesabı (müşteri, o fatura için) | | 16.50 |

Fatura artık `Paid in full` durumundadır.
:::

Alacak dekontu, oluşturduğunuz günün tarihini taşır. Fatura satırlarıyla aynı hesapları ve vergi kodlarını kullanır ve indirimi satırlara orantılı olarak dağıtır; böylece hem gelir hem vergi azalır.

::: warning İndirimin vergisi
Çoğu yerde erken ödeme indirimi vergiye tabi bedeli azaltır; alacak dekontunun yaptığı da budur. Bazı yerlerde ise vergi tam fiyat üzerinden ödenmeye devam eder. Sizin için durum buysa, alacak dekontunu düzenleyin ve satırlarından vergi kodunu kaldırın; böylece indirimin tamamı gelirden düşer. Hangi kuralın geçerli olduğunu muhasebecinize sorun.
:::

### Müşteri geç ödediğinde

Müşteri tutarın tamamını borçludur. Yine de indirimli tutarı ödediyse fatura kısmen ödenmemiş kalır. Farkı takip edin veya fark için elle bir alacak dekontu düzenleyin.
