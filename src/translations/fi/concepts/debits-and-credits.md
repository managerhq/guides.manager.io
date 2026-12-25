---
title: "Debet ja kredit"
description: "Mitä nämä kaksi sanaa tarkoittavat, yksi sääntö, joka kattaa kaikki tapaukset, ja visa, jonka avulla se jää mieleen."
sourceHash: "a68ec4320b0d"
---
Debet ja kredit ovat jokaisen kirjauksen kaksi puolta. Niitä pidetään hämmentävinä, koska arkikielessä vastaavia sanoja käytetään toisin (”hyvitimme tiliäsi” kuulostaa hyvältä uutiselta). Kirjanpidossa niillä ei ole hyvää eikä huonoa merkitystä. Ne ovat vain **vasen** ja **oikea**.

## Sääntö

Kirjauksessa luetellaan tilit, ja kullekin merkitään summa joko debet- tai kredit-puolelle. Debet-puolen summien on oltava yhteensä yhtä suuret kuin kredit-puolen summien.

Se, kumpi puoli kasvattaa tiliä, riippuu tilin lajista:

| Tilin laji | Kasvaa puolella | Pienenee puolella |
|---|---|---|
| Varat | Debet | Kredit |
| Kulut | Debet | Kredit |
| Velat | Kredit | Debet |
| Oma pääoma | Kredit | Debet |
| Tulot | Kredit | Debet |

Yksi tapa pitää tämä mielessä: **varat ja kulut kertovat, mihin raha meni, joten ne ovat debet-puolella. Velat, oma pääoma ja tulot kertovat, mistä raha tuli, joten ne ovat kredit-puolella.**

<div data-widget="dc-rule"></div>

## Mistä sääntö tulee

Taulukko ei ole mielivaltainen. Lähde liikkeelle kirjanpidon perusyhtälöstä:

Varat = Velat + Oma pääoma

Voitto kuuluu omistajille, joten kunnes se lasketaan omaan pääomaan, tulot kasvattavat oikeaa puolta ja kulut pienentävät sitä:

Varat = Velat + Oma pääoma + Tulot − Kulut

Siirrä kulut toiselle puolelle:

**Varat + Kulut = Velat + Oma pääoma + Tulot**

Vasemman puolen tililajit kasvavat debet-kirjauksella, ja debet tarkoittaa ”vasenta”. Oikean puolen tililajit kasvavat kredit-kirjauksella, ja kredit tarkoittaa ”oikeaa”. Koska jokaisessa kirjauksessa debet ja kredit ovat yhtä suuret, puolet pysyvät yhtä suurina jokaisen tapahtuman jälkeen.

## Kirjauksen lukeminen

Tässä on 1,200:n myynti laskulla kirjauksena:

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntisaamiset | 1,200.00 | |
| Myyntilaskut | | 1,200.00 |

Lue se näin: ”Asiakas on meille velkaa 1,200 enemmän (varat kasvoivat, siis debet). Ansaitsimme 1,200 (tulot kasvoivat, siis kredit).”

Ja kun asiakas maksaa:

| Tili | Debet | Kredit |
|---|--:|--:|
| Käteinen ja käteisen vastineet | 1,200.00 | |
| Myyntisaamiset | | 1,200.00 |

”Pankkitilin saldo kasvoi (varojen tili debet-puolelle). Asiakas ei ole meille enää velkaa (varojen tili kredit-puolelle, jotta se pienenee).”

## Miksi tiliotteesi näyttää olevan väärin päin

Tiliotteellasi tallettamasi raha näkyy kredit-puolella eli hyvityksenä. Kirjanpidossasi se näkyy debet-puolella. Kumpikin on oikein. Tiliote on laadittu pankin näkökulmasta: talletuksesi on rahaa, jonka pankki on sinulle velkaa, eli pankin velka, ja velat kasvavat kredit-kirjauksella. Sinun kirjanpidossasi sama raha kuuluu varoihin.

## Harjoittele

Kymmenen arkista tapahtumaa. Valitse kussakin tili, jonka debet-puolelle kirjataan, ja tili, jonka kredit-puolelle kirjataan.

<div data-widget="dc-quiz"></div>

## Tarvitsenko tätä Managerin käyttöön?

Päivittäisessä työssä et. Kun kirjaat vuokranmaksun, Manager tietää, että pankkitili pienenee ja kulu kasvaa. Sinä valitset tilin, ja Manager päättelee puolet.

Tarvitset sitä kolmessa paikassa:

- **Kirjanpitoviennit**, joissa kirjoitat debet- ja kredit-summat itse. Katso [Kirjanpitoviennit](/accountants/journal-entries/).
- Joidenkin tilien **alkusaldot**, joissa Manager kysyy, onko saldo debet vai kredit. Varat ovat debet-saldoja. Velat ja oma pääoma ovat kredit-saldoja.
- **Pääkirjan lukeminen.** Napsauta mitä tahansa lukua välilehdellä `Summary`, niin Manager luettelee sen takana olevat tapahtumat sarakkeissa `Debit` ja `Credit`.

::: tip Nopea tarkistus
Jos et ole varma, kummalle puolelle summa kuuluu, kysy, mitä pankkitilille tapahtui, koska se on helppo: saatu raha on debet, maksettu raha on kredit. Toinen tili saa vastakkaisen puolen.
:::
