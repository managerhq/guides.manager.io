---
title: "Kako funkcioniše rad s više valuta"
description: "Ideje na kojima počivaju strane valute u Manageru, uz fakturu u eurima s kojom možete eksperimentisati."
sourceHash: "e65e509fb28f"
---
Ako uvijek poslujete samo u jednoj valuti, preskočite ovaj odjeljak. Ako imate bankovni račun u drugoj valuti, ili kupce ili dobavljače koji fakturišu i plaćaju u drugoj valuti, čitajte dalje.

## Tri ideje

### 1. Jedna osnovna valuta

Vaše knjige vode se u jednoj valuti, vašoj **osnovnoj valuti**. Svaki izvještaj je u njoj. Svaki iznos u drugoj valuti preračunava se za knjige u osnovnu valutu.

### 2. Salda koja žive u stranoj valuti

Neke stvari imaju saldo koji je zaista u drugoj valuti: na bankovnom računu u eurima nalaze se euri, a kupac kojem fakturišete u eurima duguje vam eure. Manager jedno pored drugog čuva **iznos u stranoj valuti** i njegovu **vrijednost u osnovnoj valuti**.

U stranoj valuti mogu biti:

- bankovni i gotovinski računi
- kupci
- dobavljači
- zaposlenici
- posebni računi

Sve ostalo je uvijek u osnovnoj valuti: vaša konta prihoda i rashoda, zalihe, stalna sredstva, konta kapitala i ostala konta bilansa stanja.

### 3. Kursevi se mijenjaju, pa se mijenjaju i vrijednosti

Euro koji vam neko duguje svakog dana vrijedi drugačiji broj dolara. Zato:

- Kada se transakcija dogodi, preračunava se po **kursu tog dana** i njena vrijednost u osnovnoj valuti je utvrđena.
- Kada gledate izvještaj, svaki saldo u stranoj valuti koji je još otvoren prikazuje se po **posljednjem kursu na datum izvještaja ili prije njega**.
- Razlika je **dobitak ili gubitak od kursnih razlika**.

Manager tu revalorizaciju radi sam, svaki put kada se izvještaj otvori. Vi je nikada ne knjižite.

## Isprobajte

Vaše knjige su u američkim dolarima. Kupcu fakturišete 1,000 eura. Primjer počinje s dva kursa: na dan kada fakturišete i na dan kada vam je plaćeno. Pomjerajte ih.

Zatim pomoću dugmeta „+ Dodaj“ na vrhu primjera dodajte izvještaj na kraju mjeseca između ta dva datuma, a nakon toga fakturu koja ostaje neplaćena.

<div data-widget="currency"></div>

Šta možete isprobati:

- Izjednačite kurseve. Nema ni dobitka ni gubitka.
- Povećajte kurs na dan plaćanja. Euri se pretvaraju u više dolara nego što ste evidentirali kao prodaju: dobitak.
- Kada je dodan izvještaj na kraju mjeseca, povećajte kurs na kraju januara. Dug vrijedi više dolara: dobitak se pojavljuje u januaru, iako ništa nije plaćeno. To je **nerealizirani** dobitak.
- Ponovo promijenite kurs na dan plaćanja. Kada kupac plati, dobitak je određen onim što je stvarno stiglo. To je **realizirani** dobitak.
- Kada je dodana neplaćena faktura, isključite `The customer pays in February`. Dug ostaje otvoren i nastavlja se revalorizirati.

## Isti primjer u brojkama

| Datum | Događaj | Kurs (1 EUR =) | U knjigama |
|---|---|--:|---|
| 10. jan. | Faktura na 1,000 EUR | 1.10 USD | Potraživanje i prodaja od 1,100 USD |
| 31. jan. | Kraj mjeseca | 1.12 USD | Potraživanje iskazano u iznosu od 1,120 USD. Dobitak u januaru: 20 |
| 15. feb. | Kupac plaća; vaša banka to pretvara u 1,150 USD | 1.15 USD | Banka veća za 1,150 USD. Potraživanje zatvoreno. Dobitak u februaru: 30 |

Ukupan dobitak: 50, a to je 1,150 primljenih umanjeno za 1,100 evidentiranih kao prodaja.

## Ko određuje valutu dokumenta

Na većini dokumenata ne birate valutu. Ona proizlazi iz toga za koga ili za šta je dokument.

| Dokument | Njegova valuta je valuta |
|---|---|
| Prodajna ponuda, prodajna narudžba, prodajna faktura; knjižno odobrenje | Kupca |
| Ponuda za kupovinu, narudžbenica, račun nabavke; knjižno terećenje | Dobavljača |
| Priznanica, isplata | Bankovnog ili gotovinskog računa |
| Platna lista | Zaposlenika |
| Unos u dnevnik, zahtjev za nadoknadu troškova | Birate je na obrascu |

Dakle, da biste nekome fakturisali u eurima, napravite ga kupcem u eurima.

## Kuda idu dobici i gubici

Na jedan konto u bilansu uspjeha: `Foreign exchange gains (losses)`. Manager ga dodaje kada izradite svoju prvu stranu valutu.

## Šta vi trebate uraditi

1. Postavite osnovnu valutu i dodajte strane valute. Pogledajte [Podešavanje valuta](/currencies/setup/).
2. Redovno unosite kurseve: najmanje na kraju svakog mjeseca i na kraju godine.
3. Bankovnim računima, kupcima i dobavljačima odredite njihovu valutu.
4. Transakcije unosite kao i obično. Pogledajte [Transakcije u stranoj valuti](/currencies/transactions/).

Kako razumjeti iznose dobitaka i gubitaka objašnjeno je u vodiču [Kursni dobici i gubici](/currencies/gains-and-losses/).
