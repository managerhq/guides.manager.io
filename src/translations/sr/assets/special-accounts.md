---
title: "Posebni računi"
description: "Prilagodljivo mesto za kredite, depozite, zadržane iznose i sve drugo za šta vam treba mnogo odvojenih salda."
sourceHash: "d98f10bb54f2"
---
Ponekad vam treba mnogo računa iste vrste, svaki sa svojim saldom, a koji nisu ni kupci, ni dobavljači, ni zaposleni, ni računi u banci. Kada biste za svaki otvarali poseban konto u kontnom okviru, bilans stanja bi postao nepregledan. Posebni računi to rešavaju.

Posebni račun radi kao kupac ili dobavljač: ima svoj saldo, a svi posebni računi jedne vrste sabiraju se u jednu poziciju bilansa stanja.

## Čemu služe

| Namena | Svaki posebni račun je | Kontrolni račun u okviru |
|---|---|---|
| Krediti koje ste uzeli | Jedan kredit | Obaveze |
| Zajmovi koje ste dali | Jedan zajmoprimac | Imovina |
| Depoziti koje držite kao obezbeđenje od kupaca ili zakupaca | Jedan kupac ili zakupac | Obaveze |
| Depoziti koje ste vi platili | Jedan zakupodavac ili dobavljač | Imovina |
| Zadržani iznosi po ugovorima | Jedan ugovor | Imovina ili obaveze |
| Novac klijenata koji vam je poveren na čuvanje | Jedan klijent | Obaveze |
| Računi zajmova direktora ili akcionara | Jedna osoba | Obaveze ili imovina |
| Poklon-kartice i kredit u prodavnici | Jedna kartica ili kupac | Obaveze |

Posebni računi su isključivo konta bilansa stanja. Ne mogu se koristiti za prihode ni za troškove.

## Podešavanje

1. Uključite `Special Accounts` pomoću opcije `Customize`.
2. Odlučite gde im je mesto u bilansu stanja. Ako ništa ne menjate, svi posebni računi sabiraju se u jednu poziciju pod nazivom `Special Accounts` u okviru imovine. Za obaveze, ili da biste razdvojili različite vrste, kreirajte prilagođene kontrolne račune: `Settings` → `Control Accounts`, za posebne račune, `New Control Account`, sa nazivom kao što je „Obaveze po kreditima“ i odgovarajućom grupom bilansa stanja. Pogledajte [Kontrolni računi](/accountants/control-accounts/).
3. Kliknite na `New Special Account`.

| Polje | Šta se unosi |
|---|---|
| `Name` | Na primer „Kredit za opremu, First Bank“ |
| `Code` | Nije obavezno |
| `Currency` | Ako se saldo vodi u stranoj valuti |
| `Tax Code` | Podrazumevana poreska šifra za transakcije na računu, ako postoji |
| `Division` | Ako koristite ogranke |
| `Control account` | Kontrolni račun u koji se sabira |

## Korišćenje

U stavci bilo koje uplate, isplate, fakture ili naloga za knjiženje izaberite kontrolni račun (na primer „Obaveze po kreditima“), a zatim posebni račun.

::: example Kredit
1. Kontrolni račun „Obaveze po kreditima“ u okviru obaveza. U njemu posebni račun „Kredit za opremu, First Bank“.
2. Kredit stiže: uplata od 30,000 na „Obaveze po kreditima“ → „Kredit za opremu, First Bank“.
3. Svakog meseca otplaćujete 900, od čega je 200 kamata: isplata sa dve stavke, 700 na posebni račun i 200 na konto „Troškovi kamata“.

Tab `Special Accounts` prikazuje saldo koji još dugujete.
:::

::: example Depozit kupca kao obezbeđenje
1. Kontrolni račun „Primljeni depoziti kupaca“ u okviru obaveza. Po jedan posebni račun za svakog kupca.
2. Depozit primljen: uplata na posebni račun.
3. Depozit vraćen: isplata sa posebnog računa.
:::

::: example Novac poveren na čuvanje
Upravnica nekretnina naplaćuje zakupninu za vlasnike zgrada o kojima brine. Ona kreira kontrolni račun „Obaveze za poverena sredstva“ u okviru obaveza i po jedan posebni račun za svaku nekretninu. Primljena zakupnina ide na posebni račun te nekretnine. Novac prosleđen vlasniku ili potrošen na nekretninu skida se sa njega. Bilans stanja prikazuje jednu poziciju bez obzira na to koliko nekretnina ona vodi, a tab `Special Accounts` prikazuje koliko se drži za svaku.
:::

::: example Kredit u prodavnici
1. Kontrolni račun „Kredit u prodavnici“ u okviru obaveza. Po jedan posebni račun za svaku poklon-karticu ili kupca.
2. Poklon-kartica se proda za 400: uplata na posebni račun.
3. Kupac kupi nešto za 500 i iskoristi karticu: uplata sa dve stavke, 500 na vaš konto prodaje i −400 na posebni račun. Kupac plaća preostalih 100.

Posebni račun je ponovo na nuli, pa se isti kredit ne može iskoristiti dva puta. Saldo kupca možete pogledati na tabu `Special Accounts` čak i ako zaboravi karticu.
:::

Kada posebni račun više nije potreban, na primer kada je kredit otplaćen, izmenite ga i označite `Inactive`. Ne može se obrisati dok se transakcije pozivaju na njega.

## Posebni račun ili nešto drugo?

| Treba vam | Koristite |
|---|---|
| Jedan ili dva kredita | Dovoljan je običan konto obaveza u kontnom okviru |
| Mnogo salda iste vrste | Posebne račune |
| Saldo po vlasniku | [Račune kapitala](/assets/capital-accounts/) |
| Saldo po kupcu za robu i usluge | [Kupce](/sales/customers/) |
| Avans kupca za fakturu | Račun samog kupca: pogledajte [Naplata](/sales/getting-paid/) |
