---
title: "Geçici Hesap"
description: "Geçici Hesap nedir, hangi durumlar ona tutar düşürür ve nasıl temizlenir?"
sourceHash: "a7119c5a9774"
---
`Suspense`, Manager'ın bir tutarın nereye ait olduğunu bilmediğinde onu koyduğu yerdir. Defterlerin dengesi bozulmadan yarım kalmış işi kaydetmenizi sağlar.

`Summary` sekmesinde, `Equity` başlığı altında ve yalnızca bakiyesi olduğunda görünür. **Tamamlanmış bir defter setinde Geçici Hesap satırı bulunmaz.**

`Suspense` satırını oluşturamaz, yeniden adlandıramaz, taşıyamaz ya da silemezsiniz. Hesap planında da listelenmez. Bir formda boş bir hesap alanında gri renkte `Suspense` yazıyorsa, siz bir şey seçene kadar tutar oraya gidecek demektir.

## Geçici Hesaba neler tutar düşürür

| Neden | Nasıl düzeltilir |
|---|---|
| Bir tahsilat, ödeme ya da fatura satırında ne `Account` ne de `Item` seçilmiş | Belgeyi açın ve hesabı seçin |
| İçe aktarılmış, henüz kategorilenmemiş banka işlemleri | Kategorize edin: bkz. [Banka ekstrelerini içe aktarma](/banking/import-bank-statements/) |
| Bir satır kontrol hesabı kullanıyor ama alt hesap eksik, örneğin müşterisi olmayan `Accounts receivable` ya da varlığı olmayan `Fixed assets, at cost` | Müşteriyi, satıcıyı, varlığı, personeli ya da diğer alt hesabı seçin |
| Borç ve alacak toplamları farklı olan bir yevmiye kaydı | Kaydı düzeltin |
| `Fixed total` işaretli olan ve satırlarının toplamı genel toplamı tutmayan bir tahsilat ya da ödeme | Satırları ya da toplamı düzeltin |
| Banka hesabı seçilmemiş bir tahsilat ya da ödeme | Hesabı seçin |
| Hesabı belirlenmemiş bir stok dışı ürün | `Settings` → `Non-inventory Items` altında üründe hesabı belirleyin |
| Hesabı belirlenmemiş bir maaş bordrosu öğesi | `Settings` → `Payslip Items` altında hesabı belirleyin |
| `Paid by` alanında hiçbir şey seçilmemiş bir gider talebi | Talebi açın ve kimin ödediğini seçin |

## Temizleme

1. `Summary` sekmesinde `Suspense` bakiyesine tıklayın.
2. Manager, bu bakiyeyi oluşturan bütün işlemleri listeler.
3. Her birini `Edit` ile açın ve tamamlayın.

Sonuncusu da düzeltildiğinde satır kaybolur.

::: warning Geçici Hesabı yevmiye kaydıyla temizlemeyin
Bakiyeyi başka bir yere taşıyan bir yevmiye kaydı satırı ortadan kaldırır, ama hatalı işlemlerin hepsini olduğu gibi bırakır. O zaman hem bilanço hem de kâr ve zarar tablosu yanlış olur ve sorunları bulmak çok daha zorlaşır. İşlemlerin kendisini düzeltin.
:::

::: tip Birçoğu birden
Onlarca işlem aynı nedenle Geçici Hesapta duruyorsa, örneğin içe aktarılmış yüzlerce banka satırı, onları tek tek düzeltmeyin. İçe aktarılan satırlar için [banka kurallarını](/banking/bank-rules/), diğer her şey için `Batch Update` işlevini kullanın. Bkz. [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/).
:::

## Geçici Hesaba bilerek kayıt yapmalı mıyım?

Bazen, kısa bir süre için. Para gelmişse ve ne için olduğunu henüz bilmiyorsanız, onu hesapsız kaydetmek tahmin yürütmekten iyidir: tutar `Suspense` satırında, unutamayacağınız bir yerde durur. Öğrendiğinizde geri dönüp düzeltin.

Onu hiçbir şey için kalıcı bir yer olarak kullanmayın ve vergi beyannamesi ya da muhasebeciniz için rapor hazırlamadan önce temizleyin.
