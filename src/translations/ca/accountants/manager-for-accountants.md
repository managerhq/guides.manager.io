---
title: "Manager per a comptables"
description: "Què té de diferent Manager si ja coneixeu la partida doble. El llibre major, els comptes de control, el tancament de l'exercici i les coses que us sorprendran."
sourceHash: "4dc3ee6ed1d7"
---
Si heu fet servir altres programes de comptabilitat, la major part de Manager us resultarà familiar. Algunes decisions de disseny són prou diferents perquè valgui la pena conèixer-les abans de començar. Aquesta pàgina les enumera i enllaça amb el detall.

## El llibre major es calcula, no es desa

Manager desa documents: rebuts, pagaments, factures, rebuts de sou, assentaments comptables. No desa apunts del llibre major. El llibre major es genera a partir dels documents cada vegada que cal una xifra.

Conseqüències:

- **No hi ha cap pas de comptabilització, ni lots, ni documents pendents de comptabilitzar.** Un document desat ja és al llibre major.
- **Les modificacions tornen a comptabilitzar el passat.** Si canvieu una factura antiga, el compte associat a un article d'inventari, el compte de control d'un client o el percentatge d'un codi d'impost, el llibre major canvia per a totes les transaccions afectades, en les dates originals.
- **Una eliminació no deixa cap assentament d'anul·lació.** La pista d'auditoria és la pantalla `History`, que registra cada creació, modificació i eliminació amb els valors d'abans i de després, i no una cadena d'anul·lacions.
- **La integritat dels períodes és cosa vostra.** Feu servir la [data de bloqueig](/accountants/lock-date/) quan ja hàgiu presentat els comptes d'un període.

## No hi ha tancament de l'exercici

Els comptes de pèrdues i guanys no es tanquen mai contra el patrimoni net. Cada apunt en un compte de pèrdues i guanys es compta, en el mateix moment, a `Retained earnings` al balanç general. Per això, un balanç general a qualsevol data mostra els resultats acumulats amb el resultat fins a aquella data inclòs, i sempre quadra.

Un compte de pèrdues i guanys (a Manager, «Resultats de guanys i pèdues») simplement suma els comptes d'ingressos i de despeses entre dues dates. Un exercici nou comença de zero perquè trieu unes dates noves. Vegeu [Tancament de l'exercici](/accountants/year-end/).

## Els llibres auxiliars són comptes de control, automàticament

Els clients, els proveïdors, els comptes bancaris, els treballadors, els articles d'inventari, els actius fixos, les inversions, els comptes de capital i els comptes especials són llibres auxiliars. Cadascun s'agrupa en un compte de control que Manager crea quan s'hi afegeix el primer registre: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, etcètera.

- No podeu fer cap apunt en un compte de control sense indicar-ne el subcompte. Una línia al compte `Accounts receivable` demana el client. Si falta el subcompte, l'import va a `Suspense`.
- El llibre auxiliar sempre coincideix amb el seu compte de control, perquè són les mateixes dades.
- Podeu crear comptes de control addicionals i assignar-hi clients, comptes bancaris o actius concrets, per exemple per mostrar una targeta de crèdit com a passiu. Vegeu [Comptes de control](/accountants/control-accounts/).

## El pla de comptes comença gairebé buit

No hi ha cap pla de comptes de plantilla ni cap camp de «tipus» de compte. La naturalesa d'un compte depèn d'on el poseu: al costat del balanç, sota `Assets`, `Liabilities` o `Equity`, o al costat de pèrdues i guanys, dins d'un grup d'ingressos o de despeses. L'estructura del compte de pèrdues i guanys la construïu vosaltres mateixos amb grups i subtotals. Vegeu [Pla de comptes](/accountants/chart-of-accounts/).

Els codis de compte són opcionals.

## «Sense classificar» en lloc d'errors de validació

Manager prefereix desar un document incomplet i assenyalar-lo abans que negar-se a desar-lo. Una línia sense compte, un assentament descompensat o un moviment bancari importat sense categoritzar porten l'import sense explicar al compte `Suspense`, que apareix a la pestanya `Summary` només quan té saldo. Vegeu [El compte «Sense classificar»](/accountants/suspense/).

