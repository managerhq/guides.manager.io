---
title: "Comptes integrats"
description: "Referència: tots els comptes que Manager crea pel seu compte, on es troben, què els fa aparèixer i per a què serveixen."
sourceHash: "1efad2ad0ded"
---
Manager afegeix comptes al vostre [pla de comptes](/accountants/chart-of-accounts/) a mesura que comenceu a fer servir funcions. Podeu canviar-los el nom, assignar-los un codi i moure'ls a un altre grup. No els podeu suprimir mentre la funció que els necessita estigui en ús. Desapareixen quan deixa d'estar-ho.

## Balanç: actius

| Compte | Apareix quan | Què conté |
|---|---|---|
| `Cash & cash equivalents` | Afegiu un compte bancari o d'efectiu | El total de tots els comptes bancaris i d'efectiu |
| `Accounts receivable` | Afegiu un client | El que us deuen els clients |
| `Inventory on hand` | Afegiu un article d'inventari | El cost de les existències que són vostres |
| `Negative inventory clearing` | Afegiu un article d'inventari | El cost atribuït als articles la quantitat en propietat dels quals és zero o negativa. Normalment és buit |
| `Fixed assets, at cost` | Afegiu un actiu fix | El que vau pagar pels actius fixos |
| `Fixed assets, accumulated depreciation` | Afegiu un actiu fix | La depreciació carregada fins avui (un import negatiu) |
| `Intangible assets, at cost` | Afegiu un actiu intangible | El que vau pagar pels actius intangibles |
| `Intangible assets, accumulated amortization` | Afegiu un actiu intangible | L'amortització dels intangibles carregada fins avui |
| `Investments` | Afegiu una inversió | Les inversions a valor de mercat |
| `Special Accounts` | Afegiu un compte especial | El total dels comptes especials assignats al compte de control per defecte |
| `Billable time` | Registreu temps facturable | La feina feta i encara no facturada |
| `Billable expenses` | Activeu les despeses facturables | Els costos que s'han de repercutir als clients |
| `Withholding tax receivable` | L'activeu a `Settings` → `Withholding tax` | L'impost que us han retingut els clients, pendent de certificat |
| `Withholding tax` | Registreu un rebut de retenció d'impost | Les retencions certificades que podeu deduir |

## Balanç: passius

| Compte | Apareix quan | Què conté |
|---|---|---|
| `Accounts payable` | Afegiu un proveïdor | El que deveu als proveïdors |
| `Tax payable` | Afegiu un codi d'impost amb un tipus, al compte per defecte | L'impost cobrat menys l'impost pagat: el que deveu a l'administració tributària |
| `Employee clearing account` | Afegiu un treballador | El que deveu als treballadors, o el que ells us deuen |
| `Expense claims` | Afegiu un pagador de despeses | El que deveu a les persones que han pagat costos de l'empresa |
| `Withholding tax payable` | L'activeu a `Settings` → `Withholding tax` | L'impost que heu retingut als proveïdors i que deveu a l'administració tributària |
| `Interdivisional loan` | Afegiu una divisió | El que les divisions es deuen entre elles. Per al conjunt de l'empresa suma zero |

## Balanç: patrimoni net

| Compte | Apareix quan | Què conté |
|---|---|---|
| `Retained earnings` | Sempre | Tots els beneficis i pèrdues fins avui, més les contrapartides dels saldos inicials i els apunts directes |
| `Capital Accounts` | Afegiu un compte de capital | Les participacions dels propietaris |
| `Inter Account Transfers` | Afegiu un compte bancari o d'efectiu | Un compte transitori per a les transferències registrades com a pagaments i rebuts separats. Hauria de ser zero |
| `Suspense` | Sempre, però només es mostra quan té saldo | Els imports que Manager no ha pogut classificar. Hauria de ser zero |

## Pèrdues i guanys: ingressos

| Compte | Apareix quan | Què conté |
|---|---|---|
| `Inventory - sales` | Afegiu un article d'inventari | Les vendes d'articles d'inventari |
| `Billable time - invoiced` | Registreu temps facturable | El temps facturat |
| `Billable time - movement` | Registreu temps facturable | El temps registrat menys el temps facturat o donat de baixa |
| `Billable expenses - invoiced` | Activeu les despeses facturables | Les despeses refacturades |
| `Late payment fees` | Registreu un càrrec per pagament tardà | Els càrrecs cobrats als clients |
| `Investment gains (losses)` | Afegiu una inversió | La variació del valor de mercat de les inversions |

## Pèrdues i guanys: despeses

| Compte | Apareix quan | Què conté |
|---|---|---|
| `Inventory - cost` | Afegiu un article d'inventari | El cost dels articles d'inventari venuts |
| Liquidacions d'inventari | Registreu una baixa d'inventari | El cost de les existències donades de baixa |
| `Billable expenses - cost` | Activeu les despeses facturables | El cost de les despeses refacturades |
| `Fixed assets - depreciation` | Afegiu un actiu fix | La depreciació del període |
| `Fixed assets - loss on disposal` | Doneu de baixa un actiu fix | El valor en llibres dels actius donats de baixa, menys l'import obtingut |
| `Intangible assets - amortization` | Afegiu un actiu intangible | L'amortització dels intangibles del període |
| `Intangible assets - loss on disposal` | Doneu de baixa un actiu intangible | El valor en llibres dels intangibles donats de baixa, menys l'import obtingut |
| `Foreign exchange gains (losses)` | Afegiu una moneda estrangera | Els guanys i pèrdues per diferències de canvi, realitzats i no realitzats |
| `Rounding expense` | Feu servir `Rounding` en una factura de venda | Les diferències d'arrodoniment |

## Comptes de control i les seves versions personalitzades

Molts dels comptes de balanç anteriors són comptes de control: una sola línia que totalitza un llibre auxiliar. Podeu crear-ne més de cada tipus a `Settings` → `Control Accounts` i assignar-hi registres. Quan ja res no fa servir el compte per defecte, desapareix. Consulteu [Comptes de control](/accountants/control-accounts/).

## Comptes que creeu vós

Tota la resta: els vostres comptes de vendes de serveis, totes les despeses ordinàries, els préstecs, el capital social, les periodificacions i els pagaments anticipats. Consulteu [Pla de comptes](/accountants/chart-of-accounts/).
