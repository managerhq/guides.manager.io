---
title: "Porezne stope"
description: "Postavite porez na promet, PDV ili GST. Stope, složeni porezi, prijenos porezne obveze i konto na kojem se porez prikuplja."
sourceHash: "c373a0837853"
---
Ako obračunavate porez na promet, PDV ili GST, ili imate pravo odbiti porez na ono što kupujete, Manageru to govorite pomoću poreznih stopa. Porezna stopa u Manageru je postotak poreza s nazivom koji stavljate u redak transakcije. Manager tada izračunava porez i vodi tekući zbroj onoga što dugujete poreznoj upravi.

Ako niste u sustavu nijednog takvog poreza, preskočite ovaj odjeljak. Bez poreznih stopa polja za porez se ne pojavljuju.

::: tip Najprije provjerite postoji li gotova postavka
Otvorite `Extensions` na gornjoj traci. Za mnoge države postoji paket koji umjesto vas kreira ispravne porezne stope, a ponekad i izvještaje za poreznu prijavu. Pogledajte [Ekstenzije](/customize/extensions/).
:::

## Kako porez funkcionira u vašim knjigama

Porez koji zaračunavate kupcima nije vaš prihod. Prikupljate ga za državu. Porez koji plaćate dobavljačima, ako ga smijete odbiti, nije vaš trošak. Oboje ide na jedan konto bilance, `Tax payable`:

- Porez na prodaju povećava ono što dugujete.
- Porez na nabavu to smanjuje.
- Saldo je ono što morate platiti poreznoj upravi ili ono što ona mora vratiti vama.

## Kreiranje porezne stope

Idite na `Settings` → `Tax Codes` i kliknite `New Tax Code`.

| Polje | Što unijeti |
|---|---|
| `Name` | Ono što ćete vidjeti pri odabiru, na primjer „GST 10%” ili „PDV 20% standardna” |
| `Label` | Neobavezno. Ono što se na dokumentima ispisuje umjesto naziva |
| Porezna stopa | `Zero (0%)`, `Pass-through (100%)` ili `Custom %` |
| `Rate` | Za `Custom %`: postotak |
| `Account` | Kamo porez ide. Ostavite `Tax payable` osim ako vam trebaju zasebna konta |
| `Reverse charged` | Pogledajte u nastavku |
| `Custom sales invoice title`, `Custom credit note title` | Ako, na primjer, računi s ovom poreznom stopom moraju nositi naslov „Porezni račun” |
| `Inactive` | Skriva poreznu stopu koju više ne koristite |

### Koje mi porezne stope trebaju?

Kreirajte po jednu za svaki porezni tretman koji vaša porezna prijava traži da iskažete zasebno. Tipičan skup:

| Porezna stopa | Postotak | Za što |
|---|---|---|
| Standardna stopa | Postotak vaše države | Većina prodaje i nabave |
| Snižena stopa | Niži postotak | Dobra i usluge oporezivi po sniženoj stopi |
| Nulta stopa | `Zero (0%)` | Oporezivo po 0%, primjerice izvoz. I dalje se prijavljuje |
| Oslobođeno | `Zero (0%)` | Oslobođene isporuke, ako vaša prijava traži njihov zbroj |

Porezna stopa od 0% ne obračunava porez, ali se transakcija pojavljuje u poreznim izvještajima. Redak bez ikakve porezne stope izostavlja se iz poreznih izvještaja. To je razlika između „oporezivo po 0%” i „nema veze s porezom”.

## Više postotaka u jednoj poreznoj stopi

Ponegdje se na istu prodaju obračunavaju dva poreza, na primjer savezni porez i porez savezne države. Odaberite `Custom %`, zatim `Multiple rates` i dodajte redak za svaku komponentu s njezinim poljima `Name`, `Rate` i `Account`. Postoci se zbrajaju, a izvještaji prikazuju svaku komponentu.

Svaka se komponenta računa zasebno na iznos retka. Ako se jedan porez obračunava povrh drugoga, za tu komponentu unesite efektivni postotak.

Ako se komponente plaćaju različitim tijelima ili na različite datume, svakoj komponenti dajte vlastiti konto obveza. `Summary` tada pokazuje što dugujete svakom tijelu, a svakome plaćate isplatnicom na njegov konto.

::: example Porez savezne države, okruga i područja javnog prijevoza
Prodaju oporezuje savezna država s 4%, okrug s 1.5% i područje javnog prijevoza s 0.75%. Jedna porezna stopa, „Porez na promet 6.25%”, ima tri komponente koje se knjiže na „Obveze za porez na promet savezne države”, „Obveze za porez na promet okruga” i „Obveze za porez za javni prijevoz”.

Prodaja isporučena izvan okruga ne nosi porez okruga. Za nju kreirajte drugu poreznu stopu, „Porez na promet 4.75%”, samo s komponentama savezne države i javnog prijevoza, koje se knjiže na ista dva konta.
:::

