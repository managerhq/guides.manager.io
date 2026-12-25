---
title: "Personel"
description: "Ücret ödediğiniz kişileri ekleyin ve Manager'ın her biri için tuttuğu bakiyeyi anlayın."
sourceHash: "8b2e4ff1237c"
---
`Employees` sekmesi, bordronuzdaki kişileri içerir. Manager her biri için yürüyen bir bakiye tutar: işletmenin onlara olan borcu veya onların işletmeye olan borcu.

`Employees` sekmesini `Customize` ile etkinleştirin.

## Bu sekmeye ihtiyacınız var mı?

::: note Kim personel sayılır
Buna yerel mevzuat karar verir. Düzenli olarak ödeme alan biri yine de bir ortak veya şahıs işletmesi sahibi olabilir; onun aldığı para [çekiştir](/assets/capital-accounts/). Ya da bir taşeron olabilir; o da bir [satıcıdır](/purchases/suppliers/). Bir kişiyi, ona ödediğiniz şey ücret olduğunda personel olarak girin.
:::

Ücretleri bir bordro hizmeti veya muhasebeciniz hesaplıyor ve her kişinin kayıtlarını tutuyorsa `Employees` veya `Payslips` sekmesine hiç ihtiyacınız olmayabilir. Bunun yerine her ücret ödeme dönemini, hizmetin size verdiği rakamlardan birkaç toplu tutar olarak kaydedin: ödenen ücretler ile vergi dairesine ve diğer kurumlara yatırılan vergi ve diğer tutarlar. Bordro kurallarının karmaşık olduğu veya sık değiştiği yerlerde daha basit olan seçenek budur.

Manager'ın maaş bordroları üretmesini ve her kişi için bir bakiye tutmasını istediğinizde bu sekmeleri kullanın.

## Personel ekleme

`Employees` sekmesini açın, `New Employee` düğmesine tıklayın, formu doldurun ve `Create` düğmesine tıklayın.

| Alan | Ne işe yarar |
|---|---|
| `Name` | Maaş bordrolarına yazdırılır |
| `Code` | İsteğe bağlı: bir personel numarası |
| `Address` | Maaş bordrolarına yazdırılır |
| `Email` | Maaş bordrolarını e-postayla gönderdiğinizde kullanılır |
| `Currency` | Personele yabancı para birimiyle ödeme yapılıyorsa |
| `Division` | Bölüm kullanıyorsanız |
| `Control account` | Personel için özel kontrol hesapları oluşturduysanız |
| `Inactive` | İşten ayrılmış birini gizler. Geçmişi durur. Geri dönerse işareti kaldırın |

Manager'ı kullanmaya başladığınız gün bir personele ücret borcunuz varsa veya onun size borcu varsa, bunu `Settings` → `Starting Balances` → `Employees` altında girin. Bkz. [Başlangıç bakiyeleri](/accountants/starting-balances/).

## Personelin bakiyesi

Her personelin bakiyesi, bilançonuzda yükümlülükler altında görünen `Employee clearing account` adlı bir hesapta durur.

| Ne olur | Bakiyeye etkisi |
|---|---|
| Bir maaş bordrosu düzenlersiniz | Net ödeme kadar artar: ona borçlusunuz |
| Ücretini ödersiniz | Azalır |
| Kendi cebinden ödediği giderleri talep eder | Artar |
| Ona avans verirsiniz | Azalır, sıfırın altına da inebilir: o size borçludur |

Liste, bakiyeyi ve bir durumu gösterir:

| `Status` | Anlamı |
|---|---|
| `Paid` | Bakiye sıfırdır |
| `Unpaid` | Personele borçlusunuz |
| `Paid in advance` | Personel size borçludur veya ona maaş bordrosundan önce ödeme yapılmıştır |

Arkasındaki maaş bordrolarını ve ödemeleri görmek için bir bakiyeye tıklayın.

`Amount to pay` düğmesi, borçlu olduğunuz bütün personeli listeler; bu, ücret günü işe yarar.

## Olağan düzen

1. Her personel için ücret dönemine ait **bir maaş bordrosu oluşturun**. Bu, ücret maliyetini ve borcunuzu kaydeder. Bkz. [Maaş bordroları](/payroll/payslips/).
2. Her personele **ödeme yapın**. Satırında `Employee clearing account` hesabı ve personel bulunan bir ödeme kaydedin.
3. Kestiğiniz tutarları **vergi dairesine** ve emeklilik fonlarına **ödeyin**.

## Personele avanslar ve borçlar

Avans vermek için `Employee clearing account` → personel üzerine bir ödeme kaydedin. Personelin durumu `Paid in advance` olur. Bir sonraki maaş bordrosu bunu azaltır.

Aylara yayılarak geri ödenen daha uzun vadeli bir borç için, personele yönelik, örneğin “Personel borçları” adında ayrı bir özel kontrol hesabı kullanmayı tercih edebilirsiniz; böylece borçlar, ödenecek ücretlerle karışmaz. Bkz. [Kontrol hesapları](/accountants/control-accounts/).

Bir başka yol, borcu personelin bakiyesinin dışında tutmak ve geri ödemeleri ücretinden kesmektir:

1. Hesap planında “Personel borçları” gibi bir varlık hesabı oluşturun.
2. Borcu verdiğinizde bu hesaba bir ödeme kaydedin.
3. Hesabı “Personel borçları” olan, “Borç geri ödemesi” gibi bir kesinti türünde [maaş bordrosu öğesi](/payroll/payslips/) oluşturun.
4. Borç geri ödenene kadar kesintiyi her maaş bordrosuna ekleyin.

O zaman her maaş bordrosu borcu ve personelin net ödemesini aynı tutarda azaltır. Sıradan bir hesap bütün personel için tek bir toplam tutar; bu yüzden bu yöntem, izlenecek yalnızca birkaç borcu olan bir işletmeye uygundur.

## Raporlar

| Rapor | Ne gösterir |
|---|---|
| `Employee Summary` | Bir dönem boyunca her personelin maaş bordrosu toplamları |
| `Employee Statements (Transactions)` | Bir personelin bütün maaş bordroları ve ödemeleri |
| `Payslip Summary` | Bir dönem boyunca her maaş bordrosu öğesinin toplamları |
| `Payslip Totals per Item and Employee` | Aynısı, personele göre dökümlü |
