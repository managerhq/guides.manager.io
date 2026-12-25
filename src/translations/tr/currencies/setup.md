---
title: "Para birimlerini ayarlama"
description: "Ana para birimini belirleyin, yabancı para birimlerini ekleyin ve döviz kurlarını girin."
sourceHash: "679d68fe80f9"
---
Para birimi ayarları `Settings` → `Currencies` altındadır. Üç bölüm vardır: `Base Currency`, `Foreign Currencies` ve `Exchange Rates`.

## Ana para birimi

Defterlerinizin ve raporlarınızın tutulduğu para birimi. Genellikle faaliyet gösterdiğiniz ve vergi ödediğiniz ülkenin para birimidir.

`Base Currency` bölümünü açın ve doldurun:

| Alan | Örnek |
|---|---|
| `Code` | USD |
| `Name` | ABD doları |
| Tutardan önceki simge | $ |
| Tutardan sonraki simge | (boş) |
| Ondalık basamak sayısı | 2 |

::: warning Bir kez belirleyin
Ana para birimini işlem girmeden önce seçin ve sonradan değiştirmeyin. Kodu veya ondalık basamak sayısını sonradan değiştirmek hiçbir tutarı çevirmez.
:::

## Yabancı para birimleri

`Foreign Currencies` bölümünü açın ve çalıştığınız her para birimi için `New Foreign Currency` düğmesine tıklayın. Alanlar ana para birimindekilerle aynıdır.

Bir para birimini kullanmayı bıraktığınızda onu `Inactive` olarak işaretleyin.

İlk yabancı para birimini eklediğinizde `Foreign exchange gains (losses)` hesabı oluşur ve banka hesaplarında, müşterilerde, satıcılarda, personelde ve özel hesaplarda para birimi alanları belirir.

## Döviz kurları

`Exchange Rates` bölümünü açın ve `New Exchange Rate` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | Kurun geçerli olmaya başladığı tarih |
| `Currency` | Yabancı para birimi |
| `Exchange rate` | Yabancı para biriminin bir biriminin kaç birim ana para birimi ettiği |

Form örneğin `1 EUR = [ ] USD` biçiminde okunur. Kur elinizde ters yönde varsa, alanın yanındaki düğmeyle çevirin; böylece form `1 USD = [ ] EUR` biçiminde okunur.

### Kurlar nasıl kullanılır

- Bir kur, **kendi tarihinden** o para birimi için girdiğiniz **bir sonraki kura kadar** geçerlidir. Her gün için kur girmeniz gerekmez.
- Bir belge kura ihtiyaç duyduğunda Manager, belge tarihindeki veya ondan önceki en son kuru alır.
- Bir rapor yabancı bir bakiyeyi değerlerken, rapor tarihindeki veya ondan önceki en son kuru alır.

### Kurlar ne sıklıkla girilmeli

| Durumunuz | Kur girin |
|---|---|
| Yılda birkaç yabancı para işlemi | Her işlemin tarihinde ve yıl sonunda |
| Düzenli dış ticaret | En az ayda bir, ay sonunda |
| Sonuçlarınız için önem taşıyan yabancı para banka bakiyeleri | Her rapor hazırladığınızda |

Bilançonun yabancı bakiyeleri kapanış kuruyla değerlemesi için **yıl sonu tarihiniz** için mutlaka bir kur girin.

::: warning Eksik kur 1 demektir
Manager bir para birimi için hiç kur bulamazsa 1 kullanır: bir euro bir dolar sayılır. Hiçbir şey sizi uyarmaz. Yabancı bir bakiye çok yanlış görünüyorsa, para biriminin döviz kurları olup olmadığını kontrol edin.
:::

### Kurları otomatik alma

`Settings` → `Web Services` yolunu izleyin ve döviz kuru hizmetini etkinleştirin. Bundan sonra döviz kuru alanlarının yanında, o tarihin kurunu getiren bir yenileme düğmesi belirir.

### Belgelerdeki kurları kontrol etme

Her belge, kaydedildiği kuru saklar. `Exchange Rates` listesinde, her kurun dönemine kaç işlemin düştüğünü gösteren bir `Transactions` sütunu vardır. Her işlemin kendi kurunu tablodaki kurla karşılaştırmak ve kurları geç girdiyseniz bunları toplu olarak güncellemek için sütuna tıklayın.

## Kimin ve neyin yabancı para biriminde olduğunu belirtin

Aşağıdakilerin her birinde para birimini `Currency` alanında seçin:

- [Banka ve nakit hesapları](/banking/bank-accounts/)
- [Müşteriler](/sales/customers/)
- [Satıcılar](/purchases/suppliers/)
- [Personel](/payroll/employees/)
- [Özel hesaplar](/assets/special-accounts/)

Ana para birimi için boş bırakın.

::: warning Para birimini ilk işlemden önce seçin
Bir müşterinin, satıcının veya banka hesabının para birimini onu oluştururken belirleyin. Sonradan değiştirmek, o kayda ait mevcut her tutarı yeni para birimindeymiş gibi yeniden yorumlar.
:::

İki para biriminde fatura kesilen bir müşteri için, her para birimine bir tane olmak üzere iki müşteri kaydı gerekir.

## Başlangıç bakiyeleri

Yabancı bakiyelerle başlıyorsanız, her para biriminin kurunu `Settings` → `Starting Balances` → `Exchange Rates` altında girin. Bu kur yabancı başlangıç bakiyelerini çevirir ve siz tarihli bir kur girene kadar kullanılan kurdur. Bkz. [Başlangıç bakiyeleri](/accountants/starting-balances/).
