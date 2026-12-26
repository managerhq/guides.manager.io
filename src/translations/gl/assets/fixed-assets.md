---
title: "Activos fixos e depreciación"
description: "Rexistra equipos, vehículos e edificios, reparte o seu custo entre os anos en que os usas e ocúpate de vendelos ou desbotalos."
sourceHash: "60f9b8881bfa"
---
Un activo fixo é algo que a empresa compra para usalo durante varios anos: un vehículo, unha máquina, un ordenador, mobles, un edificio. O seu custo non é un gasto do ano en que o compras. Repártese ao longo da súa vida útil. A parte que se imputa cada ano chámase **depreciación**.

::: owner
Compras unha furgoneta por 20,000 e esperas usala cinco anos. Se os 20,000 enteiros fosen contra o beneficio deste ano, este ano parecería pésimo e os catro seguintes parecerían demasiado bos, aínda que a furgoneta traballou igual en todos. A depreciación impútalle unha parte a cada ano.
:::

## As tres contas

| Conta | Tipo | Que contén |
|---|---|---|
| `Fixed assets, at cost` | Activo | O que pagaches polos activos |
| `Fixed assets, accumulated depreciation` | Activo (negativo) | Toda a depreciación imputada ata agora |
| `Fixed assets - depreciation` | Gasto | A depreciación imputada no período |

**Valor contable** = custo − depreciación acumulada. É o valor polo que o activo figura no balance de situación.

## 1. Crear o activo

Activa `Fixed Assets` con `Customize`. Fai clic en `New Fixed Asset`.

| Campo | Que introducir |
|---|---|
| `Item code` | Opcional: un número de activo |
| `Item name` | Por exemplo «Furgoneta de repartición, ABC-123» |
| `Description` | Opcional: número de serie, localización |
| `Depreciation rate` | Porcentaxe anual. Úsaa a folla de cálculo de depreciación |
| `Division` | Se usas divisións |
| Contas de control | Se creaches contas personalizadas, para o custo e para a depreciación acumulada |
| `Custom depreciation expense account` | Para imputar a depreciación deste activo a outra conta de gastos |

Non hai ningún campo para o custo. O custo vén da transacción coa que o compraches.

## 2. Rexistrar a compra

No pagamento ou na factura de compra do activo:

1. Na liña, escolle a conta `Fixed assets, at cost`.
2. Escolle o activo no campo `Fixed asset` que aparece.
3. Introduce o importe.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Activos fixos, a custo (Furgoneta de repartición) | 20,000.00 | |
| Efectivo e equivalentes de efectivo | | 20,000.00 |

O `Acquisition cost` do activo móstrase agora na pestana `Fixed Assets`.

Crear o activo non rexistra nada nas túas contas. Ata que introduzas a compra, figura na pestana `Fixed Assets` sen custo. O documento que debes usar depende de como pagaches:

| Como o compraches | Rexistra |
|---|---|
| Pagado no momento desde unha conta bancaria ou de efectivo | Pagamento |
| A crédito a un provedor | [Factura de compra](/purchases/purchase-invoices/) |
| Alguén pagou do seu peto | [Reclamación de gastos](/purchases/expense-claims/) |
| Cun préstamo que lle pagou directamente ao vendedor | [Asento de diario](/accountants/journal-entries/): cargo en `Fixed assets, at cost` → o activo, aboamento na conta do préstamo |

::: note As cotas do préstamo non forman parte do activo
Cando un préstamo paga un activo, crea primeiro unha conta de pasivo para o préstamo. As cotas van a esa conta do préstamo, e os xuros a unha conta de gastos. Non cambian o custo do activo, nin a súa depreciación, nin o seu valor contable.
:::

Os custos posteriores que melloran o activo, como un motor novo, engádense da mesma maneira. As reparacións e o mantemento son gastos ordinarios.

