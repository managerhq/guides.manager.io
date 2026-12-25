---
title: "El debe y el haber"
description: "Qué significan las dos palabras, una regla que cubre todos los casos y un cuestionario para fijarla."
sourceHash: "a68ec4320b0d"
---
El debe y el haber, o el cargo y el abono, son los dos lados de todo asiento. Resultan confusos porque el lenguaje cotidiano usa estas palabras de otra manera («te hemos abonado el importe en tu cuenta» suena a buena noticia). En contabilidad no tienen ningún sentido de bueno o malo. Son solo **izquierda** y **derecha**.

## La regla

Un asiento enumera cuentas y pone un importe en el debe o en el haber de cada una. El total del debe tiene que ser igual al total del haber.

Qué lado hace crecer una cuenta depende del tipo de cuenta:

| Tipo de cuenta | Aumenta por el | Disminuye por el |
|---|---|---|
| Activo | Debe | Haber |
| Gasto | Debe | Haber |
| Pasivo | Haber | Debe |
| Patrimonio neto | Haber | Debe |
| Ingreso | Haber | Debe |

Una forma de recordarlo: **el activo y los gastos son adonde fue el dinero, y por eso están en el debe. El pasivo, el patrimonio neto y los ingresos son de donde vino el dinero, y por eso están en el haber.**

<div data-widget="dc-rule"></div>

## De dónde sale la regla

La tabla no es arbitraria. Parte de la ecuación contable:

Activo = Pasivo + Patrimonio neto

El beneficio pertenece a los propietarios, así que, hasta que se incorpora al patrimonio neto, los ingresos suman al lado derecho y los gastos le restan:

Activo = Pasivo + Patrimonio neto + Ingresos − Gastos

Pasa los gastos al otro lado:

**Activo + Gastos = Pasivo + Patrimonio neto + Ingresos**

Los tipos de cuenta de la izquierda aumentan con un cargo, es decir, por el debe, que significa «izquierda». Los de la derecha aumentan con un abono, es decir, por el haber, que significa «derecha». Como en todo asiento el debe y el haber suman lo mismo, los dos lados siguen siendo iguales después de cada transacción.

## Leer un asiento

Esta es una venta de 1,200 a crédito, en forma de asiento:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a cobrar | 1,200.00 | |
| Ventas | | 1,200.00 |

Léelo así: «El cliente nos debe 1,200 más (un activo ha aumentado, así que va al debe). Hemos ganado 1,200 (un ingreso ha aumentado, así que va al haber)».

Y cuando el cliente paga:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Efectivo y equivalentes de efectivo | 1,200.00 | |
| Cuentas a cobrar | | 1,200.00 |

«El saldo del banco ha aumentado (cargo en un activo). El cliente ya no nos debe nada (abono en un activo para reducirlo)».

## Por qué tu extracto bancario parece estar al revés

Tu extracto bancario muestra el dinero que ingresas como un abono, en el haber. Tu contabilidad lo muestra en el debe. Los dos tienen razón. El extracto está escrito desde el punto de vista del banco: tu ingreso es dinero que el banco te debe, un pasivo para el banco, y el pasivo aumenta por el haber. En tu contabilidad, ese mismo dinero es un activo.

## Practica

Diez hechos cotidianos. En cada uno, elige la cuenta que se carga y la cuenta que se abona.

<div data-widget="dc-quiz"></div>

## ¿Necesito esto para usar Manager?

Para el trabajo diario, no. Cuando registras un pago de alquiler, Manager sabe que la cuenta bancaria disminuye y que el gasto aumenta. Tú eliges la cuenta y él determina los lados.

Sí lo necesitas en tres sitios:

- **Los asientos del diario**, donde escribes tú mismo el debe y el haber. Consulta [Asientos del diario](/accountants/journal-entries/).
- **Los saldos de apertura** de algunas cuentas, donde Manager pregunta si el saldo es deudor o acreedor. El activo tiene saldo deudor. El pasivo y el patrimonio neto tienen saldo acreedor.
- **La lectura del libro mayor.** Haz clic en cualquier cifra de la pestaña `Summary` (el resumen) y Manager muestra las transacciones que hay detrás, con las columnas `Debit` y `Credit`.

::: tip Una comprobación rápida
Si no estás seguro de en qué lado va un importe, pregúntate qué le ha pasado a la cuenta bancaria, porque esa es fácil: el dinero que entra va al debe y el dinero que sale va al haber. La otra cuenta va en el lado contrario.
:::
