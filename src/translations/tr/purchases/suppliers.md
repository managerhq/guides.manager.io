---
title: "Satıcılar"
description: "Vadeli alım yaptığınız işletmeleri ekleyin ve her birine ne kadar borcunuz olduğunu izleyin."
sourceHash: "d66bb6988759"
---
Manager'da satıcı, size daha sonra ödeyeceğiniz faturalar gönderen kişi veya işletmedir. Anında ödediğiniz şeyler için satıcı kaydına ihtiyacınız yoktur: bir [ödeme](/banking/receipts-and-payments/) kaydedin ve adı elle yazın.

`Customize` ile `Suppliers` sekmesini etkinleştirin.

## Satıcı ekleme

`Suppliers` sekmesini açın, `New Supplier` düğmesine tıklayın, formu doldurun ve `Create` düğmesine tıklayın.

| Alan | Ne işe yarar |
|---|---|
| `Name` | Satıcının adı |
| `Code` | İsteğe bağlı. Ad yerine bunu yazabilirsiniz |
| `Credit limit` | Satıcının size tanıdığı en yüksek borç tutarı. Manager ne kadarının kaldığını gösterir |
| `Currency` | Yabancı para birimleriniz varsa görünür. Satıcının siparişleri, faturaları ve borç dekontları bu durumda o para birimiyle düzenlenir |
| `Address` | Satın alma siparişlerine yazdırılır |
| `Email` | Satın alma siparişini e-postayla gönderirken kullanılır |
| `Division` | Bölüm kullanıyorsanız görünür |
| `Control account` | Satıcılar için özel kontrol hesapları oluşturduysanız görünür |
| `Inactive` | Satıcıyı listelerde gizler |

İşlemi olan bir satıcı silinemez, çünkü işlemler satıcısız kalırdı. Bunun yerine `Inactive` kutusunu işaretleyin. Aktif olmayan satıcılar `Suppliers` listesinin en altında soluk renkte durur; orada onları düzenleyebilir ve işareti yeniden kaldırabilirsiniz.

`Code` yalnızca hızlı giriş için değildir: aynı ada sahip iki satıcıyı veya tek bir şirketin, ayrı satıcılar olarak tanımladığınız iki sipariş departmanını birbirinden ayırır. Satıcı hakkında ilgili kişi gibi başka bir bilgi kaydetmek için bir [özel alan](/customize/custom-fields/) ekleyin.

## Listeyi okuma

| Sütun | Anlamı |
|---|---|
| `Accounts payable` | Satıcıya şu anda olan borcunuz, satıcının para birimiyle. İşlemler için tıklayın |
| `Status` | Bakiye sıfırsa `Paid`, satıcıya borçluysanız `Unpaid`, satıcı size borçluysa `Overpaid` |
| `Available credit` | `Credit limit` eksi `Accounts payable` |
| `Qty to receive` | Satıcının faturaladığı ama henüz gelmemiş mallar |
| `Qty awaiting invoice` | Gelmiş ama satıcının henüz faturalamadığı mallar |
| `Withholding tax payable` | Satıcıya yaptığınız ödemelerden kestiğiniz ve vergi dairesine hâlâ borçlu olduğunuz vergi |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Her birinden kaç tane olduğu. Görmek için tıklayın |

`Accounts payable` sütununun toplamı, bilançonuzdaki `Accounts payable` satırıdır.

## Ekstreler ve yaşlandırma

| Rapor | Ne gösterir |
|---|---|
| `Aged Payables` | Ödenmemiş satıcı faturalarını, ne kadar geciktiklerine göre. Ödemeleri planlamak için kullanın |
| `Supplier Summary` | Bir dönemde her satıcının açılış bakiyesi, faturalanan ve ödenen tutarları ile kapanış bakiyesi |
| `Supplier Statements (Unpaid Invoices)` | Tek bir satıcının ödenmemiş faturaları |
| `Supplier Statements (Transactions)` | Bir dönemde tek bir satıcıyla yapılan her şey; satıcının size gönderdiği ekstreyle karşılaştırmak için |

Satıcı ekstreleri kendi kullanımınız içindir. Satıcıya nadiren gönderilir.

`Supplier Statements (Transactions)` raporunda borç ve alacak kayıtları sizin borcunuz açısından gösterilir: fatura alacak kaydıdır, çünkü borcu artırır; ödeme ise borç kaydıdır.

Ekstrede yalnızca `Accounts payable` hesabından geçenler yer alır. Bir gider hesabına düz ödemeyle ödediğiniz bir fatura, `Payee` olarak satıcıyı seçmiş olsanız bile ekstrede yer almaz.

## Satıcılara hiç ihtiyacınız olmadığında

Her faturayı gelir gelmez ödüyorsanız `Suppliers` ve `Purchase Invoices` sekmelerini atlayabilir ve her faturayı bir gider hesabına ödeme olarak kaydedebilirsiniz. Ne kadar borcunuz olduğunu görme olanağını yitirirsiniz, çünkü hiçbir borcunuz uzun süre kalmaz.

İkisini bir arada kullanabilirsiniz: size vade tanıyan satıcılar için faturalar; mağaza, abonelik faturaları ve kartla alınan her şey için düz ödemeler. Düz bir ödemenin, bir satıcıdaki avansınızı veya alacağınızı kullanmadığını ve o satıcının geçmişinde yer almadığını unutmayın. Bunun için bir satın alma faturası girin ve onu ödeyin.

Satıcıları ve satın alma faturalarını şu durumlarda kullanın:

- faturaları aldıktan bir süre sonra ödüyorsanız,
- giderlerin ödediğiniz ayda değil, ait oldukları ayda sayılmasını istiyorsanız,
- vadeli stok alıyorsanız veya
- borçlarınızın bir listesine ihtiyacınız varsa.
