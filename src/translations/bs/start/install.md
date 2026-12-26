---
title: "Instalirajte Manager i kreirajte poslovanje"
navTitle: "Instalacija i kreiranje poslovanja"
description: "Preuzmite desktop izdanje, instalirajte ga, kreirajte svoje prvo poslovanje i unesite njegove podatke."
sourceHash: "33e4dbfb909d"
---
Ovaj vodič koristi besplatno desktop izdanje. Ako koristite cloud ili serversko izdanje, pređite na [Kreirajte poslovanje](#create-a-business): odatle nadalje sve je isto.

## Preuzmite i instalirajte

1. Idite na [www.manager.io/download](https://www.manager.io/download/).
2. Preuzmite datoteku za svoj računar i otvorite je.

| Sistem | Potrebno | Datoteka |
|---|---|---|
| Windows | Windows 10 (64-bitni) ili noviji | `Manager-x64.appx` |
| macOS | macOS 12 ili noviji | `Manager-arm64.dmg` za Apple Silicon, `Manager-x64.dmg` za Intel |
| Linux | Ubuntu 20.04, Fedora 38 ili noviji (64-bitni) | `Manager-x86_64.AppImage` |

Za korištenje nisu potrebni ni korisnički nalog, ni licencni ključ, ni internetska veza.

## Kreirajte poslovanje

Kad se Manager otvori, vidite ekran `Businesses`. Na njemu su navedena sva poslovanja koja vodite u Manageru. Prvi put je prazan.

1. Kliknite `Add Business`, zatim `Create New Business`.
2. Upišite naziv u polje `Business Name`.
3. Kliknite `Create New Business`.

Manager otvara novo poslovanje. Ono ima četiri kartice niz lijevu stranu: `Summary`, `Journal Entries`, `Reports` i `Settings`.

::: tip Jedno poslovanje ili više njih?
„Poslovanje“ je u Manageru jedan komplet poslovnih knjiga. Ako vodite dva odvojena pravna lica, kreirajte dva poslovanja. Ako vodite jedno pravno lice s više poslovnica ili djelatnosti, kreirajte jedno poslovanje i koristite [divizije](/accountants/divisions-and-projects/).
:::

## Unesite podatke o svojoj firmi

1. Idite na karticu `Settings`.
2. Kliknite `Business Details`.
3. Unesite naziv i adresu. Oni se štampaju na vrhu vaših faktura i drugih dokumenata.
4. Da dodate logo, koristite polje `Image`.
5. Kliknite `Update`.

`Address` je jedno polje i štampa se onako kako ga upišete. U njega stavite sve što kupcima treba od vas: poštansku adresu, broj telefona, email adresu. Tu može stajati i porezni ili registarski broj firme, a možete ga unijeti i u [dodatno polje](/customize/custom-fields/) postavljeno na obrazac `Business Details`.

::: note Dva naziva
Poslovanje ima dva naziva. Naziv koji ste upisali kad ste ga kreirali naziv je njegove datoteke i ono što prikazuje ekran `Businesses`. `Business Name` u okviru postavke `Business Details` ono je što se štampa na fakturama i izvještajima. Mogu se razlikovati: kratak naziv na listi, puni poslovni naziv na dokumentima. Ako polje `Business Name` ostavite praznim, dokumenti prikazuju prvi naziv.
:::

## Postavite valutu i formate

I dalje na kartici `Settings`:

- `Currencies` → `Base Currency`: unesite šifru (na primjer USD), naziv i simbol. Osnovna valuta je valuta u kojoj su vaši izvještaji. Postavite je prije nego što unesete transakcije.
- `Date & Number Format`: odaberite kako se prikazuju datumi, vrijeme i brojevi te kojim danom počinje sedmica u kalendaru iz kojeg birate datume. Ovi formati pripadaju ovom poslovanju. Drugo poslovanje može koristiti drugačije.

Ako poslujete u više valuta, kasnije pročitajte [Kako funkcioniše rad s više valuta](/currencies/how-it-works/). Zasad vam to nije potrebno.

## Vaši podaci se spremaju dok radite

Ne postoji dugme za spremanje cijelog poslovanja. Svaki put kad na obrascu kliknete `Create` ili `Update`, izmjena se zapisuje na disk.

Svako poslovanje je jedna datoteka, nazvana po poslovanju, s nastavkom `.manager`. U desktop izdanju te datoteke se nalaze u mapi `Manager.io` unutar vaše mape Dokumenti. Da biste ih sačuvali, pravite sigurnosne kopije: pogledajte [Sigurnosna kopija i vraćanje podataka](/admin/backup/).

## Dalje

- [Snađite se u programu](/start/tour/)
- [Odaberite svoje kartice](/start/tabs/)
- [Vaše prve transakcije](/start/first-transactions/)
- [Vježbajte u testnom poslovanju](/start/practice-business/)
