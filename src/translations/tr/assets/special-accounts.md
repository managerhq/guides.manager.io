---
title: "Özel hesaplar"
description: "Krediler, depozitolar, teminat kesintileri ve çok sayıda ayrı bakiyeye ihtiyaç duyduğunuz diğer her şey için esnek bir yer."
sourceHash: "d98f10bb54f2"
---
Bazen aynı türden, her birinin kendi bakiyesi olan ve müşteri, satıcı, personel ya da banka hesabı olmayan çok sayıda hesaba ihtiyacınız olur. Her biri için hesap planında ayrı bir hesap oluşturmak bilançonuzu kalabalıklaştırır. Özel hesaplar bu sorunu çözer.

Özel hesap, müşteri veya satıcı gibi çalışır: kendi bakiyesi vardır ve aynı türdeki tüm özel hesaplar bilançoda tek bir satırda toplanır.

## Ne işe yararlar

| Kullanım | Her özel hesap | Kontrol hesabının yeri |
|---|---|---|
| Aldığınız krediler | Bir kredi | Yükümlülükler |
| Verdiğiniz borçlar | Bir borçlu | Varlıklar |
| Müşterilerden veya kiracılardan aldığınız depozitolar | Bir müşteri veya kiracı | Yükümlülükler |
| Ödediğiniz depozitolar | Bir ev sahibi veya satıcı | Varlıklar |
| Sözleşmelerde tutulan teminat kesintileri | Bir sözleşme | Varlıklar veya yükümlülükler |
| Müşteriler adına emanette tutulan paralar | Bir müşteri | Yükümlülükler |
| Müdürlerin veya pay sahiplerinin borç hesapları | Bir kişi | Yükümlülükler veya varlıklar |
| Hediye kartları ve mağaza kredisi | Bir kart veya müşteri | Yükümlülükler |

Özel hesaplar yalnızca bilanço hesaplarıdır. Gelir veya gider için kullanılamazlar.

## Kurulum

1. `Customize` ile `Special Accounts` sekmesini etkinleştirin.
2. Bilançoda nereye ait olduklarına karar verin. Varsayılan olarak her özel hesap, varlıklar altındaki `Special Accounts` adlı tek bir satırda toplanır. Yükümlülükler için veya farklı türleri ayırmak için özel kontrol hesapları oluşturun: `Settings` → `Control Accounts`, özel hesaplar için, `New Control Account`; “Ödenecek krediler” gibi bir ad ve doğru bilanço grubuyla. Bkz. [Kontrol hesapları](/accountants/control-accounts/).
3. `New Special Account` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Name` | Örneğin “Ekipman kredisi, First Bank” |
| `Code` | İsteğe bağlı |
| `Currency` | Bakiye yabancı bir para birimiyle tutuluyorsa |
| `Tax Code` | Varsa, hesaptaki işlemler için varsayılan vergi kodu |
| `Division` | Bölüm kullanıyorsanız |
| `Control account` | Hesabın toplandığı kontrol hesabı |

## Kullanımı

Herhangi bir tahsilat, ödeme, fatura veya yevmiye kaydı satırında kontrol hesabını (örneğin “Ödenecek krediler”), ardından özel hesabı seçin.

::: example Bir kredi
1. Yükümlülükler altında “Ödenecek krediler” kontrol hesabı. İçinde “Ekipman kredisi, First Bank” özel hesabı.
2. Kredi gelir: “Ödenecek krediler” → “Ekipman kredisi, First Bank” hesabına 30,000 tahsilat.
3. Her ay 200'ü faiz olmak üzere 900 geri ödersiniz: iki satırlı ödeme; 700 özel hesaba, 200 bir “Faiz gideri” hesabına.

`Special Accounts` sekmesi kalan borç bakiyesini gösterir.
:::

::: example Bir müşterinin depozitosu
1. Yükümlülükler altında “Alınan müşteri depozitoları” kontrol hesabı. Her müşteri için bir özel hesap.
2. Depozito alındı: özel hesaba tahsilat.
3. Depozito iade edildi: özel hesaba ödeme.
:::

::: example Emanette tutulan para
Bir mülk yöneticisi, baktığı binaların sahipleri adına kira toplar. Yükümlülükler altında “Ödenecek emanet paralar” adlı bir kontrol hesabı ve her mülk için bir özel hesap oluşturur. Alınan kira mülkün özel hesabına gider. Mülk sahibine aktarılan veya mülk için harcanan para bu hesaptan çıkar. Yönetici kaç mülke bakarsa baksın bilanço tek bir satır gösterir; `Special Accounts` sekmesi ise her biri için ne kadar tutulduğunu gösterir.
:::

::: example Mağaza kredisi
1. Yükümlülükler altında “Mağaza kredisi” kontrol hesabı. Her hediye kartı veya müşteri için bir özel hesap.
2. 400'e bir hediye kartı satılır: özel hesaba tahsilat.
3. Müşteri 500'lük bir şey satın alır ve kartı kullanır: iki satırlı bir tahsilat; satış hesabınıza 500 ve özel hesaba −400. Müşteri kalan 100'ü öder.

Özel hesap yeniden sıfıra iner; böylece aynı kredi iki kez kullanılamaz. Müşteri kartını unutsa bile bakiyesine `Special Accounts` sekmesinden bakabilirsiniz.
:::

Geri ödenmiş bir kredi gibi, bir özel hesabın işi bittiğinde hesabı düzenleyin ve `Inactive` kutusunu işaretleyin. İşlemler ona atıfta bulunduğu sürece silinemez.

## Özel hesap mı, başka bir şey mi?

| İhtiyacınız | Kullanın |
|---|---|
| Bir iki kredi | Hesap planında düz bir yükümlülük hesabı yeterlidir |
| Aynı türden çok sayıda bakiye | Özel hesaplar |
| Her işletme sahibi için bir bakiye | [Sermaye hesapları](/assets/capital-accounts/) |
| Mal ve hizmetler için her müşteriye bir bakiye | [Müşteriler](/sales/customers/) |
| Bir müşteriden bir faturaya karşılık alınan ön ödeme | Müşterinin kendi hesabı: bkz. [Tahsilat yapma](/sales/getting-paid/) |