Se xa eras dono do activo antes de comezar con Manager, introduce o seu custo e a súa depreciación ata a data en `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Rexistrar a depreciación

Manager non deprecia automaticamente. A depreciación introdúcela ti, normalmente unha vez ao ano ou unha vez ao mes.

Activa `Depreciation Entries`. Fai clic en `New Depreciation Entry`.

| Campo | Que introducir |
|---|---|
| `Date` | O último día do período |
| `Reference`, `Description` | Opcionais |
| Liñas | `Fixed asset` e `Amount` para cada activo |

| Conta | Cargo | Crédito |
|---|--:|--:|
| Activos fixos - depreciación | 4,000.00 | |
| Activos fixos, depreciación acumulada (Furgoneta de repartición) | | 4,000.00 |

Manager suma o que introduces. Na pestana `Fixed Assets`, fai clic na cifra de `Depreciation` dun activo para ver todas as entradas que se fixeron para el.

::: example Lineal, mensual
Unha máquina de envasado custa 10,500 e debería durar 10 anos, é dicir, 120 meses. Cada mes introduces 10,500 ÷ 120 = 87.50.
:::

### Deixar que Manager a calcule

`Reports` → `Depreciation Calculation Worksheet` calcula os importes por ti.

1. Fai clic en `New Report` e introduce o período.
2. Para cada activo mostra a depreciación que calcula, a depreciación que xa introduciches para o período e a diferenza.
3. Fai clic en `New Depreciation Entry` no informe. Manager enche unha entrada de depreciación coas diferenzas, con data do último día do período. Comproba as cifras, cambia as que faga falta e fai clic en `Create`.

A folla de cálculo usa o método do **saldo decrecente**: en cada período aplícalle a `Depreciation rate` do activo ao valor contable do inicio, en proporción ao número de días. Os activos comprados durante o período deprécianse desde o día en que os compraches.

Dúas cousas que convén saber:

- **Traballa por orde de datas.** A folla de cálculo parte do valor contable de cada activo no primeiro día do período. Se aínda non se introduciu a depreciación dun período anterior, ese valor contable é demasiado alto, e o resultado tamén. Introduce primeiro os períodos anteriores.
- **A taxa é por 365 días.** A depreciación dun día é a taxa anual ÷ 365, así que un ano bisesto sae lixeiramente máis alto ca un ano normal.

### Comparación dos dous métodos

| Método | Imputación de cada ano | Patrón |
|---|---|---|
| Lineal | Custo × taxa | A mesma todos os anos, ata chegar a cero |
| Saldo decrecente | Valor contable × taxa | Maior ao principio, menor despois, nunca chega de todo a cero |

<div data-widget="depreciation"></div>

Se usas o método lineal, ou calquera método que prescriban as túas normas fiscais, calcula ti os importes e escríbeos na entrada de depreciación. A folla de cálculo é unha comodidade, non unha obriga.

## Ler a pestana «Activos Fixos»

| Columna | Significado |
|---|---|
| `Acquisition cost` | O total do que pagaches |
| `Depreciation` | A depreciación acumulada |
| `Book value` | O custo menos a depreciación |
| `Status` | `Active` ou `Disposed` |

`Reports` → `Fixed Asset Summary` mostra o custo, a depreciación e o valor contable dun período: un rexistro de activos fixos.

## 4. Vender ou desbotar un activo

Cando un activo se vende, se desbota, se perde ou se regala, dáo de baixa no balance de situación. Se non, o custo e a depreciación acumulada seguen medrando con activos que xa non tes.

Faino nesta orde:

1. **Imputa a depreciación** ata a data da baixa, se esa é a túa política.
2. **Se o vendiches, rexistra primeiro a venda.** Introduce un recibo (ou unha factura de venda, se o comprador paga máis adiante) con data igual ou anterior á data da baixa. Na liña escolle a conta `Fixed assets, at cost` e despois o activo, e introduce o prezo de venda. Isto reduce o valor polo que o activo figura na túa contabilidade.
3. **Márcao como dado de baixa.** Edita o activo, marca `Disposed fixed asset`, introduce a `Date of disposal` e fai clic en `Update`.

Na data da baixa Manager elimina o que quede para o activo en `Fixed assets, at cost` e en `Fixed assets, accumulated depreciation`, e leva a diferenza á conta de gastos `Fixed assets - loss on disposal`. Para usar outra conta, escóllea no campo `Account` que aparece ao lado da data.

Como o prezo de venda xa se lle restou ao activo, o importe que chega a `Fixed assets - loss on disposal` é o valor contable menos o prezo de venda: a túa perda na venda. Se vendiches por máis ca o valor contable, é un gasto negativo, é dicir, unha ganancia. Se desbotaches o activo e non recibiches nada, é o valor contable enteiro.

::: example
A furgoneta custou 20,000 e ten 12,000 de depreciación acumulada, así que o seu valor contable é 8,000. Véndela por 9,500.

O recibo:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Efectivo e equivalentes de efectivo | 9,500.00 | |
| Activos fixos, a custo (Furgoneta de repartición) | | 9,500.00 |

A baixa, feita por Manager:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Activos fixos, depreciación acumulada (Furgoneta de repartición) | 12,000.00 | |
| Activos fixos, a custo (Furgoneta de repartición) | | 10,500.00 |
| Activos fixos - perda na disposición | | 1,500.00 |

Un aboamento de 1,500 nunha conta de gastos: unha ganancia de 1,500 na venda.
:::

::: warning Rexistra a venda antes de marcar a caixa
Un activo dado de baixa xa non se pode escoller en transaccións novas, e na baixa só se inclúen os importes con data igual ou anterior á data da baixa. Se xa deches de baixa o activo, ou ben desmarcas a caixa, introduces a venda e vólvela marcar, ou ben rexistras o recibo directamente en `Fixed assets - loss on disposal`. A cifra de beneficio é a mesma das dúas maneiras.
:::

`Reports` → `Fixed Asset Summary` mostra a historia completa dun período. Para cada activo, as compras aparecen en `Acquisition cost`, unha venda rexistrada como se explica arriba en `Consideration received`, e os importes eliminados na baixa en `Profit (loss)`. Unha venda rexistrada directamente en `Fixed assets - loss on disposal` non aparece neste informe, porque non se anotou no activo.

Un activo dado de baixa segue na pestana `Fixed Assets` co estado `Disposed`, e consérvase o seu historial.

## Depreciar todo o custo no primeiro ano

Algunhas normas fiscais permiten deducir o custo completo dun activo no ano en que o compras. Crea igualmente o activo e rexistra a compra como se explica arriba. Despois introduce unha entrada de depreciación polo custo enteiro. O activo segue no teu rexistro cun valor contable de cero, que é o que queres: segues sendo o seu dono, e se o vendes máis adiante o prezo de venda é unha ganancia.

Se esas normas esixen que o activo siga en uso durante un número de anos, lévao controlado con [campos personalizados](/customize/custom-fields/) nos activos fixos, por exemplo a data de posta en servizo, o método usado e a data en que remata o prazo. Mostrados como columnas, converten a pestana `Fixed Assets` nun rexistro que podes consultar antes de dar de baixa calquera cousa.

## Elementos de pouco valor

A maioría das empresas fixan un limiar por debaixo do cal unha compra é simplemente un gasto, aínda que dure anos: unha grampadora, unha cadeira. As túas normas fiscais poden fixar ese limiar por ti.
