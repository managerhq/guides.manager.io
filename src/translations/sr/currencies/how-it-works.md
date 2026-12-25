---
title: "Kako funkcioniše rad sa više valuta"
description: "Ideje na kojima počivaju strane valute u Manageru, uz fakturu u evrima sa kojom možete da eksperimentišete."
sourceHash: "e65e509fb28f"
---
Ako poslujete isključivo u jednoj valuti, preskočite ovaj odeljak. Ako imate bankarski račun u drugoj valuti, ili kupce ili dobavljače koji fakturišu i plaćaju u drugoj valuti, čitajte dalje.

## Tri ideje

### 1. Jedna osnovna valuta

Vaše knjige se vode u jednoj valuti, vašoj **osnovnoj valuti**. Svaki izveštaj je u njoj. Svaki iznos u drugoj valuti preračunava se za potrebe knjiga u osnovnu valutu.

### 2. Salda koja žive u stranoj valuti

Neke stvari imaju saldo koji je zaista u drugoj valuti: na bankarskom računu u evrima nalaze se evri, a kupac kome fakturišete u evrima duguje vam evre. Manager čuva **iznos u stranoj valuti** i njegovu **vrednost u osnovnoj valuti** jedno pored drugog.

U stranoj valuti mogu biti:

- bankarski i gotovinski računi
- kupci
- dobavljači
- zaposleni
- posebni računi

Sve ostalo je uvek u osnovnoj valuti: vaša konta prihoda i troškova, zalihe, stalna imovina, računi kapitala i ostala konta bilansa stanja.

### 3. Devizni kursevi se menjaju, pa se menjaju i vrednosti

Evro koji vam neko duguje svakog dana vredi drugačiji broj dolara. Zato:

- Kada se transakcija dogodi, preračunava se po **kursu tog dana** i njena vrednost u osnovnoj valuti je utvrđena.
- Kada gledate izveštaj, svaki saldo u stranoj valuti koji je još otvoren prikazuje se po **poslednjem kursu na datum izveštaja ili pre njega**.
- Razlika je **kursni dobitak ili gubitak**.

Manager to ponovno vrednovanje radi sam, svaki put kada se otvori izveštaj. Vi ga nikada ne knjižite.

## Isprobajte

Vaše knjige su u američkim dolarima. Kupcu fakturišete 1,000 evra. Primer počinje sa dva devizna kursa: na dan fakturisanja i na dan kada vam je plaćeno. Pomerajte ih.

Zatim pomoću dugmeta „+ Dodaj“ na vrhu primera dodajte izveštaj na kraju meseca između ta dva datuma, a posle toga i fakturu koja ostaje neplaćena.

<div data-widget="currency"></div>

Šta da isprobate:

- Izjednačite kurseve. Nema ni dobitka ni gubitka.
- Povećajte kurs na dan plaćanja. Evri se pretvaraju u više dolara nego što ste evidentirali kao prodaju: dobitak.
- Kada dodate izveštaj na kraju meseca, povećajte kurs na kraju januara. Dug vredi više dolara: u januaru se pojavljuje dobitak, iako ništa nije plaćeno. To je **neostvareni** dobitak.
- Ponovo promenite kurs na dan plaćanja. Kada kupac plati, dobitak je utvrđen onim što je zaista stiglo. To je **ostvareni** dobitak.
- Kada dodate neplaćenu fakturu, isključite polje `The customer pays in February`. Dug ostaje otvoren i nastavlja da se ponovo vrednuje.

## Isti primer u brojkama

| Datum | Događaj | Kurs (1 EUR =) | U knjigama |
|---|---|--:|---|
| 10. jan. | Faktura na 1,000 EUR | 1.10 USD | Potraživanje i prodaja od 1,100 USD |
| 31. jan. | Kraj meseca | 1.12 USD | Potraživanje prikazano u iznosu od 1,120 USD. Dobitak u januaru: 20 |
| 15. feb. | Kupac plaća; vaša banka to pretvara u 1,150 USD | 1.15 USD | Banka je veća za 1,150 USD. Potraživanje je zatvoreno. Dobitak u februaru: 30 |

Ukupan dobitak: 50, što je 1,150 primljeno umanjeno za 1,100 evidentirano kao prodaja.

## Ko određuje valutu dokumenta

Na većini dokumenata ne birate valutu. Ona proizlazi iz toga za koga ili za šta je dokument.

| Dokument | Njegova valuta je valuta |
|---|---|
| Ponuda kupcu, porudžbina kupca, izlazna faktura; knjižno odobrenje | Kupca |
| Ponuda dobavljača, narudžbenica, ulazna faktura; knjižno zaduženje | Dobavljača |
| Uplata, isplata | Bankarskog ili gotovinskog računa |
| Platna lista | Zaposlenog |
| Nalog za knjiženje, potraživanje troškova | Birate je na obrascu |

Dakle, da biste nekome fakturisali u evrima, vodite ga kao kupca u evrima.

## Gde odlaze dobici i gubici

Na jedan konto u bilansu uspeha: `Foreign exchange gains (losses)`. Manager ga dodaje kada napravite prvu stranu valutu.

## Šta treba da uradite

1. Postavite osnovnu valutu i dodajte strane valute. Pogledajte [Podešavanje valuta](/currencies/setup/).
2. Redovno unosite devizne kurseve: najmanje na kraju svakog meseca i na kraju godine.
3. Bankarskim računima, kupcima i dobavljačima dodelite njihovu valutu.
4. Unosite transakcije kao i obično. Pogledajte [Transakcije u stranoj valuti](/currencies/transactions/).

Kako da razumete iznose dobitaka i gubitaka objašnjeno je u vodiču [Kursni dobici i gubici](/currencies/gains-and-losses/).
