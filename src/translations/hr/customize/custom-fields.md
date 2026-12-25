---
title: "Prilagođena polja"
description: "Dodajte vlastita polja u obrasce: broj narudžbenice na računima, porezni broj kod kupaca, serijski broj u recima."
sourceHash: "5227818c96b7"
---
Obrasci u Manageru sadrže polja koja trebaju svakoj tvrtki. Prilagođenim poljima dodajete ona koja trebaju samo vašoj.

Primjeri:

- „Broj narudžbenice” na izlaznim računima
- „Porezni broj” kod kupaca i dobavljača
- Padajući popis „Prodavač” na izlaznim računima, za izvještaj o prodaji po osobama
- „Serijski broj” u svakom retku računa
- Datum „Istek jamstva” kod osnovnih sredstava
- Fotografija proizvoda kod artikala

## Kreiranje prilagođenog polja

Idite na `Settings` → `Custom Fields`. Polja su razvrstana po vrsti:

| Vrsta | Što sadrži | Primjer |
|---|---|---|
| `Text Custom Fields` | Jedan redak, odlomak ili izbor s padajućeg popisa | Broj narudžbenice, napomene, prodavač |
| `Number Custom Fields` | Broj | Težina, sati |
| `Date Custom Fields` | Datum | Istek jamstva |
| `Checkbox Custom Fields` | Da ili ne | „Zaprimljen potpisani ugovor” |
| `Multiple Value Custom Fields` | Više izbora s popisa | Oznake |
| `Image Custom Fields` | Slika | Fotografija proizvoda, potpis |

Otvorite vrstu koju želite i kliknite `New Custom Field`.

| Postavka | Čemu služi |
|---|---|
| `Name` | Naziv polja na obrascu |
| `Placement` | Na kojim se obrascima polje pojavljuje. Jedno polje može biti na više obrazaca: polje „Porezni broj” i kod kupaca i kod dobavljača |
| `Position` | Broj. Polja s manjim brojem dolaze prva |
| `Description` | Tekst pomoći koji se prikazuje ispod polja |
| `Show custom field on printed documents` | Ispisuje polje na dokumentu |
| `Show at the top of printed documents` | Ispisuje ga pri vrhu umjesto na dnu |
| `Exclude from copying or cloning` | Vrijednost se ne prenosi kad se dokument klonira ili kopira u drugu vrstu dokumenta |
| `Inactive` | Skriva polje, a već unesene vrijednosti ostaju sačuvane |

Kod tekstualnih polja birate i tip (jedan redak, odlomak, padajući popis), a za padajući popis i ponuđene vrijednosti, svaku u svom retku.

## Gdje se polja mogu smjestiti

Na pojedinosti o tvrtki; na bankovne račune, kupce, dobavljače, zaposlenike, artikle, stavke izvan inventara, osnovna sredstva i nematerijalnu imovinu, kapitalne račune i analitička konta, porezne stope i mape; te na gotovo svaku vrstu dokumenta.

Kod ponuda, narudžbi, računa, odobrenja, otpremnica, knjižnih nota dobavljaču, primki i međuskladišnica polje možete smjestiti ili na dokument kao cjelinu ili na **svaki redak**.

## Što možete raditi s prilagođenim poljem

| Namjena | Kako |
|---|---|
| Prikazati ga kao stupac na popisu | `Edit columns` na kartici |
| Pretraživati po njemu | Polje `Search` pretražuje i njega |
| Filtrirati i zbrajati po njemu | [Napredni upit](/reports/custom-reports/) |
| Ispisati ga na dokumentima | `Show custom field on printed documents`, ili ga stavite u [podnožje ili temu](/customize/themes-and-footers/) |
| Zadati mu početnu vrijednost | `Form Defaults` na kartici |
| Dobiti izvještaj o prodaji po njemu | `Reports` → `Sales Invoice Totals by Custom Field` |
| Popuniti ga za mnogo zapisa odjednom | `Batch Update`: pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/) |

## Prilagođena polja kupaca prenose se na njihove dokumente

Polje kod kupca, primjerice njegov porezni broj, može se ispisati na njegovim računima putem podnožja ili teme, pa ga unosite samo jednom.

## Brojčana polja u recima

Brojčano prilagođeno polje smješteno u retke prikazuje zbroj na dnu stupca na ispisanom dokumentu. Ako zbroj nema smisla, kao kod polja „Širina”, na polju označite `Hide total amount`.

## Prilagođeno polje, projekt, odjel ili konto?

| Želite | Koristite |
|---|---|
| Zabilježiti dodatne podatke i možda filtrirati po njima | Prilagođeno polje |
| Vidjeti dobit po poslu | [Projekt](/accountants/divisions-and-projects/) |
| Vidjeti račun dobiti i gubitka i bilancu za podružnicu | [Odjel](/accountants/divisions-and-projects/) |
| Vidjeti zbroj u financijskim izvještajima | Konto |

## Starije tvrtke

Tvrtke kreirane davno mogu imati svoja polja pod `Settings` → `Obsolete Features` → `Classic Custom Fields`. Nova polja treba kreirati pod `Custom Fields`.
