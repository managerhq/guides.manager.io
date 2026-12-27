---
title: "Note de livrare"
description: "Înregistrați ieșirea bunurilor din sediul dumneavoastră separat de facturarea lor."
sourceHash: "e7ca13e9f2eb"
---
O notă de livrare, numită și aviz de livrare, enumeră bunurile predate unui client. Are cantități și nu are prețuri. Însoțește bunurile, iar clientul o semnează.

În Manager, o notă de livrare modifică numai cantitățile din stoc. Nu atinge niciodată conturile dumneavoastră.

## Am nevoie de note de livrare?

| Situația dumneavoastră | Folosiți note de livrare? |
|---|---|
| Vindeți servicii | Nu |
| Bunurile pleacă atunci când facturați sau cam în același timp | Nu. Bifați în schimb `Also acts as delivery note` pe facturi |
| Expediați înainte sau după facturare și trebuie să știți ce a mai rămas de livrat | Da |
| Aveți mai multe depozite și trebuie să înregistrați din care au plecat bunurile | Da |

::: warning Dacă vindeți articole de stoc, alegeți una dintre cele două variante
În Manager, o factură pentru articole de stoc nu scoate singură bunurile de pe raft. Ea înregistrează că îi datorați clientului bunuri (`Qty to deliver`). Bunurile ies din `Qty on hand` atunci când introduceți o notă de livrare sau atunci când factura are bifată opțiunea `Also acts as delivery note`.

Dacă nu faceți niciuna dintre acestea, `Qty on hand` nu scade niciodată. Dacă nu doriți note de livrare, bifați `Also acts as delivery note` în `Form Defaults` pentru facturile de vânzare, astfel încât opțiunea să fie activă pe fiecare factură nouă.
:::

## Creați o notă de livrare

Activați `Delivery Notes`. De obicei se pornește de la factură sau de la comanda de vânzare: deschideți-o, apoi `Copy to` → `New Delivery Note`.

| Câmp | Ce introduceți |
|---|---|
| `Delivery date` | Când au plecat bunurile |
| `Reference` | Numărul notei de livrare |
| `From` | Locația de inventar din care au plecat bunurile |
| `To` | Clientul |
| `Order number`, `Invoice number` | Legături către comanda de vânzare și factura de vânzare |
| `Delivery address` | Din fișa clientului |
| Linii | `Item`, `Description`, `Qty` |

Lucruri de știut despre formular:

- `Delivery address` se completează numai dacă clientul are un `Delivery address` în fișa lui. Manager nu folosește în lipsa ei adresa de facturare, așa că scrieți adresa dacă câmpul este gol.
- O notă de livrare scoate bunuri dintr-o singură locație de inventar. Pentru bunuri care pleacă din două locații este nevoie de două note de livrare.
- Legătura cu comanda de vânzare este cea care îi permite lui Manager să elibereze `Qty reserved` a comenzii și să îi determine `Status`. `Copy to` completează legăturile în locul dumneavoastră. Dacă scrieți o notă de livrare de la zero, alegeți singur comanda și factura.
- `Custom title` redenumește documentul, de exemplu în „Listă de colisaj”.
- Bunuri care se întorc de la client: introduceți o notă de livrare cu `Qty` negativă, care să însoțească [nota de credit](/sales/credit-notes/), în afară de cazul în care nota de credit are bifată opțiunea `Also acts as delivery note`.

## Ce efect are

Pentru fiecare articol de stoc de pe notă:

- `Qty on hand` scade.
- `Qty to deliver` scade, dacă bunurile i-au fost deja facturate clientului.
- `Qty to invoice` (cantitatea de facturat) crește, dacă nu i-au fost facturate. Scade din nou când i le facturați.

`Qty owned` nu se schimbă: proprietatea trece la client odată cu factura, nu odată cu livrarea. Totul este explicat, cu un exemplu cu care vă puteți juca, în [Cantitățile pe care le urmărește Manager](/inventory/quantities/).

## Vedeți ce a mai rămas de livrat

- Tabul `Customers`, coloana `Qty to deliver`: faceți clic pe o cifră pentru a vedea articolele.
- Tabul `Inventory Items`, coloana `Qty to deliver`: faceți clic pe o cifră pentru a vedea clienții.
- Tabul `Sales Orders`, coloana `Qty reserved`: bunuri din comenzi care nu au fost nici facturate, nici livrate.

## Vedeți ce a mai rămas de facturat

Bunurile pe care le-ați livrat înainte de a factura sunt ușor de uitat. Manager le ține la vedere:

- Tabul `Customers`, coloana `Qty to invoice`: faceți clic pe o cifră pentru a vedea articolele.
- Tabul `Inventory Items`, coloana `Qty to invoice`: faceți clic pe o cifră pentru a vedea clienții.
