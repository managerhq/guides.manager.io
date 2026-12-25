---
title: "Karşılıksız çıkan ve geri alınan ödemeler"
navTitle: "Karşılıksız ödemeler"
description: "Bir müşterinin çeki ödenmeden iade edildiğinde veya banka, önceden kaydettiğiniz bir para yatırma işlemini geri aldığında ne yapmalısınız."
sourceHash: "15e4fd83a520"
---
Bir müşteriden tahsilat kaydettiniz. Sonra çek ödenmeden iade edildi veya banka para yatırma işlemini geri aldı. Müşterinin size borcu sürüyor ve defterleriniz bunu göstermelidir.

Üç çözümden hangisini kullanacağınız tek bir soruya bağlıdır: **para banka ekstrenizde hiç göründü mü?**

| Bankada ne oldu | Manager'da ne yapılır |
|---|---|
| Henüz hiçbir şey. Çek yeniden ibraz edilecek | Tahsilatı beklemede bırakın |
| Hiçbir şey. Çek değersiz ve ekstrenize hiç ulaşmadı | Tahsilatı silin |
| Yatırılan para ekstrede göründü ve sonra geri alındı | Geri alma işlemini ödeme olarak kaydedin |

## Beklemede bırakma

Sorun geçiciyse ve banka çeki yeniden kabul edecekse bunu kullanın.

Tahsilatı düzenleyin, `Cleared` alanını `On a later date` olarak ayarlayın ve tarihi boş bırakın. Tahsilat artık `Pending` durumundadır. Çek sonunda bankadan geçtiğinde tarihi girin.

Bu yalnızca `Can have pending transactions` seçeneği işaretli bir banka hesabında çalışır. Bkz. [Banka ve nakit hesapları](/banking/bank-accounts/).

## Tahsilatı silme

Hiç ödenmemiş bir çek, hiç ödeme yapılmamış olmasıyla aynıdır. Banka ekstrenizde hiç görünmediyse tahsilatı silin. Fatura yeniden ödenmemiş duruma döner.

::: warning Peşin satış için kullanmayın
Tahsilat, arkasında satış faturası bulunmayan bir peşin satışsa, satışın ve çıkan stokun tek kaydı bu tahsilattır. Onu silmek satışı da siler. Bunun yerine, aşağıda anlatıldığı gibi geri alma kaydı yapın.
:::

## Geri alma işlemini kaydetme

Banka yatırılan parayı kaydedip sonra geri aldıysa, ekstrenizde iki satır görünür: giren para ve çıkan para. Defterlerinizde ikisi de bulunmalıdır, yoksa hesabın [mutabakatı sağlanamaz](/banking/reconciliation/).

İlk tahsilatı olduğu gibi bırakın. Çıkan para için bir ödeme kaydedin:

| Alan | Ne girilir |
|---|---|
| `Date` | Bankanın para yatırma işlemini geri aldığı tarih |
| `Paid from` | Banka hesabı |
| `Payee` | `Customer`; ardından müşteriyi seçin |
| `Account` | `Accounts receivable`, ardından müşteri, ardından tahsilatın uygulandığı aynı fatura |
| Tutar | Çekin tutarı |
| `Description` | Örneğin “1234 numaralı çek ödenmeden iade edildi” |

| Hesap | Borç | Alacak |
|---|--:|--:|
| Alacaklar hesabı (müşteri) | 550.00 | |
| Nakit & Nakit Benzerleri (banka hesabı) | | 550.00 |

Fatura yeniden ödenmemiş duruma gelir ve vade tarihi geçmişse vadesi geçmiş olarak görünür.

Banka ekstrelerini içe aktarıyorsanız, geri alma işlemi kategorilenmemiş bir ödeme olarak kendiliğinden gelir. Onu da aynı şekilde kategorize edin.

### Fatura yoksa

Peşin satışta yeniden açılacak bir fatura yoktur, belki müşteri kaydı da yoktur. Müşteriyi oluşturun, ardından ödemeyi fatura seçmeden, `Accounts receivable` ile müşteriyi seçerek kaydedin. Satış ve stok hareketi olduğu gibi kalır, müşteri de artık size bu parayı borçludur.

Müşteri gerektiği gibi ödediğinde, `Accounts receivable` ile müşteriyi seçerek bir tahsilat kaydedin. Hiç ödemezse bakiyeyi değersiz alacak olarak silin: bkz. [Yevmiye kayıtları](/accountants/journal-entries/#write-off-a-bad-debt).

## Bankanın masrafı

Bankanın iade edilen çek için sizden aldığı masraf ayrı bir ödemedir: `Payee` banka, hesap ise banka giderleri hesabınızdır.

Masrafı müşteriye yansıtıyorsanız bunun için ayrı bir satış faturası düzenleyin. Geri alma kaydına eklemeyin.
