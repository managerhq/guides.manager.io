---
title: "Hesaplar arası transferler"
description: "Kendi banka ve nakit hesaplarınız arasında, gelir veya gider gibi görünmesine yol açmadan para aktarın."
sourceHash: "5e8de1d3eefe"
---
Hesaplarınızın birinden diğerine para aktarmak işletmeyi ne zenginleştirir ne de yoksullaştırır. Bu hareket bir hesapta gelir, diğerinde gider olarak görünmemelidir. Manager'da bunun için bir belge vardır: hesaplar arası transfer.

Tipik transferler:

- Kasadaki nakdi bankaya yatırmak
- Küçük kasayı tamamlamak
- Tasarruf hesabına para aktarmak
- Kredi kartı borcunu ödemek
- Yabancı para birimindeki bir hesap ile ana hesabınız arasında para aktarmak

## Transfer kaydetme

`Customize` ile `Inter Account Transfers` sekmesini etkinleştirin. Sekmeyi açın ve `New Inter Account Transfer` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | Paranın aktarıldığı gün |
| `Reference` | İsteğe bağlı |
| `Description` | İsteğe bağlı |
| `Paid from` | Paranın çıktığı hesap |
| `Amount` | Ne kadar |
| `Received in` | Paranın gittiği hesap |

Hesaplardan herhangi birinin bekleyen işlemleri olabiliyorsa, her tarafın kendi `Cleared` alanı bulunur; çünkü para bir bankadan pazartesi çıkıp diğerine çarşamba ulaşabilir.

`Create` düğmesine tıklayın. Bir hesap azalır, diğeri aynı tutarda artar.

Transfer, `Receipts` veya `Payments` sekmelerinde görünmez. Onu `Inter Account Transfers` sekmesinde ve iki hesabın her birinin işlemleri arasında görürsünüz.

Bir transferi kaydetmek hiçbir parayı hareket ettirmez. Transferi yine de bankada yapmanız veya nakdi taşımanız gerekir.

## Para birimleri arasında transferler

İki hesap farklı para birimlerindeyse, `Received in` alanının yanında ikinci bir `Amount` alanı belirir. İlk hesaptan çıkanı ve ikinciye ulaşanı girin. Bankanın size uyguladığı döviz kuru bu iki tutardan kendiliğinden ortaya çıkar.

Her iki hesap da birbirinden farklı yabancı para birimlerindeyse, Manager'ın transferi ana para biriminizde değerleyebilmesi için bir de `Exchange rate` alanı belirir. Bkz. [Yabancı para birimi işlemleri](/currencies/transactions/).

## Transferler ve içe aktarılan banka ekstreleri

Her iki hesabın ekstrelerini içe aktardığınızda bir transfer iki kez görünür: bir hesabın ekstresinde ödeme, diğerininkinde tahsilat olarak. Birini gider, diğerini gelir olarak kategorize ederseniz ikisi de yanlış olur.

İkisini de `Inter Account Transfers` hesabına kategorize edin ve her birinde diğer banka hesabını seçin:

| İçe aktarılan satır | Hesap | Ardından seçin |
|---|---|---|
| Ana hesaptan çıkan 2,000 tutarında ödeme | `Inter Account Transfers` | Tasarruf hesabı |
| Tasarruf hesabına giren 2,000 tutarında tahsilat | `Inter Account Transfers` | Ana hesap |

İkisi birbirini götürür. `Inter Account Transfers` bir ara hesaptır: para içinden geçer ve sonunda bakiyesi sıfır olmalıdır.

İki hesaptan yalnızca birinin ekstrelerini içe aktarıyorsanız, bunun yerine transferi hesaplar arası transfer olarak elle kaydedin ve içe aktarılan satırı atlayın; yoksa diğer hesap kendi tarafını hiçbir zaman almaz.

::: warning Hesaplar Arası Transferler hesabında bakiye
`Summary` sekmesinde `Inter Account Transfers` bakiye gösteriyorsa bir transferin bir tarafı eksiktir: bir ödeme oraya kategorize edilmiş, eşleşen tahsilat edilmemiştir ya da tutarlar farklıdır. İşlemleri görmek ve eşi olmayanı bulmak için bakiyeye tıklayın.
:::

Bir [banka kuralı](/banking/bank-rules/) bunu sizin yerinize yapabilir. Örneğin: açıklama `TRANSFER TO SAVINGS` içerir, hesap `Inter Account Transfers`.
