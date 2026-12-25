---
title: "Sermaye hesapları"
description: "Her işletme sahibinin işletmeye ne koyduğunu, ne çektiğini ve ne kazandığını izleyin."
sourceHash: "7187821dab87"
---
Sermaye hesabı, bir işletme sahibinin işletmedeki payını kaydeder. Şahıs işletmesi sahipleri, ortaklar ve sahipleri tarafından yönetilen benzer işletmelerin üyeleri için kullanın.

::: owner
Hukuk ikisini tek sayıyor olsa bile, işletme ile sahibi defterlerde birbirinden ayrıdır. Kendi paranızı işletmenin banka hesabına aktardığınızda işletme bu parayı kazanmış olmaz: size borçlanır. Kendiniz için para çektiğinizde işletme bu parayı harcamış olmaz: payınızın bir kısmını size geri vermiştir. Her ikisi de sermaye hesabına kaydedilir.
:::

## Kurulum

1. `Customize` ile `Capital Accounts` sekmesini etkinleştirin.
2. `New Capital Account` düğmesine tıklayın ve işletme sahibinin adını girin. Her işletme sahibi için bir tane ekleyin.

Tüm sermaye hesaplarının toplamı, bilançoda öz kaynak altındaki `Capital Accounts` satırını oluşturur. Her birinin bakiyesi `Capital Accounts` sekmesindedir.

Kaç taneye ihtiyacınız olduğu işletmeye bağlıdır: şahıs işletmesi sahibi için bir tane, bir ortaklıkta her ortak için bir tane, bir trust'ın her lehtarı için bir tane, bir fonun her üyesi için bir tane.

Bilanço satırının adını değiştirebilirsiniz; örneğin şahıs işletmesi sahibi için “İşletme sahibinin öz kaynağı” yapabilirsiniz. Hesabı `Settings` → `Chart of Accounts` altında düzenleyin.

Bir işletme sahibi ayrıldığında sermaye hesabı silinemez, çünkü işlemler bu hesaba atıfta bulunur. Hesabı düzenleyin ve `Inactive` kutusunu işaretleyin.

## İşletme sahibi işlemlerini kaydetme

| Ne oldu | Kayıt | Satır |
|---|---|---|
| İşletme sahibi işletmeye para koyar | Tahsilat | `Capital Accounts` → işletme sahibi |
| İşletme sahibi para çeker | Ödeme | `Capital Accounts` → işletme sahibi |
| İşletme, sahibinin özel bir faturasını öder | Ödeme | `Capital Accounts` → işletme sahibi |
| İşletme sahibi bir işletme giderini kendi cebinden öder | `Paid by` alanında işletme sahibi seçilmiş bir [gider talebi](/purchases/expense-claims/) | Gider hesabı |
| İşletme sahibi kendisi için stoktan mal alır | [Stoktan düşüm](/inventory/locations-and-write-offs/) | Hesap: `Capital Accounts` → işletme sahibi |
| Bir ödemenin bir kısmı özeldir, örneğin telefon faturası | İki satırlı ödeme | İşletmenin payı için gider hesabı, kalanı için `Capital Accounts` → işletme sahibi |

Bunların hiçbiri gelir veya gider değildir; dolayısıyla hiçbiri kârı değiştirmez.

## Alt hesaplar: bakiyenin nelerden oluştuğunu görme

Bir sermaye hesabının bakiyesi tek bir rakamdır. Nelerden oluştuğunu görmek için alt hesaplar kullanın. `Settings` → `Capital subaccounts` bölümüne gidin ve örneğin şunları oluşturun:

- Konulan sermaye
- Çekişler
- Kâr payı

Aynı alt hesaplar her sermaye hesabı için geçerlidir. Bundan sonra `Capital Accounts` hesabına kayıt yaparken işletme sahibini ve alt hesabı seçersiniz.

`Reports` → `Capital Accounts Summary` raporu her işletme sahibinin açılış bakiyesini, alt hesaplara göre hareketlerini ve kapanış bakiyesini gösterir.

## Kâr

Kâr, sermaye hesaplarına otomatik olarak eklenmez. `Retained earnings` hesabında birikir.

- **Şahıs işletmesi sahibi:** kârı orada bırakabilirsiniz. Öz kaynak, `Capital Accounts` artı `Retained earnings` toplamıdır ve ikisi de size aittir.
- **Ortaklık:** yıl sonunda kârı bir yevmiye kaydıyla ortaklar arasında paylaştırın. Bu, kârın yıllar boyunca `Retained earnings` hesabında yığılmasını önler ve kârın ne kadarının artık hangi ortağa ait olduğunu gösterir.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Dağıtılmamış Karlar | 60,000.00 | |
| Sermaye Hesapları → Ortak A → Kâr payı | | 36,000.00 |
| Sermaye Hesapları → Ortak B → Kâr payı | | 24,000.00 |

Bkz. [Yıl sonu](/accountants/year-end/).

## İşletme sahibinin ücreti

Birçok ülkede şahıs işletmesi sahibi veya ortak kendi işletmesinin personeli olamaz; aldığı para ücret değil, çekiştir. Bunu sermaye hesabına kaydedin. Bordroda yer alan bir şirket müdürü ise [personeldir](/payroll/employees/). Hangisinin geçerli olduğunu muhasebecinize sorun.

## Şirketler

Bir şirketin öz kaynağı genellikle sermaye hesaplarından değil, ödenmiş sermaye ile dağıtılmamış kârlardan oluşur. Hesap planında `Equity` altında bir “Ödenmiş sermaye” hesabı oluşturun. Bir müdürün veya pay sahibinin borç hesabı için bir [özel hesap](/assets/special-accounts/) veya bir yükümlülük hesabı kullanın.
