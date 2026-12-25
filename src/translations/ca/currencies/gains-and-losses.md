---
title: "Guanys i pèrdues per diferències de canvi"
description: "D'on surt la xifra de Guanys (pèrdues) de moneda, la diferència entre realitzats i no realitzats, i com es comprova."
sourceHash: "4ab156596423"
---
Si teniu saldos en moneda estrangera, el vostre compte de pèrdues i guanys té una línia anomenada `Foreign exchange gains (losses)`. No hi comptabilitzeu mai res. Aquesta pàgina explica com hi arriba Manager.

## El càlcul

Cada vegada que es genera un informe per a una data, Manager fa això per a cada compte bancari, client, proveïdor, treballador i compte especial en moneda estrangera:

1. Suma el saldo en la **moneda estrangera** fins a la data de l'informe.
2. Suma el valor pel qual aquest saldo està registrat en **moneda base**, amb el tipus de canvi amb què es va introduir cada transacció.
3. Converteix el saldo en moneda estrangera al **tipus de canvi de tancament**: l'últim tipus de canvi amb una data igual o anterior a la de l'informe.
4. La diferència entre el 3 i el 2 és el guany o la pèrdua.

El balanç general mostra el saldo pel valor al tipus de canvi de tancament. El guany o la pèrdua va a `Foreign exchange gains (losses)`.

Per a un període, el compte de pèrdues i guanys mostra la **variació** d'aquesta xifra entre el dia abans de començar el període i el dia que acaba.

::: example
Un compte bancari en euros té 5,000 EUR. Els euros van arribar quan el tipus de canvi era 1.08, de manera que als llibres consten per 5,400 USD.

| Data de l'informe | Tipus de canvi de tancament | Valor al balanç | Guany (pèrdua) fins a la data |
|---|--:|--:|--:|
| 31 de març | 1.10 | 5,500 | 100 |
| 30 d'abril | 1.07 | 5,350 | (50) |

El compte de pèrdues i guanys de l'abril mostra una pèrdua de 150: el pas de +100 a −50.
:::

## Realitzats i no realitzats

| | Significat |
|---|---|
| **No realitzat** | El saldo encara està obert. El guany existeix sobre el paper i canviarà amb el pròxim tipus de canvi |
| **Realitzat** | El saldo s'ha liquidat o s'ha convertit. El guany és definitiu |

El compte de pèrdues i guanys **no** separa els uns dels altres. `Foreign exchange gains (losses)` és el total.

Per veure la part realitzada, feu servir `Reports` → `Realized Currency Gains and Losses`. Hi surten les liquidacions amb els valors `Acquisition cost`, `Settlement amount` i `Realized Gain`. La part no realitzada és la xifra del compte de pèrdues i guanys menys el total d'aquest informe.

::: accountant
L'informe de guanys realitzats agrupa tots els saldos **per moneda**, no per compte, i valora cada reducció del conjunt al tipus de canvi mitjà del conjunt. Per tant, una transferència entre dos comptes en la mateixa moneda estrangera no és una realització. Si la vostra normativa fiscal exigeix un altre mètode, com ara primera entrada, primera sortida per factura, calculeu-ho fora de Manager.
:::

## El tipus de canvi que més importa: el de tancament

El valor al balanç general de qualsevol saldo en moneda estrangera depèn de l'últim tipus de canvi amb una data igual o anterior a la de l'informe. Si el vostre últim tipus de canvi de l'euro és del gener i genereu un balanç general de juny, els euros es valoren al tipus de canvi del gener.

Abans de generar els informes de tancament de període, introduïu el tipus de canvi de la data de tancament del període. Vegeu [Configurar les monedes](/currencies/setup/).

Si no hi ha cap tipus de canvi, Manager recorre al tipus de canvi inicial i, si tampoc n'hi ha, a 1.

## Per què la xifra canvia si jo no canvio res

Perquè es torna a calcular cada vegada. Afegir un tipus de canvi nou canvia el tipus de canvi de tancament de tots els informes amb una data igual o posterior. És intencionat: és la manera com els saldos es mantenen a valor actual.

Els informes d'un període passat no canvien, tret que afegiu o editeu un tipus de canvi amb una data dins d'aquell període o anterior, o que hi editeu transaccions. Feu servir la [data de bloqueig](/accountants/lock-date/) («Dia de tancament» a Manager) per evitar-ho.

## Comprovar un saldo

1. A `Summary`, feu clic al compte de control, per exemple `Accounts receivable`.
2. Feu clic al saldo del client estranger.
3. La llista de transaccions mostra cada import en la moneda del client i en moneda base, i la revaloració com una línia pròpia.

Un saldo en moneda estrangera de zero amb un saldo en moneda base que no és zero és normal: aquest import en moneda base és el guany o la pèrdua realitzats en les transaccions liquidades.

## Problemes habituals

| Símptoma | Causa probable |
|---|---|
| Un guany o una pèrdua enormes | No hi ha cap tipus de canvi per a la moneda (i s'ha fet servir 1), s'ha introduït un tipus de canvi a l'inrevés o s'ha desat un document amb un tipus de canvi erroni |
| Una factura pagada del tot encara mostra un petit saldo | El rebut no tenia import en divisa, de manera que s'ha fet servir el tipus de canvi de la taula. Editeu el rebut i introduïu-hi l'import en moneda estrangera |
| El saldo d'un compte bancari en moneda estrangera a Manager no coincideix amb el del banc | Compareu-los en la moneda **estrangera**. El valor en moneda base no coincidirà mai amb res del que mostri el banc |
| Apareixen guanys en un compte que creieu que és en moneda base | Té el camp `Currency` informat. Reviseu-ne la fitxa |

## He de comptabilitzar mai un assentament de revaloració?

No. I no en comptabilitzeu cap «per si de cas»: Manager aplicaria igualment la seva pròpia revaloració i el guany es comptaria dues vegades.
