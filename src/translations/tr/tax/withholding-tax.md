---
title: "Stopaj vergisi"
description: "Müşterilerin size borçlu olduklarının bir kısmını kesip devlete ödemesi gerektiğinde ya da sizin aynısını satıcılara yapmanız gerektiğinde."
sourceHash: "342a3184fd9f"
---
Bazı ülkelerde faturayı ödeyen taraf, tutarın belirli bir yüzdesini kesmek ve satıcı adına vergi dairesine ödemek zorundadır. Satıcı daha az nakit alır ve vergiyi mahsup edebilmek için bir belge alır.

Bu, [vergi kodlarıyla](/tax/tax-codes/) işlenen satış vergisi, KDV veya GST'den farklıdır. Bulunduğunuz yerde stopaj vergisi yoksa bu sayfayı atlayın.

Personelin ücretinden kesilen vergiden de farklıdır; o, [maaş bordrosundaki](/payroll/payslips/) bir kesintidir.

Manager her iki yönü de işler.

| Yön | Kesintiyi kim yapar | Ayar |
|---|---|---|
| Alacak | Müşterileriniz size ödediklerinden kesinti yapar | `Withholding tax receivable` |
| Borç | Siz satıcılara ödediklerinizden kesinti yaparsınız | `Withholding tax payable` |

## Etkinleştirme

`Settings` → `Withholding tax` bölümüne gidin ve birini ya da ikisini birden işaretleyin. Her biri kendi bilanço hesabını ve faturalara bir `Withholding tax` onay kutusu ekler.

Stopaj vergisi yalnızca faturalarda kaydedilir. Tahsilatta veya ödemede böyle bir onay kutusu yoktur; bu nedenle stopaj içeren bir satış, peşin ödense bile satış faturası olarak girilmelidir.

## Müşteriler sizden kesinti yaptığında

### Faturada

Satış faturasında `Withholding tax` kutusunu işaretleyin ve yüzde olarak bir `Rate` ya da bir `Amount` girin.

`Rate`, üzerindeki satış vergisi, KDV veya GST dahil fatura toplamına uygulanır. Sizdeki kural farklıysa, örneğin vergi öncesi tutarın bir yüzdesi ya da farklı satırlar için farklı oranlar söz konusuysa, rakamı kendiniz hesaplayın ve `Amount` olarak girin.

Fatura toplamı değişmez. Kesilen kısım, müşterinin size olan borcundan çıkarılır ve yine müşteri bazında tutulan ayrı bir bakiyeye taşınır: `Withholding tax receivable`.

::: example
1,000 tutarında fatura. Müşterinin %10 kesinti yapması gerekiyor.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Alacaklar hesabı (müşteri) | 900.00 | |
| Stopaj Vergisi Alacağı (müşteri) | 100.00 | |
| Satışlar | | 1,000.00 |

Müşteri size 900 öder ve fatura tamamen ödenmiş olur.
:::

`Customers` sekmesinde, her müşterinin kestiği ve henüz belgelendirmediği tutarı gösteren bir `Withholding tax receivable` sütunu vardır.

[Alacak dekontunda](/sales/credit-notes/) da aynı `Withholding tax` onay kutusu bulunur. Vergi kesintisi yapılmış bir faturaya alacak dekontu düzenlediğinizde onu kullanın; böylece kesilen tutar da azaltılır.

### Belge geldiğinde

Müşteri size, 100 tutarını vergi dairesine ödediğini kanıtlayan bir belge verir.

En hızlı yol `Customers` sekmesinden geçer: `Withholding tax receivable` sütununda müşterinin rakamına, ardından `New Receipt` düğmesine tıklayın. Müşteri doldurulmuş olarak gelir. `Date`, `Amount` ve belge numarası gibi bir `Description` girin.

