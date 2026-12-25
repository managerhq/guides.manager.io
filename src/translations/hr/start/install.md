---
title: "Instalirajte Manager i otvorite tvrtku"
navTitle: "Instalacija i otvaranje tvrtke"
description: "Preuzmite izdanje za stolna računala, instalirajte ga, otvorite svoju prvu tvrtku i unesite njezine podatke."
sourceHash: "33e4dbfb909d"
---
Ovaj vodič koristi besplatno izdanje za stolna računala. Ako koristite izdanje u oblaku ili poslužiteljsko izdanje, prijeđite na [Otvorite tvrtku](#create-a-business): od tog je mjesta sve isto.

## Preuzimanje i instalacija

1. Otvorite [www.manager.io/download](https://www.manager.io/download/).
2. Preuzmite datoteku za svoje računalo i otvorite je.

| Sustav | Potrebno | Datoteka |
|---|---|---|
| Windows | Windows 10 (64-bitni) ili noviji | `Manager-x64.appx` |
| macOS | macOS 12 ili noviji | `Manager-arm64.dmg` za Apple Silicon, `Manager-x64.dmg` za Intel |
| Linux | Ubuntu 20.04, Fedora 38 ili noviji (64-bitni) | `Manager-x86_64.AppImage` |

Za korištenje vam ne treba ni korisnički račun, ni licencni ključ, ni internetska veza.

## Otvorite tvrtku

Kad se Manager pokrene, vidite zaslon `Businesses`. Na njemu su popisane sve tvrtke koje vodite u Manageru. Manager ih na zaslonu naziva „poslovanja”: jedno poslovanje jedan je komplet poslovnih knjiga jedne tvrtke. Prvi je put zaslon prazan.

1. Kliknite `Add Business`, zatim `Create New Business`.
2. Upišite naziv u polje `Business Name`.
3. Kliknite `Create New Business`.

Manager otvara novo poslovanje. Ono s lijeve strane ima četiri kartice: `Summary`, `Journal Entries`, `Reports` i `Settings`.

::: tip Jedno poslovanje ili više njih?
Poslovanje je jedan komplet poslovnih knjiga. Ako vodite dvije zasebne pravne osobe, izradite dva poslovanja. Ako vodite jednu pravnu osobu s više podružnica ili djelatnosti, izradite jedno poslovanje i koristite [odjele](/accountants/divisions-and-projects/).
:::

## Unesite podatke o tvrtki

1. Otvorite karticu `Settings`.
2. Kliknite `Business Details`.
3. Unesite naziv i adresu. Ispisuju se na vrhu vaših računa i drugih dokumenata.
4. Logotip dodajete u polju `Image`.
5. Kliknite `Update`.

`Address` je jedno polje, a ispisuje se onako kako ga upišete. U njega stavite sve što kupci trebaju znati o vama: poštansku adresu, broj telefona, adresu e-pošte. Onamo može i porezni ili matični broj tvrtke, ili ga unesite u [prilagođeno polje](/customize/custom-fields/) postavljeno na `Business Details`.

::: note Dva naziva
Poslovanje ima dva naziva. Naziv koji ste upisali pri izradi naziv je njegove datoteke i ono što prikazuje zaslon `Businesses`. `Business Name` pod `Business Details` ono je što se ispisuje na računima i izvještajima. Mogu se razlikovati: kratak naziv na popisu, puni poslovni naziv na dokumentima. Ako polje `Business Name` ostavite praznim, dokumenti prikazuju prvi naziv.
:::

## Postavite valutu i formate

I dalje u `Settings`:

- `Currencies` → `Base Currency`: unesite oznaku (na primjer USD), naziv i simbol. Domaća valuta je valuta u kojoj su vaši izvještaji. Postavite je prije nego što počnete unositi transakcije.
- `Date & Number Format`: odaberite kako se prikazuju datumi, vrijeme i brojevi te kojim danom počinje tjedan u kalendaru iz kojeg birate datume. Ti formati pripadaju ovom poslovanju. Drugo poslovanje može koristiti drukčije.

Ako poslujete u više valuta, poslije pročitajte [Više valuta](/currencies/how-it-works/). Zasad vam to ne treba.

## Podaci se spremaju dok radite

Ne postoji gumb za spremanje poslovanja kao cjeline. Svaki put kad na obrascu kliknete `Create` ili `Update`, promjena se zapisuje na disk.

Svako je poslovanje jedna datoteka, nazvana po njemu, s nastavkom `.manager`. U izdanju za stolna računala te su datoteke u mapi `Manager.io` unutar vaše mape Dokumenti. Da biste ih sačuvali, izrađujte sigurnosne kopije: pogledajte [Sigurnosna kopija i vraćanje podataka](/admin/backup/).

## Sljedeće

- [Snađite se u programu](/start/tour/)
- [Odaberite svoje kartice](/start/tabs/)
- [Vaše prve transakcije](/start/first-transactions/)
- [Vježbajte u probnoj tvrtki](/start/practice-business/)
