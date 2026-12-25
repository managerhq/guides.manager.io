---
title: "Tranzacții recurente"
description: "Configurați facturi de vânzare și de achiziție, fluturași de salariu și înregistrări în jurnal care se repetă și creați-le în fiecare perioadă din câteva clicuri."
sourceHash: "1a0ba54e5fab"
---
Unele tranzacții sunt aceleași în fiecare lună: chiria, o factură pentru un onorariu fix, un salariu, o rată la un împrumut. O tranzacție recurentă este un șablon cu un calendar. Când una ajunge la termen, Manager vă amintește și creează documentul în locul dumneavoastră.

## Ce poate fi recurent

Oferte de preț, comenzi de vânzare, facturi de vânzare, comenzi de achiziție, facturi de achiziții, chitanțe, plăți, transferuri între conturi, fluturași de salariu și înregistrări în jurnal. Fiecare este disponibilă după ce tabul său este activat.

## Crearea unei tranzacții recurente

**Dintr-un document existent** (cel mai simplu): deschideți documentul cu `View`, faceți clic pe `Copy to` și alegeți `New Recurring Sales Invoice` sau opțiunea echivalentă. Manager copiază conținutul; dumneavoastră adăugați calendarul.

**De la zero:** mergeți la `Settings` → `Recurring Transactions`, alegeți tipul și faceți clic pe butonul `New Recurring …`.

### Calendarul

| Câmp | Semnificație |
|---|---|
| Următoarea dată de emitere | Data pe care trebuie să o poarte următorul document |
| `Every` | Cât de des: un număr de luni, săptămâni sau zile. Pentru o repetare anuală, folosiți 12 luni |
| Ziua din lună | Pentru calendarele lunare: aceeași zi în fiecare lună sau ultima zi |
| Se încheie | `Until further notice` sau la o anumită dată |

Restul formularului este la fel ca la documentul obișnuit: client sau furnizor, linii, sume, coduri de taxă. Facturile de vânzare recurente au și termenul de plată în zile.

## Cum sunt create

Tranzacțiile recurente **nu sunt create pe nesimțite**. Manager așteaptă confirmarea dumneavoastră, pentru ca nimic să nu fie înregistrat în contabilitate sau trimis unui client fără știrea dumneavoastră.

1. Când sosește următoarea dată a unui șablon, lângă tabul respectiv apare un număr, iar tabul afișează o notificare că există tranzacții recurente în așteptare.
2. Faceți clic pe notificare pentru a vedea lista celor în așteptare.
3. Bifați-le pe cele pe care doriți să le creați și faceți clic pe `Batch Create`.

Fiecare document:

- poartă data sa programată,
- primește următorul număr de referință automat și
- este de atunci înainte un document obișnuit. Editarea lui nu modifică șablonul.

Următoarea dată a șablonului avansează apoi cu un interval.

::: tip Recuperarea perioadelor restante
Dacă nu ați deschis Manager timp de trei luni, un șablon lunar este în urmă cu trei perioade. Fiecare `Batch Create` creează o singură perioadă, așa că repetați operațiunea până când nu mai este nimic în așteptare.
:::

## Modificare sau oprire

Mergeți la `Settings` → `Recurring Transactions`, deschideți șablonul și editați-l. Modificările se aplică documentelor create de atunci înainte. Pentru a-l opri, stabiliți o dată de încheiere sau ștergeți șablonul. Documentele deja create nu sunt afectate.

Pentru a sări peste o perioadă, de exemplu atunci când un client își suspendă abonamentul pentru o lună, editați șablonul și mutați următoarea dată de emitere la următoarea dată la care doriți într-adevăr un document.

Pentru a modifica un singur document, creați-l mai întâi și apoi editați documentul.

## Tranzacții care variază puțin

Dacă suma se schimbă de fiecare dată, ca la o factură de energie electrică, o tranzacție recurentă vă scutește totuși de muncă: creați documentul din lista celor în așteptare, apoi editați suma pe document.

## Idei

| Recurent | Pentru |
|---|---|
| Factură de vânzare | Chirii facturate chiriașilor, onorarii fixe, abonamente, contracte de mentenanță |
| Factură de achiziții | Chirie, leasing, rate de asigurare, abonamente software |
| Plată | Rate la împrumuturi, ordine de plată programate |
| Fluturaș de salariu | Personal cu salariu fix |
| Înregistrare în jurnal | Trecerea pe cheltuieli, lună de lună, a unei cheltuieli în avans; o cheltuială angajată lunară |
| Transfer între conturi | Un transfer regulat într-un cont de economii sau într-un cont de rezervă pentru taxe |
