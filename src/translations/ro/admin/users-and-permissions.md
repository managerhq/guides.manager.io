---
title: "Utilizatori și permisiuni"
description: "În edițiile server și cloud, dați fiecărei persoane propriul cont de autentificare și hotărâți ce poate vedea și ce poate face."
sourceHash: "51271923cc98"
---
Ediția desktop are un singur utilizator, care poate face orice, și nu are autentificare. Acolo, tabul `Users` vă spune doar că accesul pentru mai mulți utilizatori necesită ediția server sau cloud.

În **edițiile server și cloud**, fiecare persoană are propriul nume de utilizator și propria parolă, iar dumneavoastră hotărâți ce poate vedea fiecare.

## Două roluri

| Rol | Ce poate face |
|---|---|
| `Administrator` | Vede toate companiile. Adaugă și elimină companii. Adaugă, modifică și elimină utilizatori |
| `Restricted user` | Vede numai companiile pe care i le atribuiți și, în fiecare, numai ceea ce îi permiteți |

Păstrați un număr mic de administratori.

Utilizatorul cu numele de utilizator „administrator” este predefinit. Există întotdeauna și este întotdeauna administrator. Ceilalți administratori, pe care îi adăugați dumneavoastră, au aceleași drepturi.

::: warning Administratorii văd toate companiile
Dacă țineți contabilitatea mai multor clienți fără legătură între ei pe un singur server sau cont cloud, nu îi faceți administratori pe angajații unui client: ar vedea și ceilalți clienți ai dumneavoastră. Dați-i persoanei care răspunde de o companie rolul `Restricted user`, atribuiți-i numai acea companie și acordați-i `Full access` la ea.
:::

## Adăugarea unui utilizator

1. Faceți clic pe `Users`, în bara de sus.
2. Faceți clic pe `New User`.

| Câmp | Ce introduceți |
|---|---|
| `Name` | Numele persoanei |
| `Email address` | Necesară pentru resetarea parolei prin e-mail |
| `Username` | Ce tastează persoana ca să se autentifice. Se păstrează cu litere mici |
| `Password` | Prima parolă a persoanei. O poate schimba |
| `Role` | `Administrator` sau `Restricted user` |
| `Businesses` | Pentru un utilizator restricționat: ce companii poate deschide |
| `Enforce multi-factor authentication` | Cere la autentificare un cod dintr-o aplicație de autentificare |

3. Faceți clic pe `Create`.

Un utilizator restricționat căruia i s-a atribuit o companie o poate deschide, dar nu vede nimic în ea până când nu îi stabiliți permisiunile.

Un utilizator nu trebuie să fie neapărat o singură persoană. O echipă care își împarte sarcinile poate folosi același cont, dar atunci `History` nu vă poate spune care dintre membri a făcut o modificare.

## Stabilirea permisiunilor

Pe ecranul `Users`, faceți clic pe o companie de sub numele utilizatorului. Sau, în interiorul companiei, mergeți la `Settings` → `User Permissions`.

Alegeți valoarea pentru `Access type`:

| Tip de acces | Ce oferă |
|---|---|
| `Full access` | Tot ce există în acea companie, inclusiv `Backup`, `History`, `Rename` și `Customize` |
| `Custom access` | Numai ceea ce bifați |

Cu `Custom access` bifați individual **taburi**, **rapoarte** și **setări**. Pentru fiecare tab alegeți un nivel:

| Nivel | Utilizatorul poate |
|---|---|
| `View` | Să se uite |
| `View, Create` | Să se uite și să adauge |
| `View, Create, Update` | Să se uite, să adauge și să modifice |
| `View, Create, Update, Delete` | Orice în acel tab |

Dacă dați acces la `Bank and Cash Accounts`, puteți și să limitați utilizatorul la anumite conturi.

### Cine poate stabili permisiuni

Administratorii și orice utilizator restricționat care are `Full access` la companie. Un astfel de utilizator gestionează compania în întregime, inclusiv permisiunile celorlalți utilizatori ai ei, din `Settings` → `User Permissions`: faceți clic pe `New User Permissions` și tastați exact valoarea din câmpul `Username` al persoanei. Ce nu poate face este să creeze utilizatori sau să le atribuie companii. Numai un administrator poate.

Permisiunile sunt păstrate în interiorul companiei, în dreptul numelui de utilizator. Le puteți pregăti înainte ca utilizatorul să primească compania. Ele intră în vigoare când un administrator i-o atribuie.

