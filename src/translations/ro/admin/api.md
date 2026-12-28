---
title: "API-ul și token-urile de acces"
navTitle: "API-ul"
description: "Permiteți altor programe să citească și să scrie datele dumneavoastră din Manager. Ce poate face API-ul, cum se autentifică un program și unde găsiți documentația de referință."
sourceHash: "71ce3c43e84a"
---
Manager are o interfață de programare, un API, care permite altor programe să lucreze cu datele dumneavoastră: un magazin online care creează facturi, un script care importă tranzacții, un instrument de raportare care citește solduri.

Aveți nevoie de API numai dacă dumneavoastră, sau un programator care lucrează pentru dumneavoastră, conectați Manager la altceva. Este cel mai util în edițiile server și cloud, la care alte programe pot ajunge prin rețea.

## Ce poate face

Aproape tot ce pot face formularele:

- **Citește** liste și înregistrări individuale: clienți, facturi, chitanțe, stocuri, setări.
- **Creează, actualizează și șterge** înregistrări.
- **Citește rapoarte** și vizualizări.
- **Încarcă atașamente.**

Un program autentificat ca utilizator poate face ceea ce îi este permis acelui utilizator: un utilizator care nu poate șterge chitanțe pe ecran nu le poate șterge nici prin API.

Data de blocare este diferită. Ea este verificată de formularele de pe ecran, nu de API, așa că un program poate totuși să scrie într-o perioadă blocată. Includeți această verificare în programul dumneavoastră dacă este important pentru dumneavoastră.

## Cum arată cererile

Cererile sunt cereri HTTPS obișnuite, care trimit și primesc JSON. Înregistrările sunt identificate printr-o cheie, iar câmpurile care fac trimitere la alte înregistrări, cum este clientul de pe o factură, conțin cheia acelei înregistrări.

Pe scurt:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Autentificarea.** În edițiile server și cloud, trimiteți cu fiecare cerere numele de utilizator și parola unui utilizator Manager, folosind autentificarea HTTP Basic. Creați un utilizator pentru program și acordați-i numai accesul de care are nevoie. Ediția desktop nu are utilizatori și nu necesită autentificare.
- **Alegerea companiei.** Indicați numele companiei în parametrul de interogare ``business`` sau în antetul ``Manager-Business``. ``GET /api4/businesses`` enumeră companiile și nu are nevoie să indicați una.

Dacă trimiteți cereri mai repede decât acceptă serverul, acesta răspunde cu starea 429 și vă cere să încercați din nou după o secundă.

## Documentația de referință

Fiecare operațiune are propria specificație, care enumeră câmpurile fiecărei înregistrări, în formatul OpenAPI, pe care îl pot citi majoritatea instrumentelor pentru programatori. Specificațiile sunt publicate pe [www.manager.io](https://www.manager.io/extend/).

Propria instalare oferă aceleași specificații pentru versiunea pe care o folosiți, la ``/openapi/<operation>.json``. Luați din ele căile exacte și numele câmpurilor: sunt generate chiar din program și sunt întotdeauna la zi.

## Token-uri de acces

Un token de acces este o modalitate mai veche prin care se autentifică un program: un secret care aparține unei singure companii și ține locul unui nume de utilizator și al unei parole. API-ul actual, de la ``/api4``, nu acceptă token-uri de acces. Pentru proiecte noi, folosiți un nume de utilizator și o parolă.

Dacă aveți un program care folosește deja un token:

1. Deschideți compania și mergeți la `Settings` → `Access Tokens`.
2. Faceți clic pe `New Access Token` și dați-i un nume care spune la ce folosește, de exemplu „Magazin online”.
3. Deschideți token-ul. Ecranul arată adresa la care se trimit cererile și secretul. Secretul este afișat o singură dată: copiați-l acum și păstrați-l în siguranță.

Dați fiecărui program propriul token, ca să puteți retrage unul fără să le afectați pe celelalte. Pentru a retrage accesul, ștergeți token-ul.

::: warning Tratați un token ca pe o parolă
Oricine are secretul vă poate citi și modifica evidențele contabile. Nu îl trimiteți prin e-mail, nu îl puneți într-o pagină web și nu îl salvați într-un depozit de cod. Același lucru este valabil și pentru parola unui utilizator pe care l-ați creat pentru un program.
:::

## Sfaturi pentru programatori

- **Dezvoltați pe o copie.** Importați o copie de siguranță ca a doua companie și îndreptați programul spre aceasta cât timp dezvoltați.
- **Uitați-vă mai întâi la o înregistrare reală.** Creați una pe ecran, citiți-o prin API și folosiți rezultatul ca model pentru ceea ce trimiteți.
- **Nume și coduri.** Completați câmpul `Code` la clienți, articole și conturi dacă aveți nevoie de un identificator stabil, al dumneavoastră, după care să le căutați.
- **Nu înregistrați direct în cartea mare.** Creați documente: o factură de vânzare, o chitanță. Manager deduce din ele înregistrările contabile, exact ca pentru documentele introduse manual. Consultați [Ce înregistrează fiecare tranzacție](/reference/postings/).
- **Importuri în lot fără cod.** Dacă este vorba de un import făcut o singură dată, funcția `Batch Create`, pornind de la o foaie de calcul, poate fi tot ce vă trebuie: consultați [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).

## Extensiile folosesc același API

O [extensie](/customize/extensions/) este o pagină web afișată în interiorul Manager, care apelează API-ul ``/api4`` în numele utilizatorului conectat. Dacă vreți un instrument pentru cei care folosesc Manager, și nu o legătură cu un alt sistem, scrieți o extensie.

## Aceste ghiduri sunt disponibile agenților AI

Fiecare ghid de pe acest site este publicat și ca Markdown simplu, cu un index la [/llms.txt](/llms.txt) și cu tot conținutul într-un singur fișier la [/llms-full.txt](/llms-full.txt). Un asistent AI care vă ajută cu Manager sau care scrie o integrare le poate citi.
