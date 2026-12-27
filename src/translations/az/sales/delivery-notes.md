---
title: "Qaimə-fakturalar"
description: "Malların anbarınızdan çıxmasını onlara faktura yazılmasından ayrı qeyd edin."
sourceHash: "e7ca13e9f2eb"
---
Qaimə-faktura alıcıya təhvil verilən malları sadalayır. Orada miqdarlar var, qiymətlər yoxdur. O, malla birlikdə gedir və alıcı onu imzalayır.

Manager-də qaimə-faktura yalnız anbar miqdarlarını dəyişir. Hesablarınıza heç vaxt toxunmur.

## Mənə qaimə-fakturalar lazımdırmı?

| Vəziyyətiniz | Qaimə-fakturalardan istifadə etməli? |
|---|---|
| Xidmət satırsınız | Xeyr |
| Mallar faktura yazdığınız anda və ya təxminən o vaxt çıxır | Xeyr. Bunun əvəzinə fakturalarınızda `Also acts as delivery note` xanasını işarələyin |
| Malı fakturadan əvvəl və ya sonra göndərirsiniz və hələ nəyin çatdırılmalı olduğunu bilməlisiniz | Bəli |
| Bir neçə anbarınız var və malın hansından çıxdığını qeyd etməlisiniz | Bəli |

::: warning Mal-material satırsınızsa, ikisindən birini seçin
Mal-materiallar üçün yazılan faktura Manager-də özlüyündə malı rəfinizdən çıxarmır. O, alıcıya mal borclu olduğunuzu qeyd edir (`Qty to deliver`). Mallar `Qty on hand` miqdarından qaimə-faktura daxil etdiyiniz zaman və ya fakturada `Also acts as delivery note` işarələnibsə çıxır.

Heç birini etməsəniz, `Qty on hand` heç vaxt azalmır. Qaimə-fakturalardan istifadə etmək istəmirsinizsə, satış fakturaları üçün `Form Defaults` bölməsində `Also acts as delivery note` xanasını işarələyin ki, hər yeni fakturada aktiv olsun.
:::

## Qaimə-faktura yaradın

`Delivery Notes` tabını aktivləşdirin. Adi yol fakturadan və ya satış sifarişindən başlamaqdır: onu açın və `Copy to` → `New Delivery Note`.

| Xana | Nə daxil etməli |
|---|---|
| `Delivery date` | Malların çıxdığı tarix |
| `Reference` | Qaimə-fakturanın nömrəsi |
| `From` | Malların çıxdığı anbar |
| `To` | Alıcı |
| `Order number`, `Invoice number` | Satış sifarişi və satış fakturası ilə əlaqələr |
| `Delivery address` | Alıcı kartından götürülür |
| Sətirlər | `Item`, `Description`, `Qty` |

Forma haqqında bilməli olduqlarınız:

- `Delivery address` yalnız alıcının kartında `Delivery address` olduqda doldurulur. Manager onun əvəzinə faktura ünvanını götürmür, ona görə də xana boşdursa, ünvanı özünüz yazın.
- Qaimə-faktura malları bir anbardan çıxarır. İki anbardan çıxan mallar üçün iki qaimə-faktura lazımdır.
- Manager məhz satış sifarişi ilə əlaqəyə əsasən sifarişin `Qty reserved` göstəricisini azad edir və onun `Status` göstəricisini müəyyən edir. `Copy to` əlaqələri sizin əvəzinizə doldurur. Qaimə-fakturanı sıfırdan yazırsınızsa, sifarişi və fakturanı özünüz seçin.
- `Custom title` sənədin adını dəyişir, məsələn, «Qablaşdırma tabı» edir.
- Alıcıdan qayıdan mallar: [kredit notla](/sales/credit-notes/) yanaşı `Qty` xanası mənfi olan qaimə-faktura daxil edin; kredit notda `Also acts as delivery note` işarələnibsə, buna ehtiyac yoxdur.

## Nə baş verir

Qaimə-fakturadakı hər mal-material üçün:

- `Qty on hand` azalır.
- `Qty to deliver` azalır, əgər alıcıya bu mallar üçün artıq faktura yazılıbsa.
- `Qty to invoice` artır, əgər yazılmayıbsa. Alıcıya faktura yazanda o, yenidən azalır.

`Qty owned` dəyişmir: mülkiyyət hüququ alıcıya çatdırılma ilə deyil, faktura ilə keçir. Bu, [Manager-in izlədiyi miqdarlar](/inventory/quantities/) təlimatında özünüz sınaya biləcəyiniz nümunə ilə izah olunur.

## Hələ nəyin çatdırılmalı olduğuna baxın

- `Customers` tabı, `Qty to deliver` sütunu: malları görmək üçün rəqəmə klikləyin.
- `Inventory Items` tabı, `Qty to deliver` sütunu: alıcıları görmək üçün rəqəmə klikləyin.
- `Sales Orders` tabı, `Qty reserved` sütunu: sifarişlərdə olan, nə faktura yazılmış, nə də çatdırılmış mallar.

## Hələ nəyə faktura yazılmalı olduğuna baxın

Faktura yazmazdan əvvəl çatdırdığınız malları unutmaq asandır. Manager onları göz önündə saxlayır:

- `Customers` tabı, `Qty to invoice` sütunu: malları görmək üçün rəqəmə klikləyin.
- `Inventory Items` tabı, `Qty to invoice` sütunu: alıcıları görmək üçün rəqəmə klikləyin.
