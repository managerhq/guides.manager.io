---
title: "Tekrarlanan işlemler"
description: "Tekrarlanan faturaları, satın alma faturalarını, maaş bordrolarını ve yevmiye kayıtlarını ayarlayın ve her dönem birkaç tıklamayla oluşturun."
sourceHash: "1a0ba54e5fab"
---
Bazı işlemler her ay aynıdır: kira, sabit ücretli bir hizmet faturası, bir maaş, bir kredi geri ödemesi. Tekrarlanan işlem, takvimi olan bir şablondur. Vadesi geldiğinde Manager size hatırlatır ve belgeyi sizin için oluşturur.

## Neler tekrarlanabilir

Satış teklifleri, satış siparişleri, satış faturaları, satın alma siparişleri, satın alma faturaları, tahsilatlar, ödemeler, hesaplar arası transferler, maaş bordroları ve yevmiye kayıtları. Her biri, ilgili sekme açıldığında kullanılabilir.

## Tekrarlanan işlem oluşturma

**Mevcut bir belgeden** (en kolayı): belgeyi `View` ile açın, `Copy to` düğmesine tıklayın ve `New Recurring Sales Invoice` seçeneğini veya dengini seçin. Manager içeriği kopyalar; siz takvimi eklersiniz.

**Sıfırdan:** `Settings` → `Recurring Transactions` bölümüne gidin, türü seçin ve `New Recurring …` düğmesine tıklayın.

### Takvim

| Alan | Anlamı |
|---|---|
| Sonraki düzenleme tarihi | Sonraki belgenin taşıması gereken tarih |
| `Every` | Ne sıklıkta: ay, hafta veya gün sayısı. Yıllık için 12 ay kullanın |
| Ayın günü | Aylık takvimler için: her ay aynı gün veya ayın son günü |
| Bitiş | `Until further notice` veya belirli bir tarihte |

Formun geri kalanı sıradan belgeyle aynıdır: müşteri veya satıcı, satırlar, tutarlar, vergi kodları. Tekrarlanan satış faturalarında ayrıca gün olarak ödeme vadesi de bulunur.

## Nasıl oluşturulurlar

Tekrarlanan işlemler **sessizce oluşturulmaz**. Manager sizin onayınızı bekler; böylece bilginiz dışında defterlerinize hiçbir şey kaydedilmez ve bir müşteriye hiçbir şey gönderilmez.

1. Bir şablonun sonraki tarihi geldiğinde ilgili sekmenin yanında bir sayı belirir ve sekme, bekleyen tekrarlanan işlemler olduğuna dair bir bildirim gösterir.
2. Bekleyenlerin listesini görmek için bildirime tıklayın.
3. Oluşturulacak olanları işaretleyin ve `Batch Create` düğmesine tıklayın.

Her belge:

- takvimdeki tarihini taşır,
- sıradaki otomatik referans numarasını alır ve
- o andan itibaren sıradan bir belgedir. Onu düzenlemek şablonu değiştirmez.

Ardından şablonun sonraki tarihi bir aralık ileri kayar.

::: tip Geride kalanları tamamlama
Manager'ı üç aydır açmadıysanız aylık bir şablon üç dönem geridedir. Her `Batch Create` işlemi bir dönem oluşturur; bu yüzden bekleyen hiçbir şey kalmayana kadar işlemi yineleyin.
:::

## Değiştirme veya durdurma

`Settings` → `Recurring Transactions` bölümüne gidin, şablonu açın ve düzenleyin. Değişiklikler o andan sonra oluşturulan belgelere uygulanır. Durdurmak için bir bitiş tarihi belirleyin veya şablonu silin. Daha önce oluşturulmuş belgeler etkilenmez.

Bir dönemi atlamak için, örneğin bir müşteri aboneliğine bir ay ara verdiğinde, şablonu düzenleyin ve sonraki düzenleme tarihini belge istediğiniz bir sonraki tarihe ileri alın.

Yalnızca tek bir belgeyi değiştirmek için önce belgeyi oluşturun, sonra belgeyi düzenleyin.

## Biraz değişen işlemler

Tutar her seferinde değişiyorsa, örneğin elektrik faturasında, tekrarlanan işlem yine de iş tasarrufu sağlar: belgeyi bekleyenler listesinden oluşturun, ardından belgedeki tutarı düzenleyin.

## Fikirler

| Tekrarlanan | Ne için |
|---|---|
| Satış faturası | Kiracılara yansıtılan kira, sabit ücretli hizmetler, abonelikler, bakım sözleşmeleri |
| Satın alma faturası | Kira, kiralamalar, sigorta taksitleri, yazılım abonelikleri |
| Ödeme | Kredi geri ödemeleri, düzenli ödeme talimatları |
| Maaş bordrosu | Maaşlı personel |
| Yevmiye kaydı | Peşin ödenmiş bir giderin ay ay gidere aktarılması, aylık bir tahakkuk |
| Hesaplar arası transfer | Bir tasarruf veya vergi karşılığı hesabına düzenli transfer |
