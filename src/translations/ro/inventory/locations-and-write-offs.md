---
title: "Locații, transferuri și scoateri din gestiune"
description: "Urmăriți marfa aflată în mai multe locuri, mutați-o între ele și înregistrați marfa pierdută, deteriorată sau consumată."
sourceHash: "83c1ffe0bb75"
---
## Locații de inventar

Dacă țineți marfa în mai multe locuri, de exemplu într-un depozit și într-un magazin, în două depozite sau într-o dubă, Manager poate urmări cantitatea aflată fizic în fiecare.

### Configurarea locațiilor

Mergeți la `Settings` → `Inventory Locations`. Există întotdeauna o locație predefinită, cea implicită, pe care o puteți redenumi. Faceți clic pe `New Inventory Location` pentru a adăuga altele. Fiecare are un câmp `Name` și, opțional, un câmp `Code`.

Când adăugați primele locații, tot ce aveți deja se află în locația implicită. Numărați ce se află în fiecare loc, apoi mutați marfa cu [transferuri de inventar](#inventory-transfers).

Când nu mai folosiți o locație, editați-o și bifați `Inactive`. Ea dispare din liste, iar istoricul ei rămâne.

### Folosirea lor

De îndată ce aveți mai multe locații, documentele care mută fizic bunurile vă întreabă unde:

| Document | Câmp |
|---|---|
| Recipisă de bunuri | `To` |
| Notă de livrare | `From` |
| Factură de vânzare cu `Also acts as delivery note` | `Inventory Location` |
| Factură de achiziții cu `Also acts as goods receipt` | `Inventory Location` |
| Chitanță, plată sau decont de cheltuieli cu un articol de stoc | `Inventory Location` |
| Scoatere din gestiune, comandă de producție | `Inventory Location` |

Dacă lăsați câmpul gol, se folosește locația implicită.

### Cantitățile pe locații

- Faceți clic pe valoarea din coloana `Qty on hand` a unui articol, în tabul `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Locațiile se aplică numai pentru `Qty on hand`. Proprietatea și costul sunt urmărite pentru articol în ansamblu: costul mediu este același oriunde s-ar afla articolul.

## Transferuri de inventar

Un transfer mută marfa dintr-o locație în alta. El nu schimbă cât dețineți și nici cât valorează marfa și nu vă atinge conturile.

Activați `Inventory Transfers` din `Customize`. Faceți clic pe `New Inventory Transfer`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Când au fost mutate bunurile |
| `Reference` | Opțional |
| `From` | Locația din care au plecat |
| `To` | Locația în care au ajuns |
| Linii | `Item`, `Qty` |

`Qty on hand` scade într-o locație și crește în cealaltă. Totalul rămâne neschimbat.

Un transfer mută ceea ce se află fizic acolo, fie că bunurile sunt încă ale dumneavoastră, fie că le-ați facturat deja unui client.

## Scoateri din gestiune

O scoatere din gestiune (pe ecran, Manager o numește „Vânzare stoc”) elimină marfa care a dispărut din alt motiv decât o vânzare:

- bunuri deteriorate, expirate sau furate,
- o lipsă constatată la inventariere,
- bunuri folosite chiar de firmă sau oferite ca mostre.

Activați `Inventory Write-offs`. Faceți clic pe `New Write-off`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Când s-a produs sau a fost constatată pierderea |
| `Reference` | Opțional |
| `Inventory Location` | Unde se afla marfa |
| `Description` | Motivul |
| Linii | `Inventory Item`, `Qty` |
| `Account` | Contul de cheltuieli care preia costul. Lăsați-l pe cel implicit pentru pierderile obișnuite |
| `Tax Code` | Dacă regulile dumneavoastră fiscale cer taxă pentru bunurile luate pentru uz propriu |
| `Project`, `Division` | Dacă le folosiți |

### Ce face

`Qty on hand` și `Qty owned` scad. Costul articolelor, la costul lor unitar de la acea dată, iese din `Inventory on hand`.

Scoaterea din gestiune a 3 bucăți cu un cost unitar de 6.00:

| Cont | Debit | Credit |
|---|--:|--:|
| Vânzări stocuri | 18.00 | |
| Inventar pe mana | | 18.00 |

### Alegerea unui alt cont

| Situație | Cont |
|---|---|
| Mostre oferite gratuit | Un cont de cheltuieli de marketing |
| Bunuri folosite la birou | Contul de cheltuieli corespunzător |
| Marfă transformată în echipament al firmei | `Fixed assets, at cost`, apoi activul |
| Bunuri luate de proprietar | `Capital Accounts` → proprietarul, ca retrageri |

## Marfă găsită în plus: înregistrarea plusurilor

Uneori aveți mai mult decât arată evidențele: la inventariere se găsesc bucăți în plus, un furnizor a livrat mai mult decât a facturat sau reapar bunuri pe care le-ați scos din gestiune. Nu există un tab pentru plusuri. Folosiți o înregistrare în jurnal.

1. `Journal Entries` → `New Journal Entry`.
2. Bifați `Column` → `Item` și `Column` → `Qty`.
3. Pe prima linie alegeți articolul de stoc. Contul devine `Inventory on hand`. Introduceți în `Qty` cantitatea găsită și, în `Debit`, valoarea acelor bucăți.
4. Pe a doua linie creditați aceeași sumă în contul pe care îl folosiți pentru ajustările de stoc. Contul în care ajung scoaterile din gestiune este alegerea obișnuită, pentru ca plusurile și minusurile de la inventariere să se compenseze într-un singur loc.

Manager nu calculează valoarea în locul dumneavoastră. O alegeți dumneavoastră:

| Situație | Valoarea de folosit |
|---|---|
| Bucăți în plus găsite la inventariere | Cantitate × valoarea curentă din `Average cost` a articolului. Media rămâne aceeași |
| Bunuri scoase din gestiune mai demult, care au reapărut | Suma scoaterii din gestiune inițiale, astfel încât aceasta să fie stornată exact |
| Un articol care nu a mai fost cumpărat de mult timp | Cantitate × un preț actual al furnizorului, dacă regulile dumneavoastră contabile permit |

Înregistrarea ca plus a 2 lămpi la un cost mediu de 196.06:

| Cont | Debit | Credit |
|---|--:|--:|
| Inventar pe mana (Lampă de masă, Cant. 2) | 392.12 | |
| Vânzări stocuri | | 392.12 |

O singură înregistrare în jurnal poate înregistra plusuri pentru mai multe articole: adăugați câte o linie de debit pentru fiecare și o singură linie de credit pentru total.

## Inventarierea

Numărați marfa în mod regulat: cel puțin la sfârșitul anului.

1. Adăugați coloana `Qty on hand` în lista `Inventory Items` și faceți clic pe `Copy to clipboard` pentru a o lipi într-o foaie de calcul, ca listă de inventariere.
2. Numărați.
3. Pentru fiecare articol la care numărătoarea este **mai mică** decât cifra din Manager, introduceți o scoatere din gestiune pentru diferență.
4. Pentru fiecare articol la care numărătoarea este **mai mare**, aflați mai întâi de ce. De obicei nu a fost introdusă o cumpărare sau o recipisă de bunuri ori o vânzare a fost introdusă de două ori. Corectați acest lucru. Dacă nu găsiți nicio cauză, înregistrați surplusul ca plus. Vedeți [Marfă găsită în plus: înregistrarea plusurilor](#stock-you-find-writing-on).
5. Rulați `Inventory Cost Correction`.

Pentru a introduce multe linii de scoatere din gestiune deodată, folosiți `Batch Create`. Vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).
