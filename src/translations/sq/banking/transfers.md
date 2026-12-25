---
title: "Transfertat ndërmjet llogarive"
description: "Kaloni para ndërmjet llogarive tuaja bankare dhe arkave, pa u dukur si të ardhura ose shpenzime."
sourceHash: "5e8de1d3eefe"
---
Kalimi i parave nga njëra llogari juaja në tjetrën nuk e bën biznesin as më të pasur, as më të varfër. Ai nuk duhet të shfaqet si e ardhur në njërën llogari dhe si shpenzim në tjetrën. Manager ka një dokument për këtë: transfertën ndërmjet llogarive, që në ekran quhet transfertë e brendshme e llogarive.

Transferta tipike:

- Depozitimi në bankë i parave të arkës
- Furnizimi i arkës së vogël
- Kalimi i parave në një llogari kursimi
- Shlyerja e një karte krediti
- Kalimi i fondeve ndërmjet një llogarie në valutë të huaj dhe llogarisë suaj kryesore

## Regjistroni një transfertë

Aktivizoni `Inter Account Transfers` me `Customize`. Hapeni dhe klikoni `New Inter Account Transfer`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Dita kur lëvizën paratë |
| `Reference` | Jo e detyrueshme |
| `Description` | Jo i detyrueshëm |
| `Paid from` | Llogaria nga e cila dolën paratë |
| `Amount` | Sa |
| `Received in` | Llogaria ku shkuan paratë |

Nëse njëra nga llogaritë mund të ketë transaksione në pritje, secila anë ka fushën e vet `Cleared`, sepse paratë mund të dalin nga njëra bankë të hënën dhe të mbërrijnë në tjetrën të mërkurën.

Klikoni `Create`. Njëra llogari ulet dhe tjetra rritet me të njëjtën vlerë.

Një transfertë nuk shfaqet në skedat `Receipts` ose `Payments`. Atë e shihni në skedën `Inter Account Transfers` dhe te transaksionet e secilës nga të dyja llogaritë.

Regjistrimi i një transferte nuk lëviz asnjë para. Transfertën duhet ta bëni gjithsesi në bankë, ose t'i çoni vetë paratë në dorë.

## Transfertat ndërmjet valutave

Nëse të dyja llogaritë janë në valuta të ndryshme, pranë `Received in` shfaqet një fushë e dytë `Amount`. Shkruani sa doli nga llogaria e parë dhe sa mbërriti në të dytën. Kursi i këmbimit që ju dha banka del nga të dyja vlerat.

Nëse të dyja llogaritë janë në valuta të huaja, të ndryshme nga njëra-tjetra, shfaqet edhe një fushë `Exchange rate`, që Manager ta vlerësojë transfertën në valutën tuaj bazë. Shihni [Transaksionet në valutë të huaj](/currencies/transactions/).

## Transfertat dhe pasqyrat bankare të importuara

Kur importoni pasqyra për të dyja llogaritë, një transfertë shfaqet dy herë: si pagesë në pasqyrën e njërës llogari dhe si arkëtim në atë të tjetrës. Po ta kategorizonit njërën si shpenzim dhe tjetrën si të ardhur, të dyja do të ishin gabim.

Kategorizojini të dyja në llogarinë `Inter Account Transfers` dhe, në secilën, zgjidhni llogarinë tjetër bankare:

| Rreshti i importuar | Llogaria | Pastaj zgjidhni |
|---|---|---|
| Pagesë prej 2,000 nga llogaria kryesore | `Inter Account Transfers` | Llogaria e kursimit |
| Arkëtim prej 2,000 në llogarinë e kursimit | `Inter Account Transfers` | Llogaria kryesore |

Të dyja e asgjësojnë njëra-tjetrën. `Inter Account Transfers` është një llogari tranzitore: paratë kalojnë nëpër të dhe ajo duhet të përfundojë në zero.

Nëse importoni pasqyra vetëm për njërën nga të dyja llogaritë, regjistrojeni transfertën me dorë si transfertë ndërmjet llogarive dhe kapërcejeni rreshtin e importuar, përndryshe llogaria tjetër nuk do ta marrë kurrë anën e vet.

::: warning Një gjendje te transfertat e brendshme të llogarive
Nëse `Inter Account Transfers` tregon një gjendje në skedën `Summary`, njëra anë e një transferte mungon: një pagesë është kategorizuar aty dhe arkëtimi përkatës jo, ose vlerat ndryshojnë. Klikoni gjendjen për të parë transaksionet dhe për të gjetur atë që nuk ka çift.
:::

Një [rregull bankar](/banking/bank-rules/) mund ta bëjë këtë për ju. Për shembull: përshkrimi përmban `TRANSFER TO SAVINGS`, llogaria `Inter Account Transfers`.
