---
title: "Inkoopoffertes, inkooporders en goederenontvangsten"
navTitle: "Orders en goederenontvangsten"
description: "Vraag prijzen op bij leveranciers, plaats bestellingen en leg de binnenkomst van goederen los van de factuur vast."
sourceHash: "5aa6aea78fda"
---
Deze drie documenten horen rond de inkoopfactuur. Geen van de drie heeft invloed op je rekeningen.

| Document | Zegt | Invloed op rekeningen | Invloed op voorraadaantallen |
|---|---|---|---|
| Inkoopofferte | “Wat zou dit kosten?” of “Dit heeft de leverancier aangeboden” | Nee | Nee |
| Inkooporder | “Wij bestellen dit” | Nee | `Qty on order` |
| Inkoopfactuur | “Wij zijn de leverancier geld verschuldigd” | Ja | Ja |
| Goederenontvangst | “De goederen zijn binnen” | Nee | Ja |

Gebruik alleen wat je nodig hebt. Een bedrijf dat alles gewoon in de winkel koopt, heeft er geen een nodig.

## De keten

Elk document kun je met `Copy to` naar het volgende kopiëren:

1. Inkoopofferte → `New Purchase Order`
2. Inkooporder → `New Goods Receipt` wanneer de goederen binnenkomen
3. Inkooporder → `New Purchase Invoice` wanneer de factuur binnenkomt

Het nieuwe document is gekoppeld aan het document waaruit het is ontstaan.

`Copy to` werkt ook van verkoop naar inkoop. Als je goederen pas inkoopt nadat een klant ze heeft besteld, open je de verkoopofferte, de verkooporder of de verkoopfactuur en gebruik je `Copy to` → `New Purchase Order`. De regels worden overgenomen en jij kiest de leverancier. Komen de regels van meerdere leveranciers, kopieer dan één keer per leverancier en verwijder de regels die niet van toepassing zijn.

## Inkoopoffertes

Schakel `Purchase Quotes` in. Gebruik ze om aanbiedingen van leveranciers vast te leggen, of om een aanvraag te versturen.

Vink `Request for quotation` aan om een document te maken waarop staat wat je wilt hebben, zonder prijzen, om naar leveranciers te sturen.

Als de leverancier antwoordt, kun je de aanvraag bewerken, `Request for quotation` uitvinken en de prijzen van de leverancier invullen. Of je laat de aanvraag zoals ze is en voert de aanbieding in als tweede inkoopofferte. Op de tweede manier bewaar je beide.

| Status | Wanneer |
|---|---|
| `Active` | Open |
| `Accepted` | Er is een inkooporder of inkoopfactuur van gemaakt |
| `Cancelled` | Je hebt `Cancelled` aangevinkt |

## Inkooporders

Schakel `Purchase Orders` in. Klik op `New Purchase Order`, vul de leverancier en de regels in en stuur de order naar de leverancier met `Email`, `PDF` of `Print`.

