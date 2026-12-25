---
title: "Actius fixos i depreciació"
description: "Registreu equips, vehicles i edificis, repartiu-ne el cost entre els anys en què els feu servir i gestioneu-ne la venda o el desballestament."
sourceHash: "60f9b8881bfa"
---
Un actiu fix és una cosa que l'empresa compra per fer-la servir durant diversos anys: un vehicle, una màquina, un ordinador, mobiliari, un edifici. El seu cost no és una despesa de l'any en què el compreu. Es reparteix al llarg de la seva vida útil. La part que s'imputa cada any s'anomena **depreciació** o amortització.

::: owner
Compreu una furgoneta per 20,000 i preveieu fer-la servir cinc anys. Si tots els 20,000 anessin contra el benefici d'aquest any, aquest any semblaria desastrós i els quatre següents semblarien massa bons, tot i que la furgoneta ha treballat igual en cadascun. La depreciació n'imputa una part a cada any.
:::

## Els tres comptes

| Compte | Tipus | Què conté |
|---|---|---|
| `Fixed assets, at cost` | Actiu | El que heu pagat pels actius |
| `Fixed assets, accumulated depreciation` | Actiu (negatiu) | Tota la depreciació imputada fins ara |
| `Fixed assets - depreciation` | Despesa | La depreciació imputada en el període |

**Valor en llibres** = cost − depreciació acumulada. És l'import pel qual l'actiu figura al balanç general.

## 1. Crear l'actiu

Activeu `Fixed Assets` amb `Customize`. Feu clic a `New Fixed Asset`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Item code` | Opcional: un número d'actiu |
| `Item name` | Per exemple «Furgoneta de repartiment, ABC-123» |
| `Description` | Opcional: número de sèrie, ubicació |
| `Depreciation rate` | Percentatge anual. El fa servir el full de càlcul de la depreciació |
| `Division` | Si feu servir divisions |
| Comptes de control | Si n'heu creat de personalitzats, per al cost i per a la depreciació acumulada |
| `Custom depreciation expense account` | Per imputar la depreciació d'aquest actiu a un altre compte de despesa |

No hi ha cap camp de cost. El cost prové de la transacció amb què el vau comprar.

## 2. Registrar la compra

Al pagament o a la factura de compra de l'actiu:

1. A la línia, trieu el compte `Fixed assets, at cost`.
2. Trieu l'actiu al camp `Fixed asset` que apareix.
3. Introduïu l'import.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Actius fixos, a cost (Furgoneta de repartiment) | 20,000.00 | |
| Efectiu i equivalents d'efectiu | | 20,000.00 |

Ara el `Acquisition cost` de l'actiu es mostra a la pestanya `Fixed Assets`.

Crear l'actiu no registra res als vostres comptes. Fins que no introduïu la compra, es queda a la pestanya `Fixed Assets` sense cost. El document que heu de fer servir depèn de com heu pagat:

| Com l'heu comprat | Què es registra |
|---|---|
| Pagat al moment des d'un compte bancari o de caixa | Pagament |
| A crèdit a un proveïdor | [Factura de compra](/purchases/purchase-invoices/) |
| Algú l'ha pagat de la seva butxaca | [Declaració de despeses](/purchases/expense-claims/) |
| Amb un préstec que ha pagat directament al venedor | [Assentament comptable](/accountants/journal-entries/): càrrec a `Fixed assets, at cost` → l'actiu, abonament al compte del préstec |

::: note Les quotes del préstec no formen part de l'actiu
Quan un préstec paga un actiu, creeu primer un compte de passiu per al préstec. Les quotes van a aquest compte de préstec, i els interessos a un compte de despesa. No modifiquen el cost de l'actiu, ni la seva depreciació, ni el seu valor en llibres.
:::

Els costos posteriors que milloren l'actiu, com ara un motor nou, s'afegeixen de la mateixa manera. Les reparacions i el manteniment són despeses ordinàries.

Si ja teníeu l'actiu abans de començar amb Manager, introduïu-ne el cost i la depreciació fins a la data a `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Registrar la depreciació

