---
title: "Verkoopskwotasies en verkoopsbestellings"
navTitle: "Kwotasies en bestellings"
description: "Stuur 'n kwotasie, omskep dit in 'n bestelling en dan in 'n faktuur. Waarvoor elke dokument is en wat sy status beteken."
sourceHash: "543675053929"
---
Kwotasies en bestellings kom voor die faktuur. Nie een van die twee raak jou rekeninge nie: hulle teken voornemens aan, nie verkope nie.

| Dokument | Sê | Raak rekeninge | Raak voorraadhoeveelhede |
|---|---|---|---|
| Verkoopskwotasie | “Dit is wat dit sou kos” | Nee | Nee |
| Verkoopsbestelling | “Die kliënt het ingestem om te koop” | Nee | Reserveer voorraad |
| Verkoopsfaktuur | “Die kliënt skuld ons” | Ja | Ja |
| Afleweringsnota | “Die goedere is oorhandig” | Nee | Ja |

Gebruik net dié wat jy nodig het. Baie besighede gaan reguit na die faktuur.

## Die ketting

Elke dokument kan in die volgende een omskep word met `Copy to` op sy aansigskerm. Manager kopieer die kliënt en die lyne, en koppel die nuwe dokument aan die oue.

1. Skep 'n kwotasie. Stuur dit.
2. Die kliënt aanvaar: maak die kwotasie oop, `Copy to` → `New Sales Order`.
3. Jy is gereed om te faktureer: maak die bestelling oop, `Copy to` → `New Sales Invoice`.
4. Jy versend: maak die faktuur of die bestelling oop, `Copy to` → `New Delivery Note`.

Datums en verwysingsnommers word nie gekopieer nie, dus kry elke dokument sy eie. Jy kan ook stappe oorslaan: 'n kwotasie kan reguit na 'n faktuur gekopieer word.

## Verkoopskwotasies

Skakel `Sales Quotes` aan. Klik op `New Sales Quote`.

Die vorm is soos 'n faktuur, met hierdie verskille:

| Veld | Betekenis |
|---|---|
| `Valid for` … `Days` | Hoe lank die aanbod geld. Daarna word die kwotasie as verstreke gewys |
| `Cancelled` | Merk dit om 'n kwotasie aan te dui wat die kliënt van die hand gewys het of wat jy teruggetrek het |
| `Hide total amount` | Vir kwotasies wat pryse per eenheid lys sonder 'n groottotaal |

Gebruike buiten 'n gewone prysaanbod:

- **'n Kwotasie vir iemand wat nog nie 'n kliënt is nie.** Laat `Customer` leeg en tik die naam en adres in `Billing address` in. Dit word op die gewone plek gedruk. As die kwotasie tot sake lei, skep die kliënt dan. Totdat jy dit doen, word die naam nie oorgedra wanneer jy die kwotasie na 'n bestelling of faktuur kopieer nie.
- **'n Keuse van opsies.** Lys elke opsie op sy eie lyn en merk `Hide total amount`, sodat die kwotasie nie alternatiewe bymekaartel waarvan die kliënt net een gaan kies nie.
- **'n Pro forma-faktuur, voorstel of pryslys.** Merk `Custom title` en tik die naam in wat die dokument moet dra.
- **Bygewerkte pryse vir 'n herhaalbestelling.** Maak die vroeëre faktuur oop en `Copy to` → `New Sales Quote`.

### Kwotasiestatus

Manager werk die status uit. Jy stel dit nie self nie.

| Status | Wanneer |
|---|---|
| `Active` | Die kwotasie is oop en binne sy geldigheidstydperk |
| `Accepted` | 'n Verkoopsbestelling of verkoopsfaktuur is daaruit geskep |
| `Expired` | Die geldigheidstydperk het verstryk sonder 'n bestelling of faktuur |
| `Cancelled` | Jy het `Cancelled` gemerk |

'n Kwotasie word net `Accepted` deur sy skakel met 'n bestelling of faktuur. `Copy to` skep die skakel. As jy die bestelling of faktuur self intik, kies die kwotasie in sy veld `Sales Quote`.

Kwotasies met die status `Active` en `Expired` is dié wat op 'n besluit wag. Hou die lys eerlik: wanneer 'n kliënt nee sê, merk `Cancelled` eerder as om die kwotasie te skrap, sodat jy die rekord behou van wat jy aangebied het.

## Verkoopsbestellings

