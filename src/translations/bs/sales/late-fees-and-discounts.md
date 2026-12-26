---
title: "Naknade za kašnjenje i popusti za rano plaćanje"
description: "Naplatite naknadu kupcima koji plaćaju sa zakašnjenjem i nagradite one koji plate ranije."
sourceHash: "6f0ed76f5a3a"
---
## Naknade za kašnjenje pri plaćanju

Naknada za kašnjenje pri plaćanju je dodatni iznos koji se zaračunava na dospjelu, a neplaćenu fakturu. U Manageru je to mali zaseban dokument koji povećava iznos koji kupac duguje po toj fakturi.

### Postavljanje

1. Karticu `Late Payment Fees` uključite pomoću opcije `Customize`.
2. Na svakoj fakturi na koju se naknade trebaju obračunavati označite `Late payment fees` i unesite mjesečni procenat. Da to bude uključeno na svakoj novoj fakturi, postavite ga u `Form Defaults` za prodajne fakture.

### Zaračunavanje naknada

Manager ne dodaje naknade bez vašeg znanja. On izračuna koje su dospjele i pita vas.

1. Otvorite karticu `Late Payment Fees`. Ako ima dospjelih naknada, Manager prikazuje obavijest s brojem naknada na čekanju.
2. Otvorite listu naknada na čekanju. Svaki red je jedna dospjela, a neplaćena faktura s naknadom koju je Manager izračunao.
3. Označite one koje želite zaračunati i kliknite na `New Late Payment Fee`.

Kako se naknada izračunava:

- Prva naknada dospijeva dan nakon datuma dospijeća fakture.
- Svaka naredna naknada dospijeva mjesec dana nakon prethodne.
- Iznos je preostali dug po fakturi u tom trenutku pomnožen mjesečnim procentom.

::: example Naknade se obračunavaju složeno
Faktura na 100.00 predviđa 1.5% mjesečno. Dan nakon dospijeća Manager predlaže naknadu od 1.50, pa preostali dug postaje 101.50. Mjesec dana kasnije faktura je i dalje neplaćena, pa je sljedeća naknada 1.5% od 101.50, što iznosi 1.52. Svaka naknada obračunava se na dugovani iznos zajedno s ranijim naknadama.
:::

Pojedinosti koje vrijedi znati:

- **Po jedna naknada po fakturi odjednom.** Ako faktura kasni nekoliko mjeseci, lista naknada na čekanju prikazuje samo njenu sljedeću naknadu. Kreirajte je i lista će prikazati narednu. Ponavljajte dok ništa ne ostane na čekanju. To je potrebno jer svaka naknada zavisi od prethodne.
- **Kratki mjeseci.** „Mjesec dana kasnije“ drži se kalendara. Nakon naknade s datumom 31. oktobar slijedi 30. novembar, zatim 30. decembar.
- **Rok teče od posljednje naknade na fakturi**, uključujući i onu koju ste unijeli ručno. Ručno unesena naknada s današnjim datumom pomjera sljedeću automatsku na mjesec dana od danas.
- **Na plaćenu fakturu ništa se više ne obračunava.** Naknade prestaju kada preostali dug padne na nulu.
- Faktura označena kao `Closed invoice` više ne stvara naknade.

::: tip Nagodba na manji iznos
Ako dogovorite manju naknadu da biste naplatili staru fakturu, izbrišite već zaračunate naknade u kartici `Late Payment Fees`, ručno unesite dogovoreni iznos kao jednu naknadu i na fakturi uklonite oznaku s `Late payment fees`, tako da se nove više ne predlažu.
:::

Naknadu možete unijeti i ručno: `New Late Payment Fee`, zatim `Date`, `Customer`, `Sales Invoice` i `Amount`.

### Šta se knjiži

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja (kupac, po toj fakturi) | 15.00 | |
| Naknade za kašnjenje pri plaćanju (prihod) | | 15.00 |

Preostali dug po fakturi povećava se za iznos naknade. Konto prihoda `Late payment fees` Manager sam dodaje u vaš kontni plan. Možete ga preimenovati ili premjestiti u drugu grupu u `Settings` → `Chart of Accounts`.

## Popusti za rano plaćanje

Popust za rano plaćanje je ponuda: platite u roku od određenog broja dana i platit ćete manje.

### Nuđenje popusta

Na fakturi označite `Early payment discount`. Unesite popust kao procenat ili kao iznos, a broj dana u polje `If paid within`.

Ponuda se ispisuje na fakturi. U vašim knjigama se još ništa ne mijenja, jer ne znate hoće li je kupac iskoristiti.

Dani se računaju od datuma izdavanja fakture. Procenat se računa od ukupnog iznosa fakture, s porezom.

To nije isto što i kolona `Discount` u redovima. Popust u redu snižava cijenu svima i odmah. Popust za rano plaćanje je uslovan i odnosi se na cijelu fakturu.

### Kada kupac iskoristi popust

Kupac na vrijeme plati umanjeni iznos. Evidentirajte priznanicu na iznos koji ste stvarno primili.

Na fakturi sada ostaje mali neplaćeni iznos: popust. Manager primijeti da je faktura plaćena u roku za popust i navodi je kao popust na čekanju u kartici `Credit Notes`. Otvorite listu popusta na čekanju, označite fakturu i kliknite na `New Credit Note`. Knjižno odobrenje zatvara preostali dug i umanjuje vaš prihod za iznos popusta.

Da bi ostvario pravo na popust, kupac do roka mora platiti sve osim popusta. Manja djelimična uplata ne donosi popust.

::: example
Faktura na 300.00 plus 10% poreza iznosi ukupno 330.00 i nudi 5% ako se plati u roku od 10 dana. Popust iznosi 16.50.

Kupac 8. dana plati 313.50. Evidentirate priznanicu na 313.50 po toj fakturi, pa ostaje dug od 16.50. Manager navodi fakturu kao popust na čekanju. `New Credit Note` kreira sljedeće:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Prodaja | 15.00 | |
| Obaveza za porez | 1.50 | |
| Potraživanja (kupac, po toj fakturi) | | 16.50 |

Faktura sada ima status `Paid in full`.
:::

Knjižno odobrenje nosi datum dana kada ga kreirate. Koristi ista konta i iste šifre poreza kao redovi fakture i popust raspoređuje na njih srazmjerno, pa se smanjuju i prihod i porez.

::: warning Porez na popust
U većini zemalja popust za rano plaćanje umanjuje poreznu osnovicu, a upravo to radi knjižno odobrenje. U nekima porez ostaje obavezan na punu cijenu. Ako se to odnosi na vas, uredite knjižno odobrenje i uklonite šifru poreza iz njegovih redova, tako da cijeli popust ide na teret prihoda. Pitajte svog računovođu koje pravilo važi za vas.
:::

### Kada kupac plati sa zakašnjenjem

Tada duguje puni iznos. Ako je ipak platio umanjeni iznos, faktura ostaje djelimično neplaćena. Zatražite razliku ili za nju ručno izdajte knjižno odobrenje.