## Comptabilitat per meritació, criteri de caixa quan el demaneu

La comptabilitat es porta sempre pel criteri de meritació. El criteri de caixa és una opció dels informes (`Accounting method`) als estats financers i als informes d'impostos, i es calcula al moment reconeixent cada factura en proporció a l'import pagat. Una sola comptabilitat dona totes dues visions. Vegeu [El benefici no és efectiu](/concepts/profit-vs-cash/).

## Els pagaments s'imputen automàticament, tret que indiqueu una altra cosa

Un rebut anotat al compte `Accounts receivable` d'un client, sense cap factura seleccionada, s'aplica a les factures d'aquell client començant per la que venç abans. El mateix val per als proveïdors. Seleccioneu una factura a la línia si voleu imputar-lo d'una altra manera. Vegeu [Cobrar](/sales/getting-paid/).

## La moneda estrangera es revalora als informes, mai amb un assentament

Els saldos en moneda estrangera (comptes bancaris, clients, proveïdors, treballadors, comptes especials) es tornen a valorar al darrer tipus de canvi igual o anterior a la data de l'informe cada vegada que es genera un informe. La diferència va a `Foreign exchange gains (losses)`. No feu mai cap assentament de revaloració. Al compte de pèrdues i guanys no se separen els imports realitzats dels no realitzats; un informe a part dona la part realitzada. Vegeu [Guanys i pèrdues per diferències de canvi](/currencies/gains-and-losses/).

## Inventari: permanent, amb un càlcul de costos que executeu vosaltres

L'inventari és permanent. Les compres es carreguen a `Inventory on hand`. Les vendes comptabilitzen el cost de vendes en la data de la factura fent servir un cost unitari amb data. Aquests costos unitaris no es mantenen automàticament: heu d'executar `Inventory Cost Correction`, que calcula un cost mitjà ponderat mòbil a partir de l'historial de transaccions i els actualitza. Fins que no ho feu, les vendes d'un article sense cost unitari comptabilitzen un cost zero. Vegeu [Càlcul del cost de l'inventari](/inventory/costing/).

Les quantitats se segueixen en dues dimensions, la propietat i la ubicació física, de manera que es vegin les mercaderies facturades però no lliurades. Vegeu [Les quantitats que controla Manager](/inventory/quantities/).

## La depreciació s'introdueix, no es programa

No hi ha cap procés automàtic de depreciació. Un informe en forma de full de càlcul calcula els imports pel mètode del saldo decreixent i us pot crear l'assentament; qualsevol altre mètode l'heu d'introduir per import. Vegeu [Actius fixos i depreciació](/assets/fixed-assets/).

## Els saldos inicials no tenen data

Els saldos inicials s'introdueixen a `Settings` → `Starting Balances`. Se situen abans de qualsevol transacció amb data i cadascun té com a contrapartida `Retained earnings`, de manera que no cal quadrar cap assentament d'obertura. Els comptes per cobrar i per pagar s'incorporen com a factures impagades individuals. Vegeu [Saldos inicials](/accountants/starting-balances/).

## Treballar amb clients

- Un client que té l'edició d'escriptori us pot enviar un fitxer de còpia de seguretat. L'importeu, hi treballeu i li torneu una còpia de seguretat. Només un dels dos hauria d'introduir dades alhora.
- A l'edició de servidor o al núvol, el client us afegeix com a usuari. Vegeu [Usuaris i permisos](/admin/users-and-permissions/).
- Els canvis massius es fan copiant una llista a un full de càlcul, editant-la i enganxant-la de nou. Vegeu [Llistes i eines massives](/customize/lists-and-bulk-tools/).

## Referència ràpida

| Voleu | Aneu a |
|---|---|
| Veure el balanç de comprovació | `Reports` → `Trial Balance` |
| Veure el llibre major d'un compte | Feu clic al seu saldo a `Summary`, o bé `Reports` → `General Ledger Transactions` |
| Fer un ajust | `Journal Entries` |
| Veure què comptabilitza un document | [Què comptabilitza cada transacció](/reference/postings/) |
| Bloquejar un període | `Settings` → `Lock Date` |
| Veure qui ha canviat què | `History`, a dalt a la dreta dins de l'empresa |
