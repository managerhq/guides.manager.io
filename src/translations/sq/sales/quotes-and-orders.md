---
title: "Ofertat e shitjes dhe porositë e shitjes"
navTitle: "Ofertat dhe porositë"
description: "Dërgoni një ofertë, kthejeni në porosi dhe pastaj në faturë. Për çfarë shërben secili dokument dhe çfarë do të thotë statusi i tij."
sourceHash: "a3e31f9e1ec4"
---
Ofertat dhe porositë vijnë përpara faturës. Asnjëra nuk ndikon në llogaritë tuaja: ato regjistrojnë synime, jo shitje.

| Dokumenti | Thotë | Ndikon në llogari | Ndikon në sasitë e stokut |
|---|---|---|---|
| Oferta e shitjes | „Kaq do të kushtonte“ | Jo | Jo |
| Porosia e shitjes | „Klienti ka pranuar të blejë“ | Jo | Rezervon stok |
| Fatura e shitjes | „Klienti na detyrohet“ | Po | Po |
| Fletëdërgesa | „Mallrat janë dorëzuar“ | Jo | Po |

Përdorni vetëm ato që ju duhen. Shumë biznese kalojnë drejtpërdrejt te fatura.

## Zinxhiri

Çdo dokument mund të kthehet në dokumentin pasues me `Copy to` në ekranin e tij të shikimit. Manager kopjon klientin dhe rreshtat dhe e lidh dokumentin e ri me të vjetrin.

1. Krijoni një ofertë. Dërgojeni.
2. Klienti e pranon: hapni ofertën, `Copy to` → `New Sales Order`.
3. Jeni gati të faturoni: hapni porosinë, `Copy to` → `New Sales Invoice`.
4. Dërgoni mallrat: hapni faturën ose porosinë, `Copy to` → `New Delivery Note`.

Datat dhe numrat e referencës nuk kopjohen, kështu që çdo dokument merr të vetët. Mund edhe të kapërceni hapa: një ofertë mund të kopjohet drejtpërdrejt në faturë.

## Ofertat e shitjes

Aktivizoni `Sales Quotes`. Klikoni `New Sales Quote`.

Formulari është si ai i faturës, me këto dallime:

| Fusha | Kuptimi |
|---|---|
| `Valid for` … `Days` | Sa kohë vlen oferta. Pas kësaj, oferta shfaqet si e skaduar |
| `Cancelled` | Shënojeni për një ofertë që klienti e ka refuzuar ose që e keni tërhequr ju |
| `Hide total amount` | Për oferta që listojnë çmime për njësi pa një total të përgjithshëm |

Përdorime përtej një oferte të thjeshtë çmimi:

- **Ofertë për dikë që nuk është ende klient.** Lëreni bosh fushën `Customer` dhe shkruani emrin dhe adresën te `Billing address`. Ato shtypen në vendin e zakonshëm. Nëse oferta kthehet në punë, krijojeni klientin atëherë. Derisa ta bëni këtë, emri nuk bartet kur e kopjoni ofertën në porosi ose në faturë.
- **Zgjedhje mes disa mundësive.** Vendoseni çdo mundësi në një rresht më vete dhe shënoni `Hide total amount`, që oferta të mos i mbledhë alternativat nga të cilat klienti do të zgjedhë vetëm njërën.
- **Faturë proforma, propozim ose listë çmimesh.** Shënoni `Custom title` dhe shkruani emrin që duhet të mbajë dokumenti.
- **Çmime të përditësuara për një porosi të përsëritur.** Hapni faturën e mëparshme dhe `Copy to` → `New Sales Quote`.

### Statusi i ofertës

Statusin e përcakton Manager. Nuk e caktoni ju.

| Statusi | Kur |
|---|---|
| `Active` | Oferta është e hapur dhe brenda afatit të vlefshmërisë |
| `Accepted` | Prej saj është krijuar një porosi shitjeje ose një faturë shitjeje |
| `Expired` | Afati i vlefshmërisë ka kaluar pa porosi ose faturë |
| `Cancelled` | Keni shënuar `Cancelled` |

Një ofertë merr statusin `Accepted` vetëm përmes lidhjes së saj me një porosi ose faturë. Lidhjen e krijon `Copy to`. Nëse e shkruani vetë porosinë ose faturën, zgjidhni ofertën në fushën `Sales Quote` të saj.

Ofertat me status `Active` dhe `Expired` janë ato që presin një vendim. Mbajeni listën të saktë: kur një klient thotë jo, shënoni `Cancelled` në vend që ta fshini ofertën, që të ruani dëshminë e asaj që keni ofruar.

## Porositë e shitjes

Aktivizoni `Sales Orders`. Klikoni `New Sales Order`, ose kopjoni nga një ofertë.

Porosia e shitjes regjistron se klienti është zotuar të blejë. Është më e dobishme kur mes porosisë dhe faturës kalon kohë: mallra që duhen prodhuar ose blerë, ose dorëzim me faza.

### Kolonat e porosive

| Kolona | Kuptimi |
|---|---|
| `Order Amount` | Vlera e porosisë |
| `Invoice Amount` | Totali i faturave të lidhura me të |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ose `Invoiced` |
| `Delivery Status` | Për porositë me artikuj stoku: `Pending` derisa gjithçka të jetë faturuar ose dorëzuar, pastaj `Delivered` |

Një porosi ka përfunduar kur ka statuset `Invoiced` dhe `Delivered`. Statuset e porosisë nuk thonë asgjë për pagesën: ajo ndiqet në faturë.

Shënoni `Cancelled` në një porosi që nuk do të realizohet.

### Porositë dhe stoku

Një porosi shitjeje për artikuj stoku i rezervon ata. `Qty reserved` e artikullit rritet dhe `Qty available` ulet, kështu që shihni se stoku në raft është tashmë i premtuar. Kur faturoni ose dorëzoni në bazë të porosisë, rezervimi lirohet. Shihni [Sasitë që ndjek Manager](/inventory/quantities/).

### Faturimi i një pjese të porosisë

Kopjojeni porosinë në një faturë dhe hiqni ose zvogëloni rreshtat që nuk po i faturoni ende. Porosia tregon `Partially Invoiced`. Më vonë përsëriteni për pjesën tjetër. Çdo faturë duhet ta ruajë lidhjen me porosinë: fushën `Sales Order` në faturë.

`Invoice Status` krahason shuma, jo rreshta. Porosia merr statusin `Invoiced` sapo faturat e lidhura me të arrijnë së bashku të paktën vlerën e fushës `Order Amount`. Nëse në fund faturoni më pak sesa thoshte porosia, për shembull pas një ndryshimi çmimi, porosia mbetet `Partially Invoiced` derisa ta ndryshoni porosinë që të përputhet. Një faturë e shkruar nga e para dhe e palidhur me porosinë nuk merret fare parasysh.

### Dorëzimi me faza

Kopjojeni porosinë në një fletëdërgesë për atë që po dërgoni tani. Më vonë kopjoni çdo fletëdërgesë në një faturë, ose faturojeni porosinë si të tërë në fund.

## Këshilla

- Jepuni ofertave, porosive dhe faturave seri numrash më vete. Aktivizoni `Automatic reference` te `Form Defaults` në secilën skedë.
- Një ofertë që doni ta rishikoni: përdorni `Clone`, ndryshoni kopjen dhe shënoni `Cancelled` në origjinal.
- Ofertat dhe porositë mund të përsëriten. Shihni [Transaksionet e përsëritura](/customize/recurring-transactions/).
