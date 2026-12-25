---
title: "Installare Manager e creare un'azienda"
navTitle: "Installare e creare un'azienda"
description: "Scaricare l'edizione desktop, installarla, creare la prima azienda e inserirne i dati."
sourceHash: "33e4dbfb909d"
---
Questa guida usa l'edizione desktop gratuita. Chi usa l'edizione cloud o server può passare direttamente a [Creare un'azienda](#create-a-business): da lì in poi è tutto uguale.

## Scaricare e installare

1. Andare su [www.manager.io/download](https://www.manager.io/download/).
2. Scaricare il file adatto al proprio computer e aprirlo.

| Sistema | Requisiti | File |
|---|---|---|
| Windows | Windows 10 (64 bit) o successivo | `Manager-x64.appx` |
| macOS | macOS 12 o successivo | `Manager-arm64.dmg` per Apple Silicon, `Manager-x64.dmg` per Intel |
| Linux | Ubuntu 20.04, Fedora 38 o successivi (64 bit) | `Manager-x86_64.AppImage` |

Per usarlo non servono né un account, né un codice di licenza, né una connessione a Internet.

## Creare un'azienda

All'avvio Manager mostra la schermata `Businesses`, che elenca tutte le aziende tenute in Manager. La prima volta è vuota.

1. Fare clic su `Add Business`, poi su `Create New Business`.
2. Digitare il nome nel campo `Business Name`.
3. Fare clic su `Create New Business`.

Manager apre la nuova azienda. Sul lato sinistro ci sono quattro schede: `Summary`, `Journal Entries`, `Reports` e `Settings`.

::: tip Un'azienda o più di una?
In Manager un'«azienda» è una contabilità a sé. Chi gestisce due soggetti giuridici distinti crea due aziende. Chi gestisce un solo soggetto con più sedi o attività crea una sola azienda e usa le [divisioni](/accountants/divisions-and-projects/).
:::

## Inserire i dati dell'azienda

1. Aprire la scheda `Settings`.
2. Fare clic su `Business Details`.
3. Inserire il nome e l'indirizzo. Vengono stampati in testa alle fatture e agli altri documenti.
4. Per aggiungere un logo, usare il campo `Image`.
5. Fare clic su `Update`.

`Address` è un unico riquadro, stampato così come viene scritto. Conviene inserirvi tutto ciò che serve ai clienti: indirizzo postale, numero di telefono, indirizzo email. Vi si può mettere anche un numero di identificazione fiscale o di registrazione dell'azienda, che in alternativa può stare in un [campo personalizzato](/customize/custom-fields/) collocato in `Business Details`.

::: note Due nomi
Un'azienda ha due nomi. Quello digitato al momento della creazione è il nome del file ed è ciò che mostra la schermata `Businesses`. `Business Name`, in `Business Details`, è ciò che viene stampato su fatture e rendiconti. Possono essere diversi: un nome breve nell'elenco, la denominazione completa sui documenti. Se `Business Name` resta vuoto, i documenti riportano il primo nome.
:::

## Impostare la valuta e i formati

Sempre in `Settings`:

- `Currencies` → `Base Currency`: inserire il codice (per esempio USD), il nome e il simbolo. La valuta di riferimento è quella in cui sono espressi i rendiconti. Va impostata prima di inserire le transazioni.
- `Date & Number Format`: scegliere come vengono mostrati date, orari e numeri, e con quale giorno inizia la settimana nel calendario da cui si scelgono le date. Questi formati appartengono a questa azienda. Un'altra azienda può usarne di diversi.

Chi opera in più valute potrà leggere più avanti [Come funziona la gestione multivaluta](/currencies/how-it-works/). Per ora non serve.

## I dati vengono salvati mentre si lavora

Non esiste un pulsante Salva per l'azienda nel suo insieme. Ogni volta che in un modulo si fa clic su `Create` o su `Update`, la modifica viene scritta su disco.

Ogni azienda è un unico file, che ha il nome dell'azienda e l'estensione `.manager`. Nell'edizione desktop questi file si trovano in una cartella chiamata `Manager.io` all'interno della cartella Documenti. Per tenerli al sicuro occorre fare dei backup: vedere [Backup e ripristino](/admin/backup/).

## Passi successivi

- [Orientarsi nel programma](/start/tour/)
- [Scegliere le schede](/start/tabs/)
- [Le prime transazioni](/start/first-transactions/)
- [Fare pratica in un'azienda di prova](/start/practice-business/)
