---
title: "Tek kişilik bir hizmet işletmesi kurun"
navTitle: "Tek kişilik hizmet işletmesi"
description: "Serbest çalışanlar, danışmanlar, zanaatkârlar ve zamanını satan diğer kendi hesabına çalışanlar için bir kurulum. Hangi sekmeleri açmalı, hangi hesapları oluşturmalı ve neleri dışarıda bırakmalısınız."
sourceHash: "dbb04d141310"
---
Kendi hesabınıza çalışıyor ve hizmet satıyorsanız bu kurulum size uygundur: muhasebeci, avukat, danışman, tesisatçı, marangoz, tamirci, tasarımcı, yazılımcı. Stok tutmazsınız, personeliniz yoktur, aldıklarınızın parasını çoğunlukla alırken ödersiniz ve ortağınız yoktur.

Teklif vermek, fatura kesmek, her iş için süreyi ve maliyetleri kaydetmek, gerekiyorsa vergi uygulamak ve ne kazandığınızı görmek istersiniz. Aşağıdakilerin tamamı yaklaşık yarım saat sürer.

## 1. İşletmeyi oluşturun

İşletmeyi oluşturun, bilgilerinizi ve logonuzu girin: bkz. [Kurulum ve işletme oluşturma](/start/install/).

## 2. Sekmeleri açın

`Customize` bağlantısına tıklayın ve şunları işaretleyin.

| Sekme | Neden |
|---|---|
| `Bank and Cash Accounts` | Her işletmenin, kendi cebiniz bile olsa, paranın durduğu en az bir yere ihtiyacı vardır |
| `Receipts`, `Payments` | Giren para ve çıkan para |
| `Customers`, `Sales Invoices` | Müşterilere fatura kesmek ve kimin size hâlâ borçlu olduğunu görmek için |
| `Capital Accounts` | İşletmeye koyduğunuz ve işletmeden çektiğiniz parayı kaydetmek için |

Şunları yalnızca sizin için geçerliyse ekleyin.

