---
title: "Utenti e permessi"
description: "Nelle edizioni server e cloud, assegnare a ogni persona un accesso personale e decidere che cosa può vedere e fare."
sourceHash: "51271923cc98"
---
L'edizione desktop ha un solo utente, che può fare tutto, e nessun accesso con credenziali. Lì la scheda `Users` si limita a spiegare che l'accesso multiutente richiede l'edizione server o cloud.

Nelle **edizioni server e cloud**, ogni persona ha il proprio nome utente e la propria password, e si decide che cosa può vedere ciascuno.

## Due ruoli

| Ruolo | Può |
|---|---|
| `Administrator` | Vedere tutte le aziende. Aggiungere e rimuovere aziende. Aggiungere, modificare e rimuovere utenti |
| `Restricted user` | Vedere solo le aziende assegnate e, all'interno di ciascuna, solo ciò che è stato consentito |

Mantenere basso il numero degli amministratori.

L'utente con il nome utente «administrator» è predefinito. Esiste sempre ed è sempre un amministratore. Gli altri amministratori, aggiunti in seguito, hanno gli stessi poteri.

::: warning Gli amministratori vedono tutte le aziende
Se sullo stesso server o account cloud si tiene la contabilità di più clienti non collegati tra loro, non nominare amministratore il personale di un cliente: vedrebbe gli altri clienti. Alla persona responsabile di un'azienda assegnare il ruolo `Restricted user`, assegnare solo quell'azienda e concedere su di essa `Full access`.
:::

## Aggiungere un utente

1. Fare clic su `Users` nella barra superiore.
2. Fare clic su `New User`.

| Campo | Che cosa inserire |
|---|---|
| `Name` | Il nome della persona |
| `Email address` | Serve per reimpostare la password tramite email |
| `Username` | Ciò che la persona digita per accedere. Viene memorizzato in minuscolo |
| `Password` | La prima password. L'utente può cambiarla |
| `Role` | `Administrator` o `Restricted user` |
| `Businesses` | Per un utente limitato: quali aziende può aprire |
| `Enforce multi-factor authentication` | Richiede all'accesso un codice generato da un'app di autenticazione |

3. Fare clic su `Create`.

Un utente limitato a cui è stata assegnata un'azienda può aprirla, ma al suo interno non vede nulla finché non ne vengono impostati i permessi.

Un utente non deve per forza corrispondere a una sola persona. Un gruppo che condivide le stesse mansioni può condividere un accesso, ma in quel caso `History` non può indicare chi di loro ha fatto una modifica.

## Impostare i permessi

Nella schermata `Users`, fare clic su un'azienda sotto il nome dell'utente. Oppure, all'interno dell'azienda, andare in `Settings` → `User Permissions`.

Scegliere il valore di `Access type`:

| Tipo di accesso | Concede |
|---|---|
| `Full access` | Tutto in quell'azienda, compresi `Backup`, `History`, `Rename` e `Customize` |
| `Custom access` | Solo ciò che viene spuntato |

Con `Custom access` si spuntano singole **schede**, singoli **rendiconti** e singole **impostazioni**. Per ogni scheda si sceglie un livello:

| Livello | L'utente può |
|---|---|
| `View` | Consultare |
| `View, Create` | Consultare e aggiungere |
| `View, Create, Update` | Consultare, aggiungere e modificare |
| `View, Create, Update, Delete` | Fare tutto in quella scheda |

Se si concede l'accesso a `Bank and Cash Accounts`, si può anche limitare l'utente a determinati conti.

### Chi può impostare i permessi

Gli amministratori e qualsiasi utente limitato che abbia `Full access` sull'azienda. Un utente di questo tipo gestisce l'azienda in tutto e per tutto, compresi i permessi degli altri suoi utenti, in `Settings` → `User Permissions`: fare clic su `New User Permissions` e digitare con esattezza il valore di `Username` della persona. Ciò che non può fare è creare utenti o assegnare loro delle aziende. Può farlo solo un amministratore.

I permessi sono memorizzati all'interno dell'azienda, associati al nome utente. Si possono preparare prima che all'utente venga assegnata l'azienda. Hanno effetto quando un amministratore la assegna.

