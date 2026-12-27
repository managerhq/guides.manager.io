---
title: "Fletëdërgesat"
description: "Regjistroni daljen e mallrave nga ambientet tuaja veçmas nga faturimi i tyre."
sourceHash: "e7ca13e9f2eb"
---
Fletëdërgesa liston mallrat që i dorëzohen një klienti. Ka sasi, por jo çmime. Ajo shoqëron mallrat dhe klienti e nënshkruan.

Në Manager fletëdërgesa ndryshon vetëm sasitë e stokut. Nuk i prek kurrë llogaritë tuaja.

## A më duhen fletëdërgesat?

| Situata juaj | Të përdoren fletëdërgesat? |
|---|---|
| Shisni shërbime | Jo |
| Mallrat dalin kur faturoni, ose pothuajse në të njëjtën kohë | Jo. Në vend të tyre, shënoni `Also acts as delivery note` në faturat tuaja |
| Dërgoni mallra përpara ose pas faturimit dhe duhet të dini çfarë mbetet ende për t'u dorëzuar | Po |
| Keni disa magazina dhe duhet të regjistroni nga cila kanë dalë mallrat | Po |

::: warning Nëse shisni artikuj stoku, zgjidhni njërën nga të dyja
Në Manager, një faturë për artikuj stoku nuk i heq vetvetiu mallrat nga rafti juaj. Ajo regjistron se i keni borxh klientit mallra (`Qty to deliver`). Mallrat dalin nga `Qty on hand` kur regjistroni një fletëdërgesë, ose kur në faturë është shënuar `Also acts as delivery note`.

Nëse nuk bëni asnjërën, `Qty on hand` nuk ulet kurrë. Nëse nuk doni fletëdërgesa, shënoni `Also acts as delivery note` te `Form Defaults` për faturat e shitjeve, që të jetë e aktivizuar në çdo faturë të re.
:::

## Krijoni një fletëdërgesë

Aktivizoni `Delivery Notes`. Mënyra e zakonshme është nga fatura ose nga porosia e shitjes: hapeni dhe `Copy to` → `New Delivery Note`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Delivery date` | Kur kanë dalë mallrat |
| `Reference` | Numri i fletëdërgesës |
| `From` | Lokacioni i stokut nga i cili kanë dalë mallrat |
| `To` | Klienti |
| `Order number`, `Invoice number` | Lidhjet me porosinë e shitjes dhe faturën e shitjes |
| `Delivery address` | Nga të dhënat e klientit |
| Rreshtat | `Item`, `Description`, `Qty` |

Gjëra që duhet të dini për formularin:

- `Delivery address` plotësohet vetëm nëse klienti ka një `Delivery address` në të dhënat e tij. Manager nuk e merr në vend të saj adresën e faturimit, prandaj shkruajeni adresën nëse fusha është bosh.
- Një fletëdërgesë i merr mallrat nga një lokacion stoku i vetëm. Mallrat që dalin nga dy lokacione kërkojnë dy fletëdërgesa.
- Lidhja me porosinë e shitjes është ajo që i lejon Manager-it të çlirojë `Qty reserved` të porosisë dhe të përcaktojë `Status` të saj. `Copy to` i plotëson lidhjet për ju. Nëse e shkruani një fletëdërgesë nga e para, zgjidhni vetë porosinë dhe faturën.
- `Custom title` e riemërton dokumentin, për shembull në „Listë paketimi“.
- Mallrat që kthehen nga klienti: regjistroni një fletëdërgesë me `Qty` negative që shoqëron [notën e kreditimit](/sales/credit-notes/), përveç rastit kur në notën e kreditimit është shënuar `Also acts as delivery note`.

## Çfarë bën

Për çdo artikull stoku në fletëdërgesë:

- `Qty on hand` ulet.
- `Qty to deliver` ulet, nëse klienti është faturuar tashmë për mallrat.
- `Qty to invoice` rritet, nëse nuk është faturuar. Ajo ulet sërish kur e faturoni.

`Qty owned` nuk ndryshon: pronësia i kalon klientit me faturën, jo me dorëzimin. Kjo shpjegohet me një shembull që mund ta provoni vetë te [Sasitë që ndjek Manager](/inventory/quantities/).

## Shihni çfarë mbetet ende për t'u dorëzuar

- Skeda `Customers`, kolona `Qty to deliver`: klikoni një shifër për të parë artikujt.
- Skeda `Inventory Items`, kolona `Qty to deliver`: klikoni një shifër për të parë klientët.
- Skeda `Sales Orders`, kolona `Qty reserved`: mallrat në porosi që nuk janë as faturuar, as dorëzuar.

## Shihni çfarë mbetet ende për t'u faturuar

Mallrat që i keni dorëzuar përpara se t'i faturoni harrohen lehtë. Manager i mban në pamje:

- Skeda `Customers`, kolona `Qty to invoice`: klikoni një shifër për të parë artikujt.
- Skeda `Inventory Items`, kolona `Qty to invoice`: klikoni një shifër për të parë klientët.
