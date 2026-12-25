---
title: "Orientarea în program"
description: "Părțile ecranului și butoanele care funcționează la fel în fiecare tab."
sourceHash: "026399421cb0"
---
Manager arată la fel pe fiecare ecran. Odată ce știți cum funcționează un tab, le știți pe toate.

## Ecranul Companii

Acesta este primul ecran. El arată lista companiilor dumneavoastră. Faceți clic pe un nume ca să deschideți una.

În partea de sus:

| Element | La ce servește |
|---|---|
| `Businesses` | Înapoi la lista de companii |
| `Users` | Persoanele care se pot autentifica (edițiile server și cloud) |
| `Extensions` | Suplimente, inclusiv configurări fiscale specifice fiecărei țări |
| `Support` | Unde găsiți ajutor |

Bara de sus mai are un comutator de limbă și unul pentru modul întunecat. În edițiile server și cloud, ea arată numele dumneavoastră și `Logout`.

## În interiorul unei companii

| Partea ecranului | Ce conține |
|---|---|
| Stânga sus | Numele companiei, cu `Rename` |
| Dreapta sus | `Backup`, `History`, `Emails` și, după ce aveți câteva, `Attachments` |
| Partea stângă | Taburile. Numărul de lângă un tab arată câte înregistrări conține |
| Sub taburi | `Customize`, care activează și dezactivează taburi |
| Partea dreaptă | Tabul în care lucrați |
| Partea de jos a fiecărui ecran | Versiunea de Manager pe care o folosiți, scrisă cu gri |

Pe linia de deasupra tabului în care lucrați se află două pictograme mici:

| Pictogramă | Ce face |
|---|---|
| Trei linii | Restrânge taburile din stânga la pictograme, ca să lase mai mult loc pe un ecran mic. Țineți cursorul pe o pictogramă ca să vedeți numele tabului. Faceți din nou clic pe linii ca să readuceți numele |
| Mască | Estompează cifrele din `Summary` și din liste, pentru momentele în care cineva vă poate vedea ecranul: un client la tejghea, un vizitator la birou. Un banner anunță `Obscure mode is on. Financial figures are concealed.` Țineți cursorul pe o cifră ca să o citiți doar pe aceea. Formularele, vizualizările și rapoartele nu sunt estompate |

Ambele alegeri sunt ținute minte de browser, nu sunt stocate în companie.

## Un tab este o listă

Faceți clic pe un tab, de exemplu `Customers`, și obțineți o listă. Toate listele funcționează la fel.

| Element de control | Unde | Ce face |
|---|---|---|
| `New Customer`, `New Receipt`, … | Dreapta sus, albastru | Deschide un formular gol pentru a adăuga o înregistrare |
| `Search` | Dreapta sus | Ascunde rândurile care nu conțin ce scrieți |
| `Edit` | La începutul fiecărui rând | Deschide formularul pentru a modifica înregistrarea |
| `View` | La începutul fiecărui rând | Arată documentul finit, gata de tipărit sau de trimis prin e-mail |
| Capetele de coloană | Partea de sus a listei | Faceți clic pentru a sorta |
| Cifrele albastre | În interiorul listei | Faceți clic pentru a vedea din ce sunt alcătuite |
| `Edit columns` | Dreapta jos | Alegeți ce coloane arată lista și în ce ordine |
| `Form Defaults` | Dreapta jos | Stabiliți valorile cu care să pornească înregistrările noi |
| `Batch Operations` | Dreapta jos | Creați, modificați sau ștergeți multe înregistrări deodată |
| `Copy to clipboard` | Dreapta jos | Copiați lista ca să o puteți lipi într-un program de calcul tabelar |

Ultimele patru sunt prezentate în [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).

## Un formular creează sau modifică o înregistrare

Formularele au câmpuri de sus în jos și butoane în partea de jos.

| Buton | Ce face |
|---|---|
| `Create` | Salvează o înregistrare nouă |
| `Create & add another` | O salvează și deschide un formular gol pentru următoarea |
| `Update` | Salvează modificările aduse unei înregistrări existente |
| `Delete` | Elimină înregistrarea. Manager întreabă mai întâi `Are you sure?` |

Lucruri de știut despre formulare:

- **Casetele de bifat dezvăluie alte câmpuri.** Multe funcții opționale sunt o casetă de bifat. Bifați-o și apar câmpurile acelei funcții. Dacă nu găsiți un câmp descris într-un ghid, căutați o casetă de bifat cu acel nume.
- **Câmpurile apar doar atunci când pot fi folosite.** `Tax Code` apare doar după ce ați creat un cod de taxă. `Currency` apare doar după ce ați adăugat o valută străină. `Division` apare doar după ce ați creat o divizie.
- **Linii.** Documentele precum facturile au linii. Faceți clic pe `Add line` pentru încă una.
- **Nu puteți șterge ceva care este folosit.** Dacă încercați să ștergeți un client care are facturi, Manager refuză și afișează lista facturilor.

## O vizualizare arată documentul finit

Faceți clic pe `View` pe un rând ca să vedeți documentul așa cum l-ar vedea clientul. Butoanele din partea de sus:

| Buton | Ce face |
|---|---|
| `Edit` | Înapoi la formular |
| `Clone` | Începe un document nou de același fel, cu același conținut |
| `Copy to` | Începe, pornind de la acesta, un document de alt fel. De exemplu, o ofertă de preț devine o comandă de vânzare, apoi o factură de vânzare |
| `Print` | Îl tipărește |
| `PDF` | Îl descarcă sub formă de fișier PDF |
| `Email` | Îl trimite prin e-mail ca PDF. Apare după ce configurați [e-mailul](/customize/email/) |

Manager păstrează documentul la fel de simplu ca datele introduse. O coloană pe care nu o folosește nicio linie este omisă: o factură ale cărei linii nu au nimic în `Qty` este tipărită fără coloanele de cantitate și preț unitar.

Puteți atașa fișiere, cum ar fi factura scanată a unui furnizor, la orice înregistrare, din ecranul ei de vizualizare. Butonul mic `History` din partea de jos a unei vizualizări arată toate modificările aduse acelei înregistrări. Vedeți [Istoric](/admin/history-and-updates/).

## Numerele albastre sunt linkuri

Aproape orice total din Manager poate fi accesat cu un clic. În tabul `Summary`, faceți clic pe un sold ca să vedeți tranzacțiile din el. În tabul `Customers`, faceți clic pe cifra `Accounts receivable` a unui client ca să îi vedeți facturile și plățile. Aceasta se numește detaliere și este cel mai rapid mod de a răspunde la întrebarea „de unde vine acest număr?”.

## Setări

Tabul `Settings` este un set de casete în ordine alfabetică. Cele pe care le folosiți deja sunt în partea de sus. Cele pe care nu le-ați folosit încă sunt estompate, sub o linie. Unele casete apar doar după ce activați tabul de care țin: `Inventory Kits`, de exemplu, are nevoie de tabul `Inventory Items`. Lista completă este în [Toate setările](/reference/settings/).

## Unde găsiți ajutor

- Căutați în aceste ghiduri cu caseta din partea de sus a acestei pagini.
- Întrebați pe [forum](https://forum.manager.io).
