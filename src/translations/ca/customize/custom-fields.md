---
title: "Camps personalitzats"
description: "Afegiu els vostres propis camps als formularis: un número de comanda de compra a les factures, un número d'identificació fiscal als clients, un número de sèrie a les línies."
sourceHash: "5227818c96b7"
---
Els formularis de Manager contenen els camps que necessita qualsevol empresa. Els camps personalitzats us permeten afegir-hi els que només necessita la vostra.

Exemples:

- Un «Número de comanda de compra» a les factures de venda
- Un «Número d'identificació fiscal» als clients i proveïdors
- Una llista desplegable «Venedor» a les factures de venda, per obtenir les vendes per persona
- Un «Número de sèrie» a cada línia d'una factura
- Una data de «Fi de la garantia» als actius fixos (a Manager, «Propietat planta i equip»)
- Una foto del producte als articles d'inventari

## Creeu un camp personalitzat

Aneu a `Settings` → `Custom Fields`. Els camps s'organitzen per tipus:

| Tipus | Conté | Exemple |
|---|---|---|
| `Text Custom Fields` | Una sola línia, un paràgraf o una opció d'una llista desplegable | Número de comanda de compra, notes, venedor |
| `Number Custom Fields` | Un número | Pes, hores |
| `Date Custom Fields` | Una data | Fi de la garantia |
| `Checkbox Custom Fields` | Sí o no | «Contracte signat rebut» |
| `Multiple Value Custom Fields` | Diverses opcions d'una llista | Etiquetes |
| `Image Custom Fields` | Una imatge | Foto del producte, signatura |

Obriu el tipus que vulgueu i feu clic a `New Custom Field`.

| Opció | Què fa |
|---|---|
| `Name` | L'etiqueta que es veu al formulari |
| `Placement` | En quins formularis apareix el camp. Un mateix camp es pot posar en diversos: un camp «Número d'identificació fiscal» tant als clients com als proveïdors |
| `Position` | Un número. Els camps amb números més baixos surten primer |
| `Description` | Text d'ajuda que es mostra sota el camp |
| `Show custom field on printed documents` | Imprimeix el camp al document |
| `Show at the top of printed documents` | L'imprimeix a prop de la part superior en lloc de la inferior |
| `Exclude from copying or cloning` | El valor no es conserva quan es clona un document o es copia a un altre tipus |
| `Inactive` | Amaga el camp sense perdre els valors ja introduïts |

Els camps de text també us deixen triar-ne el tipus (una sola línia, paràgraf, llista desplegable) i, per a una llista desplegable, les opcions, una per línia.

## On es poden posar els camps

A les dades de l'empresa; als comptes bancaris, clients, proveïdors, treballadors, articles d'inventari, articles fora d'inventari, actius fixos i intangibles, comptes de capital i comptes especials, codis d'impost i carpetes; i a gairebé tots els tipus de document.

Als pressupostos, comandes de venda, factures de venda, notes de crèdit, notes d'entrega, notes de dèbit, rebuts de mercaderies i transferències d'inventari podeu posar un camp al document en conjunt o bé a **cada línia**.

## Què podeu fer amb un camp personalitzat

| Ús | Com |
|---|---|
| Mostrar-lo com a columna en una llista | `Edit columns` a la pestanya |
| Cercar-hi | El quadre `Search` hi busca |
| Filtrar i totalitzar per aquest camp | Una [consulta avançada](/reports/custom-reports/) |
| Imprimir-lo als documents | `Show custom field on printed documents`, o poseu-lo en un [peu de pàgina o tema](/customize/themes-and-footers/) |
| Donar-li un valor per defecte | `Form Defaults` a la pestanya |
| Obtenir les vendes per aquest camp | `Reports` → `Sales Invoice Totals by Custom Field` |
| Omplir-lo en molts registres alhora | `Batch Update`: consulteu [Llistes i eines massives](/customize/lists-and-bulk-tools/) |

## Els camps personalitzats dels clients passen als seus documents

Un camp del client, com ara el seu número d'identificació fiscal, es pot imprimir a les seves factures mitjançant un peu de pàgina o un tema, de manera que només l'introduïu una vegada.

## Camps numèrics a les línies

Un camp personalitzat numèric posat a les línies mostra un total al peu de la columna en el document imprès. Marqueu `Hide total amount` al camp si un total no té sentit, com en un camp «Amplada».

## Camp personalitzat, projecte, divisió o compte?

| Voleu | Feu servir |
|---|---|
| Anotar informació addicional i potser filtrar per ella | Un camp personalitzat |
| Veure el benefici d'una feina | Un [projecte](/accountants/divisions-and-projects/) |
| Veure un compte de pèrdues i guanys i un balanç d'una sucursal | Una [divisió](/accountants/divisions-and-projects/) |
| Veure un total als estats financers | Un compte |

## Empreses antigues

Les empreses creades fa molt de temps poden tenir els camps a `Settings` → `Obsolete Features` → `Classic Custom Fields`. Els camps nous s'han de crear a `Custom Fields`.
