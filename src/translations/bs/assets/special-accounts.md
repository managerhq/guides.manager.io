---
title: "Posebni računi"
description: "Prilagodljivo mjesto za kredite, depozite, zadržane iznose i sve drugo za šta vam treba mnogo zasebnih salda."
sourceHash: "d98f10bb54f2"
---
Ponekad vam treba mnogo računa iste vrste, svaki sa svojim saldom, a da to nisu ni kupci, ni dobavljači, ni zaposlenici, ni bankovni računi. Kada biste za svaki otvarali zaseban konto u kontnom planu, bilans stanja bi vam postao nepregledan. Posebni računi rješavaju taj problem.

Posebni račun radi kao kupac ili dobavljač: ima vlastiti saldo, a svi posebni računi jedne vrste zbrajaju se u jednu stavku bilansa stanja.

## Za šta su dobri

| Namjena | Svaki posebni račun je | Kontrolni račun u grupi |
|---|---|---|
| Krediti koje ste uzeli | Jedan kredit | Obaveze |
| Pozajmice koje ste dali | Jedan zajmoprimac | Imovina |
| Depoziti koje držite kao osiguranje od kupaca ili zakupaca | Jedan kupac ili zakupac | Obaveze |
| Depoziti koje ste vi platili | Jedan zakupodavac ili dobavljač | Imovina |
| Zadržani iznosi po ugovorima | Jedan ugovor | Imovina ili obaveze |
| Novac koji u povjerenju držite za klijente | Jedan klijent | Obaveze |
| Konta pozajmica direktora ili dioničara | Jedna osoba | Obaveze ili imovina |
| Poklon-kartice i kredit kupaca u prodavnici | Jedna kartica ili jedan kupac | Obaveze |

Posebni računi su isključivo računi bilansa stanja. Ne mogu se koristiti za prihode ni rashode.

## Postavljanje

1. Uključite `Special Accounts` preko opcije `Customize`.
2. Odlučite gdje im je mjesto u bilansu stanja. Ako ništa ne promijenite, svi posebni računi zbrajaju se u jednu stavku pod nazivom `Special Accounts` u okviru imovine. Za obaveze, ili da razdvojite različite vrste, izradite vlastite kontrolne račune: `Settings` → `Control Accounts`, za posebne račune, `New Control Account`, s nazivom kao što je „Obaveze po kreditima“ i odgovarajućom grupom bilansa stanja. Pogledajte [Kontrolni računi](/accountants/control-accounts/).
3. Kliknite `New Special Account`.

| Polje | Šta unijeti |
|---|---|
| `Name` | Na primjer „Kredit za opremu, First Bank“ |
| `Code` | Nije obavezno |
| `Currency` | Ako se saldo vodi u stranoj valuti |
| `Tax Code` | Zadana šifra poreza za transakcije na tom računu, ako je ima |
| `Division` | Ako koristite divizije |
| `Control account` | Kontrolni račun u koji se zbraja |

## Korištenje

U redu bilo koje priznanice, isplate, fakture ili unosa u dnevnik izaberite kontrolni račun (na primjer „Obaveze po kreditima“), a zatim posebni račun.

::: example Kredit
1. Kontrolni račun „Obaveze po kreditima“ u okviru obaveza. U njemu posebni račun „Kredit za opremu, First Bank“.
2. Kredit stiže: priznanica na 30,000 na „Obaveze po kreditima“ → „Kredit za opremu, First Bank“.
3. Svakog mjeseca otplaćujete 900, od čega je 200 kamata: isplata s dva reda, 700 na posebni račun i 200 na konto „Rashodi kamata“.

Kartica `Special Accounts` prikazuje saldo koji još dugujete.
:::

::: example Depozit kupca kao osiguranje
1. Kontrolni račun „Primljeni depoziti kupaca“ u okviru obaveza. Po jedan posebni račun za svakog kupca.
2. Depozit primljen: priznanica na posebni račun.
3. Depozit vraćen: isplata na posebni račun.
:::

::: example Novac koji se drži u povjerenju
Upraviteljica nekretnina naplaćuje zakupninu za vlasnike zgrada o kojima se brine. Ona izrađuje kontrolni račun „Obaveze za povjerena sredstva“ u okviru obaveza i po jedan posebni račun za svaku nekretninu. Primljena zakupnina ide na posebni račun te nekretnine. Novac koji se proslijedi vlasniku ili potroši na nekretninu skida se s njega. Bilans stanja prikazuje jednu stavku bez obzira na to koliko nekretnina vodi, a kartica `Special Accounts` prikazuje koliko se drži za svaku od njih.
:::

::: example Kredit kupca u prodavnici
1. Kontrolni račun „Kredit kupaca u prodavnici“ u okviru obaveza. Po jedan posebni račun za svaku poklon-karticu ili svakog kupca.
2. Poklon-kartica se proda za 400: priznanica na posebni račun.
3. Kupac kupi nešto za 500 i iskoristi karticu: priznanica s dva reda, 500 na vaš konto prodaje i −400 na posebni račun. Kupac plaća preostalih 100.

Posebni račun je ponovo na nuli, pa se isti kredit ne može iskoristiti dva puta. Saldo kupca možete provjeriti na kartici `Special Accounts` čak i ako zaboravi karticu.
:::

Kada posebni račun više nije potreban, na primjer kada je kredit otplaćen, uredite ga i označite `Inactive`. Ne može se obrisati dok se transakcije pozivaju na njega.

## Posebni račun ili nešto drugo?

| Treba vam | Koristite |
|---|---|
| Jedan ili dva kredita | Dovoljan je običan konto obaveza u kontnom planu |
| Mnogo salda iste vrste | Posebne račune |
| Saldo po vlasniku | [Konta kapitala](/assets/capital-accounts/) |
| Saldo po kupcu za robu i usluge | [Kupce](/sales/customers/) |
| Avans kupca za fakturu | Vlastiti račun kupca: pogledajte [Naplata](/sales/getting-paid/) |