| Kolom | Betekenis |
|---|---|
| `Order Amount` | De waarde van de order |
| `Invoice Amount` | Het totaal van de inkoopfacturen die eraan zijn gekoppeld |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` of `Invoiced` |
| `Qty on order` | Voor voorraadartikelen: wat nog niet is gefactureerd en ook nog niet is ontvangen |
| `Status` | `Pending`, `Completed` of `Cancelled` |

Een inkooporder voor voorraadartikelen verhoogt `Qty on order` voor die artikelen. Zo zie je dat er voorraad onderweg is voordat je per ongeluk opnieuw bestelt.

`Status` laat zien of de order nog aandacht nodig heeft:

- `Pending` zolang er een voorraadartikel op staat dat nog niet is gefactureerd en ook nog niet is ontvangen.
- `Completed` zodra elk voorraadartikel op de order is gefactureerd of ontvangen, wat het eerst gebeurt.
- `Cancelled` als je `Cancelled` hebt aangevinkt.

Een van de twee is genoeg, omdat Manager de goederen vanaf dat moment bijhoudt per leverancier, niet per order. Goederen die zijn gefactureerd maar nog niet ontvangen, staan in `Qty to receive`. Goederen die zijn ontvangen maar nog niet gefactureerd, staan in `Qty awaiting invoice`. Beide zijn kolommen op de tabbladen `Suppliers` en `Inventory Items`. Bij een order met de status `Completed` kunnen er dus nog goederen of een factuur moeten komen, en daar kijk je om dat te zien. Voor de redenen hierachter, zie [Waarom het zo werkt](/inventory/quantities/#why-it-works-this-way).

Een order zonder voorraadartikelen is `Completed` zodra de gekoppelde facturen samen gelijk zijn aan het bedrag bij `Order Amount`. Heeft een order zowel voorraadartikelen als andere regels, dan volgt `Status` alleen de voorraadartikelen. Controleer dus ook `Invoice Status`.

Regels van een inkooporder kunnen een `Project` hebben. Het tabblad [Projecten](/accountants/divisions-and-projects/) toont nog niet gefactureerde inkooporders als aangegane verplichtingen.

Vink `Cancelled` aan bij een order die niet zal worden uitgevoerd.

## Goederenontvangsten

Een goederenontvangst legt vast dat goederen fysiek zijn binnengekomen. Er staan aantallen op en geen prijzen.

### Heb ik goederenontvangsten nodig?

| Jouw situatie | Goederenontvangsten gebruiken? |
|---|---|
| Je houdt geen voorraad aan | Nee |
| Goederen en factuur komen tegelijk binnen, of zo goed als | Nee. Vink `Also acts as goods receipt` aan op inkoopfacturen |
| Goederen komen vóór of na de factuur binnen, en je moet weten wat nog niet binnen is | Ja |
| Je hebt meerdere locaties en moet vastleggen waar de goederen naartoe zijn gegaan | Ja |

::: warning Als je voorraadartikelen inkoopt, kies dan een van de twee
Een inkoopfactuur voor voorraadartikelen maakt de goederen in Manager van jou, maar legt ze niet op je schap. Ze wachten in `Qty to receive` tot er een goederenontvangst is ingevoerd, of tot op de factuur `Also acts as goods receipt` is aangevinkt.

Wil je geen goederenontvangsten gebruiken, vink dan `Also acts as goods receipt` aan in `Form Defaults` voor inkoopfacturen.
:::

### Een goederenontvangst aanmaken

Schakel `Goods Receipts` in. Kopieer vanuit de inkooporder of de inkoopfactuur, of klik op `New Goods Receipt`.

| Veld | Wat je invult |
|---|---|
| `Date` | Wanneer de goederen zijn binnengekomen |
| `Reference` | Je eigen nummer, of het pakbonnummer van de leverancier |
| `From` | De leverancier |
| `To` | De voorraadlocatie waar de goederen zijn opgeslagen |
| Koppelingen naar order en factuur | De inkooporder en de inkoopfactuur |
| Regels | `Item`, `Qty` |

Een goederenontvangst verhoogt `Qty on hand`. Als de leverancier de goederen al heeft gefactureerd, verlaagt ze `Qty to receive`. Zo niet, dan verhoogt ze `Qty awaiting invoice`, en die waarde daalt weer wanneer je de inkoopfactuur invoert. Zie [De hoeveelheden die Manager bijhoudt](/inventory/quantities/).

## Onvolledige leveringen

De leverancier stuurt 80 van de 100 bestelde stuks.

1. Goederenontvangst voor 80. `Qty on hand` stijgt met 80, en `Qty awaiting invoice` toont 80 tot de factuur is ingevoerd.
2. Als de leverancier alle 100 factureert, toont `Qty to receive` 20 tot de rest binnenkomt.
3. Als de leverancier er maar 80 factureert, toont de order `Partially Invoiced` en toont `Qty on order` 20.
