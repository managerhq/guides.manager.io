---
title: "Prilagođena polja"
description: "Dodajte sopstvena polja u obrasce: broj narudžbenice na fakturama, poreski broj kod kupaca, serijski broj na stavkama."
sourceHash: "5227818c96b7"
---
Obrasci u Manageru sadrže polja koja su potrebna svakom preduzeću. Prilagođena polja vam omogućavaju da dodate ona koja su potrebna samo vama.

Primeri:

- „Broj narudžbenice“ na izlaznim fakturama
- „Poreski broj“ kod kupaca i dobavljača
- padajuća lista „Prodavac“ na izlaznim fakturama, za izveštaj o prodaji po prodavcima
- „Serijski broj“ u svakom redu fakture
- datum „Istek garancije“ kod osnovnih sredstava (stalne imovine)
- fotografija proizvoda kod stavki zaliha

## Kreiranje prilagođenog polja

Idite na `Settings` → `Custom Fields`. Polja su razvrstana po vrsti:

| Vrsta | Sadrži | Primer |
|---|---|---|
| `Text Custom Fields` | Jedan red teksta, pasus ili izbor iz padajuće liste | Broj narudžbenice, napomene, prodavac |
| `Number Custom Fields` | Broj | Težina, sati |
| `Date Custom Fields` | Datum | Istek garancije |
| `Checkbox Custom Fields` | Da ili ne | „Primljen potpisan ugovor“ |
| `Multiple Value Custom Fields` | Više izbora sa liste | Oznake |
| `Image Custom Fields` | Slika | Fotografija proizvoda, potpis |

Otvorite vrstu koju želite i kliknite na `New Custom Field`.

| Podešavanje | Čemu služi |
|---|---|
| `Name` | Naziv polja na obrascu |
| `Placement` | Na kojim obrascima se polje pojavljuje. Jedno polje može da stoji na više obrazaca: polje „Poreski broj“ i kod kupaca i kod dobavljača |
| `Position` | Broj. Polja sa manjim brojem dolaze prva |
| `Description` | Tekst pomoći koji se prikazuje ispod polja |
| `Show custom field on printed documents` | Štampa polje na dokumentu |
| `Show at the top of printed documents` | Štampa polje pri vrhu dokumenta umesto na dnu |
| `Exclude from copying or cloning` | Vrednost se ne prenosi kada se dokument klonira ili kopira u drugu vrstu dokumenta |
| `Inactive` | Sakriva polje, a već unete vrednosti se ne gube |

Kod tekstualnih polja birate i tip (jedan red, pasus, padajuća lista), a za padajuću listu i opcije, po jednu u svakom redu.

## Gde se polja mogu postaviti

Na poslovne podatke; na bankarske račune, kupce, dobavljače, zaposlene, stavke zaliha, artikle van zaliha, stalnu i nematerijalnu imovinu, račune kapitala i posebne račune, poreske šifre i fascikle; i na gotovo svaku vrstu dokumenta.

Kod ponuda kupcima, porudžbina kupaca, izlaznih faktura, knjižnih odobrenja, otpremnica, knjižnih zaduženja, prijemnica i prenosa zaliha polje možete postaviti ili na dokument kao celinu ili na **svaki red**.

## Šta sve možete sa prilagođenim poljem

| Namena | Kako |
|---|---|
| Prikazati ga kao kolonu u listi | `Edit columns` na tabu |
| Pretraživati po njemu | Polje `Search` pretražuje i njega |
| Filtrirati i sabirati po njemu | [Napredni upit](/reports/custom-reports/) |
| Štampati ga na dokumentima | `Show custom field on printed documents`, ili ga stavite u [podnožje ili temu](/customize/themes-and-footers/) |
| Zadati mu podrazumevanu vrednost | `Form Defaults` na tabu |
| Dobiti izveštaj o prodaji po njemu | `Reports` → `Sales Invoice Totals by Custom Field` |
| Popuniti ga odjednom za mnogo zapisa | `Batch Update`: pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/) |

## Prilagođena polja kupaca prenose se na njihove dokumente

Polje kod kupca, na primer njegov poreski broj, može se preko podnožja ili teme štampati na njegovim fakturama, pa ga unosite samo jednom.

## Brojčana polja u redovima

Brojčano prilagođeno polje postavljeno na redove prikazuje zbir na dnu kolone na odštampanom dokumentu. Ako zbir nema smisla, kao kod polja „Širina“, označite na polju opciju `Hide total amount`.

## Prilagođeno polje, projekat, ogranak ili konto?

| Želite da | Koristite |
|---|---|
| Zabeležite dodatne podatke i možda filtrirate po njima | Prilagođeno polje |
| Vidite dobit od jednog posla | [Projekat](/accountants/divisions-and-projects/) |
| Vidite bilans uspeha i bilans stanja jedne poslovnice | [Ogranak](/accountants/divisions-and-projects/) |
| Vidite zbir u finansijskim izveštajima | Konto |

## Starija preduzeća

Kod preduzeća koja su kreirana davno polja se mogu nalaziti pod `Settings` → `Obsolete Features` → `Classic Custom Fields`. Nova polja treba kreirati pod `Custom Fields`.
