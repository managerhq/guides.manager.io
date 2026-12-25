---
title: "Configurar um negócio de serviços de uma só pessoa"
navTitle: "Um negócio de serviços de uma só pessoa"
description: "Uma configuração para freelancers, consultores, profissionais de ofícios e outros trabalhadores independentes que vendem o seu tempo. Que separadores ativar, que contas criar e o que deixar de fora."
sourceHash: "dbb04d141310"
---
Esta configuração é adequada para quem trabalha por conta própria e vende serviços: um contabilista, um advogado, um consultor, um canalizador, um carpinteiro, um técnico de reparações, um designer, um programador. Não tem mercadorias em inventário, não tem trabalhadores, normalmente paga as coisas no momento em que as compra e não tem sócios.

Quer fazer orçamentos, faturar, registar o tempo e os custos de cada trabalho, cobrar imposto se for obrigado a isso e ver quanto ganhou. Tudo o que se segue demora cerca de meia hora.

## 1. Criar o negócio

Crie-o e introduza os seus dados e o logótipo: consulte [Instalar e criar um negócio](/start/install/).

## 2. Ativar os separadores

Clique em `Customize` e marque os seguintes.

| Separador | Porquê |
|---|---|
| `Bank and Cash Accounts` | Qualquer negócio precisa de pelo menos um lugar onde o dinheiro está, mesmo que seja o seu próprio bolso |
| `Receipts`, `Payments` | Dinheiro que entra e dinheiro que sai |
| `Customers`, `Sales Invoices` | Para faturar aos clientes e ver quem ainda lhe deve |
| `Capital Accounts` | Para registar o dinheiro que coloca no negócio e o que dele retira |

Adicione os seguintes apenas se forem aplicáveis.

| Separador ou configuração | Adicione-o se |
|---|---|
| `Sales Quotes` | Os clientes esperam um orçamento, uma estimativa ou uma proposta antes de começar |
| `Billable Time` | Cobra à hora. Consulte [Tempo faturável e despesas faturáveis](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Paga materiais ou outros custos por conta de um cliente e depois cobra-lhos |
| `Expense Claims` | Paga com frequência custos do negócio com dinheiro pessoal. Consulte [Reembolsos de despesa](/purchases/expense-claims/) |
| `Inter Account Transfers` | Tem mais de uma conta bancária ou de caixa e movimenta dinheiro entre elas |
| `Fixed Assets` | Possui equipamento, ferramentas ou um veículo que deprecia. Consulte [Ativos fixos](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Compra a crédito e paga as faturas dos fornecedores mais tarde |

Se não tiver a certeza sobre um separador, deixe-o desativado. Pode adicioná-lo no dia em que precisar dele.

## 3. Adicionar a sua conta bancária

Adicione cada conta que o negócio usa: consulte [Contas bancárias e de caixa](/banking/bank-accounts/). Um cartão de crédito do negócio e uma caixa para pequenas despesas adicionam-se da mesma forma.

## 4. Criar as suas contas

Vá a `Settings` → `Chart of Accounts` e crie as contas de receita e de despesa de que precisa. Mantenha a lista curta.

| Tipo | Exemplos |
|---|---|
| Receita | “Honorários”, ou “Trabalho à hora” e “Trabalho a preço fixo” se quiser vê-los em separado. “Outras receitas” para algum caso pontual |
| Despesas | “Aluguer”, “Telefone e Internet”, “Deslocações”, “Ferramentas e equipamento”, “Seguros”, “Honorários profissionais”, “Despesas Bancárias” |

::: tip Faça corresponder à sua declaração de impostos
Veja as categorias de despesas da declaração de impostos que entrega como trabalhador independente e dê às suas contas de despesa os mesmos nomes. No fim do ano, os valores encaixam diretamente.
:::

As contas de que os separadores precisam são adicionadas pelo Manager quando usa o separador pela primeira vez: `Accounts receivable` com a sua primeira fatura, `Billable time` com o seu primeiro registo de tempo. Pode mudar-lhes o nome, mas não as pode eliminar enquanto estiverem em uso. Para um proprietário único, `Retained earnings` significa simplesmente o lucro que deixou no negócio. Pode mudar-lhe o nome para algo como “Capital do proprietário”. Consulte [Plano de contas](/accountants/chart-of-accounts/).

## 5. Adicionar-se como proprietário

Abra `Capital Accounts` e adicione uma conta de capital em seu nome. O dinheiro que coloca no negócio é um recibo lançado nessa conta. O dinheiro que retira para si é um pagamento lançado nela. Nenhum dos dois é receita ou despesa. Consulte [Contas de capital](/assets/capital-accounts/).

## 6. Imposto, se o cobrar

Se tiver de cobrar imposto sobre vendas, IVA ou GST sobre os seus serviços, crie os códigos de imposto em `Settings` → `Tax Codes` antes da sua primeira fatura: consulte [Códigos de imposto](/tax/tax-codes/). Verifique primeiro `Extensions`, na barra superior, para o caso de existir uma configuração para o seu país. Se os seus serviços não estão sujeitos a imposto, ignore este passo e os campos de imposto não aparecem.

## 7. Dar às faturas o aspeto certo

- Defina a numeração automática das faturas e as suas condições de pagamento habituais com `Form Defaults` no separador `Sales Invoices`.
- Coloque os seus dados bancários e as instruções de pagamento num rodapé: consulte [Temas e rodapés](/customize/themes-and-footers/).
- Configure o [e-mail](/customize/email/) para poder enviar faturas a partir do Manager.

## No dia a dia

| O que acontece | O que regista |
|---|---|
| Um cliente pede um preço | Um orçamento de vendas. Quando o aceitar, use `Copy to` para criar a fatura |
| Trabalha à hora | Tempo faturável, à medida que trabalha. Fature-o quando faturar ao cliente |
| Termina um trabalho | Uma fatura de venda |
| O cliente paga | Um recibo associado à fatura. Consulte [Receber dos clientes](/sales/getting-paid/) |
| Compra algo para o negócio com a conta do negócio | Um pagamento, lançado na conta de despesa |
| Compra algo para o negócio com o seu próprio dinheiro | Um reembolso de despesa, com o seu nome em `Paid by` |
| Compra materiais para o trabalho de um cliente | Um pagamento lançado em `Billable expenses`, com o cliente escolhido |
| Retira dinheiro para si | Um pagamento lançado na sua conta de capital |

## Manter tudo simples

- Se todos os clientes pagam no momento e ninguém precisa de fatura, pode dispensar `Customers` e `Sales Invoices` e registar cada venda como um recibo.
- Se está a começar a meio de um ano, ou a mudar de outro programa, introduza a sua posição inicial: consulte [Configurar a sério](/start/setup-checklist/).
- Não tem a certeza de como algo se vai comportar? Experimente primeiro num [negócio de teste](/start/practice-business/).
