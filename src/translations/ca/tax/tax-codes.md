---
title: "Codis d'impost"
description: "Configureu l'impost sobre les vendes, l'IVA o el GST. Tipus impositius, impostos compostos, inversió del subjecte passiu i el compte on s'acumula l'impost."
sourceHash: "c373a0837853"
---
Si cobreu impost sobre les vendes, IVA o GST, o podeu recuperar l'impost del que compreu, ho indiqueu a Manager amb codis d'impost. Un codi d'impost és un tipus impositiu amb nom que poseu en una línia d'una transacció. Manager calcula llavors l'impost i porta el compte del que deveu a l'administració tributària.

Si no esteu registrats per a cap impost d'aquesta mena, salteu-vos aquesta secció. Sense codis d'impost, els camps d'impostos no apareixen.

::: tip Comproveu primer si hi ha una configuració ja feta
Obriu `Extensions` a la barra superior. Molts països tenen un paquet que us crea els codis d'impost correctes i, de vegades, els informes per a la declaració. Consulteu [Extensions](/customize/extensions/).
:::

## Com funciona l'impost a la vostra comptabilitat

L'impost que cobreu als clients no és un ingrés vostre. El recapteu per compte de l'Estat. L'impost que pagueu als proveïdors, si el podeu deduir, no és una despesa vostra. Tots dos van a un únic compte de balanç, `Tax payable`:

- L'impost sobre les vendes augmenta el que deveu.
- L'impost sobre les compres el redueix.
- El saldo és el que heu de pagar a l'administració tributària, o el que aquesta us ha de tornar.

## Creeu un codi d'impost

