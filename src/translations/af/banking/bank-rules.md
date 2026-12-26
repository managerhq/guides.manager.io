---
title: "Bankreëls"
description: "Leer Manager om ingevoerde banktransaksies vir jou te kategoriseer deur woorde in hul beskrywings te herken."
sourceHash: "aab639849be3"
---
'n Bankreël sê: “wanneer 'n ingevoerde transaksie só lyk, kategoriseer dit só”. Nadat jy 'n paar maande lank reëls opgebou het, kategoriseer die grootste deel van elke invoer homself.

Reëls geld net vir ingevoerde, ongekategoriseerde transaksies. Hulle verander nooit transaksies wat jy met die hand ingevoer of reeds gekategoriseer het nie.

## Skep 'n reël

Die maklikste manier is vanuit die lys van ongekategoriseerde transaksies: gebruik die knoppie langs 'n transaksie wat geen passende reël het nie om 'n reël te skep. Manager vul die beskrywing vir jou in.

Jy kan ook na `Settings` → `Bank Rules` gaan. Daar is twee lyste: `Receipt Rules` vir geld in en `Payment Rules` vir geld uit. Klik `New Receipt Rule` of `New Payment Rule`.

### Die voorwaardes

Al die voorwaardes moet waar wees vir die reël om te pas.

| Voorwaarde | Betekenis |
|---|---|
| `If bank account is:` | Die reël geld net vir hierdie rekening. Laat dit leeg vir enige rekening |
| `... and amount is` | `Any amount`, `Exactly`, `More than` of `Less than` 'n bepaalde bedrag |
| `... and description contains` | Een of meer woorde of frases. Die transaksie se beskrywing moet elkeen daarvan bevat. Hoof- en kleinletters maak nie saak nie |

'n Reël het ten minste een beskrywingswoord nodig. 'n Reël sonder een pas nooit nie.

### Die resultaat

| Veld | Betekenis |
|---|---|
| `Paid by` of `Payee` | Die kliënt, verskaffer of ander naam wat op die transaksie geplaas moet word |
| Lyne | Een of meer lyne, elk met 'n `Account` of `Item`, en opsioneel `Description`, `Tax Code` en `Division` |

Om 'n transaksie te verdeel, voeg meer as een lyn by. Elke lyn kry óf 'n `Exact amount` óf 'n `Percentage`. Persentasies word toegepas op wat oorbly nadat die presiese bedrae afgetrek is.

## Voorbeelde

**Huur aan 'n verhuurder**

- Beskrywing bevat: `ACME PROPERTY`
- Lyn: rekening `Rent`

**Bankkoste, wat altyd klein is**

- Beskrywing bevat: `FEE`
- Bedrag is: `Less than` 50
- Lyn: rekening `Bank charges`

**'n Telefoonrekening wat 30% privaat is**

- Beskrywing bevat: `TELCO MOBILE`
- Lyn 1: rekening `Telephone`, `Percentage` 70
- Lyn 2: rekening `Capital Accounts` → eienaar → onttrekkings, `Percentage` 30

**'n Gereelde kliënt wat per oorplasing betaal**

- Beskrywing bevat: `BLUE HARBOUR CAFE`
- Betaal deur: kliënt Blue Harbour Café
- Lyn: rekening `Accounts receivable` → Blue Harbour Café

Manager wys die geld dan toe aan daardie kliënt se oudste onbetaalde faktuur. Sien [Om betaal te word](/sales/getting-paid/).

## Wanneer meer as een reël pas

Manager gebruik die mees spesifieke een: die reël waarvan die beskrywingswoorde saam die langste is. 'n Reël vir `FUEL STATION MAIN ST` wen dus teen 'n reël vir `FUEL`.

## Pas reëls toe

1. Klik op `Bank and Cash Accounts` op die getal onder `Uncategorized Receipts` of `Uncategorized Payments`.
2. Rye met 'n passende reël wys die voorgestelde rekening.
3. As 'n voorstel verkeerd is omdat die reël verkeerd is, klik `Edit Bank Rule` in die ry en maak die reël reg.
4. Merk die rye waarmee jy saamstem, of merk almal.
5. Klik `Batch Update`.

Transaksies wat jy met die hand kategoriseer met `Edit`, verdwyn dadelik uit die lys, dus is wat jy merk gewoonlik net dit waarby die reëls gepas het.

## Wenke vir goeie reëls

- **Gebruik die kortste teks wat uniek is.** Bankbeskrywings bevat dikwels datums en verwysingsnommers wat verander. Gebruik `NETFLIX`, nie `NETFLIX.COM 0412 REF 88213` nie.
- **Gebruik die bedragvoorwaarde om** twee dinge van dieselfde begunstigde **van mekaar te onderskei**, soos 'n maandelikse en 'n jaarlikse intekening.
- **Sit die naam in die reël.** Ingevoerde transaksies kom sonder 'n kliënt of verskaffer aan. 'n Reël is die maklikste manier om `Paid by` of `Payee` in te vul.
- **Hou eenmalige transaksies uit.** 'n Transaksie wat nie weer sal voorkom nie, kategoriseer jy vinniger met `Edit` as met 'n reël wat jy nooit weer sal gebruik nie.
- **Gaan voorstelle na voordat jy hulle toepas.** 'n Reël wat by `SHELL` pas, sal ook by “SHELLEY CONSULTING” pas.
- **Ruim op.** Merk reëls vir verskaffers wat jy nie meer gebruik nie as onaktief.
