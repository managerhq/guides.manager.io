---
title: "Analitička konta"
description: "Prilagodljivo mjesto za kredite, jamčevine, zadržane iznose i sve ostalo za što trebate mnogo zasebnih salda."
sourceHash: "d98f10bb54f2"
---
Ponekad trebate mnogo konta iste vrste, svaki sa svojim saldom, koja nisu ni kupci, ni dobavljači, ni zaposlenici, ni bankovni računi. Kad biste za svaki otvorili zaseban konto u kontnom planu, bilanca bi postala nepregledna. To rješavaju analitička konta.

Analitički konto radi kao kupac ili dobavljač: ima vlastiti saldo, a sva analitička konta iste vrste zbrajaju se u jednu stavku u bilanci.

## Čemu služe

| Namjena | Svaki analitički konto je | Sintetički konto u skupini |
|---|---|---|
| Krediti koje ste uzeli | Jedan kredit | Obveze |
| Zajmovi koje ste dali | Jedan zajmoprimac | Imovina |
| Jamčevine koje držite od kupaca ili najmoprimaca | Jedan kupac ili najmoprimac | Obveze |
| Jamčevine koje ste vi platili | Jedan najmodavac ili dobavljač | Imovina |
| Zadržani iznosi po ugovorima | Jedan ugovor | Imovina ili obveze |
| Novac koji držite u ime klijenata | Jedan klijent | Obveze |
| Konta zajmova direktora ili članova društva | Jedna osoba | Obveze ili imovina |
| Poklon-kartice i dobropisi u trgovini | Jedna kartica ili kupac | Obveze |

Analitička konta isključivo su bilančna konta. Ne mogu se koristiti za prihode ni za troškove.

## Postavljanje

1. Karticu `Special Accounts` uključite pomoću opcije `Customize`.
2. Odlučite gdje im je mjesto u bilanci. Prema zadanim postavkama sva se analitička konta zbrajaju u jednu stavku pod nazivom `Special Accounts` u okviru imovine. Za obveze, ili da biste razdvojili različite vrste, izradite vlastita sintetička konta, koja se u postavkama zovu kontrolni računi: `Settings` → `Control Accounts`, za analitička konta, `New Control Account`, s nazivom poput „Obveze po kreditima” i odgovarajućom skupinom bilance. Pogledajte [Sintetička konta](/accountants/control-accounts/).
3. Kliknite `New Special Account`.

| Polje | Što unijeti |
|---|---|
| `Name` | Na primjer „Kredit za opremu, First Bank” |
| `Code` | Nije obavezno |
| `Currency` | Ako se saldo vodi u stranoj valuti |
| `Tax Code` | Zadana porezna stopa za transakcije na tom kontu, ako postoji |
| `Division` | Ako koristite odjele |
| `Control account` | Sintetički konto u koji se zbraja |

## Korištenje

Na retku bilo koje uplatnice, isplatnice, računa ili temeljnice odaberite sintetički konto (na primjer „Obveze po kreditima”), a zatim analitički konto.

::: example Kredit
1. Sintetički konto „Obveze po kreditima” u skupini obveza. U njemu analitički konto „Kredit za opremu, First Bank”.
2. Kredit je isplaćen: uplatnica na 30,000 na „Obveze po kreditima” → „Kredit za opremu, First Bank”.
3. Svaki mjesec otplaćujete 900, od čega je 200 kamata: isplatnica s dva retka, 700 na analitički konto i 200 na konto „Rashodi od kamata”.

Kartica `Special Accounts` prikazuje saldo koji još dugujete.
:::

::: example Jamčevina kupca
1. Sintetički konto „Primljene jamčevine kupaca” u skupini obveza. Po jedan analitički konto za svakog kupca.
2. Jamčevina primljena: uplatnica na analitički konto.
3. Jamčevina vraćena: isplatnica na analitički konto.
:::

::: example Novac koji se drži u tuđe ime
Upraviteljica nekretnina naplaćuje najamninu za vlasnike zgrada o kojima se brine. Izradi sintetički konto „Obveze za povjerena sredstva” u skupini obveza i po jedan analitički konto za svaku nekretninu. Primljena najamnina ide na analitički konto te nekretnine. Novac koji se proslijedi vlasniku ili potroši na nekretninu izlazi s njega. Bilanca prikazuje jednu stavku bez obzira na to koliko nekretnina vodi, a kartica `Special Accounts` prikazuje koliko se drži za svaku.
:::

::: example Dobropis u trgovini
1. Sintetički konto „Dobropisi u trgovini” u skupini obveza. Po jedan analitički konto za svaku poklon-karticu ili kupca.
2. Poklon-kartica se proda za 400: uplatnica na analitički konto.
3. Kupac kupi nešto za 500 i iskoristi karticu: uplatnica s dva retka, 500 na vaš konto prihoda od prodaje i −400 na analitički konto. Kupac plaća preostalih 100.

Analitički konto ponovno je na nuli, pa se isti dobropis ne može iskoristiti dvaput. Saldo kupca možete pogledati na kartici `Special Accounts` čak i ako zaboravi karticu.
:::

Kad analitički konto više nije potreban, na primjer kad je kredit otplaćen, uredite ga i označite `Inactive`. Nije ga moguće izbrisati dok se na njega pozivaju transakcije.

## Analitički konto ili nešto drugo?

| Trebate | Koristite |
|---|---|
| Jedan ili dva kredita | Dovoljan je običan konto obveza u kontnom planu |
| Mnogo salda iste vrste | Analitička konta |
| Saldo po vlasniku | [Kapitalni računi](/assets/capital-accounts/) |
| Saldo po kupcu za robu i usluge | [Kupci](/sales/customers/) |
| Predujam kupca za račun | Vlastiti konto kupca: pogledajte [Naplata](/sales/getting-paid/) |
