---
title: "Manager per a comptables"
description: "Què té de diferent Manager si ja coneixeu la partida doble, i per què està fet així. El llibre major, els comptes de control, el tancament de l'exercici i més."
sourceHash: "aa8c8382c328"
---
Si heu fet servir altres programes de comptabilitat, la major part de Manager us resultarà familiar. Algunes coses funcionen d'una altra manera, cadascuna per un motiu. Aquesta pàgina explica quines són i què hi guanyeu, diu clarament on el disseny us deixa feina a vosaltres i enllaça amb el detall.

## El llibre major es calcula, no es desa

Manager desa documents: rebuts, pagaments, factures, rebuts de sou, assentaments comptables. No desa apunts del llibre major. El llibre major es genera a partir dels documents cada vegada que cal una xifra, de manera que el llibre major i els documents no poden discrepar mai.

Què hi guanyeu:

- **Un document desat ja és al llibre major.** No hi ha cap pas de comptabilització, ni lots, ni documents pendents de comptabilitzar que calgui vigilar.
- **Corregiu un error allà on es va cometre.** Corregiu una factura antiga, el compte associat a un article d'inventari, el compte de control d'un client o el percentatge d'un codi d'impost, i totes les transaccions afectades queden bé en la data original. No hi ha anul·lacions ni assentaments nous que calgui explicar més endavant.
- **La pista d'auditoria és completa sense assentaments d'anul·lació.** La pantalla `History` registra cada creació, modificació i eliminació amb els valors d'abans i de després.
- **Vosaltres decidiu quan un període és definitiu.** Fixeu la [data de bloqueig](/accountants/lock-date/) quan ja hàgiu presentat els comptes d'un període, i res d'aquella data o anterior no podrà canviar.

## El tancament de l'exercici no necessita cap assentament de tancament

Els comptes de pèrdues i guanys no es tanquen mai contra el patrimoni net, perquè no cal. Cada apunt en un compte de pèrdues i guanys es compta, en el mateix moment, a `Retained earnings` al balanç general. Per això, un balanç general a qualsevol data mostra els resultats acumulats amb el resultat fins a aquella data inclòs, i sempre quadra.

Un compte de pèrdues i guanys (a Manager, «Resultats de guanys i pèdues») suma els comptes d'ingressos i de despeses entre dues dates qualssevol, de manera que un exercici nou comença de zero perquè trieu unes dates noves. No hi ha cap procés de tancament per executar ni res per reobrir si cal corregir una xifra d'un exercici anterior. Qualsevol període es presenta de la mateixa manera: un exercici econòmic, un any natural o els darrers dotze mesos. Vegeu [Tancament de l'exercici](/accountants/year-end/).

## Els llibres auxiliars són comptes de control, automàticament

Els clients, els proveïdors, els comptes bancaris, els treballadors, els articles d'inventari, els actius fixos, les inversions, els comptes de capital i els comptes especials són llibres auxiliars. Cadascun s'agrupa en un compte de control que Manager crea quan s'hi afegeix el primer registre: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, etcètera.

- No podeu fer cap apunt en un compte de control sense indicar-ne el subcompte. Una línia al compte `Accounts receivable` demana el client. Si falta el subcompte, l'import va a `Suspense`.
- El llibre auxiliar sempre coincideix amb el seu compte de control, perquè són les mateixes dades.
- Podeu crear comptes de control addicionals i assignar-hi clients, comptes bancaris o actius concrets, per exemple per mostrar una targeta de crèdit com a passiu. Vegeu [Comptes de control](/accountants/control-accounts/).

## El pla de comptes el dissenyeu vosaltres

El pla de comptes gairebé no té cap estructura fixa. L'estructura del compte de pèrdues i guanys la construïu vosaltres mateixos amb grups, grups niats i subtotals, de manera que un compte esglaonat amb el marge brut, el resultat d'explotació i qualsevol altre subtotal que presenteu és qüestió d'ordenar-lo. No hi ha cap camp de «tipus» de compte: la naturalesa d'un compte depèn d'on el poseu, al costat del balanç, sota `Assets`, `Liabilities` o `Equity`, o al costat de pèrdues i guanys, dins d'un grup d'ingressos o de despeses. Per això, el tipus d'un compte i el seu lloc als estats no poden discrepar.

Pel mateix motiu no hi ha cap pla de comptes de plantilla. Una empresa nova comença amb només uns quants comptes, i els comptes de control apareixen a mesura que es fan servir les funcions, de manera que el pla conté el que l'empresa necessita en lloc d'una llista predeterminada que calgui esporgar. El cost és que la configuració inicial és una feina que feu a mà. Vegeu [Pla de comptes](/accountants/chart-of-accounts/).

Els codis de compte són opcionals.

## Les anotacions incompletes es desen i s'assenyalen, no es rebutgen

Manager desa un document incomplet i l'assenyala en lloc de negar-se a desar-lo. Una línia sense compte, un assentament descompensat o un moviment bancari importat sense categoritzar porten l'import sense explicar al compte `Suspense`. No es perd mai feina perquè falti un detall, la comptabilitat continua quadrant i tot el que demana atenció és en un sol lloc. El compte `Suspense` apareix a la pestanya `Summary` només quan té saldo, de manera que una comptabilitat neta no el mostra. Vegeu [El compte «Sense classificar»](/accountants/suspense/).

## Comptabilitat per meritació, criteri de caixa quan el demaneu

La comptabilitat es porta sempre pel criteri de meritació. El criteri de caixa és una opció dels informes (`Accounting method`) als estats financers i als informes d'impostos, i es calcula al moment reconeixent cada factura en proporció a l'import pagat. Una sola comptabilitat dona totes dues visions. Vegeu [El benefici no és efectiu](/concepts/profit-vs-cash/).

## Els pagaments s'imputen automàticament, tret que indiqueu una altra cosa

Un rebut anotat al compte `Accounts receivable` d'un client, sense cap factura seleccionada, s'aplica a les factures d'aquell client començant per la que venç abans. El mateix val per als proveïdors. Seleccioneu una factura a la línia si voleu imputar-lo d'una altra manera. Vegeu [Cobrar](/sales/getting-paid/).

## La moneda estrangera es revalora als informes, mai amb un assentament

Els saldos en moneda estrangera (comptes bancaris, clients, proveïdors, treballadors, comptes especials) es tornen a valorar al darrer tipus de canvi igual o anterior a la data de l'informe cada vegada que es genera un informe. La diferència va a `Foreign exchange gains (losses)`. Per això, un balanç general a qualsevol data ja està revalorat: no hi ha cap assentament de revaloració de final de mes per fer ni cap per anul·lar el mes següent.

El compte de pèrdues i guanys mostra una sola xifra per a les diferències de canvi, realitzades i no realitzades juntes. El total es calcula de pressa. El desglossament no, perquè obliga a recórrer totes les transaccions en moneda estrangera del període, de manera que només es calcula quan el demaneu, en un informe a part. Així els estats financers continuen sent ràpids, i el desglossament continua sent una anàlisi del total, no un apunt a la vostra comptabilitat. Vegeu [Guanys i pèrdues per diferències de canvi](/currencies/gains-and-losses/).

## Inventari: permanent, i els costos només canvien quan ho dieu vosaltres

L'inventari és permanent. Les compres es carreguen a `Inventory on hand`. Les vendes comptabilitzen el cost de vendes en la data de la factura fent servir un cost unitari amb data. Els costos unitaris s'actualitzen quan executeu `Inventory Cost Correction`, que calcula un cost mitjà ponderat mòbil a partir de l'historial de transaccions i us mostra què proposa canviar abans de desar res.

Aquest pas és deliberat. Si els costos es recalculessin automàticament, una compra amb data anterior canviaria sense avisar el cost de vendes dels mesos posteriors, possiblement en períodes dels quals ja heu presentat els comptes. Molts sistemes ho eviten no recalculant mai els costos després d'una anotació amb data anterior, cosa que us deixa sense cap manera de corregir un error real. Manager us permet corregir retroactivament, però només quan ho decidiu i després d'haver vist els canvis. Com que els costos unitaris són xifres desades, la vostra comptabilitat tampoc no es mou només perquè una versió nova de Manager calculi el cost d'una altra manera.

El que us demana: executeu-la amb regularitat, i abans de presentar comptes. Fins que no ho feu, les vendes d'un article sense cost unitari comptabilitzen un cost zero. Vegeu [Càlcul del cost de l'inventari](/inventory/costing/).