Ya da `Customize` ile `Withholding Tax Receipts` sekmesini açın ve `New Withholding Tax Receipt` düğmesine tıklayın. Sekme, kaydettiğiniz tüm belgeleri listeler.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Stopaj Vergisi | 100.00 | |
| Stopaj Vergisi Alacağı (müşteri) | | 100.00 |

`Withholding tax` bir varlıktır: sizin adınıza önceden ödenmiş, kendi vergi borcunuzdan mahsup edebileceğiniz vergi. Hesap, ilk stopaj vergisi makbuzunuzu kaydettiğinizde görünür.

### Mahsubu vergi beyannamenizde kullandığınızda

Mahsup talebi Manager'da değil, vergi beyannamesinde yapılır. Sonrasında, mahsup ettiğiniz tutarı `Withholding tax` hesabını alacaklandıran bir [yevmiye kaydıyla](/accountants/journal-entries/) kapatın. Neyin borçlandırılacağı, kesintinin kimin vergisini ödediğine bağlıdır:

| Vergi | Borçlandırın |
|---|---|
| Kurumlar vergisi gibi işletmenin bir vergisi | Azalttığı vergi gideri veya vergi yükümlülüğü hesabı |
| Şahıs işletmesinde veya ortaklıkta olduğu gibi işletme sahibinin kişisel gelir vergisi | İşletme sahibinin sermaye hesabı, çekiş olarak |

| Hesap | Borç | Alacak |
|---|--:|--:|
| Gelir vergisi gideri | 100.00 | |
| Stopaj Vergisi | | 100.00 |

Hangisinin geçerli olduğunu muhasebeciniz söyleyecektir.

## Siz satıcılardan kesinti yaptığınızda

### Satın alma faturasında

Satın alma faturasını, her zamanki hesapları ve vergi kodlarıyla, tam maliyeti üzerinden girin. Ardından `Withholding tax` kutusunu işaretleyin ve oranı veya tutarı girin. Stopaj sizin bir gideriniz değildir: gider tam tutarda kalır, yalnızca satıcıya olan borcunuz azalır.

::: example
Bir satıcının 2,000 tutarındaki faturası. %5 kesinti yapmanız gerekiyor.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Danışmanlık ücretleri | 2,000.00 | |
| Borçlar hesabı (satıcı) | | 1,900.00 |
| Ödenecek stopaj vergisi (satıcı) | | 100.00 |

Satıcıya 1,900 ödersiniz.
:::

`Suppliers` sekmesinde bir `Withholding tax payable` sütunu vardır.

### Vergi dairesine ödeme

`Suppliers` sekmesinde, `Withholding tax payable` sütununda satıcının rakamına, ardından `New Payment` düğmesine tıklayın. Ödeme; `Withholding tax payable` hesabı, satıcı ve borçlu olunan tutar önceden doldurulmuş bir satırla açılır. Banka hesabını seçin ve kaydedin.

`Payments` sekmesinden de başlayabilirsiniz: satırda `Withholding tax payable` hesabını, ardından satıcıyı seçin.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Ödenecek stopaj vergisi (satıcı) | 100.00 | |
| Nakit & Nakit Benzerleri | | 100.00 |

Bu, satıcıya olan borcunuzu değiştirmez. Kalan 1,900 tutarını satıcıya her zamanki gibi ödeyin.

Satıcılara bir belge vermeniz ya da onları bir beyannamede listelemeniz gerekiyorsa, `Withholding tax payable` sütunundaki her rakamın arkasındaki ekran o satıcı için kesilen ve ödenen her tutarı listeler.

## Yerel olarak kontrol edilmesi gerekenler

Oranlar, hangi ödemelerin kapsama girdiği, yüzdenin satış vergisinden önce mi sonra mı uygulandığı ve belgelerin nasıl göründüğü ülkenize bağlıdır. Muhasebecinize veya vergi dairesine sorun ve hesaplama faturanın basit bir yüzdesi olmadığında `Rate` yerine `Amount` girin.
