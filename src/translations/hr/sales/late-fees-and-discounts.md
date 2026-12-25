---
title: "Naknade za zakašnjelo plaćanje i popusti za rano plaćanje"
description: "Zaračunajte naknadu kupcima koji kasne s plaćanjem i nagradite one koji plate ranije."
sourceHash: "6f0ed76f5a3a"
---
## Naknade za zakašnjelo plaćanje

Naknada za zakašnjelo plaćanje dodatni je iznos koji se zaračunava na dospjeli račun. U Manageru je to zaseban mali dokument koji povećava ono što kupac duguje po tom računu.

### Postavljanje

1. Uključite karticu `Late Payment Fees` klikom na `Customize`.
2. Na svakom računu na koji se naknade trebaju obračunavati označite `Late payment fees` i unesite mjesečni postotak. Da bi to vrijedilo za svaki novi račun, postavite to u `Form Defaults` za izlazne račune.

### Zaračunavanje naknada

Manager naknade ne dodaje potiho. Izračuna koje su dospjele i pita vas.

1. Otvorite karticu `Late Payment Fees`. Ako ima dospjelih naknada, Manager prikazuje obavijest s brojem naknada na čekanju.
2. Otvorite popis naknada na čekanju. Svaki je redak dospjeli račun s naknadom koju je Manager izračunao.
3. Označite one koje želite zaračunati i kliknite `New Late Payment Fee`.

Kako se naknada izračunava:

- Prva naknada dospijeva dan nakon datuma dospijeća računa.
- Svaka sljedeća naknada dospijeva mjesec dana nakon prethodne.
- Iznos je preostali dug po računu u tom trenutku pomnožen s mjesečnim postotkom.

::: example Naknade se obračunavaju složeno
Račun na 100.00 nosi naknadu od 1.5% mjesečno. Dan nakon dospijeća Manager predlaže naknadu od 1.50 i preostali dug postaje 101.50. Mjesec dana kasnije račun je i dalje neplaćen, pa je sljedeća naknada 1.5% od 101.50, što iznosi 1.52. Svaka se naknada računa na dugovani iznos zajedno s ranijim naknadama.
:::

Pojedinosti koje vrijedi znati:

- **Jedna naknada po računu odjednom.** Ako račun kasni nekoliko mjeseci, popis na čekanju prikazuje samo njegovu sljedeću naknadu. Izradite je i popis će prikazati iduću. Ponavljajte dok više ništa nije na čekanju. To je potrebno jer svaka naknada ovisi o prethodnoj.
- **Kraći mjeseci.** „Mjesec dana kasnije” drži se kalendara. Nakon naknade s datumom 31. listopada slijedi 30. studenoga, zatim 30. prosinca.
- **Rok se računa od posljednje naknade na računu**, uključujući i onu koju ste unijeli ručno. Ručno unesena naknada s današnjim datumom pomiče sljedeću automatsku na mjesec dana od danas.
- **Na plaćeni račun više se ništa ne obračunava.** Naknade prestaju kada preostali dug padne na nulu.
- Račun označen kao `Closed invoice` više ne stvara naknade.

::: tip Nagodba na manji iznos
Ako dogovorite manju naknadu kako bi stari račun bio plaćen, izbrišite već zaračunate naknade na kartici `Late Payment Fees`, ručno unesite dogovoreni iznos kao jednu naknadu i na računu poništite oznaku `Late payment fees` kako se ne bi predlagale nove.
:::

Naknadu možete unijeti i ručno: `New Late Payment Fee`, zatim `Date`, `Customer`, `Sales Invoice` i `Amount`.

### Što naknada čini

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja od kupaca (kupac, po tom računu) | 15.00 | |
| Kamate na zakašnjela plaćanja (prihod) | | 15.00 |

Preostali dug po računu povećava se za iznos naknade. Konto prihoda `Late payment fees` Manager sam dodaje u vaš kontni plan. Možete ga preimenovati ili premjestiti u drugu grupu u `Settings` → `Chart of Accounts`.

## Popusti za rano plaćanje

Popust za rano plaćanje je ponuda: platite u određenom broju dana i platit ćete manje.

### Nuđenje popusta

Na računu označite `Early payment discount`. Unesite popust kao postotak ili iznos, a broj dana u polje `If paid within`.

Ponuda se ispisuje na računu. U vašem se knjigovodstvu još ništa ne mijenja jer ne znate hoće li je kupac iskoristiti.

Dani se broje od datuma izdavanja računa. Postotak se računa od ukupnog iznosa računa, s uključenim porezom.

To nije isto što i stupac `Discount` u recima. Popust u retku snižava cijenu svima i odmah. Popust za rano plaćanje je uvjetan i odnosi se na cijeli račun.

### Kada kupac iskoristi popust

Kupac na vrijeme plati umanjeni iznos. Evidentirajte uplatnicu na iznos koji ste stvarno primili.

Na računu sada ostaje mali saldo: popust. Manager uočava da je račun plaćen unutar roka za popust i navodi ga kao popust na čekanju na kartici `Credit Notes`. Otvorite popis na čekanju, označite račun i kliknite `New Credit Note`. Odobrenje zatvara preostali saldo i smanjuje vaš prihod za iznos popusta.

Da bi ostvario popust, kupac do roka mora platiti sve osim popusta. Manja djelomična uplata ne donosi popust.

::: example
Račun na 300.00 plus 10% poreza iznosi ukupno 330.00 i nudi 5% ako se plati u roku od 10 dana. Popust iznosi 16.50.

Kupac osmog dana plati 313.50. Evidentirate uplatnicu od 313.50 po tom računu, pa ostaje dug od 16.50. Manager navodi račun kao popust na čekanju. `New Credit Note` izrađuje ovo:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Prodaja | 15.00 | |
| Obveze za porez na dodanu vrijednost | 1.50 | |
| Potraživanja od kupaca (kupac, po tom računu) | | 16.50 |

Račun sada ima status `Paid in full`.
:::

Odobrenje nosi datum dana kada ga izradite. Koristi ista konta i porezne stope kao retci računa i razmjerno raspoređuje popust na njih, pa se smanjuju i prihod i porez.

::: warning Porez na popust
U većini država popust za rano plaćanje smanjuje poreznu osnovicu, a upravo to čini odobrenje. U nekima porez ostaje obračunat na punu cijenu. Ako se to odnosi na vas, uredite odobrenje i uklonite poreznu stopu iz njegovih redaka, tako da cijeli popust ide na teret prihoda. Pitajte svojeg računovođu koje pravilo vrijedi.
:::

### Kada kupac plati sa zakašnjenjem

Duguje puni iznos. Ako je ipak platio umanjeni iznos, račun ostaje djelomično neplaćen. Potražujte razliku ili za nju ručno izdajte odobrenje.
