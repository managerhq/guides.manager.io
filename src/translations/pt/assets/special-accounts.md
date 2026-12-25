---
title: "Contas especiais"
description: "Um espaço flexível para empréstimos, cauções, retenções e tudo o mais para que precise de muitos saldos separados."
sourceHash: "d98f10bb54f2"
---
Por vezes precisa de muitas contas do mesmo tipo, cada uma com o seu próprio saldo, que não são clientes, fornecedores, trabalhadores nem contas bancárias. Criar no plano de contas uma conta separada para cada uma encheria o seu balanço de linhas. As contas especiais resolvem este problema.

Uma conta especial funciona como um cliente ou um fornecedor: tem o seu próprio saldo, e todas as contas especiais de um tipo somam-se numa única linha do balanço.

## Para que servem

| Utilização | Cada conta especial é | Conta de controlo em |
|---|---|---|
| Empréstimos que contraiu | Um empréstimo | Passivos |
| Empréstimos que concedeu | Um mutuário | Ativos |
| Cauções que recebeu de clientes ou inquilinos | Um cliente ou inquilino | Passivos |
| Cauções que pagou | Um senhorio ou fornecedor | Ativos |
| Retenções de garantia em contratos | Um contrato | Ativos ou passivos |
| Dinheiro detido por conta de clientes | Um cliente | Passivos |
| Contas de empréstimo de administradores ou acionistas | Uma pessoa | Passivos ou ativos |
| Cartões-presente e crédito de loja | Um cartão ou cliente | Passivos |

As contas especiais são apenas contas de balanço. Não podem ser usadas para receitas nem para despesas.

## Configurar

1. Ative `Special Accounts` em `Customize`.
2. Decida onde devem ficar no balanço. Por omissão, todas as contas especiais são agregadas numa única linha chamada `Special Accounts`, nos ativos. Para passivos, ou para separar tipos diferentes, crie contas de controlo personalizadas: `Settings` → `Control Accounts`, para contas especiais, `New Control Account`, com um nome como “Empréstimos a pagar” e o grupo certo do balanço. Consulte [Contas de controlo](/accountants/control-accounts/).
3. Clique em `New Special Account`.

| Campo | O que introduzir |
|---|---|
| `Name` | Por exemplo “Empréstimo para equipamento, First Bank” |
| `Code` | Opcional |
| `Currency` | Se o saldo é mantido numa moeda estrangeira |
| `Tax Code` | Um código de imposto predefinido para as transações da conta, se houver |
| `Division` | Se usa divisões |
| `Control account` | A conta de controlo em que é agregada |

## Utilizar

Em qualquer linha de recibo, pagamento, fatura ou movimento do diário, escolha a conta de controlo (por exemplo “Empréstimos a pagar”) e, em seguida, a conta especial.

::: example Um empréstimo
1. Conta de controlo “Empréstimos a pagar” nos passivos. Dentro dela, a conta especial “Empréstimo para equipamento, First Bank”.
2. O empréstimo chega: recibo de 30,000 em “Empréstimos a pagar” → “Empréstimo para equipamento, First Bank”.
3. Todos os meses reembolsa 900, dos quais 200 são juros: pagamento com duas linhas, 700 na conta especial e 200 numa conta “Despesas com juros”.

O separador `Special Accounts` mostra o saldo ainda em dívida.
:::

::: example A caução de um cliente
1. Conta de controlo “Cauções de clientes” nos passivos. Uma conta especial por cliente.
2. Caução recebida: recibo na conta especial.
3. Caução devolvida: pagamento na conta especial.
:::

::: example Dinheiro detido por conta de terceiros
Uma gestora de imóveis cobra as rendas em nome dos proprietários dos edifícios de que se ocupa. Cria uma conta de controlo “Fundos de terceiros a pagar” nos passivos e uma conta especial para cada imóvel. A renda recebida vai para a conta especial do imóvel. O dinheiro entregue ao proprietário, ou gasto com o imóvel, sai dela. O balanço mostra uma única linha, por muitos imóveis que ela administre, e o separador `Special Accounts` mostra o que está detido por conta de cada um.
:::

::: example Crédito de loja
1. Conta de controlo “Crédito de loja” nos passivos. Uma conta especial para cada cartão-presente ou cliente.
2. É vendido um cartão-presente por 400: recibo na conta especial.
3. O cliente compra algo por 500 e usa o cartão: um recibo com duas linhas, 500 na sua conta de vendas e −400 na conta especial. O cliente paga os 100 restantes.

A conta especial volta a zero, por isso o mesmo crédito não pode ser usado duas vezes. Pode consultar o saldo de um cliente no separador `Special Accounts`, mesmo que ele se esqueça do cartão.
:::

Quando uma conta especial deixa de ser necessária, como um empréstimo que foi liquidado, edite-a e marque `Inactive`. Não pode ser eliminada enquanto houver transações que a refiram.

## Conta especial ou outra coisa?

| Precisa de | Use |
|---|---|
| Um ou dois empréstimos | Basta uma simples conta de passivo no plano de contas |
| Muitos saldos do mesmo tipo | Contas especiais |
| Um saldo por proprietário | [Contas de capital](/assets/capital-accounts/) |
| Um saldo por cliente relativo a bens e serviços | [Clientes](/sales/customers/) |
| Um pagamento antecipado de um cliente por conta de uma fatura | A própria conta do cliente: consulte [Receber dos clientes](/sales/getting-paid/) |
