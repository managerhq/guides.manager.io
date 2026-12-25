---
title: "Naknade za kašnjenje i popusti za rano plaćanje"
description: "Naplatite naknadu kupcima koji plaćaju sa zakašnjenjem i nagradite one koji plaćaju ranije."
sourceHash: "6f0ed76f5a3a"
---
## Naknade za kašnjenje uplata

Naknada za kašnjenje uplate je dodatni iznos koji se zaračunava na dospelu, neplaćenu fakturu. U Manageru je to mali zaseban dokument koji uvećava dug kupca po toj fakturi.

### Podešavanje

1. Uključite tab `Late Payment Fees` pomoću opcije `Customize`.
2. Na svakoj fakturi na koju treba da se obračunavaju naknade označite `Late payment fees` i unesite mesečni procenat. Da bi opcija bila uključena na svakoj novoj fakturi, postavite je u delu `Form Defaults` za izlazne fakture.

### Zaračunavanje naknada

Manager ne dodaje naknade prećutno. On izračunava koje su dospele i pita vas.

1. Otvorite tab `Late Payment Fees`. Ako ima dospelih naknada, Manager prikazuje obaveštenje sa brojem onih koje čekaju.
2. Otvorite spisak naknada na čekanju. Svaki red je jedna dospela faktura sa naknadom koju je Manager izračunao.
3. Označite one koje želite da zaračunate i kliknite na `New Late Payment Fee`.

Kako se naknada izračunava:

- Prva naknada dospeva dan posle roka plaćanja fakture.
- Svaka sledeća naknada dospeva mesec dana posle prethodne.
- Iznos je preostali dug po fakturi u tom trenutku pomnožen mesečnim procentom.

::: example Naknade se obračunavaju složeno
Faktura na 100.00 predviđa naknadu od 1.5% mesečno. Dan posle dospeća Manager predlaže naknadu od 1.50 i preostali dug postaje 101.50. Mesec dana kasnije faktura je i dalje neplaćena, pa je sledeća naknada 1.5% od 101.50, to jest 1.52. Svaka naknada se računa na dugovani iznos zajedno sa ranijim naknadama.
:::

Pojedinosti koje vredi znati:

- **Jedna po jedna naknada po fakturi.** Ako faktura kasni nekoliko meseci, spisak na čekanju prikazuje samo njenu sledeću naknadu. Kreirajte je i spisak će prikazati narednu. Ponavljajte dok ništa ne ostane na čekanju. To je neophodno jer svaka naknada zavisi od prethodne.
- **Kratki meseci.** „Mesec dana kasnije“ drži se kalendara. Posle naknade sa datumom 31. oktobar sledi 30. novembar, a zatim 30. decembar.
- **Rok se računa od poslednje naknade na fakturi**, uključujući i onu koju ste uneli ručno. Ručno uneta naknada sa današnjim datumom pomera sledeću automatsku na mesec dana od danas.
- **Na plaćenu fakturu se ništa više ne obračunava.** Naknade prestaju kada preostali dug padne na nulu.
- Faktura označena kao `Closed invoice` više ne stvara naknade.

::: tip Poravnanje na manji iznos
Ako dogovorite manju naknadu da biste naplatili staru fakturu, izbrišite već zaračunate naknade na tabu `Late Payment Fees`, unesite dogovoreni iznos ručno kao jednu naknadu i uklonite oznaku `Late payment fees` na fakturi da se nove ne bi predlagale.
:::

Naknadu možete uneti i ručno: `New Late Payment Fee`, zatim `Date`, `Customer`, `Sales Invoice` i `Amount`.

### Šta se knjiži

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Potraživanja (kupac, po toj fakturi) | 15.00 | |
| Naknade za kasne uplate (prihod) | | 15.00 |

Preostali dug po fakturi raste za iznos naknade. Konto prihoda `Late payment fees` Manager sam dodaje u vaš kontni okvir. Možete ga preimenovati ili premestiti u drugu grupu u delu `Settings` → `Chart of Accounts`.

## Popusti za rano plaćanje

Popust za rano plaćanje je ponuda: platite u roku od određenog broja dana i platićete manje.

### Kako ga ponuditi

Na fakturi označite `Early payment discount`. Unesite popust kao procenat ili kao iznos, a broj dana u polje `If paid within`.

Ponuda se štampa na fakturi. U vašim kontima se još ništa ne menja, jer ne znate da li će je kupac iskoristiti.

Dani se broje od datuma izdavanja fakture. Procenat se računa na ukupan iznos fakture, sa porezom.

To nije isto što i kolona `Discount` u redovima. Popust u redu snižava cenu svima, i to odmah. Popust za rano plaćanje je uslovan i odnosi se na celu fakturu.

### Kada ga kupac iskoristi

Kupac na vreme plaća umanjeni iznos. Evidentirajte uplatu na iznos koji ste zaista primili.

Na fakturi sada ostaje mali dug: popust. Manager primećuje da je faktura plaćena u roku za popust i navodi je kao popust na čekanju na tabu `Credit Notes`. Otvorite spisak na čekanju, označite fakturu i kliknite na `New Credit Note`. Knjižno odobrenje zatvara preostali dug i smanjuje vaš prihod za iznos popusta.

Da bi stekao pravo na popust, kupac mora do roka da plati sve osim popusta. Manja delimična uplata ne donosi popust.

::: example
Faktura na 300.00 plus 10% poreza ukupno iznosi 330.00 i nudi 5% ako se plati u roku od 10 dana. Popust je 16.50.

Kupac plaća 313.50 osmog dana. Vi po fakturi evidentirate uplatu od 313.50, posle čega ostaje dug od 16.50. Manager navodi fakturu kao popust na čekanju. `New Credit Note` kreira sledeće:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Prodaja - učinaka | 15.00 | |
| Porez za plaćanje | 1.50 | |
| Računi Potraživanja (kupac, po toj fakturi) | | 16.50 |

Faktura sada ima status `Paid in full`.
:::

Knjižno odobrenje nosi datum dana kada ga kreirate. Koristi ista konta i iste poreske šifre kao redovi fakture i srazmerno raspoređuje popust na njih, pa se smanjuju i prihod i porez.

::: warning Porez na popust
U većini zemalja popust za rano plaćanje smanjuje poresku osnovicu, a upravo to radi knjižno odobrenje. U nekima porez ostaje da se plati na punu cenu. Ako to važi za vas, izmenite knjižno odobrenje i uklonite poresku šifru iz njegovih redova, tako da ceo popust ide na teret prihoda. Pitajte svog računovođu koje pravilo važi.
:::

### Kada kupac plati sa zakašnjenjem

Duguje pun iznos. Ako je ipak platio umanjeni iznos, faktura ostaje delimično neplaćena. Tražite naplatu razlike ili za nju ručno izdajte knjižno odobrenje.