Les quantitats se segueixen en dues dimensions, la propietat i la ubicació física, de manera que es vegin les mercaderies facturades però no lliurades, i també les lliurades però no facturades.

La propietat segueix la factura, no el moviment de les mercaderies. Una factura de venda comptabilitza la venda i el cost de vendes. Una nota d'entrega no comptabilitza res. Per tant, les mercaderies que heu lliurat però no heu facturat continuen a `Inventory on hand` i encara no se'n registra cap ingrés. Pel costat de les compres, les mercaderies que heu rebut però que no us han facturat no són a `Inventory on hand` i no es registra cap deute amb el proveïdor.

És una simplificació deliberada. Un sol document decideix tots els apunts, de manera que una nota d'entrega o un rebut de mercaderies es pot introduir, canviar o deixar de banda sense moure el saldo de cap compte, i una empresa que no en fa servir mai té igualment una comptabilitat correcta.

El que us demana: si una venda s'ha de reconèixer quan surten les mercaderies, poseu a la factura la data d'aquell dia. `Qty to invoice` i `Qty awaiting invoice` mostren què s'ha mogut sense factura, perquè ho pugueu comprovar abans de presentar comptes. Vegeu [Les quantitats que controla Manager](/inventory/quantities/).

## La depreciació s'introdueix, no es programa

Manager no guarda cap pla de depreciació per a cada actiu i no comptabilitza la depreciació pel seu compte. Introduïu la depreciació de cada període, de manera que a la comptabilitat no hi arriba res que no hàgiu vist. Un informe en forma de full de càlcul calcula els imports pel mètode del saldo decreixent i us pot crear l'assentament; per a qualsevol altre mètode, calculeu l'import i l'introduïu. Amb molts actius, això és més feina que un procés programat. Vegeu [Actius fixos i depreciació](/assets/fixed-assets/).

## Els saldos inicials no tenen data

Els saldos inicials s'introdueixen a `Settings` → `Starting Balances`. Se situen abans de qualsevol transacció amb data i cadascun té com a contrapartida `Retained earnings`, de manera que no cal quadrar cap assentament d'obertura i els podeu introduir secció per secció, en qualsevol ordre. Els comptes per cobrar i per pagar s'incorporen com a factures impagades individuals. Vegeu [Saldos inicials](/accountants/starting-balances/).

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
