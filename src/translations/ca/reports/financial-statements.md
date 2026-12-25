---
title: "Estats financers"
description: "Creeu un compte de pèrdues i guanys, un balanç general, un estat de fluxos de tresoreria i un estat de variacions del patrimoni net, amb columnes comparatives."
sourceHash: "3a6493047119"
---
Els estats financers són els informes que lliureu als propietaris, als bancs i a les administracions tributàries. Són a la pestanya `Reports`, sota `Financial Statements`.

## Com funcionen els informes a Manager

Els informes es desen, igual que els documents.

1. Feu clic al nom d'un informe. Veureu els informes d'aquell tipus que heu creat abans.
2. Feu clic a `New Report`.
3. Ompliu el formulari i feu clic a `Create`.

L'informe es calcula de nou cada vegada que l'obriu, de manera que sempre reflecteix les vostres dades actuals. Per fer la versió d'aquest any, obriu la de l'any passat, feu clic a `Clone` i canvieu les dates.

El que Manager desa és la definició de l'informe: les dates, el títol, les columnes i les opcions. No en desa les xifres. D'això se'n deriven dues coses:

- Suprimir un informe desat no fa perdre res. El podeu tornar a crear i obtindreu les mateixes xifres, perquè les transaccions no s'han tocat.
- Podeu preparar un informe per a tot l'any el primer dia de l'any. Cada vegada que l'obriu, mostrarà el que porteu d'any.

Podeu fer clic a qualsevol xifra d'un informe per veure les transaccions que hi ha al darrere. Des d'un informe podeu fer servir `Print` per imprimir-lo, `PDF` per generar un PDF, `Email` per enviar-lo per correu electrònic o `Copy to clipboard` per enganxar-lo en un full de càlcul.

## Opcions que comparteixen la majoria d'informes

| Opció | Què fa |
|---|---|
| `Title`, `Description` | L'encapçalament de l'informe |
| Columnes | Un o més períodes. Vegeu més avall |
| `Accounting method` | `Accrual basis` o `Cash basis`. Consulteu [El benefici no és efectiu](/concepts/profit-vs-cash/) |
| `Rounding` | Arrodoneix les xifres, per exemple a unitats senceres o a milers |
| `Groups to collapse` | Mostra un grup de comptes com una sola línia |
| `Show account codes` | Mostra els codis al costat dels noms dels comptes |
| `Exclude zero balances` | Omet els comptes buits |
| `Footer` | Text a la part inferior |

## Columnes comparatives

Un informe pot tenir diverses columnes. Cada columna té les seves pròpies dates i, en alguns informes, la seva pròpia divisió.

Feu clic a `Add comparative column` per afegir-ne una. Usos:

| Què voleu | Columnes |
|---|---|
| Aquest any comparat amb l'any passat | Dues columnes amb les dates de cada any |
| Mes a mes | Dotze columnes, una per mes |
| Sucursal per sucursal | Una columna per [divisió](/accountants/divisions-and-projects/), amb les mateixes dates |
| El mes i l'acumulat | Una columna per al mes i una altra per a l'acumulat de l'any |

## Compte de pèrdues i guanys

Els ingressos menys les despeses d'un període. Cada columna té les dates `From` i `To`, un nom opcional i una divisió opcional.

La seva estructura, inclosos els subtotals com ara el marge brut, prové de la part de pèrdues i guanys del vostre [pla de comptes](/accountants/chart-of-accounts/).

Com es llegeix:

| Línia | Pregunta que respon |
|---|---|
| Vendes menys cost de vendes = marge brut | Veneu per més del que us costen les mercaderies? |
| Marge brut menys despeses d'explotació | Aquest marge cobreix el cost de fer funcionar l'empresa? |
| `Net profit (loss)` | El que queda |

L'informe `Profit and Loss Statement by Group` mostra el detall d'un grup, cosa que és útil quan l'informe principal té aquest grup col·lapsat.

## Balanç general

Els actius, els passius i el patrimoni net en una data. Cada columna té una sola data, al camp `Date`.

L'opció `Layout` en controla la disposició:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

El compte `Retained earnings` inclou tot el benefici fins a la data de l'informe. No hi ha cap línia separada de «resultat de l'exercici»: per a aquest desglossament feu servir l'estat de variacions del patrimoni net.

L'informe `Balance Sheet by Group` mostra el detall d'un grup.

## Estat de fluxos de tresoreria

Explica per què ha canviat el saldo bancari al llarg d'un període, en tres seccions:

| Secció | Contingut habitual |
|---|---|
| Activitats d'operació | Diners dels clients, diners per a proveïdors i personal, impostos |
| Activitats d'inversió | Compra i venda d'equips i d'inversions |
| Activitats de finançament | Préstecs rebuts i retornats, aportacions i retirades dels propietaris |

Té dues formes: `Direct method`, que detalla l'efectiu cobrat i pagat, i `Indirect method`, que parteix del benefici i l'ajusta per les partides que no són efectiu.

La secció on van a parar els moviments d'un compte es defineix al mateix compte, al camp `Cash Flow Statement`. Els grups de l'estat es creen a `Settings` → `Cash Flow Statement Groups`.

