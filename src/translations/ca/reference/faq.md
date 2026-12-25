---
title: "Preguntes i problemes habituals"
navTitle: "Preguntes habituals"
description: "Respostes breus a les preguntes que es fan més sovint, cadascuna amb un enllaç a la guia completa."
sourceHash: "2faf14128f93"
---
## Primers passos

**L'edició d'escriptori és realment gratuïta?** Sí. Té totes les funcions, sense límit de temps i sense registre. Consulteu [Què és Manager?](/start/what-is-manager/).

**On són les meves dades?** En un fitxer per empresa, a la carpeta `Manager.io` dins de la vostra carpeta Documents. Consulteu [Moure una empresa](/admin/moving-data/).

**On és el botó de desar?** Per a l'empresa no n'hi ha cap. Cada formulari es desa quan fas clic a `Create` o a `Update`.

**Només veig quatre pestanyes.** Feu clic a `Customize`, sota les pestanyes, i marqueu les que necessiteu. Consulteu [Trieu les pestanyes](/start/tabs/).

**No trobo un camp que esmenta una guia.** Els camps apareixen quan es poden fer servir. `Tax Code` necessita que hi hagi un codi d'impost; `Currency` necessita una moneda estrangera; `Division` necessita una divisió; `Control account` necessita un compte de control personalitzat. D'altres s'amaguen darrere d'una casella de selecció del formulari.

**Poden dues persones fer servir l'edició d'escriptori alhora?** No. Feu servir l'edició de servidor o l'edició al núvol. Consulteu [Usuaris i permisos](/admin/users-and-permissions/).

## La pestanya Resum

**Hi ha un compte anomenat Sense classificar.** Hi ha alguna cosa incompleta. Feu clic al saldo i corregiu cada transacció. Consulteu [El compte «Sense classificar»](/accountants/suspense/).

