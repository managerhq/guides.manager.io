---
title: "Yerleşik hesaplar"
description: "Başvuru: Manager'ın kendiliğinden oluşturduğu her hesap, nerede yer aldığı, neyin sonucunda ortaya çıktığı ve ne işe yaradığı."
sourceHash: "1efad2ad0ded"
---
Siz özellikleri kullanmaya başladıkça Manager [hesap planınıza](/accountants/chart-of-accounts/) hesaplar ekler. Bu hesapları yeniden adlandırabilir, onlara kod verebilir ve onları başka bir gruba taşıyabilirsiniz. Onlara ihtiyaç duyan özellik kullanımda olduğu sürece silemezsiniz. Özellik artık kullanılmadığında kendiliğinden kaybolurlar.

## Bilanço: varlıklar

| Hesap | Ne zaman ortaya çıkar | Ne tutar |
|---|---|---|
| `Cash & cash equivalents` | Bir banka veya nakit hesabı eklediğinizde | Tüm banka ve nakit hesaplarının toplamı |
| `Accounts receivable` | Bir müşteri eklediğinizde | Müşterilerin size olan borcu |
| `Inventory on hand` | Bir envanter ürünü eklediğinizde | Sahip olduğunuz stokun maliyeti |
| `Negative inventory clearing` | Bir envanter ürünü eklediğinizde | Sahip olunan miktarı sıfır veya negatif olan ürünlere bağlı maliyet. Normalde boştur |
| `Fixed assets, at cost` | Bir duran varlık eklediğinizde | Duran varlıklar için ödediğiniz tutar |
| `Fixed assets, accumulated depreciation` | Bir duran varlık eklediğinizde | Bugüne kadar ayrılan amortisman (negatif bir tutar) |
| `Intangible assets, at cost` | Bir maddi olmayan duran varlık eklediğinizde | Maddi olmayan duran varlıklar için ödediğiniz tutar |
| `Intangible assets, accumulated amortization` | Bir maddi olmayan duran varlık eklediğinizde | Bugüne kadar ayrılan itfa payı |
| `Investments` | Bir yatırım eklediğinizde | Piyasa değeriyle yatırımlar |
| `Special Accounts` | Bir özel hesap eklediğinizde | Varsayılan kontrol hesabındaki özel hesapların toplamı |
| `Billable time` | Faturalanabilir süre kaydettiğinizde | Yapılmış ve henüz faturalanmamış iş |
| `Billable expenses` | Faturalandırılabilir giderleri etkinleştirdiğinizde | Müşterilere yansıtılacak maliyetler |
| `Withholding tax receivable` | `Settings` → `Withholding tax` altında etkinleştirdiğinizde | Müşterilerin kestiği, belgesi beklenen vergi |
| `Withholding tax` | Bir stopaj vergisi makbuzu kaydettiğinizde | Belgelenmiş, mahsup edebileceğiniz stopaj vergisi |

## Bilanço: yükümlülükler

| Hesap | Ne zaman ortaya çıkar | Ne tutar |
|---|---|---|
| `Accounts payable` | Bir satıcı eklediğinizde | Satıcılara olan borcunuz |
| `Tax payable` | Oranı olan ve varsayılan hesabı kullanan bir vergi kodu eklediğinizde | Tahsil edilen vergi eksi ödenen vergi: vergi dairesine olan borcunuz |
| `Employee clearing account` | Bir personel eklediğinizde | Personele olan borcunuz veya personelin size olan borcu |
| `Expense claims` | Bir gider talebi ödeyeni eklediğinizde | İşletme masraflarını ödeyen kişilere olan borcunuz |
| `Withholding tax payable` | `Settings` → `Withholding tax` altında etkinleştirdiğinizde | Satıcılardan kestiğiniz ve vergi dairesine borçlu olduğunuz vergi |
| `Interdivisional loan` | Bir bölüm eklediğinizde | Bölümlerin birbirine olan borcu. İşletme genelinde toplamı sıfırdır |