Un utente con `Custom access` non può aprire `User Permissions`. Se un utente con accesso completo cambia il proprio accesso in `Custom access`, non può più tornare indietro. Deve intervenire un amministratore.

### Esempi

| Persona | Permessi |
|---|---|
| Un addetto alle vendite che emette fatture | `Customers`: Visualizza, Crea, Aggiorna. `Sales Invoices` e `Sales Quotes`: Visualizza, Crea, Aggiorna. Nient'altro |
| Un magazziniere | `Inventory Items`: Visualizza. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Visualizza, Crea |
| Un responsabile di produzione | `Inventory Items`: Visualizza. `Production Orders`: Visualizza, Crea |
| Un addetto al recupero crediti che sollecita i pagamenti | `Customers` e `Sales Invoices`: Visualizza. `Receipts`: Visualizza, Crea. `Credit Notes` e `Late Payment Fees`: Visualizza, Crea, Aggiorna. Il rendiconto dello scadenziario clienti. Niente `Summary` |
| Chi si occupa dei dati del personale | Solo `Employees` |
| Un contabile | La maggior parte delle schede con Visualizza, Crea, Aggiorna, Elimina. I rendiconti. Niente `Settings` → `Lock Date` |
| Il commercialista | `Full access` |
| Un titolare che vuole solo consultare | `Summary` e rendiconti: Visualizza |

Il livello `View, Create` senza `Update` è adatto ai record che non devono essere alterati dopo l'inserimento, come gli incassi: la persona può aggiungerne uno, ma per correggerlo deve rivolgersi a qualcun altro. Le schede sensibili, come `Capital Accounts` e `Payslips`, si possono lasciare ai titolari.

Chi non ha accesso a una scheda non la vede. Chi non ha accesso a `Summary` e ai rendiconti non può vedere l'utile dell'azienda.

## Verificare che cosa vede un utente

Nella schermata `Users`, `Impersonate` fa accedere con l'identità di quell'utente, così si vede esattamente ciò che vede lui. Uscire per tornare al proprio account.

## Accedere

Gli utenti vanno all'indirizzo del server o dell'account cloud, inseriscono il nome utente, fanno clic su `Next`, poi inseriscono la password e fanno clic su `Login`.

### Autenticazione a più fattori

Se `Enforce multi-factor authentication` è spuntato, all'accesso successivo l'utente vede un codice QR. Lo scansiona con un'app di autenticazione sul telefono. Da quel momento, per accedere serve anche il codice di sei cifre generato dall'app.

Attivarla almeno per gli amministratori.

### Password

- Gli utenti cambiano la propria password facendo clic sul proprio nome nella barra superiore.
- Un amministratore può impostare una nuova password per chiunque nella schermata `Users`.
- Nell'edizione server, nella schermata di accesso compare il link `Forgot password?` se il server è stato configurato per inviare email. Vedere [Edizione server](/admin/server-edition/).

## Quando qualcuno lascia l'azienda

Eliminare il suo utente nella schermata `Users`, oppure cambiarne la password. Ciò che ha inserito resta, e `History` continua a riportare il suo nome accanto a quelle registrazioni.

## Chi ha fatto che cosa

`History`, in alto a destra in ogni azienda, registra ogni creazione, modifica ed eliminazione con il nome dell'utente e l'ora. Vedere [Cronologia, aggiornamenti e manutenzione](/admin/history-and-updates/).

## Il proprio logo nella schermata di accesso

Nella schermata `Users`, il pulsante con l'immagine accanto a `New User` permette di caricare un logo da mostrare nella pagina di accesso. Il file deve essere un PNG di dimensioni inferiori a 1 MB.

Il logo di accesso è uno solo per l'intera installazione. Lo vedono tutti gli utenti di tutte le aziende, quindi uno studio contabile che ospita i propri clienti può mostrarvi il proprio logo. Non ha nulla a che vedere con il logo stampato sui documenti di un'azienda, che si imposta in `Settings` → `Business Details`.

## Clienti che consultano le proprie fatture

Si tratta di una funzione diversa: un portale clienti. Vedere [Clienti](/sales/customers/).
