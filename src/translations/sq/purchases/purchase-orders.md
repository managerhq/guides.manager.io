---
title: "Ofertat e blerjes, porositë dhe fletëhyrjet"
navTitle: "Porositë dhe fletëhyrjet"
description: "Kërkojuni çmime furnitorëve, bëni porosi dhe regjistroni mbërritjen e mallrave veçmas nga fatura."
sourceHash: "a1ae255f2e3c"
---
Këto tri dokumente e rrethojnë faturën e blerjes. Asnjëri prej tyre nuk ndikon në llogaritë tuaja.

| Dokumenti | Thotë | Ndikon në llogari | Ndikon në sasitë e stokut |
|---|---|---|---|
| Oferta e blerjes (në Manager: „Çmim blerje“) | „Sa do të kushtonte kjo?“ ose „Kjo është ajo që ka ofruar furnitori“ | Jo | Jo |
| Porosia e furnizimit | „Po e porosisim këtë“ | Jo | `Qty on order` |
| Fatura e blerjes | „I detyrohemi furnitorit“ | Po | Po |
| Fletëhyrja | „Mallrat kanë mbërritur“ | Jo | Po |

Përdorni vetëm atë që ju duhet. Një biznesi që blen drejtpërdrejt në dyqan nuk i duhet asnjë prej tyre.

## Zinxhiri

Secili mund të kopjohet te pasuesi me `Copy to`:

1. Oferta e blerjes → `New Purchase Order`
2. Porosia e furnizimit → `New Goods Receipt` kur mbërrijnë mallrat
3. Porosia e furnizimit → `New Purchase Invoice` kur mbërrin fatura

Dokumenti i ri lidhet me atë nga i cili ka dalë.

`Copy to` kalon edhe nga shitjet te blerjet. Nëse i blini mallrat vetëm pasi t'i ketë porositur një klient, hapni ofertën e shitjes, porosinë e shitjes ose faturën e shitjes dhe përdorni `Copy to` → `New Purchase Order`. Rreshtat kalojnë dhe ju zgjidhni furnitorin. Kur rreshtat vijnë nga disa furnitorë, kopjoni nga një herë për secilin dhe fshini rreshtat që nuk i përkasin.

## Ofertat e blerjes

Aktivizoni `Purchase Quotes`. Përdorini për të regjistruar ofertat e furnitorëve, ose për të dërguar një kërkesë.

Shënoni `Request for quotation` për të nxjerrë një dokument që rendit çfarë doni, pa çmime, për t'ua dërguar furnitorëve.

Kur furnitori përgjigjet, ose ndryshoni kërkesën, hiqni shenjën te `Request for quotation` dhe plotësoni çmimet e tij, ose e lini kërkesën siç është dhe e regjistroni ofertën e tij si një ofertë të dytë blerjeje. Mënyra e dytë i ruan të dyja.

| Statusi | Kur |
|---|---|
| `Active` | E hapur |
| `Accepted` | Prej saj është krijuar një porosi furnizimi ose një faturë blerjeje |
| `Cancelled` | Keni shënuar `Cancelled` |

## Porositë e furnizimit

Aktivizoni `Purchase Orders`. Klikoni `New Purchase Order`, shkruani furnitorin dhe rreshtat, dhe dërgojani furnitorit me `Email`, `PDF` ose `Print`.

| Kolona | Kuptimi |
|---|---|
| `Order Amount` | Vlera e porosisë |
| `Invoice Amount` | Totali i faturave të blerjeve të lidhura me të |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ose `Invoiced` |
| `Qty on order` | Për artikujt e stokut: çfarë pritet ende të vijë |
| `Delivery Status` | `Pending` për sa kohë `Qty on order` nuk është zero, pastaj `Delivered` |

Një porosi furnizimi për artikuj stoku e rrit `Qty on order` për ata artikuj, gjë që ju tregon se stoku është rrugës, para se të porosisni sërish gabimisht.

Rreshtat e porosisë së furnizimit mund të kenë një `Project`. Skeda [Projektet](/accountants/divisions-and-projects/) i tregon porositë e pafaturuara të furnizimit si kosto të angazhuara.

Shënoni `Cancelled` në një porosi që nuk do të përmbushet.

## Fletëhyrjet

Fletëhyrja regjistron se mallrat kanë mbërritur fizikisht. Ka sasi, por jo çmime.

### A më duhen fletëhyrjet?

| Situata juaj | Të përdoren fletëhyrjet? |
|---|---|
| Nuk mbani stok | Jo |
| Mallrat dhe fatura mbërrijnë bashkë, ose pothuajse bashkë | Jo. Shënoni `Also acts as goods receipt` në faturat e blerjeve |
| Mallrat mbërrijnë para ose pas faturës dhe ju duhet të dini çfarë nuk ka mbërritur | Po |
| Keni disa lokacione dhe ju duhet të regjistroni ku kanë shkuar mallrat | Po |

::: warning Nëse blini artikuj stoku, zgjidhni njërën nga të dyja
Një faturë blerjeje për artikuj stoku i bën mallrat tuajat në Manager, por nuk i vendos në raftin tuaj. Ato presin te `Qty to receive` derisa të regjistrohet një fletëhyrje, ose derisa në faturë të shënohet `Also acts as goods receipt`.

Nëse nuk doni fletëhyrje, shënoni `Also acts as goods receipt` te `Form Defaults` për faturat e blerjeve.
:::

### Krijoni një fletëhyrje

Aktivizoni `Goods Receipts`. Kopjoni nga porosia e furnizimit ose nga fatura, ose klikoni `New Goods Receipt`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Kur kanë mbërritur mallrat |
| `Reference` | Numri juaj, ose numri i fletëdërgesës së furnitorit |
| `From` | Furnitori |
| `To` | Lokacioni i stokut ku kanë shkuar mallrat |
| Lidhjet me porosinë dhe faturën | Porosia e furnizimit dhe fatura e blerjes |
| Rreshtat | `Item`, `Qty` |

Ajo e rrit `Qty on hand` dhe e pakëson `Qty to receive`. Shihni [Sasitë që ndjek Manager](/inventory/quantities/).

## Dërgesat e pjesshme

Furnitori dërgon 80 nga 100 të porositura.

1. Fletëhyrje për 80. `Qty on hand` rritet me 80.
2. Nëse i faturon të 100-at, `Qty to receive` tregon 20 derisa të mbërrijë pjesa tjetër.
3. Nëse faturon vetëm 80, porosia tregon `Partially Invoiced` dhe `Qty on order` tregon 20.