Skakel `Sales Orders` aan. Klik op `New Sales Order`, of kopieer vanaf 'n kwotasie.

'n Verkoopsbestelling teken aan dat die kliënt hom verbind het. Dit is die nuttigste wanneer daar 'n gaping tussen die bestelling en die faktuur is: goedere wat gemaak of ingekoop moet word, of aflewering in fases.

### Bestellingskolomme

| Kolom | Betekenis |
|---|---|
| `Order Amount` | Die waarde van die bestelling |
| `Invoice Amount` | Die totaal van die fakture wat daaraan gekoppel is |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` of `Invoiced` |
| `Qty reserved` | Vir voorraaditems: wat nog nie gefaktureer of afgelewer is nie |
| `Status` | `Pending`, `Completed` of `Cancelled` |

`Status` wys jou of die bestelling nog aandag nodig het:

- `Pending` terwyl enige voorraaditem daarop nog nie gefaktureer of afgelewer is nie.
- `Completed` sodra elke voorraaditem daarop óf gefaktureer óf afgelewer is, wat ook al eerste gebeur.
- `Cancelled` as jy `Cancelled` gemerk het.

Enigeen van die twee is genoeg, want van dan af hou Manager die goedere vir die kliënt by, nie vir die bestelling nie. Goedere wat gefaktureer maar nog nie afgelewer is nie, wys in `Qty to deliver`. Goedere wat afgelewer maar nog nie gefaktureer is nie, wys in `Qty to invoice`. Albei is kolomme op die oortjies `Customers` en `Inventory Items`. 'n Bestelling wat `Completed` is, kan dus steeds 'n aflewering of 'n faktuur hê wat nog moet kom, en dit is waar jy daarvoor moet kyk. Vir die redes hieragter, sien [Hoekom dit so werk](/inventory/quantities/#why-it-works-this-way).

'n Bestelling sonder voorraaditems is `Completed` sodra sy gekoppelde fakture saam die `Order Amount` beloop. As 'n bestelling voorraaditems sowel as ander lyne het, volg `Status` net die voorraaditems, dus kyk ook na `Invoice Status`.

Bestellingstatusse sê niks oor betaling nie: dit word op die faktuur dopgehou.

Merk `Cancelled` op 'n bestelling wat nie gaan voortgaan nie.

### Bestellings en voorraad

'n Verkoopsbestelling vir voorraaditems reserveer hulle. `Qty reserved` vir die item styg en `Qty available` daal, sodat jy kan sien dat voorraad op die rak reeds belowe is. Wanneer jy teen die bestelling faktureer of aflewer, word die reservering vrygestel, en die goedere skuif na `Qty to deliver` of `Qty to invoice`. Sien [Die hoeveelhede wat Manager byhou](/inventory/quantities/).

### Faktureer 'n deel van 'n bestelling

Kopieer die bestelling na 'n faktuur en verwyder of verminder die lyne wat jy nog nie faktureer nie. Die bestelling wys `Partially Invoiced`. Herhaal dit later vir die res. Elke faktuur moet sy skakel met die bestelling behou: die veld `Sales Order` op die faktuur.

`Invoice Status` vergelyk bedrae, nie lyne nie. Die bestelling is `Invoiced` sodra sy gekoppelde fakture saam minstens die `Order Amount` beloop. As jy uiteindelik minder faktureer as wat die bestelling gesê het, byvoorbeeld ná 'n prysverandering, bly die bestelling `Partially Invoiced` totdat jy die bestelling wysig sodat dit ooreenstem. 'n Faktuur wat van voor af ingetik is en nie aan die bestelling gekoppel is nie, word glad nie getel nie.

### Lewer in fases af

Kopieer die bestelling na 'n afleweringsnota vir wat jy nou versend. Kopieer later elke afleweringsnota na 'n faktuur, of faktureer die bestelling aan die einde as 'n geheel. Tot dan wys wat jy afgelewer het in die kliënt se `Qty to invoice`.

## Wenke

- Gee kwotasies, bestellings en fakture hul eie nommerreekse. Skakel `Automatic reference` aan in `Form Defaults` op elke oortjie.
- 'n Kwotasie wat jy wil hersien: `Clone` dit, verander die kopie, en merk `Cancelled` op die oorspronklike.
- Kwotasies en bestellings kan herhaal. Sien [Herhalende transaksies](/customize/recurring-transactions/).
