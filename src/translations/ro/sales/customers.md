---
title: "Clienți"
description: "Adăugați persoanele și firmele cărora le vindeți pe credit, vedeți cât datorează fiecare și trimiteți extrase de cont."
sourceHash: "810b109ce1fd"
---
În Manager, un client este cineva căruia îi trimiteți facturi și care plătește mai târziu. Nu aveți nevoie de o fișă de client pentru cineva care plătește pe loc: înregistrați o [chitanță](/banking/receipts-and-payments/) și scrieți numele persoanei.

Activați tabul `Customers` din `Customize`.

## Adăugați un client

Deschideți `Customers`, faceți clic pe `New Customer`, completați formularul și faceți clic pe `Create`.

| Câmp | La ce servește |
|---|---|
| `Name` | Numele clientului, tipărit pe documente |
| `Code` | Opțional. Când alegeți clientul, puteți scrie codul în locul numelui |
| `Credit limit` | Suma maximă pe care acceptați să vi se datoreze. Manager arată cât credit a mai rămas. Nu vă împiedică să facturați peste limită |
| `Currency` | Apare dacă folosiți valute străine. Toate ofertele, comenzile, facturile și notele de credit ale acestui client sunt atunci în valuta respectivă |
| `Billing address` | Se completează automat pe oferte, comenzi, facturi și note de credit |
| `Delivery address` | Se completează pe notele de livrare. Apare dacă folosiți tabul `Delivery Notes` |
| `Email` | Se folosește când trimiteți clientului un document prin e-mail |
| `Division` | Apare dacă folosiți divizii |
| `Control account` | Apare dacă ați creat conturi de control personalizate pentru clienți |
| `Autofill` → `Sales Invoice` → `Due date` | Termenele de plată pe care le acordați acestui client, de exemplu `Net` 30 `Days`. Facturile noi ale clientului pornesc cu aceste termene |
| `Autofill` → `Billable Time` → `Hourly rate` | Apare dacă folosiți timpul facturabil |
| `Inactive` | Ascunde clientul din liste. Istoricul se păstrează |

::: tip La ce sunt bune codurile
Un `Code` deosebește doi clienți cu același nume. Tot cu ajutorul lui puteți crea fiecare departament sau sucursală a unui client mare ca pe un client separat, fiecare cu facturile și soldul lui.
:::

Pentru orice altceva doriți să țineți minte despre un client, cum ar fi ruta de livrare sau zona de vânzări, adăugați un [câmp personalizat](/customize/custom-fields/).

Un client nou nu datorează nimic. Dacă un client vă datora deja bani când ați început să folosiți Manager, introduceți facturile lui neplătite: vedeți [Solduri inițiale](/accountants/starting-balances/).

## Eliminați un client

Puteți șterge un client numai cât timp nimic nu face trimitere la el: `Edit`, apoi `Delete`. De îndată ce clientul are facturi sau alte tranzacții, Manager refuză și vă arată ce anume face trimitere la el. Bifați în schimb `Inactive`. Debifați opțiunea dacă clientul revine.

## Citiți lista

Folosiți `Edit columns` pentru a alege coloanele. Cele mai utile:

| Coloană | Semnificație |
|---|---|
| `Accounts receivable` | Cât vă datorează clientul în acest moment, în valuta lui. Faceți clic pentru a vedea tranzacțiile din spatele sumei |
| `Status` | `Paid` când soldul este zero, `Unpaid` când clientul vă datorează, `Overpaid` când îi datorați dumneavoastră |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Gol dacă nu este stabilită nicio limită |
| `Uninvoiced` | Timpul facturabil și cheltuielile facturabile ale clientului pe care nu le-ați facturat încă. Faceți clic pentru a le factura |
| `Qty to deliver` | Bunuri pe care i le-ați facturat clientului, dar nu le-ați livrat încă |
| `Qty to invoice` | Bunuri pe care i le-ați livrat clientului, dar nu le-ați facturat încă |
| `Withholding tax receivable` | Impozitul pe care clientul l-a reținut din plăți și pentru care așteptați un certificat |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Câte documente de fiecare fel are clientul. Faceți clic pe un număr pentru a le vedea |

Totalul coloanei `Accounts receivable` este rândul `Accounts receivable` din bilanțul dumneavoastră.

## Un client cu sold creditor

`Overpaid` și o valoare negativă la `Accounts receivable` înseamnă că îi datorați dumneavoastră clientului. Se întâmplă atunci când:

