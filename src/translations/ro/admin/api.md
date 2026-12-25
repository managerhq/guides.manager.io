---
title: "API-ul și token-urile de acces"
navTitle: "API-ul"
description: "Permiteți altor programe să citească și să scrie datele dumneavoastră din Manager. Ce poate face API-ul, cum obțineți un token de acces și unde găsiți documentația de referință."
sourceHash: "c3dd9efe36f1"
---
Manager are o interfață de programare, un API, care permite altor programe să lucreze cu datele dumneavoastră: un magazin online care creează facturi, un script care importă tranzacții, un instrument de raportare care citește solduri.

Aveți nevoie de API numai dacă dumneavoastră, sau un programator care lucrează pentru dumneavoastră, conectați Manager la altceva. Este cel mai util în edițiile server și cloud, la care alte programe pot ajunge prin rețea.

## Ce poate face

Aproape tot ce pot face formularele:

- **Citește** liste și înregistrări individuale: clienți, facturi, chitanțe, stocuri, setări.
- **Creează, actualizează și șterge** înregistrări.
- **Citește rapoarte** și vizualizări.
- **Încarcă atașamente.**

API-ul urmează aceleași reguli ca ecranele. Respectă data de blocare și permisiunile utilizatorilor, iar o înregistrare care ar fi refuzată pe ecran este refuzată și prin API.

## Token-uri de acces

Un program se identifică printr-un token de acces: un secret care ține locul unui nume de utilizator și al unei parole.

1. Deschideți compania și mergeți la `Settings` → `Access Tokens`.
2. Faceți clic pe `New Access Token` și dați-i un nume care spune la ce folosește, de exemplu „Magazin online”.
3. Deschideți token-ul. Ecranul arată adresa la care se trimit cererile și secretul. Secretul este afișat o singură dată: copiați-l acum și păstrați-l în siguranță.

Dați fiecărui program propriul token, ca să puteți retrage unul fără să le afectați pe celelalte. Pentru a retrage accesul, ștergeți token-ul.

::: warning Tratați un token ca pe o parolă
Oricine are secretul vă poate citi și modifica evidențele contabile. Nu îl trimiteți prin e-mail, nu îl puneți într-o pagină web și nu îl salvați într-un depozit de cod.
:::

## Documentația de referință

Pe ecranul `Access Tokens`, butonul `API` deschide documentația de referință a propriei instalări. Aceasta enumeră toate operațiunile, cu câmpurile fiecărei înregistrări, în formatul OpenAPI, pe care îl pot citi majoritatea instrumentelor pentru programatori.

Specificațiile sunt publicate și pe [www.manager.io](https://www.manager.io/extend/).

## Cum arată cererile

Cererile sunt cereri HTTPS obișnuite, care trimit și primesc JSON. Secretul token-ului de acces se trimite cu fiecare cerere, în antetul `X-API-KEY`. Înregistrările sunt identificate printr-o cheie, iar câmpurile care fac trimitere la alte înregistrări, cum este clientul de pe o factură, conțin cheia acelei înregistrări.

Pe scurt:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Luați din documentația de referință căile exacte și numele câmpurilor pentru versiunea dumneavoastră: sunt generate chiar din program și sunt întotdeauna la zi.

Dacă trimiteți cereri mai repede decât acceptă serverul, acesta răspunde cu starea 429 și vă cere să încercați din nou după o secundă.

## Sfaturi pentru programatori

- **Dezvoltați pe o copie.** Importați o copie de siguranță ca a doua companie și îndreptați programul spre aceasta cât timp dezvoltați.
- **Uitați-vă mai întâi la o înregistrare reală.** Creați una pe ecran, citiți-o prin API și folosiți rezultatul ca model pentru ceea ce trimiteți.
- **Nume și coduri.** Completați câmpul `Code` la clienți, articole și conturi dacă aveți nevoie de un identificator stabil, al dumneavoastră, după care să le căutați.
- **Nu înregistrați direct în cartea mare.** Creați documente: o factură de vânzare, o chitanță. Manager deduce din ele înregistrările contabile, exact ca pentru documentele introduse manual. Consultați [Ce înregistrează fiecare tranzacție](/reference/postings/).
- **Importuri în lot fără cod.** Dacă este vorba de un import făcut o singură dată, funcția `Batch Create`, pornind de la o foaie de calcul, poate fi tot ce vă trebuie: consultați [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).

## Extensiile folosesc același API

O [extensie](/customize/extensions/) este o pagină web afișată în interiorul Manager, care apelează acest API în numele utilizatorului conectat. Dacă vreți un instrument pentru cei care folosesc Manager, și nu o legătură cu un alt sistem, scrieți o extensie.

## Aceste ghiduri sunt disponibile agenților AI

Fiecare ghid de pe acest site este publicat și ca Markdown simplu, cu un index la [/llms.txt](/llms.txt) și cu tot conținutul într-un singur fișier la [/llms-full.txt](/llms-full.txt). Un asistent AI care vă ajută cu Manager sau care scrie o integrare le poate citi.
