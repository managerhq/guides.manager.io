---
title: "Configurar a sério"
navTitle: "Lista de verificação da configuração"
description: "Uma lista de verificação para configurar um negócio real no Manager, pela ordem que obriga a refazer menos trabalho."
sourceHash: "f716d3b98d47"
---
Percorra esta lista uma vez. A maioria dos passos demora um minuto. Cada um remete para o guia que o explica.

## Antes de introduzir qualquer coisa

| Passo | Onde | Guia |
|---|---|---|
| Introduzir o nome, o endereço e o logótipo do negócio | `Settings` → `Business Details` | [Instalar e criar um negócio](/start/install/) |
| Definir a moeda base | `Settings` → `Currencies` → `Base Currency` | [Configurar moedas](/currencies/setup/) |
| Definir os formatos de data e de número | `Settings` → `Date & Number Format` | |
| Ativar os separadores de que precisa | `Customize` | [Escolher os separadores](/start/tabs/) |
| Instalar a configuração fiscal do seu país, se existir | `Extensions` na barra superior | [Extensões](/customize/extensions/) |

## Construir a estrutura

| Passo | Onde | Guia |
|---|---|---|
| Criar contas de receita e de despesa | `Settings` → `Chart of Accounts` | [Plano de contas](/accountants/chart-of-accounts/) |
| Criar códigos de imposto, se cobra ou deduz imposto | `Settings` → `Tax Codes` | [Códigos de imposto](/tax/tax-codes/) |
| Adicionar contas bancárias e de caixa | `Bank and Cash Accounts` | [Contas bancárias e de caixa](/banking/bank-accounts/) |
| Adicionar os proprietários | `Capital Accounts` | [Contas de capital](/assets/capital-accounts/) |
| Adicionar clientes e fornecedores | `Customers`, `Suppliers` | [Clientes](/sales/customers/), [Fornecedores](/purchases/suppliers/) |
| Adicionar itens de inventário, se tem mercadorias em inventário | `Inventory Items` | [Noções básicas de inventário](/inventory/basics/) |
| Adicionar trabalhadores e itens de recibo de vencimento, se tem pessoal | `Employees`, `Settings` → `Payslip Items` | [Trabalhadores](/payroll/employees/) |
| Adicionar ativos fixos | `Fixed Assets` | [Ativos fixos](/assets/fixed-assets/) |

## Trazer a sua posição inicial

Ignore esta parte se o negócio for totalmente novo.

Escolha uma data de início, normalmente o primeiro dia de um exercício ou de um mês. Depois introduza o que o negócio tinha e devia no dia anterior.

| Passo | Onde |
|---|---|
| Saldos bancários | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Faturas de clientes por pagar | Introduza cada uma em `Sales Invoices` com a sua data original |
| Faturas de fornecedores por pagar | Introduza cada uma em `Purchase Invoices` com a sua data original |
| Quantidades e custo do inventário | `Settings` → `Starting Balances` → `Inventory Items` |
| Ativos fixos: custo e depreciação até à data | `Settings` → `Starting Balances` → `Fixed Assets` |
| Empréstimos, saldos dos proprietários e outras contas do balanço | `Settings` → `Starting Balances` |

As instruções completas estão em [Saldos iniciais](/accountants/starting-balances/).

## Dar aos documentos o aspeto certo

| Passo | Onde | Guia |
|---|---|---|
| Ativar a numeração automática das faturas e as condições de pagamento predefinidas | `Form Defaults` no separador `Sales Invoices` | [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/) |
| Adicionar instruções de pagamento às faturas | `Settings` → `Footers` | [Temas e rodapés](/customize/themes-and-footers/) |
| Configurar o e-mail | `Settings` → `Email Settings` | [E-mail](/customize/email/) |

## Proteger o seu trabalho

| Passo | Guia |
|---|---|
| Fazer uma cópia de segurança e decidir com que frequência a fará | [Fazer e restaurar cópias de segurança](/admin/backup/) |
| Na edição de servidor ou na nuvem, adicionar utilizadores e definir o que cada um pode fazer | [Utilizadores e permissões](/admin/users-and-permissions/) |

## Verificar

Abra o separador `Summary`.

- `Cash & cash equivalents` é igual ao total dos seus saldos bancários reais na data de início, mais ou menos o que introduziu desde então?
- `Accounts receivable` e `Accounts payable` correspondem ao que os clientes lhe devem e ao que deve aos fornecedores?
- Existe uma linha `Suspense`? Se existir, clique nela e corrija o que lá está. Consulte [A conta Indefinido](/accountants/suspense/).
