---
title: "A conta Temporal"
description: "Que é a conta Temporal, as cousas que meten importes nela e como baleirala."
sourceHash: "a7119c5a9774"
---
`Suspense` é onde Manager pon un importe cando non sabe a onde pertence. Permíteche gardar traballo sen rematar sen que a contabilidade deixe de cadrar.

Aparece na pestana `Summary`, baixo `Equity`, só cando ten saldo. **Unha contabilidade rematada non ten ningunha liña Temporal.**

Non podes crear, renomear, mover nin eliminar `Suspense`, e non aparece no plan de contas. Alí onde un formulario mostra `Suspense` en gris nun campo de conta baleiro, é a onde irá o importe ata que escollas algo.

## Que mete importes na conta Temporal

| Causa | Como arranxalo |
|---|---|
| Unha liña dun recibo, pagamento ou factura non ten nin `Account` nin `Item` | Abre o documento e escolle a conta |
| Transaccións bancarias importadas que aínda non están categorizadas | Categorízaas: consulta [Importar extractos bancarios](/banking/import-bank-statements/) |
| Unha liña usa unha conta de control pero falta a subconta, por exemplo `Accounts receivable` sen cliente ou `Fixed assets, at cost` sen activo | Escolle o cliente, provedor, activo, empregado ou outra subconta |
| Un asento de diario no que o debe e o haber non coinciden | Corrixe o asento |
| Un recibo ou pagamento con `Fixed total` marcado, no que as liñas non suman o total | Arranxa as liñas ou o total |
| Un recibo ou pagamento sen conta bancaria escollida | Escolle a conta |
| Un artigo non inventariado que non ten conta fixada | Fixa a conta no artigo en `Settings` → `Non-inventory Items` |
| Un elemento de nómina que non ten conta fixada | Fixa a conta en `Settings` → `Payslip Items` |
| Unha reclamación de gastos sen nada escollido en `Paid by` | Abre a reclamación e escolle quen pagou |

## Baleirala

1. Na pestana `Summary`, fai clic no saldo de `Suspense`.
2. Manager enumera todas as transaccións que contribúen a el.
3. Abre cada unha con `Edit` e complétaa.

Cando se arranxa a última, a liña desaparece.

::: warning Non baleires a conta Temporal cun asento de diario
Un asento de diario que leva o saldo a outro sitio fai que a liña desapareza e deixa todas as transaccións defectuosas como estaban. O balance de situación e a conta de perdas e ganancias quedan entón os dous mal, e os problemas son moito máis difíciles de atopar. Arranxa as propias transaccións.
:::

::: tip Moitas á vez
Se hai ducias de transaccións na conta Temporal polo mesmo motivo, por exemplo centos de liñas bancarias importadas, non as arranxes unha a unha. Usa as [regras bancarias](/banking/bank-rules/) para as liñas importadas, ou `Batch Update` para todo o demais. Consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).
:::

## Debería contabilizar algunha vez na conta Temporal adrede?

Ás veces, por pouco tempo. Se chega diñeiro e aínda non sabes para que é, rexistralo sen conta é mellor que adiviñar: quedará en `Suspense`, onde non o podes esquecer. Volve e arránxao en canto o saibas.

Non a uses como destino permanente de nada, e baleíraa antes de xerar informes para unha declaración de impostos ou para o teu contable.
