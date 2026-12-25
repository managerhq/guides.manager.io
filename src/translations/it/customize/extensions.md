---
title: "Estensioni"
description: "Componenti aggiuntivi che configurano le imposte del proprio Paese, costruiscono un piano dei conti, forniscono temi per i documenti e altro ancora."
sourceHash: "388f8d754fd8"
---
Le estensioni aggiungono a Manager funzioni che non sono incluse per tutti: configurazioni e dichiarazioni fiscali specifiche per Paese, piani dei conti già pronti, modelli grafici per i documenti e strumenti per compiti particolari.

## Trovare e aprire un'estensione

Fare clic su `Extensions` nella barra superiore. L'elenco mostra le estensioni disponibili, raggruppate per area geografica e adattate alla lingua in uso.

Vi si trovano, tra l'altro:

| Tipo | Esempi |
|---|---|
| Strumenti di configurazione | Un generatore di piani dei conti; uno strumento che copia la configurazione da un'azienda a un'altra |
| Aspetto | Temi per i documenti |
| Pacchetti per Paese | Codici di tassazione, dichiarazioni fiscali e strumenti per le paghe per determinati Paesi, tra cui Australia, Regno Unito, Irlanda, Nuova Zelanda, Paesi Bassi, Sudafrica, Emirati Arabi Uniti, Arabia Saudita, Bahrein, Oman e Ghana |
| Comunità | Estensioni scritte da altri utenti |

Fare clic su un'estensione per aprirla. Si apre in un pannello accanto all'area di lavoro.

::: tip Cominciare da qui durante la configurazione
Se esiste un pacchetto per il proprio Paese, eseguirlo prima di creare a mano i codici di tassazione. Fa risparmiare tempo e imposta correttamente le categorie di rapporto.
:::

## Che cosa può fare un'estensione

Un'estensione è una piccola pagina web che lavora con i dati dell'azienda attraverso l'interfaccia di programmazione di Manager. Agisce **a nome dell'utente**: può vedere e modificare solo ciò che è consentito all'utente che la usa. Non può attribuirsi un accesso più ampio.

Ciò significa anche che un'estensione può modificare i dati. Prima di eseguirne una che apporta modifiche, fare un [backup](/admin/backup/).

## Pulsanti personalizzati

Un pulsante personalizzato colloca un'estensione in una determinata schermata, così è a portata di clic dove serve.

Andare in `Settings` → `Custom Buttons` e fare clic su `New Custom Button`.

| Campo | Che cosa inserire |
|---|---|
| `Name` | L'etichetta del pulsante |
| Origine | Un indirizzo web esterno che inizia con https, oppure il codice HTML della pagina stessa |
| `Placement` | La schermata in cui compare il pulsante, per esempio la visualizzazione della fattura di vendita |

## Scrivere la propria estensione

Chi sa scrivere una pagina web sa scrivere un'estensione. Questa comunica con Manager attraverso la stessa interfaccia descritta in [L'API](/admin/api/). La documentazione per gli sviluppatori si trova su [www.manager.io](https://www.manager.io/extend/).

## Vecchie estensioni basate su script

Le aziende che usavano il tipo di estensione precedente le trovano in `Settings` → `Obsolete Features`. Vengono mantenute perché i vecchi file continuino a funzionare e non vanno usate per nulla di nuovo.