| Sekme veya ayar | Şu durumda ekleyin |
|---|---|
| `Sales Quotes` | Müşteriler siz işe başlamadan önce bir fiyat teklifi, keşif bedeli veya öneri bekliyor |
| `Billable Time` | Saat başına ücret alıyorsunuz. Bkz. [Faturalanabilir süre ve faturalandırılabilir giderler](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Bir müşteri adına malzeme veya başka masraflar için ödeme yapıyor ve bunları müşteriye yansıtıyorsunuz |
| `Expense Claims` | İşletme giderlerini sık sık kişisel paranızla ödüyorsunuz. Bkz. [Gider talepleri](/purchases/expense-claims/) |
| `Inter Account Transfers` | Birden fazla banka veya nakit hesabınız var ve aralarında para aktarıyorsunuz |
| `Fixed Assets` | Amortismana tabi tuttuğunuz ekipmanınız, aletleriniz veya taşıtınız var. Bkz. [Duran varlıklar](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Vadeli alım yapıyor ve satıcı faturalarını sonradan ödüyorsunuz |

Bir sekmeden emin değilseniz kapalı bırakın. İhtiyaç duyduğunuz gün ekleyebilirsiniz.

## 3. Banka hesabınızı ekleyin

İşletmenin kullandığı her hesabı ekleyin: bkz. [Banka ve nakit hesapları](/banking/bank-accounts/). İşletmeye ait bir kredi kartı ve küçük kasa da aynı şekilde eklenir.

## 4. Hesaplarınızı oluşturun

`Settings` → `Chart of Accounts` yolunu izleyin ve ihtiyaç duyduğunuz gelir ve gider hesaplarını oluşturun. Listeyi kısa tutun.

| Tür | Örnekler |
|---|---|
| Gelirler | “Ücretler” veya, ayrı ayrı görmek istiyorsanız, “Saatlik işler” ve “Sabit fiyatlı işler”. Ara sıra çıkan kalemler için “Diğer gelirler” |
| Giderler | “Kira”, “Telefon ve internet”, “Seyahat”, “Alet ve ekipman”, “Sigorta”, “Mesleki hizmet ücretleri”, “Banka masrafları” |

::: tip Vergi beyannamenizle eşleştirin
Kendi hesabına çalışan biri olarak verdiğiniz vergi beyannamesindeki gider kategorilerine bakın ve gider hesaplarınıza onların adlarını verin. Yıl sonunda rakamlar doğrudan yerine oturur.
:::

Sekmelerin ihtiyaç duyduğu hesapları, sekmeyi ilk kullandığınızda Manager ekler: ilk faturanızla `Accounts receivable`, ilk süre kaydınızla `Billable time`. Bunların adını değiştirebilirsiniz, ama kullanımda oldukları sürece silemezsiniz. Tek sahip için `Retained earnings`, yalnızca işletmede bıraktığınız kâr anlamına gelir. Adını “Sahibin öz kaynağı” gibi bir şeyle değiştirebilirsiniz. Bkz. [Hesap planı](/accountants/chart-of-accounts/).

## 5. Kendinizi sahip olarak ekleyin

`Capital Accounts` sekmesini açın ve kendi adınıza bir sermaye hesabı ekleyin. İşletmeye koyduğunuz para, o hesaba yapılan bir tahsilattır. Kendiniz için çektiğiniz para, o hesaba yapılan bir ödemedir. İkisi de gelir veya gider değildir. Bkz. [Sermaye hesapları](/assets/capital-accounts/).

## 6. Uyguluyorsanız vergi

Hizmetleriniz için satış vergisi, KDV veya GST uygulamanız gerekiyorsa vergi kodlarını ilk faturanızdan önce `Settings` → `Tax Codes` altında oluşturun: bkz. [Vergi kodları](/tax/tax-codes/). Ülkeniz için hazır bir kurulum olabileceğinden önce üst çubuktaki `Extensions` bağlantısına bakın. Hizmetleriniz vergiye tabi değilse bu adımı atlayın; vergi alanları karşınıza çıkmaz.

## 7. Faturaların düzgün görünmesini sağlayın

- Otomatik fatura numaralarını ve her zamanki ödeme koşullarınızı `Sales Invoices` sekmesindeki `Form Defaults` ile ayarlayın.
- Banka bilgilerinizi ve ödeme talimatlarınızı bir altbilgiye koyun: bkz. [Temalar ve altbilgiler](/customize/themes-and-footers/).
- Faturaları Manager'dan gönderebilmek için [e-postayı](/customize/email/) ayarlayın.

## Günlük işler

| Ne olur | Ne kaydedersiniz |
|---|---|
| Bir müşteri fiyat sorar | Bir satış teklifi. Kabul ettiğinde faturayı oluşturmak için `Copy to` düğmesini kullanın |
| Saat hesabıyla çalışırsınız | Çalıştıkça faturalanabilir süre. Müşteriye fatura keserken faturalayın |
| Bir işi bitirirsiniz | Bir satış faturası |
| Müşteri öder | Faturaya karşılık bir tahsilat. Bkz. [Tahsilat yapma](/sales/getting-paid/) |
| İşletme için işletme hesabından bir şey satın alırsınız | Gider hesabına bir ödeme |
| İşletme için kendi paranızla bir şey satın alırsınız | `Paid by` alanında kendinizin seçili olduğu bir gider talebi |
| Tek bir müşterinin işi için malzeme satın alırsınız | Müşteri seçilerek `Billable expenses` hesabına bir ödeme |
| Kendiniz için para çekersiniz | Sermaye hesabınıza bir ödeme |

## Sade tutmak

- Her müşteri anında ödüyorsa ve kimsenin faturaya ihtiyacı yoksa `Customers` ve `Sales Invoices` sekmelerini dışarıda bırakıp her satışı bir tahsilat olarak kaydedebilirsiniz.
- Yılın ortasında başlıyorsanız veya başka bir yazılımdan geçiyorsanız açılış durumunuzu girin: bkz. [Gerçek kurulum](/start/setup-checklist/).
- Bir şeyin nasıl davranacağından emin değil misiniz? Önce bir [deneme işletmesinde](/start/practice-business/) deneyin.
