---
title: "Päris ettevõtte seadistamine"
navTitle: "Seadistamise kontrollnimekiri"
description: "Kontrollnimekiri päris ettevõtte seadistamiseks Manageris sellises järjekorras, mis nõuab kõige vähem ümbertegemist."
sourceHash: "f716d3b98d47"
---
Käi see nimekiri üks kord läbi. Enamik samme võtab minuti. Iga sammu juures on link juhendile, mis seda selgitab.

## Enne kui midagi sisestad

| Samm | Kus | Juhend |
|---|---|---|
| Sisesta ettevõtte nimi, aadress ja logo | `Settings` → `Business Details` | [Paigaldamine ja ettevõtte loomine](/start/install/) |
| Määra baasvaluuta | `Settings` → `Currencies` → `Base Currency` | [Valuutade seadistamine](/currencies/setup/) |
| Määra kuupäeva- ja arvuvormingud | `Settings` → `Date & Number Format` | |
| Lülita sisse vahekaardid, mida vajad | `Customize` | [Vali oma vahekaardid](/start/tabs/) |
| Paigalda oma riigi maksuseadistus, kui see on olemas | `Extensions` ülemisel ribal | [Laiendused](/customize/extensions/) |

## Ehita raamistik

| Samm | Kus | Juhend |
|---|---|---|
| Loo tulu- ja kulukontod | `Settings` → `Chart of Accounts` | [Kontoplaan](/accountants/chart-of-accounts/) |
| Loo käibemaksu koodid, kui lisad arvetele maksu või arvad seda maha | `Settings` → `Tax Codes` | [Käibemaksu koodid](/tax/tax-codes/) |
| Lisa panga- ja kassakontod | `Bank and Cash Accounts` | [Panga- ja kassakontod](/banking/bank-accounts/) |
| Lisa omanikud | `Capital Accounts` | [Kapitalikontod](/assets/capital-accounts/) |
| Lisa kliendid ja tarnijad | `Customers`, `Suppliers` | [Kliendid](/sales/customers/), [Tarnijad](/purchases/suppliers/) |
| Lisa laoartiklid, kui sul on laovaru | `Inventory Items` | [Laoarvestuse alused](/inventory/basics/) |
| Lisa töötajad ja palgalipiku artiklid, kui sul on töötajaid | `Employees`, `Settings` → `Payslip Items` | [Töötajad](/payroll/employees/) |
| Lisa põhivarad | `Fixed Assets` | [Põhivarad](/assets/fixed-assets/) |

## Too sisse oma algseis

Jäta see vahele, kui ettevõte on täiesti uus.

Vali alguskuupäev, tavaliselt majandusaasta või kuu esimene päev. Seejärel sisesta, mis ettevõttel eelmise päeva seisuga oli ja mida ta võlgnes.

| Samm | Kus |
|---|---|
| Pangakontode saldod | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Klientide tasumata arved | Sisesta igaüks vahekaardile `Sales Invoices` selle algse kuupäevaga |
| Tarnijate tasumata arved | Sisesta igaüks vahekaardile `Purchase Invoices` selle algse kuupäevaga |
| Laovaru kogused ja soetusmaksumus | `Settings` → `Starting Balances` → `Inventory Items` |
| Põhivarad: soetusmaksumus ja senine kulum | `Settings` → `Starting Balances` → `Fixed Assets` |
| Laenud, omanike saldod ja muud bilansikontod | `Settings` → `Starting Balances` |

Täielikud juhised on juhendis [Algsaldod](/accountants/starting-balances/).

## Pane dokumendid õigesti välja nägema

| Samm | Kus | Juhend |
|---|---|---|
| Lülita sisse arvete automaatne nummerdamine ja vaikimisi maksetingimused | `Form Defaults` vahekaardil `Sales Invoices` | [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/) |
| Lisa arvetele maksejuhised | `Settings` → `Footers` | [Kujundused ja jalused](/customize/themes-and-footers/) |
| Seadista e-post | `Settings` → `Email Settings` | [E-post](/customize/email/) |

## Kaitse oma tööd

| Samm | Juhend |
|---|---|
| Tee varukoopia ja otsusta, kui sageli sa seda tegema hakkad | [Varundamine ja taastamine](/admin/backup/) |
| Serveri- või pilveversioonis lisa kasutajad ja määra, mida igaüks teha tohib | [Kasutajad ja õigused](/admin/users-and-permissions/) |

## Kontrolli tulemust

Ava vahekaart `Summary`.

- Kas `Cash & cash equivalents` võrdub sinu tegelike pangakontode saldode summaga alguskuupäeval, millele on liidetud või millest on lahutatud see, mida oled pärast seda sisestanud?
- Kas `Accounts receivable` ja `Accounts payable` vastavad sellele, mida kliendid sulle võlgnevad ja mida sina tarnijatele võlgned?
- Kas seal on rida `Suspense`? Kui on, klõpsa sellel ja paranda, mis seal sees on. Vaata [Selgitamata summade konto](/accountants/suspense/).
