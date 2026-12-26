---
title: "Recargas por atraso e descontos por pronto pagamento"
description: "Cóbralles unha recarga aos clientes que pagan tarde e recompensa os que pagan cedo."
sourceHash: "6f0ed76f5a3a"
---
## Recargas por pagamento atrasado

Unha recarga por pagamento atrasado é un cargo adicional sobre unha factura vencida. En Manager é un pequeno documento de seu que se suma ao que o cliente debe por esa factura.

### Configuralas

1. Activa a pestana `Late Payment Fees` con `Customize`.
2. En cada factura que deba xerar recargas, marca `Late payment fees` e indica a porcentaxe mensual. Para que estea en todas as facturas novas, defínea en `Form Defaults` das facturas de venda.

### Cobrar as recargas

Manager non engade recargas ás agachadas. Calcula cales corresponden e pregúntache.

1. Abre a pestana `Late Payment Fees`. Se hai recargas que cobrar, Manager amosa un aviso co número de pendentes.
2. Abre a lista de pendentes. Cada fila é unha factura vencida coa recarga que Manager calculou.
3. Marca as que queiras cobrar e fai clic en `New Late Payment Fee`.

Como se calcula a recarga:

- A primeira recarga corresponde ao día seguinte á data de vencemento da factura.
- Cada recarga posterior corresponde a un mes despois da anterior.
- O importe é o saldo pendente da factura nese momento multiplicado pola porcentaxe mensual.

::: example As recargas acumúlanse
Unha factura de 100.00 cobra un 1.5% ao mes. O día seguinte ao vencemento, Manager propón unha recarga de 1.50 e o saldo pendente pasa a ser 101.50. Un mes despois segue sen pagar, así que a seguinte recarga é o 1.5% de 101.50, é dicir, 1.52. Cada recarga calcúlase sobre o que se debe, incluídas as recargas anteriores.
:::

Detalles que convén coñecer:

- **Unha recarga por factura de cada vez.** Se unha factura leva varios meses de atraso, a lista de pendentes só amosa a súa seguinte recarga. Créaa e a lista amosa a que vén despois. Repite ata que non quede nada pendente. Isto é necesario porque cada recarga depende da anterior.
- **Meses curtos.** «Un mes despois» axústase ao calendario. A unha recarga con data do 31 de outubro séguelle a do 30 de novembro e despois a do 30 de decembro.
- **O prazo conta desde a última recarga da factura**, incluída unha que introduciras á man. Unha recarga manual con data de hoxe leva a seguinte recarga automática a un mes desde hoxe.
- **Unha factura pagada non xera nada máis.** As recargas cesan cando o saldo pendente chega a cero.
- Unha factura marcada como `Closed invoice` deixa de xerar recargas.

::: tip Conformarse con menos
Se acordas unha recarga menor para conseguir que se pague unha factura antiga, borra na pestana `Late Payment Fees` as recargas xa cobradas, introduce á man o importe acordado como unha soa recarga e desmarca `Late payment fees` na factura para que non se propoñan máis.
:::

Tamén podes introducir unha recarga á man: `New Late Payment Fee` e despois `Date`, `Customer`, `Sales Invoice` e `Amount`.

### Que efecto ten

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a cobrar (o cliente, nesa factura) | 15.00 | |
| Taxas de pago atrasado (ingreso) | | 15.00 |

O saldo pendente da factura sobe no importe da recarga. A conta de ingresos `Late payment fees` engádea Manager ao teu plan de contas. Podes cambiarlle o nome ou movela a outro grupo en `Settings` → `Chart of Accounts`.

## Descontos por pronto pagamento

Un desconto por pronto pagamento é unha oferta: paga dentro de tantos días e paga menos.

### Ofrecelo

Na factura, marca `Early payment discount`. Indica o desconto como porcentaxe ou como importe, e o número de días en `If paid within`.

A oferta imprímese na factura. Nas túas contas aínda non cambia nada, porque non sabes se o cliente a vai aproveitar.

Os días cóntanse desde a data de emisión da factura. A porcentaxe calcúlase sobre o total da factura, impostos incluídos.

Isto non é o mesmo que a columna `Discount` das liñas. Un desconto de liña baixa o prezo para todos e de inmediato. Un desconto por pronto pagamento é condicional e abrangue toda a factura.

### Cando o cliente o aproveita

O cliente paga o importe reducido dentro do prazo. Rexistra o recibo polo que realmente recibiches.

A factura ten agora un pequeno saldo pendente: o desconto. Manager detecta que a factura se pagou dentro do prazo do desconto e inclúea como desconto pendente na pestana `Credit Notes`. Abre a lista de pendentes, marca a factura e fai clic en `New Credit Note`. A nota de crédito salda o importe restante e reduce os teus ingresos no importe do desconto.

Para ter dereito ao desconto, o cliente ten que ter pagado todo agás o desconto antes da data límite. Un pagamento parcial menor non dá dereito a el.

::: example
Unha factura de 300.00 máis un 10% de imposto suma 330.00 e ofrece un 5% se se paga nun prazo de 10 días. O desconto é de 16.50.

O cliente paga 313.50 o día 8. Rexistras un recibo de 313.50 contra a factura, co que quedan 16.50 pendentes. Manager inclúe a factura como desconto pendente. `New Credit Note` crea isto:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Ventas | 15.00 | |
| Impostos por pagar | 1.50 | |
| Contas a cobrar (o cliente, nesa factura) | | 16.50 |

A factura está agora en `Paid in full`.
:::

A nota de crédito leva a data do día en que a creas. Usa as mesmas contas e os mesmos códigos de imposto que as liñas da factura e reparte o desconto entre elas de xeito proporcional, así que baixan tanto os ingresos como o imposto.

::: warning Os impostos do desconto
Na maioría dos lugares, un desconto por pronto pagamento reduce o prezo suxeito a imposto, que é o que fai a nota de crédito. Nalgúns, o imposto segue a deberse sobre o prezo completo. Se é o teu caso, edita a nota de crédito e quita o código de imposto das súas liñas, para que todo o desconto se reste dos ingresos. Pregúntalle ao teu contable que norma se aplica.
:::

### Cando o cliente paga tarde

Debe o importe completo. Se aínda así pagou o importe reducido, a factura queda parcialmente sen pagar. Reclama a diferenza ou emite á man unha nota de crédito por ela.