Manager no deprecia automàticament. La depreciació la introduïu vosaltres, normalment un cop l'any o un cop al mes.

Activeu `Depreciation Entries`. Feu clic a `New Depreciation Entry`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Date` | L'últim dia del període |
| `Reference`, `Description` | Opcionals |
| Línies | `Fixed asset` i `Amount` per a cada actiu |

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Depreciació d'actius fixes | 4,000.00 | |
| Actius fixos, depreciació acumulada (Furgoneta de repartiment) | | 4,000.00 |

Manager suma el que introduïu. A la pestanya `Fixed Assets`, feu clic a la xifra de `Depreciation` d'un actiu per veure totes les entrades que se n'han fet.

::: example Lineal, mensual
Una màquina d'envasar costa 10,500 i hauria de durar 10 anys, és a dir, 120 mesos. Cada mes introduïu 10,500 ÷ 120 = 87.50.
:::

### Deixar que Manager la calculi

`Reports` → `Depreciation Calculation Worksheet` us calcula els imports.

1. Feu clic a `New Report` i introduïu el període.
2. Per a cada actiu mostra la depreciació que calcula, la depreciació que ja heu introduït per al període i la diferència.
3. Feu clic a `New Depreciation Entry` a l'informe. Manager omple una entrada de depreciació amb les diferències, amb data de l'últim dia del període. Reviseu les xifres, canvieu les que calgui i feu clic a `Create`.

El full de càlcul fa servir el mètode del **saldo decreixent**: en cada període aplica la `Depreciation rate` de l'actiu al valor en llibres de l'inici, en proporció al nombre de dies. Els actius comprats durant el període es deprecien des del dia en què els vau comprar.

Dues coses que cal saber:

- **Treballeu per ordre de dates.** El full de càlcul parteix del valor en llibres de cada actiu el primer dia del període. Si la depreciació d'un període anterior encara no s'ha introduït, aquest valor en llibres és massa alt i el resultat també. Introduïu primer els períodes anteriors.
- **La taxa és per 365 dies.** La depreciació d'un dia és la taxa anual ÷ 365, de manera que un any de traspàs surt una mica més alt que un any normal.

### Comparació dels dos mètodes

| Mètode | Import de cada any | Evolució |
|---|---|---|
| Lineal | Cost × taxa | El mateix cada any, fins a arribar a zero |
| Saldo decreixent | Valor en llibres × taxa | Més alt al principi, més baix després, sense arribar mai del tot a zero |

<div data-widget="depreciation"></div>

Si feu servir el mètode lineal, o qualsevol mètode que prescrigui la vostra normativa fiscal, calculeu els imports pel vostre compte i escriviu-los a l'entrada de depreciació. El full de càlcul és una comoditat, no una obligació.

## Llegir la pestanya Propietat planta i equip

| Columna | Significat |
|---|---|
| `Acquisition cost` | El total del que heu pagat |
| `Depreciation` | La depreciació acumulada |
| `Book value` | El cost menys la depreciació |
| `Status` | `Active` o `Disposed` |

`Reports` → `Fixed Asset Summary` mostra el cost, la depreciació i el valor en llibres d'un període: un registre d'actius fixos.

## 4. Vendre un actiu o donar-lo de baixa

Quan un actiu es ven, es desballesta, es perd o es regala, traieu-lo del balanç general. Si no, el cost i la depreciació acumulada continuen creixent amb actius que ja no teniu.

Feu-ho en aquest ordre:

1. **Imputeu la depreciació** fins a la data de la baixa, si aquesta és la vostra política.
2. **Si l'heu venut, registreu primer la venda.** Introduïu un rebut (o una factura de venda, si el comprador paga més endavant) amb data igual o anterior a la data de la baixa. A la línia trieu el compte `Fixed assets, at cost` i després l'actiu, i introduïu el preu de venda. Això redueix l'import pel qual l'actiu figura als vostres llibres.
3. **Marqueu-lo com a donat de baixa.** Editeu l'actiu, marqueu `Disposed fixed asset`, introduïu la `Date of disposal` i feu clic a `Update`.

En la data de la baixa, Manager elimina tot el que queda de l'actiu a `Fixed assets, at cost` i a `Fixed assets, accumulated depreciation`, i en posa la diferència al compte de despesa `Fixed assets - loss on disposal`. Per fer servir un altre compte, trieu-lo al camp `Account` que apareix al costat de la data.

Com que el preu de venda ja s'havia restat de l'actiu, l'import que arriba a `Fixed assets - loss on disposal` és el valor en llibres menys el preu de venda: la vostra pèrdua en la venda. Si heu venut per més del valor en llibres, és una despesa negativa, és a dir, un guany. Si heu desballestat l'actiu i no n'heu obtingut res, és tot el valor en llibres.

::: example
La furgoneta va costar 20,000 i té 12,000 de depreciació acumulada, de manera que el seu valor en llibres és de 8,000. La veneu per 9,500.

El rebut:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Efectiu i equivalents d'efectiu | 9,500.00 | |
| Actius fixos, a cost (Furgoneta de repartiment) | | 9,500.00 |

La baixa, feta per Manager:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Actius fixos, depreciació acumulada (Furgoneta de repartiment) | 12,000.00 | |
| Actius fixos, a cost (Furgoneta de repartiment) | | 10,500.00 |
| Pèrdua en diposit | | 1,500.00 |

Un abonament de 1,500 en un compte de despesa: un guany de 1,500 en la venda.
:::

::: warning Registreu la venda abans de marcar la casella
Un actiu donat de baixa ja no es pot triar en transaccions noves, i a la baixa només s'hi inclouen els imports amb data igual o anterior a la data de la baixa. Si ja heu donat de baixa l'actiu, podeu desmarcar la casella, introduir la venda i tornar-la a marcar, o bé registrar el rebut directament a `Fixed assets - loss on disposal`. La xifra de benefici és la mateixa en tots dos casos.
:::

`Reports` → `Fixed Asset Summary` mostra tota la història d'un període. Per a cada actiu, les compres apareixen a `Acquisition cost`, una venda registrada com s'ha explicat a `Consideration received`, i els imports eliminats en la baixa a `Profit (loss)`. Una venda registrada directament a `Fixed assets - loss on disposal` no apareix en aquest informe, perquè no es va anotar a l'actiu.

Un actiu donat de baixa es queda a la pestanya `Fixed Assets` amb l'estat `Disposed`, i se'n conserva l'historial.

## Deduir tot el cost el primer any

Algunes normes fiscals permeten deduir el cost íntegre d'un actiu l'any en què el compreu. Igualment, creeu l'actiu i registreu la compra com s'ha explicat. Després introduïu una entrada de depreciació per tot el cost. L'actiu es queda al vostre registre amb un valor en llibres de zero, que és el que voleu: encara és vostre, i si més endavant el veneu, el preu de venda és un guany.

Si aquestes normes exigeixen que l'actiu es mantingui en ús durant un nombre d'anys, feu-ne el seguiment amb [camps personalitzats](/customize/custom-fields/) als actius fixos, per exemple la data de posada en servei, el mètode utilitzat i la data en què acaba el període. Mostrats com a columnes, converteixen la pestanya `Fixed Assets` en un registre que podeu consultar abans de donar de baixa res.

## Elements de poc valor

La majoria d'empreses fixen un llindar per sota del qual una compra és simplement una despesa, encara que duri anys: una grapadora, una cadira. Pot ser que la vostra normativa fiscal us fixi aquest llindar.
