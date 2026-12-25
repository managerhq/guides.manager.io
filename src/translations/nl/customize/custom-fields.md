---
title: "Eigen velden"
description: "Voeg je eigen velden toe aan formulieren: een inkoopordernummer op facturen, een btw-nummer bij klanten, een serienummer op factuurregels."
sourceHash: "5227818c96b7"
---
De formulieren van Manager bevatten de velden die elk bedrijf nodig heeft. Met eigen velden voeg je de velden toe die alleen jouw bedrijf nodig heeft.

Voorbeelden:

- Een “Inkoopordernummer” op verkoopfacturen
- Een “Btw-nummer” bij klanten en leveranciers
- Een keuzelijst “Verkoper” op verkoopfacturen, om de omzet per persoon te rapporteren
- Een “Serienummer” op elke regel van een factuur
- Een datum “Einde garantie” bij vaste activa
- Een productfoto bij voorraadartikelen

## Een eigen veld aanmaken

Ga naar `Settings` → `Custom Fields`. De velden zijn ingedeeld naar soort:

| Soort | Bevat | Voorbeeld |
|---|---|---|
| `Text Custom Fields` | Eén regel, een alinea of een keuze uit een keuzelijst | Inkoopordernummer, notities, verkoper |
| `Number Custom Fields` | Een getal | Gewicht, uren |
| `Date Custom Fields` | Een datum | Einde garantie |
| `Checkbox Custom Fields` | Ja of nee | “Getekend contract ontvangen” |
| `Multiple Value Custom Fields` | Meerdere keuzes uit een lijst | Labels |
| `Image Custom Fields` | Een afbeelding | Productfoto, handtekening |

Open de soort die je wilt en klik op `New Custom Field`.

| Instelling | Wat het doet |
|---|---|
| `Name` | De naam van het veld op het formulier |
| `Placement` | Op welke formulieren het veld verschijnt. Eén veld kan op meerdere formulieren staan: een veld “Btw-nummer” bij zowel klanten als leveranciers |
| `Position` | Een getal. Velden met een lager getal komen eerst |
| `Description` | Helptekst die onder het veld wordt getoond |
| `Show custom field on printed documents` | Drukt het veld af op het document |
| `Show at the top of printed documents` | Drukt het bovenaan af in plaats van onderaan |
| `Exclude from copying or cloning` | De waarde wordt niet overgenomen wanneer een document wordt gedupliceerd of naar een ander type wordt gekopieerd |
| `Inactive` | Verbergt het veld zonder dat de al ingevulde waarden verloren gaan |

Bij tekstvelden kies je ook het type (één regel, alinea, keuzelijst) en, voor een keuzelijst, de opties, één per regel.

## Waar je velden kunt plaatsen

Bij de bedrijfsgegevens; bij bankrekeningen, klanten, leveranciers, werknemers, voorraadartikelen, niet-voorraadartikelen, vaste en immateriële vaste activa, kapitaalrekeningen en bijzondere rekeningen, btw-tarieven en mappen; en op bijna elke soort document.

Bij verkoopoffertes, orders, facturen, creditnota's, pakbonnen, debetnota's, goederenontvangsten en voorraadverplaatsingen kun je een veld op het document als geheel plaatsen of op **elke regel**.

## Wat je met een eigen veld kunt doen

| Toepassing | Hoe |
|---|---|
| Als kolom in een lijst tonen | `Edit columns` op het tabblad |
| Erop zoeken | Het vak `Search` zoekt er ook in |
| Erop filteren en totaliseren | Een [geavanceerde zoekopdracht](/reports/custom-reports/) |
| Op documenten afdrukken | `Show custom field on printed documents`, of zet het in een [voettekst of sjabloon](/customize/themes-and-footers/) |
| Een standaardwaarde geven | `Form Defaults` op het tabblad |
| De omzet erop rapporteren | `Reports` → `Sales Invoice Totals by Custom Field` |
| Voor veel records tegelijk invullen | `Batch Update`: zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/) |

## Eigen velden van klanten komen op hun documenten

Een veld bij de klant, zoals het btw-nummer, kun je via een voettekst of sjabloon op de facturen van die klant afdrukken. Zo vul je het maar één keer in.

## Getalvelden op regels

Een eigen getalveld dat op regels is geplaatst, toont op het afgedrukte document een totaal onder aan de kolom. Vink bij het veld `Hide total amount` aan als een totaal geen zin heeft, zoals bij een veld “Breedte”.

## Eigen veld, project, divisie of rekening?

| Je wilt | Gebruik |
|---|---|
| Extra informatie vastleggen en er misschien op filteren | Een eigen veld |
| De winst van een opdracht zien | Een [project](/accountants/divisions-and-projects/) |
| Een winst- en verliesrekening en balans van een vestiging zien | Een [divisie](/accountants/divisions-and-projects/) |
| Een totaal in de jaarrekening zien | Een rekening |

## Oudere bedrijven

Bij bedrijven die lang geleden zijn aangemaakt, kunnen de velden onder `Settings` → `Obsolete Features` → `Classic Custom Fields` staan. Nieuwe velden maak je aan onder `Custom Fields`.
