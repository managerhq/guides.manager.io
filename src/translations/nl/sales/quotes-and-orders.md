---
title: "Verkoopoffertes en verkooporders"
navTitle: "Offertes en orders"
description: "Verstuur een offerte, zet die om in een order en daarna in een factuur. Waar elk document voor dient en wat de status ervan betekent."
sourceHash: "543675053929"
---
Offertes en orders gaan aan de factuur vooraf. Geen van beide heeft invloed op je boekhouding: ze leggen voornemens vast, geen verkopen.

| Document | Zegt | Invloed op de boekhouding | Invloed op voorraadaantallen |
|---|---|---|---|
| Verkoopofferte | “Dit zou het kosten” | Nee | Nee |
| Verkooporder | “De klant heeft toegezegd te kopen” | Nee | Reserveert voorraad |
| Verkoopfactuur | “De klant is ons dit schuldig” | Ja | Ja |
| Pakbon | “De goederen zijn overhandigd” | Nee | Ja |

Gebruik alleen de documenten die je nodig hebt. Veel bedrijven beginnen meteen bij de factuur.

## De keten

Elk document kun je omzetten in het volgende met `Copy to` op het weergavescherm. Manager neemt de klant en de regels over en koppelt het nieuwe document aan het oude.

1. Maak een offerte aan. Verstuur de offerte.
2. De klant gaat akkoord: open de offerte en kies `Copy to` → `New Sales Order`.
3. Je bent klaar om te factureren: open de order en kies `Copy to` → `New Sales Invoice`.
4. Je verzendt: open de factuur of de order en kies `Copy to` → `New Delivery Note`.

Datums en referentienummers worden niet overgenomen, zodat elk document zijn eigen datum en nummer krijgt. Je kunt ook stappen overslaan: een offerte kun je rechtstreeks naar een factuur kopiëren.

## Verkoopoffertes

Schakel `Sales Quotes` in. Klik op `New Sales Quote`.

Het formulier lijkt op dat van een factuur, met deze verschillen:

| Veld | Betekenis |
|---|---|
| `Valid for` … `Days` | Hoe lang het aanbod geldt. Daarna wordt de offerte als verlopen getoond |
| `Cancelled` | Vink dit aan bij een offerte die de klant heeft afgewezen of die je hebt ingetrokken |
| `Hide total amount` | Voor offertes met prijzen per eenheid, zonder eindtotaal |

Andere toepassingen dan een gewone prijsopgave:

- **Een offerte voor iemand die nog geen klant is.** Laat `Customer` leeg en typ de naam en het adres bij `Billing address`. De naam en het adres worden op de gebruikelijke plaats afgedrukt. Komt er een opdracht uit de offerte voort, maak de klant dan op dat moment aan. Zolang je dat niet doet, wordt de naam niet overgenomen als je de offerte naar een order of factuur kopieert.
- **Een keuze uit opties.** Zet elke optie op een eigen regel en vink `Hide total amount` aan, zodat de offerte geen alternatieven optelt waarvan de klant er maar één kiest.
- **Een pro-formafactuur, voorstel of prijslijst.** Vink `Custom title` aan en typ de naam die het document moet dragen.
- **Bijgewerkte prijzen voor een herhaalbestelling.** Open de eerdere factuur en kies `Copy to` → `New Sales Quote`.

### Status van de offerte

Manager bepaalt de status. Je stelt die niet zelf in.

| Status | Wanneer |
|---|---|
| `Active` | De offerte staat open en is nog geldig |
| `Accepted` | Er is een verkooporder of verkoopfactuur van gemaakt |
| `Expired` | De geldigheidsduur is verstreken zonder order of factuur |
| `Cancelled` | Je hebt `Cancelled` aangevinkt |

Een offerte krijgt de status `Accepted` alleen door de koppeling met een order of factuur. `Copy to` legt die koppeling. Typ je de order of factuur zelf in, kies de offerte dan in het veld `Sales Quote` daarvan.

Offertes met de status `Active` of `Expired` wachten nog op een beslissing. Houd de lijst eerlijk: zegt een klant nee, vink dan `Cancelled` aan in plaats van de offerte te verwijderen, zodat je bewaart wat je hebt aangeboden.

