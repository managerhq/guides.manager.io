---
title: "Dodatna polja"
description: "Dodajte vlastita polja u obrasce: broj narudžbenice na fakturama, porezni broj kod kupaca, serijski broj na redovima dokumenta."
sourceHash: "5227818c96b7"
---
Obrasci u Manageru sadrže polja koja trebaju svakoj firmi. Dodatna polja vam omogućavaju da dodate ona koja trebaju samo vašoj.

Primjeri:

- „Broj narudžbenice“ na prodajnim fakturama
- „Porezni broj“ kod kupaca i dobavljača
- Padajuća lista „Prodavač“ na prodajnim fakturama, za izvještaj o prodaji po osobama
- „Serijski broj“ na svakom redu fakture
- Datum „Istek garancije“ na stalnim sredstvima
- Fotografija proizvoda na artiklima na zalihi

## Kreiranje dodatnog polja

Idite na `Settings` → `Custom Fields`. Polja su razvrstana po vrsti:

| Vrsta | Sadrži | Primjer |
|---|---|---|
| `Text Custom Fields` | Jedan red teksta, pasus ili izbor iz padajuće liste | Broj narudžbenice, napomene, prodavač |
| `Number Custom Fields` | Broj | Težina, sati |
| `Date Custom Fields` | Datum | Istek garancije |
| `Checkbox Custom Fields` | Da ili ne | „Potpisan ugovor primljen“ |
| `Multiple Value Custom Fields` | Više izbora iz liste | Oznake |
| `Image Custom Fields` | Slika | Fotografija proizvoda, potpis |

Otvorite vrstu koju želite i kliknite na `New Custom Field`.

| Postavka | Čemu služi |
|---|---|
| `Name` | Natpis polja na obrascu |
| `Placement` | Na kojim se obrascima polje pojavljuje. Jedno polje može stajati na više njih: polje „Porezni broj“ i kod kupaca i kod dobavljača |
| `Position` | Broj. Polja s manjim brojem dolaze prva |
| `Description` | Tekst pomoći koji se prikazuje ispod polja |
| `Show custom field on printed documents` | Štampa polje na dokumentu |
| `Show at the top of printed documents` | Štampa ga pri vrhu dokumenta umjesto na dnu |
| `Exclude from copying or cloning` | Vrijednost se ne prenosi kada se dokument klonira ili kopira u drugu vrstu dokumenta |
| `Inactive` | Sakriva polje, a već unesene vrijednosti ostaju sačuvane |

Kod tekstualnih polja birate i tip (jedan red, pasus, padajuća lista), a za padajuću listu i opcije, svaku u svom redu.

## Gdje se polja mogu postaviti

Na podatke o firmi; na bankovne račune, kupce, dobavljače, zaposlenike, artikle na zalihi, stavke izvan inventara, stalna sredstva i nematerijalnu imovinu, konta kapitala i posebne račune, šifre poreza i fascikle; te na gotovo svaku vrstu dokumenta.

Kod prodajnih ponuda, narudžbi, faktura, knjižnih odobrenja, dostavnica, knjižnih terećenja, primki i prijenosa zaliha polje možete postaviti ili na dokument u cjelini ili na **svaki red**.

## Šta možete raditi s dodatnim poljem

| Namjena | Kako |
|---|---|
| Prikazati ga kao kolonu u listi | `Edit columns` na kartici |
| Pretraživati po njemu | Polje `Search` pretražuje i njega |
| Filtrirati i zbrajati po njemu | [Napredni upit](/reports/custom-reports/) |
| Štampati ga na dokumentima | `Show custom field on printed documents`, ili ga stavite u [podnožje ili temu](/customize/themes-and-footers/) |
| Zadati mu podrazumijevanu vrijednost | `Form Defaults` na kartici |
| Dobiti izvještaj o prodaji po njemu | `Reports` → `Sales Invoice Totals by Custom Field` |
| Popuniti ga za mnogo zapisa odjednom | `Batch Update`: pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/) |

## Dodatna polja kupaca prenose se na njihove dokumente

Polje kod kupca, na primjer njegov porezni broj, može se preko podnožja ili teme štampati na njegovim fakturama, pa ga unosite samo jednom.

## Brojčana polja na redovima

Brojčano dodatno polje postavljeno na redove prikazuje na odštampanom dokumentu zbir na dnu kolone. Ako zbir nema smisla, kao kod polja „Širina“, na polju označite `Hide total amount`.

## Dodatno polje, projekat, divizija ili konto?

| Želite | Koristite |
|---|---|
| Zabilježiti dodatne informacije i možda filtrirati po njima | Dodatno polje |
| Vidjeti dobit po poslu | [Projekat](/accountants/divisions-and-projects/) |
| Vidjeti bilans uspjeha i bilans stanja za poslovnicu | [Divizija](/accountants/divisions-and-projects/) (u Manageru „Podjela“) |
| Vidjeti zbir u finansijskim izvještajima | Konto |

## Starija poslovanja

Poslovanja kreirana davno mogu imati svoja polja pod `Settings` → `Obsolete Features` → `Classic Custom Fields`. Nova polja treba kreirati pod `Custom Fields`.