**El benefici sembla massa alt.** Comproveu, per ordre: que el període de Resum no abasti més d'un any ([La pestanya Resum](/reports/summary/)); préstecs o diners del propietari registrats com a ingressos ([Ni ingrés ni despesa](/concepts/not-income-not-expense/)); cobraments de clients registrats com a vendes a més de la factura ([Cobrar](/sales/getting-paid/)); articles d'inventari sense cost unitari ([Càlcul del cost de l'inventari](/inventory/costing/)).

**El benefici sembla massa baix.** Equips o existències registrats com a despesa; pagaments a proveïdors registrats com a despesa a més de la factura de compra; pagaments de sous registrats com a despesa a més del rebut de sou.

**El saldo del banc és correcte, però el benefici no coincideix amb el que tinc al banc.** Són coses diferents. Consulteu [El benefici no és efectiu](/concepts/profit-vs-cash/).

**Com començo un nou exercici?** Canvieu la data `From` a la pestanya `Summary`. No cal res més. Consulteu [Tancament de l'exercici](/accountants/year-end/).

**Resultats acumulats canvia cada dia.** Inclou el benefici fins avui. Manager funciona així. Consulteu [Tancament de l'exercici](/accountants/year-end/).

**Hi ha un saldo a Transferències entre comptes.** Falta un dels dos costats d'una transferència. Consulteu [Transferències entre comptes](/banking/transfers/).

## Banc

**El saldo de Manager no coincideix amb el del meu banc.** Compareu amb l'extracte el `Cleared balance`, no l'`Actual balance`, i després feu la conciliació. Consulteu [Conciliació bancària](/banking/reconciliation/).

**He importat un extracte dues vegades.** Les línies amb la mateixa data i el mateix import que transaccions ja liquidades s'ometen, de manera que normalment no es duplica res. Consulteu [Importar extractes bancaris](/banking/import-bank-statements/).

**Com registro una targeta de crèdit?** Com un compte bancari en un compte de control de passiu. Consulteu [Comptes bancaris i d'efectiu](/banking/bank-accounts/).

**Com registro un préstec?** Els diners rebuts van a un compte de passiu, no a ingressos. Consulteu [Comptes especials](/assets/special-accounts/).

## Vendes i compres

**Una factura continua apareixent com a no pagada després d'haver registrat el pagament.** Probablement el rebut es va registrar en un compte d'ingressos. Ha d'anar a `Accounts receivable` → el client. Consulteu [Cobrar](/sales/getting-paid/).

**Un client ha pagat per avançat.** Registreu el rebut a `Accounts receivable` → el client. S'aplicarà a la seva pròxima factura. Consulteu [Cobrar](/sales/getting-paid/).

**Com reemborso un client?** Per a una venda facturada: una nota de crèdit i després un pagament a `Accounts receivable`. Per a una venda al comptat registrada com a rebut: un rebut negatiu. Consulteu [Notes de crèdit i reemborsaments](/sales/credit-notes/).

**Com aconsegueixo que les factures es numerin automàticament?** Marqueu `Automatic reference`, i definiu-ho a `Form Defaults` perquè estigui sempre activat. Consulteu [Factures de venda](/sales/sales-invoices/).

**El número automàtic de factura ha saltat a un número enorme.** Una factura anterior té una referència amb lletres o signes de puntuació, com ara «INV2018-45». Manager només en llegeix els dígits, de manera que compta com a 201845. Canvieu aquesta referència per un número simple. Consulteu [Llistes i eines massives](/customize/lists-and-bulk-tools/).

**Com poso les meves dades bancàries a les factures?** Amb un peu de pàgina. Consulteu [Temes i peus de pàgina](/customize/themes-and-footers/).

**Puc enviar altres fitxers amb una factura enviada per correu electrònic?** Sí. Primer adjunteu-los a la factura i després marqueu-los a la pantalla del correu. Consulteu [Correu electrònic](/customize/email/).

**Puc veure si el client ha obert el meu correu?** No. `Emails` mostra què s'ha enviat, a qui i quan.

**Puc posar el nom del client en una plantilla de correu?** No. L'únic marcador de posició és `{{reference}}`, el número del document. Consulteu [Correu electrònic](/customize/email/).

**Com dono de baixa un deute incobrable?** Consulteu [Assentaments comptables](/accountants/journal-entries/).

**Com registro un descompte?** A la factura, activeu la columna de descompte. Un cop emesa la factura, emeteu una nota de crèdit.

## Inventari

**La Quantitat física (disponible) no canvia mai.** Marqueu `Also acts as delivery note` a les factures de venda i `Also acts as goods receipt` a les factures de compra, o feu servir notes d'entrega i rebuts de mercaderies. Consulteu [Les quantitats que controla Manager](/inventory/quantities/).

**El cost de vendes és zero.** Executeu `Inventory Cost Correction`. Consulteu [Càlcul del cost de l'inventari](/inventory/costing/).

**Hi ha un saldo a Liquidació negativa d'inventari.** Consulteu [Problemes amb l'inventari](/inventory/troubleshooting/).

**Quina diferència hi ha entre Quantitat física (disponible) i Quantitat en propietat?** La física és la que teniu físicament. La que és en propietat és la que us pertany. Consulteu [Les quantitats que controla Manager](/inventory/quantities/).

## Impostos

**S'afegeix l'impost quan els meus preus ja l'inclouen.** Marqueu `Amounts are tax inclusive` a la factura. Consulteu [Impostos a les transaccions](/tax/tax-on-transactions/).

**Com registro el pagament de la meva liquidació d'impostos?** Un pagament a `Tax payable`, sense codi d'impost. Consulteu [Informes d'impostos](/tax/tax-reports/).

**El tipus impositiu ha canviat.** Creeu un codi d'impost nou. No editeu l'antic. Consulteu [Codis d'impost](/tax/tax-codes/).

**Una part d'una despesa és privada.** Dividiu-la en dues línies: la part de l'empresa amb el codi d'impost i la part privada sense cap, anotada al compte del propietari. Consulteu [Impostos a les transaccions](/tax/tax-on-transactions/).

**Compro a l'estranger i he de liquidar jo mateix l'impost.** Feu servir un codi d'impost amb la casella `Reverse charged` marcada. Consulteu [Codis d'impost](/tax/tax-codes/).

**Un client ha pagat menys perquè ha retingut impostos.** Registreu la retenció a la factura de venda, no al rebut. Consulteu [Retenció d'impostos](/tax/withholding-tax/).

## Sous

**El saldo de Compte compensacions per a salaris no para de créixer.** Probablement els pagaments de sous van a un compte de despeses. Han d'anar a `Employee clearing account` → el treballador. Consulteu [Rebuts de sou](/payroll/payslips/).

**Manager calcula els impostos sobre els sous?** No. Els imports els introduïu vós. Consulteu [Rebuts de sou](/payroll/payslips/).

## Moneda

**Un saldo en moneda estrangera mostra un guany o una pèrdua enormes.** Falta un tipus de canvi o està invertit. Consulteu [Guanys i pèrdues per diferències de canvi](/currencies/gains-and-losses/).

**Com facturo en una altra moneda?** Definiu la `Currency` del client. Consulteu [Configurar les monedes](/currencies/setup/).

## Dades

**Com faig una còpia de seguretat?** Amb `Backup`, a la part superior dreta de l'empresa. Consulteu [Còpies de seguretat i restauració](/admin/backup/).

**He suprimit una cosa per error.** Mireu a `History`. Consulteu [Historial i actualitzacions](/admin/history-and-updates/).

**Com envio la comptabilitat al meu comptable?** Amb un fitxer de còpia de seguretat, o afegiu-lo com a usuari. Consulteu [Moure una empresa](/admin/moving-data/).

**Puc importar dades d'un full de càlcul?** Sí, amb `Batch Create`. Consulteu [Llistes i eines massives](/customize/lists-and-bulk-tools/).

**Puc exportar a un full de càlcul?** Sí: `Copy to clipboard` en qualsevol llista o informe.

**Puc escriure una operació en un camp d'import?** Sí. Escriviu `1200/12` o `(40+25)*2` i Manager fa servir el resultat. Consulteu [Llistes i eines massives](/customize/lists-and-bulk-tools/).

**La cerca no troba res, però sé que el registre hi és.** La cerca només mira a les columnes que es mostren. Afegiu la columna amb `Edit columns`. Consulteu [Llistes i eines massives](/customize/lists-and-bulk-tools/).


**Manager diu que cal una versió més recent.** El fitxer s'ha desat amb una versió més recent. Actualitzeu el programa. Consulteu [Historial i actualitzacions](/admin/history-and-updates/).

## Encara no us en sortiu?

Cerqueu en aquestes guies amb el quadre de la part superior de la pàgina, o pregunteu al [fòrum](https://forum.manager.io).
