---
title: "Gider talepleri"
description: "Birinin kendi parasıyla ödediği işletme giderlerini kaydedin ve parasını geri ödeyin."
sourceHash: "c3de8b983313"
---
Bir personel kendi kartıyla yazıcı kâğıdı alır. İşletme sahibi bir iş yemeğinin parasını cüzdanındaki nakitle öder. Ödemeyi işletme yapmadığı için kaydedilecek bir ödeme yoktur; ama ortada bir gider vardır ve işletme artık o kişiye borçludur.

Gider talebi bunların ikisini de kaydeder.

Kişisel kredi kartına yansıyan bir işletme gideri için de gider talebi kullanın. Kişisel kartı banka hesabı olarak tanımlamayın.

Gider talepleri ödenekler için de kullanılır: özel aracın kullanımı için kilometre başına bir tutar veya günlük yemek ödeneği gibi. Hiçbir mağazaya ödeme yapılmamıştır, ama işletmenin bir gideri vardır ve kişiye borçludur. Ödeneği `Payee` veya `Description` alanında tanımlayın, örneğin “Kilometre ödeneği”, ve satıra miktarı ve birim tutarı girin.

`Customize` ile `Expense Claims` sekmesini etkinleştirin.

## Kimler ödeyen olabilir

| Ödeyen | Tanımlandığı yer | İşletmenin borcu şu hesapta izlenir |
|---|---|---|
| Bir personel | `Employees` sekmesi | `Employee clearing account` |
| Bir işletme sahibi | `Capital Accounts` sekmesi | Kendi sermaye hesabı |
| Başka herhangi biri | `Settings` → `Expense Claim Payers` | `Expense claims` |

Bir kişi bunların birden fazlasında tanımlanabilir. Örneğin bir ortak, gündelik taleplerini sermaye hesabının dışında tutmak için ayrıca gider talebi ödeyeni olarak da eklenebilir. Bu durumda `Paid by` listesinde iki kez görünür; bu yüzden iki kayda birbirinden ayırt edebileceğiniz adlar verin.

## Talep girme

`Expense Claims` sekmesini açın ve `New Expense Claim` düğmesine tıklayın.

| Alan | Ne girilir |
|---|---|
| `Date` | Fişin üzerindeki tarih |
| `Reference` | İsteğe bağlı |
| `Paid by` | Ödemeyi yapan kişi |
| `Payee` | Paranın gittiği mağaza veya satıcı |
| `Description` | İsteğe bağlı |
| Satırlar | `Account` (gider hesabı), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Fişteki tutarlara vergi dahilse işaretleyin; çoğunlukla dahildir |

Kaydettikten sonra fişin fotoğrafını ekleyin.

Gider bir müşteriye yansıtılacaksa hesap olarak `Billable expenses` hesabını, ardından müşteriyi seçin. Bkz. [Faturalanabilir süre ve giderler](/sales/billable-time/).

## Ne yapar

Bir personelin, %10 vergi dahil 66.00 tutarındaki kırtasiye için gider talebi:

| Hesap | Borç | Alacak |
|---|--:|--:|
| Kırtasiye | 60.00 | |
| Ödenecek Vergi | 6.00 | |
| Personele Borçlar Hesabı (personel) | | 66.00 |

## Kişiye geri ödeme

Talebin alacak kaydettiği hesaba bir ödeme kaydedin:

| Ödeyen | Ödeme satırı |
|---|---|
| Bir personel | `Employee clearing account` → personel. Ya da tutarı bir sonraki ücret ödemesine ekleyin: talep zaten personelin bakiyesindedir |
| Bir işletme sahibi | Çoğunlukla hiçbir şey. Talep, tıpkı bir sermaye katkısı gibi, işletmenin sahibine olan borcunu artırmıştır. Yine de öderseniz: `Capital Accounts` → işletme sahibi |
| Bir gider talebi ödeyeni | `Expense claims` → ödeyen |

Gider talebi ödeyeni olarak tanımlanmış bir şirket müdürü veya şahıs işletmesi sahibi parayı geri istemeyebilir. O zaman talebi bir [yevmiye kaydıyla](/accountants/journal-entries/) kapatın: `Expense claims` → ödeyen hesabını borçlandırın, müdürün borç hesabını veya işletme sahibinin öz kaynak hesabını alacaklandırın.

## Gider talebi mi, ödeme mi?

| Ödemeyi kim yaptı | Kullanılacak belge |
|---|---|
| İşletme; banka hesabından, kartından veya kasasından | Ödeme |
| Bir kişi; kendi parasından | Gider talebi |
| Bir satıcı; vadeli olarak | Satın alma faturası |

`Reports` → `Expense Claims Summary` raporu, her gider talebi ödeyeni için talepleri, geri ödemeleri ve borçlu olunan bakiyeyi gösterir. Personelin taleplerini içermez; bunlar `Employees` sekmesinde her personelin bakiyesindedir. İşletme sahiplerinin taleplerini de içermez; bunlar sermaye hesaplarındadır. Herkesin taleplerini tek bir raporda görmek istiyorsanız herkesi gider talebi ödeyeni olarak tanımlayın.