Aneu a `Settings` → `Tax Codes` i feu clic a `New Tax Code`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Name` | El que veureu quan el trieu, per exemple «GST 10%» o «IVA 20% general» |
| `Label` | Opcional. El que s'imprimeix als documents en lloc del nom |
| Tipus impositiu | `Zero (0%)`, `Pass-through (100%)` o `Custom %` |
| `Rate` | Per a `Custom %`: el percentatge |
| `Account` | On va l'impost. Deixeu-hi `Tax payable` si no necessiteu comptes separats |
| `Reverse charged` | Ho trobareu més avall |
| `Custom sales invoice title`, `Custom credit note title` | Si les factures que fan servir aquest codi han de portar, per exemple, l'encapçalament «Factura fiscal» |
| `Inactive` | Amaga un codi que ja no feu servir |

### Quins codis necessito?

Creeu-ne un per a cada tractament que la vostra declaració us demani d'informar per separat. Un joc habitual:

| Codi | Tipus | Per a |
|---|---|---|
| Tipus general | El tipus del vostre país | La majoria de vendes i compres |
| Tipus reduït | Un tipus més baix | Béns i serveis gravats a un tipus reduït |
| Tipus zero | `Zero (0%)` | Operacions gravades al 0%, com ara les exportacions. Es declaren igualment |
| Exempt | `Zero (0%)` | Operacions exemptes, si la declaració en demana el total |

Un codi de tipus zero no calcula cap impost, però la transacció apareix als informes d'impostos. Una línia sense cap codi d'impost queda fora dels informes d'impostos. Aquesta és la diferència entre «gravat al 0%» i «sense cap relació amb l'impost».

## Diversos tipus en un sol codi

En alguns llocs es cobren dos impostos sobre la mateixa venda, per exemple un de federal i un d'estatal. Trieu `Custom %`, després `Multiple rates`, i afegiu una línia per a cada component amb els seus valors de `Name`, `Rate` i `Account`. Els tipus se sumen, i els informes mostren cada component.

Cada component es calcula per separat sobre l'import de la línia. Si un impost es cobra sobre un altre, introduïu el tipus efectiu d'aquest component.

Si els components es paguen a administracions diferents, o en dates diferents, doneu a cada component el seu propi compte de passiu. `Summary` mostra llavors el que deveu a cada administració, i pagueu a cadascuna amb un pagament al seu propi compte.

::: example Impost estatal, del comtat i de transport
Una venda tributa un 4% a l'estat, un 1.5% al comtat i un 0.75% a un districte de transport. Un sol codi, «Impost sobre vendes 6.25%», té tres components, que es comptabilitzen a «Impost estatal sobre vendes a pagar», «Impost del comtat sobre vendes a pagar» i «Impost de transport a pagar».

Les vendes lliurades fora del comtat no porten l'impost del comtat. Per a aquestes, creeu un segon codi, «Impost sobre vendes 4.75%», només amb els components de l'estat i del transport, que es comptabilitzen als mateixos dos comptes.
:::

Creeu un codi per a cada combinació de components que es pugui donar. Quan canviï el tipus d'un component, creeu codis nous amb el tipus nou i manteniu els mateixos comptes.

## Pas de traspàs (100%)

Amb `Pass-through (100%)` tot l'import de la línia és impost. Feu-lo servir quan pagueu només l'impost, sense cap import net, com ara l'IVA d'importació pagat a la duana o a un agent de transport.

## Inversió del subjecte passiu

En una inversió del subjecte passiu compreu alguna cosa sense que us cobrin l'impost i l'heu de liquidar vosaltres mateixos, com si fóssiu alhora venedor i comprador. És habitual en els serveis comprats a l'estranger.

Marqueu `Reverse charged` en un codi `Custom %`. Manager calcula llavors l'impost i el comptabilitza dues vegades, una com a impost degut i una altra com a impost deduïble. Els dos imports es compensen al compte `Tax payable`, l'import que pagueu al proveïdor no canvia, i totes dues xifres apareixen als vostres informes d'impostos.

::: example Programari comprat a l'estranger per 1,000, amb una inversió del subjecte passiu del 5%
| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Despeses informàtiques | 1,000.00 | |
| Impost a pagar | 50.00 | |
| Impost a pagar | | 50.00 |
| Comptes per pagar | | 1,000.00 |

Pagueu 1,000 al proveïdor. Els 50 es declaren alhora com a impost sobre vendes i com a impost sobre compres d'aquest codi.
:::

Un codi de tipus zero deixaria el mateix saldo, però les declaracions solen demanar totes dues xifres. Per a això serveix un codi d'inversió del subjecte passiu.

## Règims de tipus fix

En un règim de tipus fix cobreu als clients el tipus general però pagueu a l'administració tributària un percentatge més baix, i no deduïu l'impost de les compres. La diferència us la quedeu com a ingrés.

Configureu-ho com un codi `Multiple rates` amb dos components:

| Component | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| L'impost que veu el client | Per exemple «GST» | 10 | El vostre compte d'impostos |
| La part que us quedeu | Deixeu-ho buit | -3 | El mateix compte d'impostos |

Al client se li cobra el 10%. Al compte d'impostos només s'hi queda el 7%. L'altre 3% se suma al compte d'ingressos de la línia.

::: example Una venda de 100 amb aquest codi
| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per cobrar | 110.00 | |
| Vendes | | 103.00 |
| Impost a pagar | | 7.00 |
:::

Tots dos components es calculen sobre l'import abans d'impostos. Si el vostre règim expressa el percentatge com una part del total amb impostos inclosos, convertiu-lo primer. En un règim així, no poseu cap codi d'impost a les compres: introduïu-les amb l'impost inclòs en el cost.

## Comptes d'impostos separats

Per defecte, tots els codis es comptabilitzen a `Tax payable`. Si necessiteu saldos separats, per exemple per a dos impostos diferents que es paguen a dues administracions, creeu comptes de passiu al vostre [pla de comptes](/accountants/chart-of-accounts/) i trieu-los al camp `Account` del codi d'impost.

## Feu que els codis d'impost s'omplin sols

Poques vegades voldreu triar a mà un codi d'impost a cada línia.

| Definiu el valor per defecte en | On | Efecte |
|---|---|---|
| Un compte | `Settings` → `Chart of Accounts` → el compte → `Autofill` → `Tax Code` | En triar el compte en una línia, s'omple el codi |
| Un article d'inventari o fora d'inventari | L'article → `Autofill` → `Tax Code` | En triar l'article, s'omple el codi |

## Canviar un tipus

Quan el govern canviï un tipus, **creeu un codi d'impost nou** per al tipus nou i marqueu l'antic com a `Inactive`. No editeu el tipus del codi existent: això recalcularia l'impost de totes les transaccions anteriors que el fan servir.

Un codi inactiu deixa d'oferir-se quan trieu un codi d'impost en una línia. Les transaccions anteriors el conserven, i podeu desmarcar `Inactive` si el codi torna a fer-se servir. Un codi que s'ha fet servir no es pot esborrar. Canviar el nom del codi antic, per exemple a «GST 10% (fins al 2025)», fa que els informes antics siguin més fàcils de llegir.

## A continuació

- [Impostos a les transaccions](/tax/tax-on-transactions/): imports amb impostos inclosos i sense impostos.
- [Informes d'impostos](/tax/tax-reports/): les xifres per a la vostra declaració i el pagament de l'impost.
