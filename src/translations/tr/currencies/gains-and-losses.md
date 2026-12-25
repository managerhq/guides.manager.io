---
title: "Kur farkı kazançları ve zararları"
description: "Döviz Kazançları ( Kayıpları ) hesabındaki rakam nereden gelir, gerçekleşmiş ve gerçekleşmemiş kazanç arasındaki fark nedir ve rakam nasıl kontrol edilir."
sourceHash: "4ab156596423"
---
Yabancı para bakiyeleriniz varsa, kâr ve zarar tablonuzda `Foreign exchange gains (losses)` adlı bir satır bulunur. Bu hesaba hiçbir zaman siz kayıt yapmazsınız. Bu sayfa Manager'ın bu rakama nasıl ulaştığını açıklar.

## Hesaplama

Belirli bir tarih için her rapor hazırlandığında Manager, yabancı para birimindeki her banka hesabı, müşteri, satıcı, personel ve özel hesap için şunu yapar:

1. Rapor tarihine kadarki bakiyeyi **yabancı para biriminde** toplar.
2. Her işlemin girildiği kuru kullanarak, bu bakiyenin **ana para biriminde** hangi tutarla kayıtlı olduğunu toplar.
3. Yabancı bakiyeyi **kapanış kuruyla** çevirir: rapor tarihindeki veya ondan önceki en son döviz kuru.
4. 3 ile 2 arasındaki fark kazanç veya zarardır.

Bilanço, bakiyeyi kapanış kuruyla bulunan değerden gösterir. Kazanç veya zarar `Foreign exchange gains (losses)` hesabına gider.

Bir dönem için kâr ve zarar tablosu, bu rakamın dönem başlamadan önceki gün ile dönemin bittiği gün arasındaki **değişimini** gösterir.

::: example
Bir euro banka hesabında 5,000 EUR var. Eurolar kur 1.08 iken gelmiş, dolayısıyla defterlerde 5,400 USD olarak kayıtlı.

| Rapor tarihi | Kapanış kuru | Bilançodaki değer | Bugüne kadarki kazanç (zarar) |
|---|--:|--:|--:|
| 31 Mart | 1.10 | 5,500 | 100 |
| 30 Nisan | 1.07 | 5,350 | (50) |

Nisan ayı kâr ve zarar tablosu 150 zarar gösterir: +100'den −50'ye olan hareket.
:::

## Gerçekleşmiş ve gerçekleşmemiş

| | Anlamı |
|---|---|
| **Gerçekleşmemiş** | Bakiye hâlâ açıktır. Kazanç kâğıt üzerindedir ve bir sonraki kurla değişecektir |
| **Gerçekleşmiş** | Bakiye kapatılmış veya çevrilmiştir. Kazanç kesindir |

Kâr ve zarar tablosu ikisini birbirinden **ayırmaz**. `Foreign exchange gains (losses)` toplamdır.

Gerçekleşmiş kısmı görmek için `Reports` → `Realized Currency Gains and Losses` raporunu kullanın. Rapor, kapatma işlemlerini `Acquisition cost`, `Settlement amount` ve `Realized Gain` değerleriyle listeler. Gerçekleşmemiş kısım, kâr ve zarar tablosundaki rakam eksi bu raporun toplamıdır.

::: accountant
Gerçekleşmiş kazanç raporu tüm bakiyeleri hesap bazında değil, **para birimi bazında** bir havuzda toplar ve havuzdaki her azalışı havuzun ortalama kuruyla maliyetlendirir. Bu nedenle aynı yabancı para birimindeki iki hesap arasında yapılan bir transfer gerçekleşme sayılmaz. Vergi mevzuatınız, fatura bazında ilk giren ilk çıkar gibi farklı bir yöntem gerektiriyorsa bunu Manager dışında hesaplayın.
:::

## En önemli kur: kapanış kuru

Her yabancı bakiyenin bilanço değeri, rapor tarihindeki veya ondan önceki en son döviz kuruna bağlıdır. Son euro kurunuz ocak ayına aitse ve haziran bilançosu alıyorsanız, eurolar ocak kuruyla değerlenir.

Dönem sonu raporlarını hazırlamadan önce dönem sonu tarihi için kuru girin. Bkz. [Para birimlerini ayarlama](/currencies/setup/).

Hiç kur yoksa Manager başlangıç döviz kuruna başvurur; o da yoksa 1 kullanır.

## Ben hiçbir şeyi değiştirmediğim hâlde rakam neden değişiyor

Çünkü her seferinde yeniden hesaplanır. Yeni bir döviz kuru eklemek, tarihi o kurun tarihinde veya sonrasında olan her raporun kapanış kurunu değiştirir. Bu bilinçli bir tercihtir: bakiyeler bu sayede güncel değerinde kalır.

Geçmiş bir döneme ait raporlar, o dönemin içinde veya öncesinde tarihli bir kur eklemediğiniz ya da düzenlemediğiniz ve o dönemdeki işlemleri düzenlemediğiniz sürece değişmez. Bunu önlemek için [kapanış tarihini](/accountants/lock-date/) kullanın.

## Bir bakiyeyi kontrol etme

1. `Summary` sekmesinde kontrol hesabına tıklayın, örneğin `Accounts receivable`.
2. Yabancı müşterinin bakiyesine tıklayın.
3. İşlem listesi her tutarı müşterinin para biriminde ve ana para biriminde, yeniden değerlemeyi de ayrı bir satır olarak gösterir.

Yabancı para bakiyesinin sıfır, ana para birimi bakiyesinin sıfırdan farklı olması normaldir: bu ana para birimi tutarı, kapatılmış işlemlerdeki gerçekleşmiş kazanç veya zarardır.

## Sık karşılaşılan sorunlar

| Belirti | Olası neden |
|---|---|
| Çok büyük bir kazanç veya zarar | Para birimi için döviz kuru yok (bu yüzden 1 kullanılmış), kur ters girilmiş veya bir belge yanlış kurla kaydedilmiş |
| Tamamı ödenmiş bir fatura hâlâ küçük bir bakiye gösteriyor | Tahsilatta döviz tutarı yoktu, bu yüzden tablodaki kur kullanıldı. Tahsilatı düzenleyin ve yabancı para tutarını girin |
| Yabancı para birimindeki bir banka hesabının Manager'daki bakiyesi bankadakinden farklı | **Yabancı** para biriminde karşılaştırın. Ana para birimindeki değer, bankanın gösterdiği hiçbir rakamla asla örtüşmez |
| Ana para biriminde olduğunu düşündüğünüz bir hesapta kazançlar görünüyor | Hesabın `Currency` alanı doldurulmuş. Kaydı kontrol edin |

## Yeniden değerleme için yevmiye kaydı yapmam gerekir mi?

Hayır. “Ne olur ne olmaz” diye de yapmayın: Manager yine kendi yeniden değerlemesini uygular ve kazanç iki kez sayılır.
