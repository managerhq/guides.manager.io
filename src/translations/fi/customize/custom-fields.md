---
title: "Mukautetut kentät"
description: "Lisää lomakkeisiin omia kenttiä: ostotilauksen numero laskuille, verotunniste asiakkaille, sarjanumero laskuriveille."
sourceHash: "5227818c96b7"
---
Managerin lomakkeissa on kentät, joita jokainen yritys tarvitsee. Mukautetuilla kentillä lisäät ne, joita vain sinun yrityksesi tarvitsee.

Esimerkkejä:

- ”Tilausnumero” myyntilaskuilla
- ”Verotunniste” asiakkailla ja toimittajilla
- ”Myyjä”-pudotusvalikko myyntilaskuilla, jotta voit raportoida myynnin henkilöittäin
- ”Sarjanumero” laskun jokaisella rivillä
- ”Takuun päättymispäivä” käyttöomaisuudella
- Tuotekuva varastonimikkeillä

## Luo mukautettu kenttä

Siirry kohtaan `Settings` → `Custom Fields`. Kentät on ryhmitelty lajin mukaan:

| Laji | Sisältö | Esimerkki |
|---|---|---|
| `Text Custom Fields` | Yksi rivi, kappale tai valinta pudotusvalikosta | Tilausnumero, muistiinpanot, myyjä |
| `Number Custom Fields` | Luku | Paino, tunnit |
| `Date Custom Fields` | Päivämäärä | Takuun päättymispäivä |
| `Checkbox Custom Fields` | Kyllä tai ei | ”Allekirjoitettu sopimus saatu” |
| `Multiple Value Custom Fields` | Useita valintoja luettelosta | Tunnisteet |
| `Image Custom Fields` | Kuva | Tuotekuva, allekirjoitus |

Avaa haluamasi laji ja napsauta `New Custom Field`.

| Asetus | Mitä se tekee |
|---|---|
| `Name` | Kentän otsikko lomakkeella |
| `Placement` | Millä lomakkeilla kenttä näkyy. Saman kentän voi sijoittaa usealle lomakkeelle: ”Verotunniste”-kentän sekä asiakkaille että toimittajille |
| `Position` | Luku. Pienemmän luvun saaneet kentät tulevat ensin |
| `Description` | Ohjeteksti, joka näkyy kentän alla |
| `Show custom field on printed documents` | Tulostaa kentän asiakirjaan |
| `Show at the top of printed documents` | Tulostaa kentän asiakirjan yläosaan eikä alaosaan |
| `Exclude from copying or cloning` | Arvo ei siirry mukana, kun asiakirjasta tehdään kopio tai se kopioidaan toiseksi asiakirjatyypiksi |
| `Inactive` | Piilottaa kentän niin, että jo syötetyt arvot säilyvät |

Tekstikentissä voit lisäksi valita tyypin (yksi rivi, kappale, pudotusvalikko) ja pudotusvalikolle vaihtoehdot, yksi kullekin riville.

## Mihin kenttiä voi sijoittaa

Yrityksen tietoihin; pankkitileille, asiakkaille, toimittajille, työntekijöille, varastonimikkeille, ei-varastotuotteille, käyttöomaisuudelle ja aineettomille hyödykkeille, pääomatileille ja erityistileille, verokoodeille ja kansioille; sekä lähes kaikenlaisiin asiakirjoihin.

Tarjouksissa, myyntitilauksissa, myyntilaskuissa, hyvityslaskuissa, lähetysluetteloissa, veloitusilmoituksissa, tavaroiden vastaanotoissa ja varastonsiirroissa voit sijoittaa kentän joko koko asiakirjalle tai **jokaiselle riville**.

## Mitä mukautetulla kentällä voi tehdä

| Käyttö | Miten |
|---|---|
| Näytä se sarakkeena luettelossa | `Edit columns` välilehdellä |
| Hae sen perusteella | Hakukenttä `Search` etsii myös siitä |
| Suodata ja laske summia sen perusteella | [Edistynyt kysely](/reports/custom-reports/) |
| Tulosta se asiakirjoihin | `Show custom field on printed documents`, tai lisää se [alatunnisteeseen tai teemaan](/customize/themes-and-footers/) |
| Anna sille oletusarvo | `Form Defaults` välilehdellä |
| Raportoi myynti sen mukaan | `Reports` → `Sales Invoice Totals by Custom Field` |
| Täytä se monelle tietueelle kerralla | `Batch Update`: katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/) |

## Asiakkaan mukautetut kentät siirtyvät asiakkaan asiakirjoihin

Asiakkaalla olevan kentän, esimerkiksi verotunnisteen, voi tulostaa asiakkaan laskuihin alatunnisteen tai teeman avulla, joten syötät sen vain kerran.

## Numerokentät riveillä

Riveille sijoitettu mukautettu numerokenttä näyttää tulostetussa asiakirjassa sarakkeen alla loppusumman. Valitse kentän asetuksista `Hide total amount`, jos summassa ei ole järkeä, kuten ”Leveys”-kentässä.

## Mukautettu kenttä, projekti, osasto vai tili?

| Haluat | Käytä |
|---|---|
| Tallentaa lisätietoa ja ehkä suodattaa sen perusteella | Mukautettua kenttää |
| Nähdä yksittäisen työn tuloksen | [Projektia](/accountants/divisions-and-projects/) |
| Nähdä toimipisteen tuloslaskelman ja taseen | [Osastoa](/accountants/divisions-and-projects/) |
| Nähdä summan tilinpäätöslaskelmissa | Tiliä |

## Vanhemmat yritykset

Kauan sitten luoduissa yrityksissä kentät voivat olla kohdassa `Settings` → `Obsolete Features` → `Classic Custom Fields`. Uudet kentät kannattaa luoda kohdassa `Custom Fields`.
