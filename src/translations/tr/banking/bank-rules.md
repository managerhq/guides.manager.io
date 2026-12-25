---
title: "Banka kuralları"
description: "Manager'a, içe aktarılan banka işlemlerini açıklamalarındaki sözcükleri eşleştirerek sizin yerinize kategorize etmeyi öğretin."
sourceHash: "aab639849be3"
---
Bir banka kuralı şunu söyler: “İçe aktarılan bir işlem şuna benziyorsa, onu şöyle kategorize et”. Birkaç ay kural oluşturduktan sonra her içe aktarmanın büyük kısmı kendiliğinden kategorize olur.

Kurallar yalnızca içe aktarılmış, kategorilenmemiş işlemlere uygulanır. Elle girdiğiniz veya daha önce kategorize ettiğiniz işlemleri asla değiştirmez.

## Kural oluşturma

En kolay yol, kategorilenmemiş işlemler listesinden başlamaktır: eşleşen kuralı olmayan bir işlemin yanındaki düğmeyle kural oluşturun. Manager açıklamayı sizin için doldurur.

`Settings` → `Bank Rules` yolunu da izleyebilirsiniz. İki liste vardır: giren para için `Receipt Rules`, çıkan para için `Payment Rules`. `New Receipt Rule` veya `New Payment Rule` düğmesine tıklayın.

### Koşullar

Kuralın eşleşmesi için koşulların tümü doğru olmalıdır.

| Koşul | Anlamı |
|---|---|
| `If bank account is:` | Kural yalnızca bu hesaba uygulanır. Tüm hesaplar için boş bırakın |
| `... and amount is` | `Any amount` ya da belirli bir rakama göre `Exactly`, `More than` veya `Less than` |
| `... and description contains` | Bir veya daha fazla sözcük ya da ifade. İşlemin açıklaması bunların her birini içermelidir. Büyük ve küçük harf fark etmez |

Bir kuralda en az bir açıklama sözcüğü bulunmalıdır. Hiç sözcüğü olmayan kural asla eşleşmez.

### Sonuç

| Alan | Anlamı |
|---|---|
| `Paid by` veya `Payee` | İşleme yazılacak müşteri, satıcı veya başka bir ad |
| Satırlar | Bir veya daha fazla satır; her birinde bir `Account` veya `Item`, isteğe bağlı olarak da `Description`, `Tax Code` ve `Division` bulunur |

Bir işlemi bölmek için birden fazla satır ekleyin. Her satıra ya bir `Exact amount` ya da bir `Percentage` girilir. Yüzdeler, kesin tutarlar düşüldükten sonra kalan kısma uygulanır.

## Örnekler

**Ev sahibine ödenen kira**

- Açıklama şunu içerir: `ACME PROPERTY`
- Satır: `Rent` hesabı

**Her zaman küçük olan banka masrafları**

- Açıklama şunu içerir: `FEE`
- Tutar: `Less than`, 50
- Satır: `Bank charges` hesabı

**%30'u özel kullanıma ait bir telefon faturası**

- Açıklama şunu içerir: `TELCO MOBILE`
- 1. satır: `Telephone` hesabı, `Percentage` 70
- 2. satır: `Capital Accounts` → işletme sahibi → şahsi çekişler, `Percentage` 30

**Havaleyle ödeme yapan sürekli bir müşteri**

- Açıklama şunu içerir: `BLUE HARBOUR CAFE`
- Ödeyen: müşteri Blue Harbour Café
- Satır: `Accounts receivable` → Blue Harbour Café

Manager bu durumda parayı o müşterinin en eski ödenmemiş faturasına uygular. Bkz. [Tahsilat yapma](/sales/getting-paid/).

## Birden fazla kural eşleştiğinde

Manager en belirgin olanı kullanır: açıklama sözcüklerinin toplam uzunluğu en fazla olan kuralı. Yani `FUEL STATION MAIN ST` için yazılmış bir kural, `FUEL` için yazılmış bir kurala üstün gelir.

## Kuralları uygulama

1. `Bank and Cash Accounts` sekmesinde `Uncategorized Receipts` veya `Uncategorized Payments` sütunundaki sayıya tıklayın.
2. Eşleşen bir kuralı olan satırlarda önerilen hesap gösterilir.
3. Bir öneri, kural hatalı olduğu için yanlışsa, satırdaki `Edit Bank Rule` düğmesine tıklayın ve kuralı düzeltin.
4. Katıldığınız satırları işaretleyin veya hepsini işaretleyin.
5. `Batch Update` düğmesine tıklayın.

`Edit` ile elle kategorize ettiğiniz işlemler listeden hemen çıkar; bu nedenle işaretledikleriniz normalde yalnızca kuralların eşleştirdiği işlemlerdir.

## İyi kurallar için ipuçları

- **Benzersiz olan en kısa metni kullanın.** Banka açıklamaları çoğu zaman değişen tarihler ve referans numaraları içerir. `NETFLIX.COM 0412 REF 88213` yerine `NETFLIX` ile eşleştirin.
- **Tutar koşulunu ayırt etmek için kullanın.** Aynı alacaklıdan gelen iki farklı şeyi, örneğin aylık bir abonelik ile yıllık bir aboneliği birbirinden ayırır.
- **Adı kurala yazın.** İçe aktarılan işlemler müşteri veya satıcı bilgisi olmadan gelir. `Paid by` veya `Payee` alanını doldurmanın en kolay yolu bir kuraldır.
- **Tek seferlik işlemleri kural dışında tutun.** Bir daha gelmeyecek bir işlemi `Edit` ile kategorize etmek, ikinci kez hiç kullanmayacağınız bir kural yazmaktan daha hızlıdır.
- **Önerileri uygulamadan önce gözden geçirin.** `SHELL` ile eşleşen bir kural “SHELLEY CONSULTING” ile de eşleşir.
- **Temizlik yapın.** Artık çalışmadığınız satıcılara ait kuralları aktif değil olarak işaretleyin.
