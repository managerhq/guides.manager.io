---
title: "Çoklu para birimi nasıl çalışır"
description: "Manager'da yabancı para birimlerinin ardındaki fikirler ve üzerinde deneme yapabileceğiniz euro cinsinden bir fatura."
sourceHash: "e65e509fb28f"
---
Yalnızca tek bir para birimiyle çalışıyorsanız bu bölümü atlayın. Başka bir para biriminde banka hesabınız veya başka bir para biriminde fatura kesen ve ödeme yapan müşterileriniz ya da satıcılarınız varsa okumaya devam edin.

## Üç fikir

### 1. Tek bir ana para birimi

Defterleriniz tek bir para biriminde, yani **ana para biriminizde** tutulur. Her rapor bu para birimindedir. Başka bir para birimindeki her tutar, defterler için ana para birimine çevrilir.

### 2. Yabancı para biriminde yaşayan bakiyeler

Bazı şeylerin bakiyesi gerçekte başka bir para birimindedir: euro banka hesabında euro durur, euro cinsinden fatura kestiğiniz müşteri de size euro borçludur. Manager **yabancı para tutarını** ve onun **ana para birimindeki değerini** yan yana tutar.

Şunlar yabancı para biriminde olabilir:

- banka ve nakit hesapları
- müşteriler
- satıcılar
- personel
- özel hesaplar

Geri kalan her şey her zaman ana para birimindedir: gelir ve gider hesaplarınız, stoklar, duran varlıklar, sermaye hesapları ve diğer bilanço hesapları.

### 3. Döviz kurları değişir, dolayısıyla değerler de değişir

Size borçlu olunan bir euro her gün farklı sayıda dolar eder. Bu yüzden:

- Bir işlem gerçekleştiğinde **o günün kuruyla** çevrilir ve ana para birimindeki değeri sabitlenir.
- Bir rapora baktığınızda, hâlâ açık olan her yabancı bakiye **rapor tarihindeki veya ondan önceki en son kurla** gösterilir.
- Aradaki fark bir **kur farkı kazancı veya zararıdır**.

Manager bu yeniden değerlemeyi her rapor açıldığında kendiliğinden yapar. Siz bunu hiçbir zaman kaydetmezsiniz.

## Deneyin

Defterleriniz ABD doları cinsindendir. Bir müşteriye 1,000 euro fatura kesiyorsunuz. Örnek iki döviz kuruyla başlar: fatura kestiğiniz gün ve ödeme aldığınız gün. Onları oynatın.

Ardından örneğin üstündeki “+ Ekle” düğmesiyle araya bir ay sonu raporu, sonra da ödenmeden kalan bir fatura ekleyin.

<div data-widget="currency"></div>

Deneyebilecekleriniz:

- Kurları eşitleyin. Kazanç veya zarar olmaz.
- Ödeme kurunu yükseltin. Eurolar, satış olarak kaydettiğinizden daha fazla dolara dönüşür: kazanç.
- Ay sonu raporu eklenmişken ocak sonu kurunu yükseltin. Alacak daha fazla dolar eder: hiçbir şey ödenmemiş olduğu hâlde ocakta bir kazanç ortaya çıkar. Bu **gerçekleşmemiş** bir kazançtır.
- Ödeme kurunu yeniden değiştirin. Müşteri ödediğinde kazanç, gerçekte gelen tutarla sabitlenir. Bu **gerçekleşmiş** bir kazançtır.
- Ödenmemiş fatura eklenmişken `The customer pays in February` işaretini kaldırın. Alacak açık kalır ve yeniden değerlenmeye devam eder.

## Aynı örnek rakamlarla

| Tarih | Olay | Kur (1 EUR =) | Defterlerde |
|---|---|--:|---|
| 10 Oca | 1,000 EUR fatura | 1.10 USD | 1,100 USD alacak ve satış |
| 31 Oca | Ay sonu | 1.12 USD | Alacak 1,120 USD olarak gösterilir. Ocak kazancı: 20 |
| 15 Şub | Müşteri öder; bankanız 1,150 USD'ye çevirir | 1.15 USD | Banka 1,150 USD artar. Alacak kapanır. Şubat kazancı: 30 |

Toplam kazanç: 50, yani alınan 1,150 eksi satış olarak kaydedilen 1,100.

## Bir belgenin para birimini ne belirler

Çoğu belgede para birimi seçmezsiniz. Para birimi, belgenin kimin veya neyin için olduğundan gelir.

| Belge | Para birimi şunun para birimidir |
|---|---|
| Satış teklifi, siparişi, faturası; alacak dekontu | Müşteri |
| Satın alma teklifi, siparişi, faturası; borç dekontu | Satıcı |
| Tahsilat, ödeme | Banka veya nakit hesabı |
| Maaş bordrosu | Personel |
| Yevmiye kaydı, gider talebi | Formda siz seçersiniz |

Yani birine euro cinsinden fatura kesmek için onu euro müşterisi yapın.

## Kazançlar ve zararlar nereye gider

Kâr ve zarar tablosundaki tek bir hesaba: `Foreign exchange gains (losses)`. Manager bu hesabı ilk yabancı para biriminizi oluşturduğunuzda ekler.

## Yapmanız gerekenler

1. Ana para biriminizi belirleyin ve yabancı para birimlerini ekleyin. Bkz. [Para birimlerini ayarlama](/currencies/setup/).
2. Döviz kurlarını düzenli olarak girin: en azından her ay sonunda ve yıl sonunda.
3. Banka hesaplarına, müşterilere ve satıcılara para birimlerini atayın.
4. İşlemleri her zamanki gibi girin. Bkz. [Yabancı para birimi işlemleri](/currencies/transactions/).

Kazanç ve zarar rakamlarının nasıl anlaşılacağı [Kur farkı kazançları ve zararları](/currencies/gains-and-losses/) kılavuzunda anlatılmıştır.
