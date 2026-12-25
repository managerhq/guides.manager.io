---
title: "Kontrol hesapları"
description: "Müşterilerinizi, satıcılarınızı, banka hesaplarınızı ve diğer yardımcı defterleri toplayan bilanço satırları ve bunların nasıl bölüneceği."
sourceHash: "9ddcd3f29660"
---
Kontrol hesabı, bilançoda çok sayıda ayrı bakiyeyi temsil eden tek bir satırdır.

::: owner
Bilançonuzdaki `Accounts receivable` satırı, müşterilerin size toplam 12,400 borcu olduğunu söyler. Kimin borçlu olduğunu söylemez. Bunu `Customers` sekmesi söyler: her müşterinin kendi bakiyesi vardır ve bu bakiyelerin toplamı 12,400 eder. Bilançodaki satır kontrol hesabıdır. Onun arkasındaki müşteri listesine yardımcı defter denir.
:::

## Manager'ın oluşturduğu kontrol hesapları

| Yardımcı defter (sekme) | Varsayılan kontrol hesabı | Yeri |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Varlıklar |
| `Customers` | `Accounts receivable` | Varlıklar |
| `Suppliers` | `Accounts payable` | Yükümlülükler |
| `Inventory Items` | `Inventory on hand` | Varlıklar |
| `Fixed Assets` | `Fixed assets, at cost` ve `Fixed assets, accumulated depreciation` | Varlıklar |
| `Intangible Assets` | `Intangible assets, at cost` ve `Intangible assets, accumulated amortization` | Varlıklar |
| `Investments` | `Investments` | Varlıklar |
| `Employees` | `Employee clearing account` | Yükümlülükler |
| `Capital Accounts` | `Capital Accounts` | Öz kaynak |
| `Special Accounts` | `Special Accounts` | Varlıklar |

Her biri, kendi sekmesine ilk kaydı eklediğinizde belirir.

## Bir işlemde kontrol hesabı kullanma

Bir satırda kontrol hesabı seçtiğinizde Manager hangi alt hesabı kastettiğinizi sorar:

- `Accounts receivable` seçildiğinde `Customer` alanını ve isteğe bağlı olarak `Invoice` alanını ister.
- `Accounts payable` seçildiğinde `Supplier` alanını ve isteğe bağlı olarak `Invoice` alanını ister.
- `Fixed assets, at cost` seçildiğinde `Fixed asset` alanını ister.
- `Capital Accounts` seçildiğinde sermaye hesabını ister.
- `Employee clearing account` seçildiğinde `Employee` alanını ister.

Alt hesabı boş bırakırsanız Manager kimin bakiyesini değiştireceğini bilemez ve tutarı `Suspense` satırına kaydeder.

## Neden birden fazlasını isteyebilirsiniz

Varsayılan düzen size her yardımcı defter için tek satır verir. Bu bazen yetmez:

| Durum | Oluşturulacak özel kontrol hesapları |
|---|---|
| Kredi kartı bir varlık değil, bir borçtur | Banka hesapları için yükümlülüklerde bir “Kredi kartları” kontrol hesabı |
| Her bankanın kendi satırında görünmesini istiyorsunuz | Her banka için bir kontrol hesabı |
| İlişkili taraflara verilen ve onlardan alınan, özel hesap olarak izlenen krediler | Varlıklar altında “Verilen krediler”, yükümlülükler altında “Alınan krediler” |
| Taşıtlar ve makineler ayrı gösterilecek | “Taşıtlar, maliyeti”, “Makineler, maliyeti” ve bunlara karşılık gelen birikmiş amortisman hesapları |
| Hammaddeler ve mamuller ayrı gösterilecek | İki stok kontrol hesabı |
| Ticari ve ticari olmayan alacaklar | İki müşteri kontrol hesabı |
| Ödenecek ücretler ve personele verilen borçlar | İki personel kontrol hesabı |

## Özel kontrol hesabı oluşturma

1. `Settings` → `Control Accounts` yolunu izleyin.
2. Hesabın hangi tür yardımcı defter için olduğunu seçin.
3. `New Control Account` düğmesine tıklayın.
4. `Name` alanını, isterseniz `Code` alanını doldurun ve `Group` alanında hesabın bilançoda ait olduğu grubu seçin. `Create` düğmesine tıklayın.

## Kayıtları ona atama

Bir yardımcı defter için en az bir özel kontrol hesabı bulunduğunda, o yardımcı defterdeki her kaydın formunda bir `Control account` alanı yer alır.

1. Kaydı `Edit` ile açın: banka hesabı, müşteri, duran varlık ve benzeri.
2. `Control account` alanında kontrol hesabını seçin.
3. `Update` düğmesine tıklayın.

Alanı boş bırakırsanız kayıt varsayılan kontrol hesabında kalır. Duran varlıklarda iki alan vardır: biri maliyet, diğeri birikmiş amortisman için.

Kaydın geçmiş ve gelecek bütün işlemleri bir anda yeni kontrol hesabına geçer. Varsayılan kontrol hesabını artık hiçbir kayıt kullanmıyorsa, bu hesap hesap planından kaybolur. Yine de varsayılan olmayı sürdürür: `Control account` alanı boş olan yeni bir kayıt onu geri getirir.

::: example Kategorilere göre duran varlıklar
Bir işletme arazi ve binaları, motorlu taşıtları ve mobilyaları ayrı satırlarda, her birini kendi birikmiş amortismanıyla görmek istiyor.

1. `Settings` → `Control Accounts` altında, maliyet bedeliyle duran varlıklar için üç kontrol hesabı oluşturun: “Arazi ve binalar”, “Motorlu taşıtlar” ve “Mobilyalar”.
2. Birikmiş amortisman için üç tane daha oluşturun: “Arazi ve binalar, birikmiş amortisman” ve diğer ikisi için aynısı.
3. Altısını da aynı bilanço grubuna koyun. Böylece her maliyet satırı kendi amortisman satırıyla yan yana durur.
4. `Fixed Assets` sekmesinde her varlığı düzenleyin ve iki kontrol hesabını seçin.
:::

::: example Kredi kartı
1. `Settings` → `Control Accounts`, tür olarak banka hesapları, `New Control Account`, ad “Kredi kartları”, grup `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, ad “Şirket Visa”, `Control account` alanında “Kredi kartları”.
3. Kartla yapılan alışverişleri “Şirket Visa” hesabından ödeme olarak kaydedin. Kart borcunun ödenmesini, banka hesabınızdan “Şirket Visa” hesabına hesaplar arası transfer olarak kaydedin.

Kartın bakiyesi artık yükümlülükler altında görünür.
:::

## Artık gerek kalmadığında

Kontrol hesabını `Edit` ile açın ve `Inactive` kutusunu işaretleyin. Hesap seçim listelerinden gizlenir ve geçmişini korur. Yalnızca sizin oluşturduğunuz kontrol hesapları etkin olmayan duruma getirilebilir, yerleşik olanlar getirilemez.
