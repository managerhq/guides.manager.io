---
title: "Extensii"
description: "Programe suplimentare care configurează taxele din țara dumneavoastră, construiesc un plan de conturi, oferă teme pentru documente și multe altele."
sourceHash: "388f8d754fd8"
---
Extensiile adaugă în Manager lucruri care nu sunt incluse din start pentru toată lumea: configurări de taxe și declarații specifice unei țări, planuri de conturi gata făcute, modele grafice pentru documente și instrumente pentru anumite sarcini.

## Găsirea și deschiderea unei extensii

Faceți clic pe `Extensions` în bara de sus. Catalogul prezintă extensiile disponibile, grupate pe regiuni și potrivite cu limba dumneavoastră.

Printre altele, veți găsi:

| Tip | Exemple |
|---|---|
| Instrumente de configurare | Un generator de plan de conturi; un instrument care copiază configurarea dintr-o companie în alta |
| Aspect | Teme pentru documente |
| Pachete pentru țări | Coduri de taxă, declarații fiscale și instrumente ajutătoare pentru salarizare pentru anumite țări, printre care Australia, Regatul Unit, Irlanda, Noua Zeelandă, Țările de Jos, Africa de Sud, Emiratele Arabe Unite, Arabia Saudită, Bahrain, Oman și Ghana |
| Comunitate | Extensii scrise de alți utilizatori |

Faceți clic pe o extensie pentru a o deschide. Se deschide într-un panou, alături de ceea ce lucrați.

::: tip Începeți de aici când faceți configurarea
Dacă există un pachet pentru țara dumneavoastră, rulați-l înainte de a crea manual coduri de taxă. Economisiți timp, iar categoriile de raportare vor fi cele corecte.
:::

## Ce poate face o extensie

O extensie este o mică pagină web care lucrează cu datele companiei dumneavoastră prin interfața de programare a lui Manager. Acționează în **numele dumneavoastră**: poate vedea și modifica numai ceea ce îi este permis propriului dumneavoastră utilizator. Nu își poate acorda singură mai multe drepturi de acces.

Asta înseamnă și că o extensie vă poate modifica datele. Înainte de a rula una care face modificări, faceți o [copie de siguranță](/admin/backup/).

## Butoane personalizate

Un buton personalizat așază o extensie pe un anumit ecran, astfel încât să fie la un clic distanță acolo unde aveți nevoie de ea.

Mergeți la `Settings` → `Custom Buttons` și faceți clic pe `New Custom Button`.

| Câmp | Ce introduceți |
|---|---|
| `Name` | Eticheta de pe buton |
| Sursă | Fie o adresă web externă care începe cu https, fie codul HTML al paginii |
| `Placement` | Ecranul pe care apare butonul, de exemplu ecranul de vizualizare a facturii de vânzare |

## Scrierea propriei extensii

Dacă știți să scrieți o pagină web, puteți scrie o extensie. Aceasta comunică cu Manager prin aceeași interfață descrisă în [API-ul](/admin/api/). Documentația pentru dezvoltatori se află pe [www.manager.io](https://www.manager.io/extend/).

## Extensii mai vechi, de tip script

Companiile care au folosit tipul anterior de extensii le găsesc în `Settings` → `Obsolete Features`. Sunt păstrate pentru ca fișierele vechi să funcționeze în continuare și nu ar trebui folosite pentru nimic nou.