## Estat de variacions del patrimoni net

Per a cada compte de patrimoni net al llarg d'un període: el saldo a l'inici, els moviments i el saldo al final. Per al compte `Retained earnings` mostra el benefici o la pèrdua del període en una línia pròpia. Aquí és on veieu el benefici de l'any separat del dels anys anteriors.

## El balanç de comprovació i el llibre major

Sota `General Ledger`:

| Informe | Què mostra |
|---|---|
| `Trial Balance` | Tots els comptes amb el seu saldo deutor o creditor. El total del deure és igual al total de l'haver |
| `General Ledger Summary` | Per a cada compte: el saldo inicial, els càrrecs, els abonaments i el saldo final |
| `General Ledger Transactions` | Tots els apunts, de tots els comptes o d'un de sol |

Són els que us demanarà un comptable o un auditor.

## Estats a partir de xifres que ja teniu

De vegades necessiteu un estat d'un període que no s'ha introduït mai a Manager: un banc us demana el compte de pèrdues i guanys de l'any passat, o voleu tenir anys anteriors com a columnes comparatives. Si en sabeu els totals, per exemple per un full de càlcul, no cal que introduïu totes les transaccions.

1. Creeu un assentament comptable amb data de l'últim dia del període.
2. Aboneu a cada compte d'ingressos el seu total del període i carregueu a cada compte de despeses el seu total.
3. Quadreu l'assentament contra `Retained earnings`: amb un càrrec si el període va donar benefici.
4. Creeu l'informe `Profit and Loss Statement` d'aquell període. Repetiu-ho per a cada període anterior i afegiu-los com a columnes comparatives.

El balanç general no en queda afectat, perquè el benefici ja forma part de `Retained earnings` de totes maneres. Consulteu [Assentaments comptables](/accountants/journal-entries/).

## Pressupostos i previsions

Sota `Forecasts`, a la pestanya `Reports`, hi ha dos informes. Funcionen de manera diferent.

### Pressupost

Un pressupost és un pla per a un període que compareu amb el que ha passat realment. S'escriu dins del mateix informe.

1. Feu clic a `Profit and Loss Statement (Actual vs Budget)` i després a `New Report`.
2. Introduïu les dates `From` i `To`, trieu una opció a `Accounting method` i, si el pressupost és d'una sola divisió, trieu-la a `Division`.
3. Afegiu una línia per a cada compte d'ingressos i de despeses que vulgueu pressupostar, amb el seu import del període al camp `Amount`. Introduïu els ingressos com a nombres positius i les despeses com a nombres negatius.
4. Opcionalment, marqueu `Exclude zero balances` i `Round decimals`. Feu clic a `Create`.

L'informe mostra les xifres reals i les pressupostades de costat per a aquell període. Cada informe conté un sol pressupost. Per tenir un pressupost per mes, creeu el primer, feu clic a `Clone` per a cada mes següent i canvieu-ne les dates i els imports.

Abans, prepareu el vostre [pla de comptes](/accountants/chart-of-accounts/): només podeu pressupostar comptes que existeixen.

### Previsió

Una previsió projecta ingressos i despeses cap al futur a partir d'un import inicial i d'una taxa de creixement.

1. Aneu a `Settings` → `Forecasts` i feu clic a `New Forecast`.
2. Introduïu a `Date` la data del primer import de la previsió i trieu a `Repeat` cada quant es repeteix, de `Every day` a `Every year`, o bé `Never` per a un import únic.
3. Si es repeteix, ompliu el camp `Growth`: el percentatge en què cada import supera l'anterior. Feu servir una xifra negativa per a una disminució.
4. Afegiu una línia per a cada compte amb el seu import inicial al camp `Amount`. Els ingressos són positius i les despeses, negatives.
5. Aneu a `Reports` → `Forecast Profit & Loss Statement` → `New Report` i afegiu una columna per a cada període que vulgueu veure. Aquest informe apareix quan ja teniu una previsió.

::: example
Una previsió amb data 1 d'abril, `Every month`, `Growth` 5%, amb unes vendes de 10,000, dona 10,000 a l'abril, 10,500 al maig i 11,025 al juny.
:::

Coses que cal saber:

- **Totes les previsions compten en tots els informes de previsió.** No podeu triar quines fa servir un informe. Marqueu la casella `Inactive` d'una previsió per deixar-la fora.
- Això ho podeu aprofitar. Feu una previsió per als ingressos que creixen un 5% i una altra per a les despeses que creixen un 2%, i l'informe les combina.
- Feu que `Repeat` coincideixi amb les columnes de l'informe que voleu obtenir. Per a columnes mensuals, introdueix imports mensuals que es repeteixin amb `Every month`.

Quan estigueu satisfet amb una previsió, escriviu-ne les xifres en un informe de pressupost per comparar-hi els resultats reals.

## Compartir els estats

Poseu títols clars als informes i incloeu-hi el període. Si cada mes envieu el mateix conjunt d'informes, conserveu un informe desat de cada tipus i cloneu-lo cada mes.