## Verkooporders

Schakel `Sales Orders` in. Klik op `New Sales Order`, of kopieer vanuit een offerte.

Een verkooporder legt vast dat de klant zich heeft vastgelegd. De order is vooral nuttig als er tijd zit tussen de bestelling en de factuur: goederen die nog gemaakt of ingekocht moeten worden, of levering in delen.

### Kolommen bij orders

| Kolom | Betekenis |
|---|---|
| `Order Amount` | De waarde van de order |
| `Invoice Amount` | Het totaal van de facturen die eraan gekoppeld zijn |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` of `Invoiced` |
| `Qty reserved` | Voor voorraadartikelen: wat nog niet is gefactureerd en ook nog niet is geleverd |
| `Status` | `Pending`, `Completed` of `Cancelled` |

`Status` laat zien of de order nog aandacht nodig heeft:

- `Pending` zolang er een voorraadartikel op staat dat nog niet is gefactureerd en ook nog niet is geleverd.
- `Completed` zodra elk voorraadartikel op de order is gefactureerd of geleverd, wat het eerst gebeurt.
- `Cancelled` als je `Cancelled` hebt aangevinkt.

Een van de twee is genoeg, omdat Manager de goederen vanaf dat moment bijhoudt per klant, niet per order. Goederen die zijn gefactureerd maar nog niet geleverd, staan in `Qty to deliver`. Goederen die zijn geleverd maar nog niet gefactureerd, staan in `Qty to invoice`. Beide zijn kolommen op de tabbladen `Customers` en `Inventory Items`. Bij een order met de status `Completed` kan er dus nog een levering of een factuur moeten komen, en daar kijk je om dat te zien. Voor de redenen hierachter, zie [Waarom het zo werkt](/inventory/quantities/#why-it-works-this-way).

Een order zonder voorraadartikelen is `Completed` zodra de gekoppelde facturen samen gelijk zijn aan het bedrag bij `Order Amount`. Heeft een order zowel voorraadartikelen als andere regels, dan volgt `Status` alleen de voorraadartikelen. Controleer dus ook `Invoice Status`.

De statussen van een order zeggen niets over de betaling: die wordt op de factuur bijgehouden.

Vink `Cancelled` aan bij een order die niet doorgaat.

### Orders en voorraad

Een verkooporder voor voorraadartikelen reserveert die artikelen. `Qty reserved` van het artikel stijgt en `Qty available` daalt, zodat je ziet dat voorraad die op de plank ligt al is toegezegd. Zodra je op de order factureert of levert, vervalt de reservering en gaan de goederen naar `Qty to deliver` of `Qty to invoice`. Zie [De hoeveelheden die Manager bijhoudt](/inventory/quantities/).

### Een deel van een order factureren

Kopieer de order naar een factuur en verwijder of verlaag de regels die je nog niet factureert. De order toont `Partially Invoiced`. Doe later hetzelfde voor de rest. Elke factuur moet aan de order gekoppeld blijven: het veld `Sales Order` op de factuur.

`Invoice Status` vergelijkt bedragen, geen regels. De order is `Invoiced` zodra de gekoppelde facturen samen minstens gelijk zijn aan het bedrag bij `Order Amount`. Factureer je uiteindelijk minder dan in de order stond, bijvoorbeeld na een prijswijziging, dan blijft de order op `Partially Invoiced` staan totdat je de order daaraan aanpast. Een factuur die je helemaal zelf hebt ingetypt en die niet aan de order is gekoppeld, telt helemaal niet mee.

### In delen leveren

Kopieer de order naar een pakbon voor wat je nu verzendt. Kopieer later elke pakbon naar een factuur, of factureer aan het eind de order in één keer. Tot dan staat wat je hebt geleverd in `Qty to invoice` van de klant.

## Tips

- Geef offertes, orders en facturen elk een eigen nummerreeks. Zet `Automatic reference` aan in `Form Defaults` op elk tabblad.
- Een offerte die je wilt herzien: kies `Clone`, pas de kopie aan en vink op het origineel `Cancelled` aan.
- Offertes en orders kunnen terugkeren. Zie [Terugkerende transacties](/customize/recurring-transactions/).
