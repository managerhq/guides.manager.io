---
title: "Copii de siguranță și restaurare"
description: "Faceți o copie a unei companii, pe care o puteți restaura după o greșeală, o defecțiune a calculatorului sau un furt. Cât de des, unde o păstrați și cum o recuperați."
sourceHash: "2274e2bbb696"
---
O copie de siguranță este o copie a unei singure companii, într-un singur fișier. Cu ea vă puteți recupera evidențele contabile după o defecțiune a discului, după furtul laptopului sau după o greșeală pe care nu o puteți anula. Fără ea puteți pierde totul.

În edițiile desktop și server, **copiile de siguranță sunt responsabilitatea dumneavoastră**. Nimic nu le face în locul dumneavoastră.

## Faceți o copie de siguranță

1. Deschideți compania.
2. Faceți clic pe `Backup`, în dreapta sus.
3. Alegeți opțiunile:

| Opțiune | Ce face |
|---|---|
| `Timestamp` | Adaugă data de astăzi la numele fișierului, de exemplu `Northwind (2026-03-31).manager`. Bifați-o, pentru ca o copie de siguranță să nu o suprascrie pe alta |
| `Attachments` | Include fișierele pe care le-ați atașat la înregistrări. Copia de siguranță este atunci un fișier `.tar` care conține compania și atașamentele ei |

4. Salvați fișierul.

O copie de siguranță conține o singură companie. Dacă țineți mai multe companii, faceți câte o copie de siguranță pentru fiecare.

::: warning Atașamentele sunt separate
Fișierul `.manager` conține toate datele contabile: tranzacții, setări, istoric și jurnalul e-mailurilor trimise. **Nu** conține fișierele atașate, cum sunt facturile scanate. Dacă folosiți atașamente, bifați `Attachments`, altfel ele lipsesc din copia de siguranță.
:::

## Unde păstrați copiile de siguranță

O copie de siguranță aflată pe același disc cu originalul vă apără de greșeli, dar nu și de pierderea calculatorului. Păstrați copii în altă parte:

- pe un disc extern pe care îl deconectați după aceea,
- într-un serviciu de stocare în cloud,
- pe un alt calculator.

Păstrați mai multe. Dacă ceva a mers prost acum trei săptămâni și ați observat abia astăzi, copia de siguranță de ieri are aceeași problemă.

## Cât de des

Testul este simplu: faceți copii de siguranță suficient de des încât să fiți dispus, și în stare, să introduceți din nou tot ce s-a înregistrat de la ultima copie.

| Activitate | Copie de siguranță |
|---|---|
| Utilizare zilnică | În fiecare zi în care introduceți date sau cel puțin săptămânal |
| Înaintea unei operațiuni în lot sau a unui import bancar | De fiecare dată |
| Înainte de a actualiza Manager | De fiecare dată |
| După încheierea unei luni sau a unui an | Păstrați acea copie de siguranță permanent |

O rutină simplă: bifați `Timestamp` și, la sfârșitul fiecărei zile de lucru, faceți o copie de siguranță într-un dosar pe care serviciul dumneavoastră de stocare în cloud îl sincronizează.

## Restaurați o copie de siguranță

A restaura înseamnă a importa copia de siguranță ca o companie.

1. Mergeți la ecranul `Businesses`.
2. Faceți clic pe `Add Business` → `Import Business`.
3. Alegeți fișierul copiei de siguranță: un fișier `.manager` sau un fișier `.tar`, dacă include atașamente.
4. Faceți clic pe `Import Business`.

Importul **nu suprascrie niciodată** o companie existentă. Dacă există o companie cu același nume, cea importată este adăugată cu un număr după nume, de exemplu „Northwind(1)”. Verificați că este cea pe care o doriți, apoi eliminați-o pe cea veche și redenumiți-o pe cea nouă.

Compania importată primește numele fișierului. O copie de siguranță făcută cu `Timestamp` sosește deci cu data în nume, de exemplu „Northwind (2026-03-31)”, ceea ce vă spune la ce copie vă uitați. Ca să scăpați de dată, redenumiți fișierul înainte de a-l importa sau folosiți apoi `Rename`. Numele tipărit pe documentele dumneavoastră nu este afectat: acela este `Business Name`, din `Settings` → `Business Details`.

Deschideți compania importată și uitați-vă la ecranul `Summary` înainte de a vă baza pe ea. Apoi asigurați-vă că se folosește o singură copie. Două companii cu nume aproape identice duc ușor la înregistrări făcute în cea greșită.

Exersați o restaurare o dată, înainte să aveți nevoie de ea.

O copie de siguranță făcută cu o versiune mai nouă de Manager nu poate fi deschisă cu o versiune mai veche. Actualizați mai întâi Manager.

## Anulare fără copie de siguranță

Pentru o singură greșeală s-ar putea să nu aveți nevoie deloc de o copie de siguranță:

- **Modificați sau ștergeți** tranzacția greșită. Rapoartele se corectează singure.
- **Istoricul**, în dreapta sus în companie, enumeră fiecare modificare, cu cine a făcut-o și când, și arată cum era o înregistrare înainte. Consultați [Istoric, actualizări și întreținere](/admin/history-and-updates/).
- **O companie eliminată** nu este ștearsă. Ajunge într-un coș de gunoi, din care o puteți restaura.

## Eliminarea unei companii

Pe ecranul `Businesses` faceți clic pe `Remove Business`, alegeți compania și confirmați. Aceasta se mută în coșul de gunoi.

Faceți clic pe pictograma coșului de gunoi ca să vedeți companiile eliminate. De acolo puteți folosi `Restore Business`. Ștergerea definitivă este posibilă numai după ce o companie a stat în coșul de gunoi mai mult de 30 de zile.

## Ediția cloud

În ediția cloud, serviciul păstrează copii de siguranță pentru dumneavoastră. Puteți totuși să descărcați propria copie cu `Backup` și este înțelept să o faceți la fiecare sfârșit de an.

## Desktop: o copie automată în afara calculatorului

Ediția desktop ține toate companiile într-un singur dosar de date. Dacă mutați acest dosar într-un dosar sincronizat de un serviciu de stocare în cloud, fiecare modificare este copiată automat în afara calculatorului: consultați [Mutarea unei companii](/admin/moving-data/). Este un plus util, nu un înlocuitor pentru copiile de siguranță datate, pentru că și o greșeală se sincronizează.
