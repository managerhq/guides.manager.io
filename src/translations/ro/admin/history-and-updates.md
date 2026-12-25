---
title: "Istoric, actualizări și întreținere"
navTitle: "Istoric și actualizări"
description: "Vedeți cine ce a modificat și când, țineți Manager la zi și înțelegeți numerele de versiune."
sourceHash: "0a3f02673854"
---
## Istoricul

Manager consemnează fiecare modificare făcută într-o companie: fiecare înregistrare creată, modificată sau ștearsă.

Deschideți compania și faceți clic pe `History`, în dreapta sus. Aveți nevoie de acces complet la companie.

| Coloană | Arată |
|---|---|
| `Timestamp` | Când |
| `User` | Cine. În ediția desktop există un singur utilizator |
| `Description` | Ce înregistrare |
| `Action` | Creare, actualizare sau ștergere |

Filtrați după utilizator, după tipul înregistrării sau după acțiune. Faceți clic pe `View` pe un rând ca să vedeți valorile înregistrării înainte și după, cu valorile vechi tăiate cu o linie.

Ca să vedeți istoricul unei singure înregistrări, deschideți înregistrarea cu `View` și faceți clic pe butonul mic `History` din partea de jos a ecranului. Acesta răspunde la întrebarea „când a fost creată această factură și cine a modificat-o de atunci?” fără nicio căutare.

Trimiterea unui e-mail nu este o modificare a evidențelor contabile, așa că nu apare în `History`. E-mailurile trimise au propria listă: vedeți mai jos.

La ce folosește:

- **Ceva s-a schimbat și nu știți de ce.** Găsiți înregistrarea în `History` și vedeți cine a modificat-o și cum era înainte.
- **Ceva a fost șters.** `History` arată ce conținea, așa că îl puteți introduce din nou.
- **O modificare trebuie anulată.** Butonul `Undo`, din partea de jos a unei pagini de istoric, readuce modificările afișate acolo la valorile anterioare. Dacă o singură acțiune a modificat mai multe înregistrări, ele sunt readuse împreună. O anulare nu poate fi, la rândul ei, anulată, așa că citiți mai întâi ce enumeră pagina.
- **Verificare.** Un proprietar sau un contabil poate parcurge ce s-a introdus de la ultima sa verificare.

::: warning Înainte de a anula
- `Undo` nu se limitează la ultima modificare. Puteți anula orice intrare din listă, în orice ordine.
- Funcționează numai dacă înregistrarea este încă așa cum a lăsat-o acea modificare. Dacă înregistrarea a mai fost modificată între timp, nu se întâmplă nimic: anulați mai întâi modificarea ulterioară sau corectați înregistrarea manual.
- O intrare pe care o anulați dispare din `History`.
- Înregistrările fac trimitere una la alta. Anularea creării unui mijloc fix, de exemplu, afectează factura de achiziții prin care a fost cumpărat. Când alte înregistrări depind de cea pe care o readuceți la starea anterioară, faceți mai întâi o [copie de siguranță](/admin/backup/).
:::

Istoricul face parte din fișierul companiei, așa că însoțește copiile de siguranță.

## E-mailuri și atașamente

Lângă `History`:

- `Emails` enumeră fiecare e-mail trimis din companie, cu starea lui.
- `Attachments` enumeră fiecare fișier atașat la orice înregistrare, de îndată ce există cel puțin unul.

## Actualizarea Manager

Manager este îmbunătățit continuu, iar versiunile noi apar des. Nu aveți nevoie de fiecare. Actualizați atunci când o versiune conține ceva ce vă doriți sau o dată la o lună ori două, ca să rămâneți la zi.

### Numerele de versiune

Un număr de versiune este format dintr-o dată și un număr de compilare: `26.5.15.3605` este versiunea lansată la 15 mai 2026. Lista versiunilor, cu ce s-a schimbat în fiecare, se află pe [www.manager.io/releases](https://www.manager.io/releases/).

Versiunea pe care o folosiți este afișată cu gri în partea de jos a fiecărui ecran. În ediția desktop se află și în `Help` → `About`. Menționați-o când cereți ajutor.

### Ediția desktop

1. Faceți o [copie de siguranță](/admin/backup/) a fiecărei companii.
2. Descărcați versiunea curentă de pe [www.manager.io/download](https://www.manager.io/download/).
3. Instalați-o peste cea veche. Nu dezinstalați nimic înainte. Pe macOS, trageți noul Manager în Applications și lăsați-l să înlocuiască vechea copie.

Instalarea nu se atinge de datele dumneavoastră. Fiecare companie este adusă la zi automat prima dată când o deschideți.

### Ediția server

Consultați [Ediția server](/admin/server-edition/).

### Ediția cloud

Rulează întotdeauna cea mai recentă versiune. Nu aveți nimic de făcut.

::: warning Nu vă puteți întoarce
După ce o versiune mai nouă a deschis o companie, o versiune mai veche nu o mai deschide. Acest lucru contează când sunt implicate două calculatoare: dacă contabilul dumneavoastră actualizează și vă trimite compania înapoi, trebuie să actualizați și dumneavoastră înainte de a o putea importa. Ediția cloud este întotdeauna la cea mai recentă versiune, așa că actualizați ediția desktop înainte de a importa o copie de siguranță luată din cloud.

Dacă trebuie vreodată să reveniți la o versiune mai veche, singura cale este să restaurați o copie de siguranță făcută înainte de actualizare.
:::

## Limbă și aspect

- Comutatorul de limbă din bara de sus schimbă, pentru dumneavoastră, limba ecranelor Manager. Nu schimbă datele și nici ceea ce se tipărește cu propriile dumneavoastră cuvinte. Manager este disponibil în aproximativ șaptezeci de limbi.
- Comutatorul pentru modul întunecat se află lângă el.

### Ce traduce și ce nu traduce schimbarea limbii

Manager își traduce propriile cuvinte: numele taburilor, etichetele câmpurilor, butoanele, titlurile rapoartelor și numele conturilor predefinite. Nu traduce nimic din ce ați tastat dumneavoastră: conturile și grupurile pe care le-ați creat, numele articolelor, descrierile, numele câmpurilor personalizate, notele de subsol.

Etichetele predefinite de pe documentele tipărite urmează limba în care lucrați în acel moment. Ca să emiteți o factură în franceză pentru un client, treceți la franceză, deschideți factura și tipăriți-o sau trimiteți-o prin e-mail, apoi reveniți la limba dumneavoastră.

Dacă lucrați în două limbi:

- Denumiți propriile conturi în ambele, de exemplu „Donaciones | Donations”. Conturile predefinite sunt traduse automat.
- Scrieți descrierile, condițiile de plată și notele de subsol în limba persoanei care va citi documentul.
- Treceți de la o limbă la alta și uitați-vă la documente în fiecare limbă înainte de a trimite vreunul.

În arabă, dhivehi, ebraică, kurdă, paștună, persană sau urdu, întregul ecran, la fel ca documentele dumneavoastră, se desfășoară de la dreapta la stânga.

## Recuperarea spațiului pe disc

Pe ecranul `Businesses`, fiecare companie arată dimensiunea fișierului său. Faceți clic pe dimensiune ca să ajungeți la `Vacuum`, care reconstruiește fișierul și eliberează spațiul rămas în urma înregistrărilor șterse. Este rareori necesar.

## Data de blocare

Ca să împiedicați modificarea perioadelor încheiate, consultați [Data de blocare](/accountants/lock-date/).