Kreirajte po jednu poreznu stopu za svaku kombinaciju komponenata koja se može primijeniti. Kad se postotak jedne komponente promijeni, kreirajte nove porezne stope s novim postotkom i zadržite ista konta.

## Prolaz (100%)

Uz `Pass-through (100%)` cijeli je iznos retka porez. Koristite ga kad plaćate sam porez, bez neto iznosa, primjerice PDV pri uvozu plaćen carini ili otpremniku.

## Prijenos porezne obveze

Kod prijenosa porezne obveze kupujete nešto a da vam porez nije zaračunat i porez morate obračunati sami, kao da ste i prodavatelj i kupac. Uobičajen je za usluge kupljene iz inozemstva.

Na poreznoj stopi vrste `Custom %` označite `Reverse charged`. Manager tada izračunava porez i knjiži ga dvaput, jednom kao porez koji dugujete i jednom kao porez koji možete odbiti. Ta se dva iznosa na kontu `Tax payable` poništavaju, iznos koji plaćate dobavljaču ostaje nepromijenjen, a obje se brojke pojavljuju u vašim poreznim izvještajima.

::: example Softver kupljen iz inozemstva za 1,000, s prijenosom porezne obveze od 5%
| Konto | Duguje | Potražuje |
|---|--:|--:|
| Troškovi računala | 1,000.00 | |
| Obveze za porez na dodanu vrijednost | 50.00 | |
| Obveze za porez na dodanu vrijednost | | 50.00 |
| Obveze prema dobavljačima | | 1,000.00 |

Dobavljaču plaćate 1,000. Iznos od 50 iskazuje se za ovu poreznu stopu i kao porez na prodaju i kao porez na nabavu.
:::

Porezna stopa od 0% ostavila bi isti saldo, ali porezne prijave obično traže obje brojke. Tome služi porezna stopa s prijenosom porezne obveze.

## Sustavi paušalne stope

U sustavu paušalne stope kupcima zaračunavate standardnu stopu, ali poreznoj upravi plaćate niži postotak i ne odbijate porez na nabavu. Razlika ostaje vama kao prihod.

Postavite to kao poreznu stopu vrste `Multiple rates` s dvije komponente:

| Komponenta | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Porez koji kupac vidi | Na primjer „GST” | 10 | Vaš konto poreza |
| Dio koji zadržavate | Ostavite prazno | -3 | Isti konto poreza |

Kupcu se zaračunava 10%. Na kontu poreza ostaje samo 7%. Preostalih 3% dodaje se kontu prihoda u retku.

::: example Prodaja od 100 s ovom poreznom stopom
| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja od kupaca | 110.00 | |
| Prodaja | | 103.00 |
| Obveze za porez na dodanu vrijednost | | 7.00 |
:::

Obje se komponente računaju na iznos prije poreza. Ako vaš sustav svoj postotak izražava kao udio u ukupnom iznosu s porezom, najprije ga preračunajte. U takvom sustavu na nabavi ne koristite poreznu stopu: unosite je s porezom uključenim u trošak.

## Zasebna konta poreza

Prema zadanim postavkama svaka porezna stopa knjiži na `Tax payable`. Ako vam trebaju zasebni saldi, na primjer za dva različita poreza koja se plaćaju dvama tijelima, kreirajte konta obveza u svom [kontnom planu](/accountants/chart-of-accounts/) i odaberite ih u polju `Account` na poreznoj stopi.

## Neka se porezne stope popunjavaju same

Rijetko ćete htjeti ručno birati poreznu stopu u svakom retku.

| Zadajte je na | Gdje | Učinak |
|---|---|---|
| Kontu | `Settings` → `Chart of Accounts` → konto → `Autofill` → `Tax Code` | Odabirom konta u retku popunjava se porezna stopa |
| Artiklu ili stavci izvan inventara | Stavka → `Autofill` → `Tax Code` | Odabirom stavke popunjava se porezna stopa |

## Promjena postotka

Kad država promijeni postotak poreza, **kreirajte novu poreznu stopu** za novi postotak, a staru označite kao `Inactive`. Nemojte mijenjati postotak na postojećoj poreznoj stopi: time bi se ponovno izračunao porez na svakoj prijašnjoj transakciji koja ju je koristila.

Neaktivna porezna stopa više se ne nudi kad birate poreznu stopu u retku. Prijašnje transakcije je zadržavaju, a ako se ponovno počne koristiti, možete poništiti oznaku `Inactive`. Porezna stopa koja je korištena ne može se izbrisati. Ako staru preimenujete, na primjer u „GST 10% (do 2025)”, stari će izvještaji biti čitljiviji.

## Sljedeće

- [Porez na transakcijama](/tax/tax-on-transactions/): iznosi s porezom i bez poreza.
- [Porezni izvještaji](/tax/tax-reports/): brojke za vašu prijavu i plaćanje poreza.
