---
title: "Borç ve alacak"
description: "Bu iki sözcüğün anlamı, her durumu kapsayan tek bir kural ve konuyu pekiştirecek bir test."
sourceHash: "a68ec4320b0d"
---
Borç ve alacak, her kaydın iki tarafıdır. İnsanlar bunları kafa karıştırıcı bulur, çünkü gündelik dil bu sözcükleri farklı kullanır (“hesabınıza alacak kaydettik” kulağa iyi haber gibi gelir). Defter tutmada iyi ya da kötü bir anlam taşımazlar. Yalnızca **sol** ve **sağ** demektirler.

## Kural

Bir kayıt, hesapları sıralar ve her birinin borç tarafına ya da alacak tarafına bir tutar yazar. Borçların toplamı alacakların toplamına eşit olmalıdır.

Bir hesabı hangi tarafın büyüteceği hesabın türüne bağlıdır:

| Hesap türü | Şununla artar | Şununla azalır |
|---|---|---|
| Varlık | Borç | Alacak |
| Gider | Borç | Alacak |
| Yükümlülük | Alacak | Borç |
| Öz kaynak | Alacak | Borç |
| Gelir | Alacak | Borç |

Akılda tutmanın bir yolu: **varlıklar ve giderler paranın gittiği yerdir, bu yüzden borç tarafında dururlar. Yükümlülükler, öz kaynak ve gelirler paranın geldiği yerdir, bu yüzden alacak tarafında dururlar.**

<div data-widget="dc-rule"></div>

## Kural nereden gelir

Tablo keyfî değildir. Muhasebe denkleminden başlayın:

Varlıklar = Yükümlülükler + Öz kaynak

Kâr sahiplere aittir; dolayısıyla öz kaynağa eklenene kadar gelirler sağ tarafı artırır, giderler ise azaltır:

Varlıklar = Yükümlülükler + Öz kaynak + Gelirler − Giderler

Giderleri diğer tarafa geçirin:

**Varlıklar + Giderler = Yükümlülükler + Öz kaynak + Gelirler**

Soldaki hesap türleri, “sol” anlamına gelen borç kaydıyla artar. Sağdaki türler, “sağ” anlamına gelen alacak kaydıyla artar. Her kayıtta borçlar ve alacaklar eşit olduğundan iki taraf her işlemden sonra eşit kalır.

## Bir kaydı okumak

İşte 1,200 tutarında vadeli bir satış, kayıt olarak:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Alacaklar hesabı | 1,200.00 | |
| Satışlar | | 1,200.00 |

Şöyle okuyun: “Müşteri bize 1,200 daha borçlu (bir varlık arttı, öyleyse borç). 1,200 kazandık (gelir arttı, öyleyse alacak).”

Müşteri ödediğinde ise:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Nakit & Nakit Benzerleri | 1,200.00 | |
| Alacaklar hesabı | | 1,200.00 |

“Banka bakiyesi arttı (bir varlığa borç). Müşterinin bize borcu kalmadı (varlığı azaltmak için ona alacak).”

## Banka ekstreniz neden ters görünür

Banka ekstreniz, yatırdığınız parayı alacak olarak gösterir. Defterleriniz ise borç olarak gösterir. İkisi de doğrudur. Ekstre bankanın tarafından yazılır: yatırdığınız para, bankanın size borçlu olduğu paradır, yani banka için bir yükümlülüktür ve yükümlülükler alacak kaydıyla artar. Sizin defterlerinizde aynı para bir varlıktır.

## Alıştırma yapın

On gündelik olay. Her biri için borçlandırılan hesabı ve alacaklandırılan hesabı seçin.

<div data-widget="dc-quiz"></div>

## Manager'ı kullanmak için buna ihtiyacım var mı?

Gündelik işler için hayır. Kira için bir ödeme kaydettiğinizde Manager banka hesabının azaldığını, giderin arttığını bilir. Siz hesabı seçersiniz, tarafları o belirler.

Şu üç yerde ise gerekir:

- **Yevmiye kayıtları**; burada borçları ve alacakları kendiniz yazarsınız. Bkz. [Yevmiye kayıtları](/accountants/journal-entries/).
- Bazı hesapların **başlangıç bakiyeleri**; burada Manager bakiyenin borç mu alacak mı olduğunu sorar. Varlıklar borç bakiyesi verir. Yükümlülükler ve öz kaynak alacak bakiyesi verir.
- **Büyük defteri okumak.** `Summary` sekmesinde herhangi bir rakama tıkladığınızda Manager, arkasındaki işlemleri `Debit` ve `Credit` sütunlarıyla listeler.

::: tip Hızlı bir kontrol
Bir tutarın hangi tarafa ait olduğundan emin değilseniz banka hesabına ne olduğunu sorun, çünkü o kolaydır: giren para borç, çıkan para alacaktır. Diğer hesap karşı tarafı alır.
:::