## Bilanço: öz kaynak

| Hesap | Ne zaman ortaya çıkar | Ne tutar |
|---|---|---|
| `Retained earnings` | Her zaman | Bugüne kadarki tüm kâr ve zarar, ayrıca başlangıç bakiyelerinin karşılıkları ve doğrudan yapılan kayıtlar |
| `Capital Accounts` | Bir sermaye hesabı eklediğinizde | Sahiplerin işletmedeki payları |
| `Inter Account Transfers` | Bir banka veya nakit hesabı eklediğinizde | Ayrı ödeme ve tahsilat olarak kaydedilen transferler için bir geçiş hesabı. Sıfır olmalıdır |
| `Suspense` | Her zaman vardır, ancak yalnızca bakiyesi olduğunda gösterilir | Manager'ın yerleştiremediği tutarlar. Sıfır olmalıdır |

## Kâr ve zarar: gelirler

| Hesap | Ne zaman ortaya çıkar | Ne tutar |
|---|---|---|
| `Inventory - sales` | Bir envanter ürünü eklediğinizde | Envanter ürünlerinin satışları |
| `Billable time - invoiced` | Faturalanabilir süre kaydettiğinizde | Faturalanan süre |
| `Billable time - movement` | Faturalanabilir süre kaydettiğinizde | Kaydedilen süre eksi faturalanan veya silinen süre |
| `Billable expenses - invoiced` | Faturalandırılabilir giderleri etkinleştirdiğinizde | Müşteriye yansıtılan giderler |
| `Late payment fees` | Bir geç ödeme ücreti kaydettiğinizde | Müşterilerden alınan ücretler |
| `Investment gains (losses)` | Bir yatırım eklediğinizde | Yatırımların piyasa değerindeki değişim |

## Kâr ve zarar: giderler

| Hesap | Ne zaman ortaya çıkar | Ne tutar |
|---|---|---|
| `Inventory - cost` | Bir envanter ürünü eklediğinizde | Satılan envanter ürünlerinin maliyeti |
| Stoktan Düşümler | Bir stoktan düşüm kaydettiğinizde | Stoktan düşülen malların maliyeti |
| `Billable expenses - cost` | Faturalandırılabilir giderleri etkinleştirdiğinizde | Müşteriye yansıtılan giderlerin maliyeti |
| `Fixed assets - depreciation` | Bir duran varlık eklediğinizde | Dönemin amortismanı |
| `Fixed assets - loss on disposal` | Bir duran varlığı elden çıkardığınızda | Elden çıkarılan varlıkların defter değeri eksi satış geliri |
| `Intangible assets - amortization` | Bir maddi olmayan duran varlık eklediğinizde | Dönemin itfa payı |
| `Intangible assets - loss on disposal` | Bir maddi olmayan duran varlığı elden çıkardığınızda | Elden çıkarılan maddi olmayan duran varlıkların defter değeri eksi satış geliri |
| `Foreign exchange gains (losses)` | Bir yabancı para birimi eklediğinizde | Gerçekleşmiş ve gerçekleşmemiş kur kazançları ve zararları |
| `Rounding expense` | Bir satış faturasında `Rounding` seçeneğini kullandığınızda | Yuvarlama farkları |

## Kontrol hesapları ve özel sürümleri

Yukarıdaki bilanço hesaplarının birçoğu kontrol hesabıdır: bir yardımcı defterin toplamını gösteren tek bir satır. `Settings` → `Control Accounts` altında her türden daha fazlasını oluşturabilir ve kayıtları bunlara atayabilirsiniz. Varsayılan hesabı kullanan hiçbir kayıt kalmadığında bu hesap kaybolur. Bkz. [Kontrol hesapları](/accountants/control-accounts/).

## Sizin oluşturduğunuz hesaplar

Geri kalan her şey: hizmetler için satış hesaplarınız, her olağan gider, krediler, sermaye payları, tahakkuklar ve peşin ödemeler. Bkz. [Hesap planı](/accountants/chart-of-accounts/).