- a plătit un avans înainte să facturați,
- a plătit de două ori sau a plătit prea mult, ori
- ați emis o notă de credit după ce plătise.

Creditul este consumat automat de următoarea lui factură. Dacă preferați să îi dați banii înapoi, vedeți [Note de credit și rambursări](/sales/credit-notes/).

## Extrase de cont

Un extras de cont este un rezumat pe care îl trimiteți unui client ca să îi amintiți cât datorează. Există două feluri, ambele în `Reports`, unde Manager le numește „declarații”:

| Raport | Ce arată | La ce îl folosiți |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Fiecare factură neplătită, cu data scadentă și soldul ei | Ca să urmăriți încasarea |
| `Customer Statements (Transactions)` | Toate facturile, notele de credit și plățile dintr-o perioadă, cu sold curent | Când un client vrea să își confrunte evidențele cu ale dumneavoastră |

Faceți clic pe raport, apoi pe `New Report`, alegeți clientul și datele și faceți clic pe `Create`. Din extras puteți folosi `Print`, puteți genera un `PDF` sau îl puteți trimite cu `Email`.

Un extras nu are niciun efect asupra conturilor dumneavoastră. Pe un extras cu tranzacții, facturile sunt debite (clientul datorează mai mult), iar plățile sunt credite (clientul datorează mai puțin).

::: note Vânzările cu plata pe loc nu apar pe extrase
Un extras arată ce a trecut prin soldul `Accounts receivable` al clientului. O vânzare înregistrată doar ca o chitanță către un cont de venituri nu a atins niciodată acest sold, așa că nu apare, chiar dacă ați ales clientul la `Paid by`.
:::

## Cine vă datorează și cu câtă întârziere

`Reports` → `Aged Receivables` afișează facturile neplătite în funcție de cât de mult au depășit scadența. Uitați-vă la el săptămânal. Vedeți [Toate rapoartele](/reports/all-reports/).

## Portalul clientului

În edițiile server și cloud îi puteți permite unui client să își vadă online propriile documente.

### Configurați un portal

Mergeți la `Settings` → `Customer Portals`, faceți clic pe `New Customer Portal`, alegeți clientul și bifați ce are voie să vadă: oferte de preț, comenzi de vânzare, facturi de vânzare, note de credit, note de livrare.

### Dați-i clientului acces

Nu există nume de utilizator sau parolă. Portalul este o adresă web care conține un identificator lung, aleatoriu, iar oricine are adresa îl poate deschide.

1. În `Settings` → `Customer Portals`, faceți clic pe `View` în dreptul portalului.
2. Câmpul `Customer Portal` afișează un link, `Go to Customer Portal`. Copiați adresa linkului.
3. Trimiteți adresa clientului.

### Ce vede clientul

- O pagină `Summary` cu numele, adresa de facturare, adresa de livrare și e-mailul lui, așa cum le aveți în evidență.
- Câte o listă pentru fiecare tip de document pe care l-ați bifat. Lista facturilor arată, pentru fiecare factură, totalul, soldul scadent și dacă este plătită.
- Fiecare document poate fi deschis și tipărit.

Portalul permite doar citirea. Clientul nu poate modifica nimic și nu poate vedea chitanțe, extrase sau rapoarte. Portalul citește datele dumneavoastră în timp real, așa că o factură nouă sau modificată apare data viitoare când clientul se uită.

### Lucruri de știut

- Browserul clientului trebuie să poată ajunge la Manager-ul dumneavoastră. În ediția cloud, așa este întotdeauna. În ediția server, serverul trebuie să fie accesibil din internet. În ediția desktop, linkul se deschide doar pe propriul dumneavoastră calculator.
- Pentru a schimba ce vede clientul, editați portalul și bifați sau debifați tipurile de documente.
- Pentru a închide portalul, editați-l și faceți clic pe `Delete`. Adresa încetează imediat să funcționeze.

::: warning Tratați linkul ca pe o cheie
Oricine pune mâna pe adresă vede aceleași documente, cu prețurile dumneavoastră pe ele. Adresa nu poate fi ghicită, dar poate fi trimisă mai departe. Bifați doar tipurile de documente de care clientul are nevoie și ștergeți portalul dacă adresa ajunge pe mâini greșite.
:::

## Un furnizor care este și client

Creați-l câte o dată în fiecare tab. Din ecranul `View` al unui client, `Copy to` → `New Supplier` copiază datele dincolo. Cele două solduri ale lui sunt ținute separat. Pentru a compensa unul cu celălalt, vedeți [Plata furnizorilor](/purchases/paying-suppliers/).
