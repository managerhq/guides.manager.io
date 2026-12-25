---
title: "Maaş bordroları"
description: "Maaş bordrosu öğelerini ayarlayın, bir maaş bordrosu oluşturun, personele ödeme yapın ve kestiğiniz tutarları ilgili kurumlara ödeyin. Uygulamalı bir örnekle."
sourceHash: "594e5123bd7a"
---
Maaş bordrosu, bir personelin bir ücret döneminde ne kazandığını, ondan ne kesildiğini ve eline ne geçtiğini belirtir. Defterlerinizde ücret maliyetini ve personele, vergi dairesine ve diğerlerine olan borcunuzu kaydeder.

Maaş bordrosu parayı hareket ettirmez. Personele ödeme yapmak ayrı bir adımdır.

::: note Manager vergi hesaplamaz
Manager, ülkenizin gelir vergisi tarifelerini veya sosyal güvenlik oranlarını bilmez. Kesintileri siz hesaplar veya vergi dairenizin bir hesaplama aracını kullanır, tutarları girersiniz. Üst çubuktaki `Extensions` bölümüne bakın: bazı ülkeler için bir bordro eklentisi vardır.
:::

## 1. Maaş bordrosu öğelerini ayarlayın

Maaş bordrosu öğeleri yapı taşlarıdır: maaş bordrolarınızda yer alan kazanç, kesinti ve katkı türleri. Bunları `Settings` → `Payslip Items` altında bir kez ayarlayın.

| Tür | Nedir | Örnekler | Sizin seçtiğiniz |
|---|---|---|---|
| Kazançlar | Personelin kazandığı | Maaş, saatlik ücret, fazla mesai, ikramiye, komisyon | “Ücretler” gibi bir gider hesabı |
| Kesintiler | Personelin ücretinden kesilen | Kesilen gelir vergisi, personelin emeklilik katkı payı, borç geri ödemesi | Genellikle “Ödenecek bordro vergileri” gibi bir yükümlülük hesabı |
| Katkılar | Personelin ücretine ek olarak sizin ödediğiniz | İşverenin emeklilik katkı payı, işverenin sosyal güvenlik primi | Bir gider hesabı ve bir yükümlülük hesabı |

Önce hesapları [hesap planınızda](/accountants/chart-of-accounts/) oluşturun. Tipik hesaplar:

- Giderler: “Ücretler ve maaşlar”, “İşveren emeklilik katkı payları”
- Yükümlülükler: “Ödenecek bordro vergileri”, “Ödenecek emeklilik katkı payları”

Hesabı olmayan bir öğe, tutarlarını `Suspense` hesabına gönderir.

Öğelere ve hesaplara karar verirken yardımcı olacak birkaç nokta:

- **Öğeler personelin gördüğüdür. Hesaplar sizin gördüğünüzdür.** Birkaç öğe tek bir hesabı paylaşabilir. “Normal ücret”, “İzin ücreti” ve “Fazla mesai”nin hepsi “Ücretler ve maaşlar” hesabına gidebilir ya da kâr ve zarar tablosunda ayrı görmek istiyorsanız her biri kendi hesabına gidebilir. Vergi dairenizin bazı ücret türlerinin ayrı bildirilmesini isteyip istemediğini kontrol edin.
- **Bir kesintinin hesabını, parayı kimin aldığını sorarak seçin.** Vergi vergi dairesine, sendika aidatı sendikaya gider; dolayısıyla bunlar yükümlülük hesaplarıdır. Personel borcunun geri ödemesi gibi işletmenin kendisinde kalan bir kesinti ise borcu tutan varlık hesabına gider. Bkz. [Personele avanslar ve borçlar](/payroll/employees/#advances-and-loans-to-staff).
- **Katkı hem bir maliyet hem de bir borçtur.** Onu personelin ücretine ek olarak ödersiniz, bu yüzden bir giderdir. Henüz ilgili kuruma ödemediniz, bu yüzden aynı zamanda bir yükümlülüktür. Bir katkı öğesinin iki hesabı olmasının nedeni budur. İşverenin ve personelin emeklilik katkı payları, ikisi de aynı fona gittiğinden tek bir yükümlülük hesabını paylaşabilir.
- **Eski öğeler.** Artık kullanmadığınız bir öğede `Inactive` kutusunu işaretleyin. Öğe geçmiş maaş bordrolarında kalır.

## 2. Maaş bordrosu oluşturun

`Payslips` sekmesini `Customize` ile etkinleştirin. `New Payslip` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | Ödeme tarihi veya ücret döneminin son günü |
| `Reference` | İsteğe bağlı |
| `Employee` | Kimin için olduğu |
| `Description` | Örneğin “Mart ayı ücreti” |
| `Earnings` satırları | `Item`, isteğe bağlı `Description`, `Units` ve birim ücret (örneğin saat × saatlik ücret; maaş için 1 × tutar) |
| `Deductions` satırları | `Item`, `Amount` |
| `Contributions` satırları | `Item`, `Amount` |
| `Show totals for the period` | Maaş bordrosuna yıl başından bugüne toplamları yazdırır. Toplamların başlayacağı tarihi girin |

`Create` düğmesine tıklayın. Maaş bordrosunda `Gross pay`, `Deduction`, `Net pay` ve `Contribution` gösterilir.

- **Brüt ödeme** = toplam kazançlar
- **Net ödeme** = brüt ödeme − kesintiler. Personelin eline geçen tutar budur.
- **Katkılar** net ödemeyi değiştirmez.

## 3. Uygulamalı örnek

Maria ayda 3,000 kazanıyor. 450 gelir vergisi ve emekliliği için 150 kesiyorsunuz. Buna ek olarak emekliliğine 240 katkıda bulunuyorsunuz.

| | Tutar |
|---|--:|
| Kazanç: Maaş | 3,000.00 |
| Kesinti: Gelir vergisi | 450.00 |
| Kesinti: Emeklilik (personel) | 150.00 |
| **Net ödeme** | **2,400.00** |
| Katkı: Emeklilik (işveren) | 240.00 |

Maaş bordrosunun hesaplarınıza etkisi:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Ücretler ve maaşlar | 3,000.00 | |
| İşveren emeklilik katkı payları | 240.00 | |
| Ödenecek bordro vergileri | | 450.00 |
| Ödenecek emeklilik katkı payları | | 390.00 |
| Personele Borçlar Hesabı (Maria) | | 2,400.00 |

O ayki ücret maliyetiniz 3,240'tır. Maria'ya 2,400, vergi dairesine 450 ve emeklilik fonuna 390 borçlusunuz.

## 4. Personele ödeme yapın

Ödemeyi başlatmanın üç yolu vardır. Hepsi aynı muhasebe kaydıyla sonuçlanır.

| Durum | Yapılacak |
|---|---|
| Tek personel için tek maaş bordrosu | Maaş bordrosunu açın ve `Copy to` → `New Payment` seçeneğine tıklayın. Satır `Employee clearing account` hesabı, personel ve net ödemeyle doldurulur. Banka hesabını `Paid from` alanında seçin |
| Ücret günü herkes birden | `Employees` sekmesinde `Amount to pay` ekranını açın ve `New Payment` düğmesine tıklayın. Ödemede, borçlu olduğunuz her personel için borç tutarını içeren bir satır bulunur. `Payee` alanına “Bordro” gibi bir şey girin |
| Elle | `Payments` → `New Payment`. `Paid from`: banka hesabınız. Satır: `Account` alanında `Employee clearing account`, ardından personel. Tutar: ödediğiniz miktar |

Bir personele birden fazla maaş bordrosu için veya ayrıca gider talepleri için de borçluysanız, bakiyesinin tamamını tek satırda ödeyin. Neden oluştuğunu görmek için `Employees` sekmesinde bakiyeye tıklayın.

Bir ödemeyi kaydetmek para göndermez. Banka havalelerini yapmayı, çekleri yazmayı veya ücret zarflarını doldurmayı da unutmayın.

| Hesap | Borç | Alacak |
|---|--:|--:|
| Personele Borçlar Hesabı (Maria) | 2,400.00 | |
| Nakit & Nakit Benzerleri | | 2,400.00 |

Maria'nın bakiyesi yeniden sıfırdır.

::: warning Ödenen ücretleri gider olarak kaydetmeyin
Gider, maaş bordrosuyla kaydedilmiştir. Ödeme de “Ücretler” hesabına giderse ücret maliyetiniz iki katına çıkar ve `Employee clearing account` hesabı büyümeye devam eder. Personele yapılan ödemeler `Employee clearing account` hesabına gider.
:::

## 5. Kesintileri ilgili kurumlara ödeyin

Vergi dairesine ödeme yaptığınızda “Ödenecek bordro vergileri” hesabına bir ödeme kaydedin. Emeklilik fonuna ödeme yaptığınızda “Ödenecek emeklilik katkı payları” hesabına bir ödeme kaydedin. Bu hesaplar her ödemeden sonra sıfıra dönmelidir.

## Tekrarlanan maaş bordroları

Maaş bordrosu her ay aynı olan maaşlı personel için `Settings` → `Recurring Transactions` altında tekrarlanan bir maaş bordrosu ayarlayın. Bkz. [Tekrarlanan işlemler](/customize/recurring-transactions/).

## Maaş bordrolarını gönderme

Bir maaş bordrosunun görüntüleme ekranında `Print`, `PDF` veya `Email` düğmesini kullanın. Bir ücret dönemindeki bütün bordroları bir kerede yazdırmak için `Payslips` sekmesindeki `Batch View` özelliğini kullanın.

## Projeler ve bölümler

Kazanç satırları bir `Project` ve bir `Division` taşıyabilir; böylece ücret maliyeti bir işe veya bir departmana yüklenebilir.

## Sık sorulan sorular

**Bir personele yanlış tutar ödendi.** Maaş bordrosunu düzenleyin. Personelin bakiyesi farkı gösterir; bu farkı bir sonraki ödemeyle kapatırsınız.

**İzin ücreti, hastalık ücreti, ödenekler.** Maaş bordrolarında ve `Payslip Summary` raporunda ayrı görmek istediğiniz her tür için bir kazanç öğesi oluşturun.

**Vergiye tabi olan ama nakit olarak ödenmeyen yan haklar.** Bunları bir kazanç öğesi olarak ekleyin ve aynı tutarı bir kesinti öğesiyle düşün; böylece net ödeme değişmezken vergiye esas toplamlar doğru olur.

**Yükleniciler.** Size fatura kesen bir yüklenici personel değil, satıcıdır.
