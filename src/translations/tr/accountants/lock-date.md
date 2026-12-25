---
title: "Kapanış tarihi"
description: "Tamamlanmış bir döneme işlem eklenmesini, o dönemdeki işlemlerin değiştirilmesini ya da silinmesini engelleyin."
sourceHash: "39a4e0c0ca23"
---
Manager raporlarını belgelerinizden hesapladığı için, eski bir belgeyi değiştirmek eski raporları da değiştirir. Bu, dönem açıkken yararlı, dönem raporlandıktan sonra ise tehlikelidir. Kapanış tarihi, tamamlanmış dönemleri kilitleyerek korur.

## Kapanış tarihini belirleme

1. `Settings` → `Lock Date` yolunu izleyin.
2. `Lock accounting periods` kutusunu işaretleyin.
3. `Until` alanına, korumak istediğiniz dönemin son gününü girin.
4. `Update` düğmesine tıklayın.

Bir kapanış tarihi belirlenmişken işletmenin üst kısmında bir asma kilit görünür. Tarihi görmek için imleci üzerine getirin. Doğrudan `Lock Date` formuna gitmek için ona tıklayın.

## Neleri engeller

Tarihi kapanış tarihi **ya da daha öncesi** olan işlemler:

- oluşturulamaz,
- silinemez,
- hesapları değiştirecek biçimde düzenlenemez.

Kilitli bir işlemde, açıklama gibi rakamları etkilemeyen şeyleri yine de düzeltebilirsiniz.

Ayrıca şunları da engeller:

- kilitli döneme ait tarih taşıyan döviz kurları ve envanter birim maliyetleri,
- kilitli işlemler için `Batch Delete`,
- içe aktarılan banka ekstresi satırlarından tarihi kapanış tarihi ya da daha öncesi olanlar. Bunlar atlanır.

`Inventory Cost Correction` yalnızca kapanış tarihinden sonraki tarihleri yeniden hesaplar.

## Ne zaman ileri alınır

| Ne zaman | Kapanış tarihi olarak belirleyin |
|---|---|
| Bir dönemin vergi beyannamesini verdiğinizde | O dönemin son günü |
| Muhasebeciniz yılın hesaplarını tamamladığında | Yıl sonu tarihi |
| Bir ayı tamamlayıp kontrol ettiğinizde | Ay ay denetim istiyorsanız o ayın son günü |

## Kilitli bir dönemi değiştirme

Kilitli bir dönemde bir şeyi düzeltmek zorundaysanız:

1. `Settings` → `Lock Date` yolunu izleyin ve tarihi geri alın ya da kutunun işaretini kaldırın.
2. Değişikliği yapın.
3. Kapanış tarihini yeniden belirleyin.

Kilit devre dışıyken asma kilit, onu yeniden devreye almanızı hatırlatmak için açık olarak gösterilir.

Kapanış tarihi bir güvenlik engeli değil, kazalara karşı bir önlemdir: `Lock Date` ayarını açabilen herkes onu değiştirebilir. Sunucu ve bulut sürümlerinde bu yetkiyi yalnızca sahip olması gereken kişilere verin. Bkz. [Kullanıcılar ve izinler](/admin/users-and-permissions/).

::: warning Kilidi açmadan önce düşünün
Döneme ait rakamlar bir vergi dairesine, bir bankaya ya da ortaklara gitmişse, yapılacak bir değişiklik defterlerin artık raporlananla örtüşmemesi demektir. Düzeltmeyi cari dönemde yapmak ve nedenini not etmek çoğu zaman daha iyidir.
:::
