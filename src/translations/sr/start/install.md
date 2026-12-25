---
title: "Instalirajte Manager i napravite preduzeće"
navTitle: "Instalacija i novo preduzeće"
description: "Preuzmite desktop izdanje, instalirajte ga, napravite svoje prvo preduzeće i unesite njegove podatke."
sourceHash: "33e4dbfb909d"
---
Ovaj vodič koristi besplatno desktop izdanje. Ako koristite cloud ili serversko izdanje, pređite na [Napravite preduzeće](#create-a-business): odatle nadalje sve je isto.

## Preuzimanje i instalacija

1. Idite na [www.manager.io/download](https://www.manager.io/download/).
2. Preuzmite datoteku za svoj računar i otvorite je.

| Sistem | Zahteva | Datoteka |
|---|---|---|
| Windows | Windows 10 (64-bitni) ili noviji | `Manager-x64.appx` |
| macOS | macOS 12 ili noviji | `Manager-arm64.dmg` za Apple Silicon, `Manager-x64.dmg` za Intel |
| Linux | Ubuntu 20.04, Fedora 38 ili noviji (64-bitni) | `Manager-x86_64.AppImage` |

Za korišćenje nisu potrebni ni nalog, ni licencni ključ, ni internet veza.

## Napravite preduzeće

Kada se Manager otvori, vidite ekran `Businesses`. Na njemu su sva preduzeća koja vodite u Manageru. Prvi put je prazan.

1. Kliknite na `Add Business`, a zatim na `Create New Business`.
2. Upišite ime u polje `Business Name`.
3. Kliknite na `Create New Business`.

Manager otvara novo preduzeće. Ono ima četiri taba niz levu stranu: `Summary`, `Journal Entries`, `Reports` i `Settings`.

::: tip Jedno preduzeće ili više njih?
„Preduzeće“ je u Manageru jedan komplet poslovnih knjiga. Ako vodite dva odvojena pravna lica, napravite dva preduzeća. Ako vodite jedno pravno lice s više poslovnica ili delatnosti, napravite jedno preduzeće i koristite [ogranke](/accountants/divisions-and-projects/).
:::

## Unesite podatke o preduzeću

1. Idite na tab `Settings`.
2. Kliknite na `Business Details`.
3. Unesite ime i adresu. Oni se štampaju u vrhu vaših faktura i drugih dokumenata.
4. Logo dodajete pomoću polja `Image`.
5. Kliknite na `Update`.

`Address` je jedno polje i štampa se onako kako ga ispišete. U njega stavite sve što kupcima treba od vas: poštansku adresu, broj telefona, adresu e-pošte. Tu može da stoji i poreski ili matični broj, a možete ga upisati i u [prilagođeno polje](/customize/custom-fields/) postavljeno na `Business Details`.

::: note Dva imena
Preduzeće ima dva imena. Ime koje ste upisali kada ste ga pravili jeste ime njegove datoteke i ono što prikazuje ekran `Businesses`. `Business Name` u okviru `Business Details` je ono što se štampa na fakturama i izveštajima. Ta dva imena mogu da se razlikuju: kratko ime na listi, pun poslovni naziv na dokumentima. Ako polje `Business Name` ostavite prazno, na dokumentima se prikazuje prvo ime.
:::

## Podesite valutu i formate

I dalje na tabu `Settings`:

- `Currencies` → `Base Currency`: unesite šifru (na primer USD), naziv i simbol. Osnovna valuta je valuta u kojoj su vaši izveštaji. Podesite je pre nego što počnete da unosite transakcije.
- `Date & Number Format`: izaberite kako se prikazuju datumi, vreme i brojevi i kojim danom počinje nedelja u kalendaru iz kog birate datume. Ovi formati pripadaju ovom preduzeću. Drugo preduzeće može da koristi drugačije.

Ako poslujete u više valuta, kasnije pročitajte [Kako funkcioniše rad sa više valuta](/currencies/how-it-works/). Za sada vam to ne treba.

## Podaci se čuvaju dok radite

Ne postoji dugme za čuvanje preduzeća u celini. Svaki put kada na nekom obrascu kliknete na `Create` ili `Update`, izmena se upisuje na disk.

Svako preduzeće je jedna datoteka, nazvana po preduzeću, s ekstenzijom `.manager`. U desktop izdanju te datoteke se nalaze u fascikli `Manager.io` unutar vaše fascikle Dokumenti. Da biste ih sačuvali, pravite rezervne kopije: pogledajte [Rezervna kopija i vraćanje podataka](/admin/backup/).

## Dalje

- [Snađite se u programu](/start/tour/)
- [Izaberite tabove](/start/tabs/)
- [Vaše prve transakcije](/start/first-transactions/)
- [Vežbajte u probnom preduzeću](/start/practice-business/)