Un utilizator cu `Custom access` nu poate deschide `User Permissions`. Dacă un utilizator cu acces complet își schimbă propriul acces în `Custom access`, nu îl mai poate schimba înapoi. Trebuie să o facă un administrator.

### Exemple

| Persoană | Permisiuni |
|---|---|
| Un asistent de vânzări care emite facturi | `Customers`: Vizualizare, Creare, Actualizare. `Sales Invoices` și `Sales Quotes`: Vizualizare, Creare, Actualizare. Nimic altceva |
| Un lucrător în depozit | `Inventory Items`: Vizualizare. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Vizualizare, Creare |
| Un șef de producție | `Inventory Items`: Vizualizare. `Production Orders`: Vizualizare, Creare |
| Un responsabil cu creanțele, care urmărește încasările | `Customers` și `Sales Invoices`: Vizualizare. `Receipts`: Vizualizare, Creare. `Credit Notes` și `Late Payment Fees`: Vizualizare, Creare, Actualizare. Raportul „Creanțe neîncasate”. Fără `Summary` |
| Cineva care se ocupă de evidența personalului | Numai `Employees` |
| Un contabil care ține evidența curentă | Majoritatea taburilor, cu Vizualizare, Creare, Actualizare, Ștergere. Rapoarte. Fără `Settings` → `Lock Date` |
| Contabilul dumneavoastră | `Full access` |
| Un proprietar care vrea doar să se uite | `Summary` și rapoarte: Vizualizare |

Nivelul `View, Create` fără `Update` se potrivește înregistrărilor care nu ar trebui modificate după ce au fost introduse, cum sunt chitanțele: persoana poate adăuga una, dar trebuie să roage pe altcineva să o corecteze. Taburile sensibile, cum sunt `Capital Accounts` și `Payslips`, pot fi lăsate proprietarilor.

O persoană care nu are acces la un tab nu vede acel tab. O persoană fără acces la `Summary` și la rapoarte nu vă poate vedea profitul.

## Verificați ce vede un utilizator

Pe ecranul `Users`, `Impersonate` vă autentifică în locul acelui utilizator, ca să vedeți exact ce vede el. Deconectați-vă ca să reveniți la propriul cont.

## Autentificarea

Utilizatorii merg la adresa serverului sau a contului dumneavoastră cloud, își introduc numele de utilizator, fac clic pe `Next`, apoi își introduc parola și fac clic pe `Login`.

### Autentificarea cu mai mulți factori

Dacă `Enforce multi-factor authentication` este bifată, utilizatorului i se arată un cod QR la următoarea autentificare. Îl scanează cu o aplicație de autentificare de pe telefon. De atunci înainte, autentificarea cere și codul de șase cifre din aplicație.

Activați-o cel puțin pentru administratori.

### Parole

- Utilizatorii își schimbă propria parolă făcând clic pe numele lor din bara de sus.
- Un administrator poate stabili o parolă nouă pentru oricine, pe ecranul `Users`.
- În ediția server, pe ecranul de autentificare apare un link `Forgot password?` dacă serverul a fost configurat să trimită e-mailuri. Consultați [Ediția server](/admin/server-edition/).

## Când pleacă cineva

Ștergeți utilizatorul persoanei pe ecranul `Users` sau schimbați-i parola. Ce a introdus rămâne, iar `History` îi arată în continuare numele în dreptul acelor înregistrări.

## Cine ce a făcut

`History`, în dreapta sus în fiecare companie, consemnează fiecare creare, modificare și ștergere, cu numele utilizatorului și ora. Consultați [Istoric, actualizări și întreținere](/admin/history-and-updates/).

## Sigla dumneavoastră pe ecranul de autentificare

Pe ecranul `Users`, butonul cu imagine de lângă `New User` vă permite să încărcați o siglă care apare pe pagina de autentificare. Fișierul trebuie să fie un PNG mai mic de 1 MB.

Există o singură siglă de autentificare pentru întreaga instalare. O vede fiecare utilizator al fiecărei companii, așa că un cabinet de contabilitate care își găzduiește clienții își poate afișa acolo propria siglă. Nu are nicio legătură cu sigla tipărită pe documentele unei companii, care se stabilește în `Settings` → `Business Details`.

## Clienți care își văd propriile facturi

Aceasta este o altă funcție: un portal pentru clienți. Consultați [Clienți](/sales/customers/).
