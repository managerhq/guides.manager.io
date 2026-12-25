---
title: "Kako funkcionira rad s više valuta"
description: "Zamisli na kojima počivaju strane valute u Manageru, uz račun u eurima s kojim možete eksperimentirati."
sourceHash: "e65e509fb28f"
---
Ako poslujete isključivo u jednoj valuti, preskočite ovaj odjeljak. Ako imate bankovni račun u drugoj valuti ili kupce ili dobavljače koji u drugoj valuti izdaju račune i plaćaju, čitajte dalje.

## Tri zamisli

### 1. Jedna domaća valuta

Vaše se knjige vode u jednoj valuti, vašoj **domaćoj valuti**. Svaki je izvještaj u njoj. Svaki iznos u drugoj valuti za potrebe knjiga preračunava se u domaću valutu.

### 2. Salda koja žive u stranoj valuti

Neke stvari imaju saldo koji je doista u drugoj valuti: na bankovnom računu u eurima nalaze se euri, a kupac kojem račune izdajete u eurima duguje vam eure. Manager usporedno vodi **iznos u stranoj valuti** i njegovu **vrijednost u domaćoj valuti**.

U stranoj valuti mogu biti:

- bankovni i gotovinski računi
- kupci
- dobavljači
- zaposlenici
- analitička konta

Sve ostalo uvijek je u domaćoj valuti: vaša konta prihoda i troškova, zalihe, osnovna sredstva, kapitalni računi i ostala bilančna konta.

### 3. Tečajevi se mijenjaju, pa se mijenjaju i vrijednosti

Euro koji vam netko duguje svaki dan vrijedi drukčiji broj dolara. Zato:

- Kada transakcija nastane, preračunava se po **tečaju tog dana** i njezina je vrijednost u domaćoj valuti time utvrđena.
- Kada gledate izvještaj, svaki još otvoreni saldo u stranoj valuti prikazuje se po **posljednjem tečaju na datum izvještaja ili prije njega**.
- Razlika je **tečajna razlika: dobitak ili gubitak**.

Manager tu revalorizaciju provodi sam, svaki put kada se otvori izvještaj. Vi je nikada ne knjižite.

## Isprobajte

Vaše se knjige vode u američkim dolarima. Kupcu izdajete račun na 1,000 eura. Primjer počinje s dva tečaja: na dan izdavanja računa i na dan naplate. Pomičite ih.

Zatim pomoću gumba „+ Dodaj” na vrhu primjera dodajte izvještaj na kraju mjeseca između ta dva datuma, a nakon toga račun koji ostaje neplaćen.

<div data-widget="currency"></div>

Što možete isprobati:

- Izjednačite tečajeve. Nema ni dobitka ni gubitka.
- Povisite tečaj na dan plaćanja. Euri se pretvaraju u više dolara nego što ste evidentirali kao prodaju: dobitak.
- Uz dodani izvještaj na kraju mjeseca povisite tečaj na kraju siječnja. Dug vrijedi više dolara: dobitak se pojavljuje u siječnju iako ništa nije plaćeno. To je **neostvareni** dobitak.
- Ponovno promijenite tečaj na dan plaćanja. Kada kupac plati, dobitak je određen onim što je stvarno stiglo. To je **ostvareni** dobitak.
- Uz dodani neplaćeni račun isključite opciju `The customer pays in February`. Dug ostaje otvoren i dalje se revalorizira.

## Isti primjer u brojkama

| Datum | Događaj | Tečaj (1 EUR =) | U knjigama |
|---|---|--:|---|
| 10. sij. | Račun na 1,000 EUR | 1.10 USD | Potraživanje i prodaja od 1,100 USD |
| 31. sij. | Kraj mjeseca | 1.12 USD | Potraživanje prikazano u iznosu od 1,120 USD. Dobitak u siječnju: 20 |
| 15. velj. | Kupac plaća; vaša banka preračunava u 1,150 USD | 1.15 USD | Banka veća za 1,150 USD. Potraživanje zatvoreno. Dobitak u veljači: 30 |

Ukupni dobitak: 50, a to je 1,150 primljenih umanjeno za 1,100 evidentiranih kao prodaja.

## Tko određuje valutu dokumenta

Na većini dokumenata ne birate valutu. Ona proizlazi iz toga za koga je ili za što je dokument.

| Dokument | Njegova je valuta valuta |
|---|---|
| Ponuda, narudžba kupca, izlazni račun; odobrenje | Kupca |
| Ponuda za kupnju, narudžba dobavljaču, ulazni račun; knjižna nota dobavljaču | Dobavljača |
| Uplatnica, isplatnica | Bankovnog ili gotovinskog računa |
| Obračunska lista | Zaposlenika |
| Temeljnica, potraživanje za troškove | Birate je na obrascu |

Dakle, da biste nekome izdali račun u eurima, postavite ga kao kupca u eurima.

## Kamo idu dobici i gubici

Na jedan konto u računu dobiti i gubitka: `Foreign exchange gains (losses)`. Manager ga dodaje kada izradite svoju prvu stranu valutu.

## Što trebate učiniti

1. Postavite domaću valutu i dodajte strane valute. Pogledajte [Postavljanje valuta](/currencies/setup/).
2. Redovito unosite tečajeve: barem na kraju svakog mjeseca i na kraju godine.
3. Bankovnim računima, kupcima i dobavljačima odredite njihovu valutu.
4. Transakcije unosite kao i inače. Pogledajte [Transakcije u stranoj valuti](/currencies/transactions/).

Kako razumjeti iznose dobitaka i gubitaka objašnjeno je u vodiču [Tečajni dobici i gubici](/currencies/gains-and-losses/).
