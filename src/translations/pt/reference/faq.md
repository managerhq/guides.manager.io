---
title: "Perguntas e problemas frequentes"
navTitle: "Perguntas frequentes"
description: "Respostas curtas às perguntas mais frequentes, cada uma com uma ligação para o guia completo."
sourceHash: "2faf14128f93"
---
## Primeiros passos

**A edição para desktop é mesmo gratuita?** Sim. Tem todas as funcionalidades, sem limite de tempo e sem registo. Consulte [O que é o Manager?](/start/what-is-manager/).

**Onde estão os meus dados?** Num ficheiro por negócio, na pasta `Manager.io` dentro da sua pasta Documentos. Consulte [Mover um negócio](/admin/moving-data/).

**Onde está o botão Guardar?** Não existe nenhum para a empresa. Cada formulário é guardado quando clica em `Create` ou em `Update`.

**Só vejo quatro separadores.** Clique em `Customize`, por baixo dos separadores, e marque os que precisa. Consulte [Escolher os separadores](/start/tabs/).

**Não encontro um campo que um guia menciona.** Os campos aparecem quando podem ser utilizados. `Tax Code` precisa de que exista um código de imposto; `Currency` precisa de uma moeda estrangeira; `Division` precisa de uma divisão; `Control account` precisa de uma conta de controlo personalizada. Outros estão por trás de uma caixa de seleção no formulário.

**Duas pessoas podem utilizar a edição para desktop ao mesmo tempo?** Não. Utilize a edição de servidor ou a edição na nuvem. Consulte [Utilizadores e permissões](/admin/users-and-permissions/).

## O separador Resumo

**Há uma conta chamada Indefinido.** Algo está incompleto. Clique no saldo e corrija cada transação. Consulte [A conta Indefinido](/accountants/suspense/).

**O lucro parece demasiado alto.** Verifique, por esta ordem: o período do Resumo abrange mais de um ano ([O separador Resumo](/reports/summary/)); empréstimos ou dinheiro do proprietário registados como receita ([Nem receita, nem despesa](/concepts/not-income-not-expense/)); pagamentos de clientes registados como vendas além da fatura ([Receber dos clientes](/sales/getting-paid/)); itens de inventário sem custo unitário ([Custeio do inventário](/inventory/costing/)).

**O lucro parece demasiado baixo.** Equipamento ou mercadorias registados como despesa; pagamentos a fornecedores registados como despesas além da fatura de compra; pagamentos de salários registados como despesa além do recibo de vencimento.

**O meu saldo bancário está certo, mas o lucro não é o que tenho no banco.** São coisas diferentes. Consulte [Lucro não é dinheiro](/concepts/profit-vs-cash/).

**Como inicio um novo exercício?** Altere a data `From` no separador `Summary`. Não é preciso mais nada. Consulte [Fim de exercício](/accountants/year-end/).

**Os Lucros acumulados mudam todos os dias.** Incluem o lucro até à data. É assim que o Manager funciona. Consulte [Fim de exercício](/accountants/year-end/).

**Há um saldo em Transferências Inter Contas.** Falta um dos lados de uma transferência. Consulte [Transferências entre contas](/banking/transfers/).

## Banco

**O saldo no Manager não coincide com o do meu banco.** Compare `Cleared balance`, e não `Actual balance`, com o extrato e, em seguida, faça a reconciliação. Consulte [Reconciliação bancária](/banking/reconciliation/).

**Importei um extrato duas vezes.** As linhas com a mesma data e o mesmo valor de transações já compensadas são ignoradas, pelo que normalmente nada fica duplicado. Consulte [Importar extratos bancários](/banking/import-bank-statements/).

**Como registo um cartão de crédito?** Como uma conta bancária numa conta de controlo do passivo. Consulte [Contas bancárias e de caixa](/banking/bank-accounts/).

**Como registo um empréstimo?** O dinheiro recebido vai para uma conta do passivo, não para receitas. Consulte [Contas especiais](/assets/special-accounts/).

## Vendas e compras

**Uma fatura continua a aparecer como não paga depois de eu ter registado o pagamento.** O recibo foi provavelmente registado numa conta de receita. Deve ir para `Accounts receivable` → o cliente. Consulte [Receber dos clientes](/sales/getting-paid/).

**Um cliente pagou adiantado.** Registe o recibo em `Accounts receivable` → o cliente. É aplicado à fatura seguinte desse cliente. Consulte [Receber dos clientes](/sales/getting-paid/).

**Como reembolso um cliente?** Para uma venda faturada: uma nota de crédito e, depois, um pagamento em `Accounts receivable`. Para uma venda a dinheiro registada como recibo: um recibo negativo. Consulte [Notas de crédito e reembolsos](/sales/credit-notes/).

**Como obtenho números de fatura automáticos?** Marque `Automatic reference` e defina essa opção em `Form Defaults`, para que fique sempre ativa. Consulte [Faturas de venda](/sales/sales-invoices/).

**O número automático da fatura saltou para um número enorme.** Uma fatura anterior tem uma referência com letras ou pontuação, como “INV2018-45”. O Manager lê apenas os algarismos, pelo que essa referência conta como 201845. Altere essa referência para um número simples. Consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).

**Como coloco os meus dados bancários nas faturas?** Com um rodapé. Consulte [Temas e rodapés](/customize/themes-and-footers/).

**Posso enviar outros ficheiros com uma fatura enviada por e-mail?** Sim. Primeiro anexe-os à fatura e, depois, marque-os no ecrã de e-mail. Consulte [E-mail](/customize/email/).

**Posso ver se o cliente abriu o meu e-mail?** Não. `Emails` mostra o que foi enviado, a quem e quando.

**Posso colocar o nome do cliente num modelo de e-mail?** Não. O único marcador é `{{reference}}`, o número do documento. Consulte [E-mail](/customize/email/).

**Como anulo uma dívida incobrável?** Consulte [Movimentos do diário](/accountants/journal-entries/).

**Como registo um desconto?** Na fatura, ative a coluna de desconto. Depois de faturar, emita uma nota de crédito.

## Inventário

**A Quantidade existente nunca muda.** Marque `Also acts as delivery note` nas faturas de venda e `Also acts as goods receipt` nas faturas de compra, ou utilize notas de entrega e recibos de mercadorias. Consulte [As quantidades que o Manager acompanha](/inventory/quantities/).

**O custo de vendas é zero.** Execute `Inventory Cost Correction`. Consulte [Custeio do inventário](/inventory/costing/).

**Há um saldo em Limpeza de inventário negativo.** Consulte [Problemas de inventário](/inventory/troubleshooting/).

**Qual é a diferença entre Quantidade existente e Quantidade em estoque?** A existente é a que está fisicamente consigo. A quantidade em estoque é a que lhe pertence. Consulte [As quantidades que o Manager acompanha](/inventory/quantities/).

## Impostos

**O imposto está a ser adicionado quando os meus preços já o incluem.** Marque `Amounts are tax inclusive` na fatura. Consulte [Imposto nas transações](/tax/tax-on-transactions/).

**Como registo o pagamento do imposto que devo?** Um pagamento em `Tax payable`, sem código de imposto. Consulte [Relatórios de impostos](/tax/tax-reports/).

**A taxa do imposto mudou.** Crie um novo código de imposto. Não edite o antigo. Consulte [Códigos de imposto](/tax/tax-codes/).

**Parte de uma despesa é pessoal.** Divida-a em duas linhas: a parte da empresa com o código de imposto, a parte pessoal sem código, lançada ao proprietário. Consulte [Imposto nas transações](/tax/tax-on-transactions/).

**Compro no estrangeiro e tenho de ser eu a liquidar o imposto.** Utilize um código de imposto com `Reverse charged` marcado. Consulte [Códigos de imposto](/tax/tax-codes/).

**Um cliente pagou menos porque reteve imposto.** Registe a retenção na fatura de venda, não no recibo. Consulte [Retenção na fonte](/tax/withholding-tax/).

## Salários

**A Conta de compensação de funcionário não para de crescer.** Os pagamentos de salários estão provavelmente a ir para uma conta de despesa. Devem ir para `Employee clearing account` → o trabalhador. Consulte [Recibos de vencimento](/payroll/payslips/).

**O Manager calcula os impostos sobre os salários?** Não. Os valores são introduzidos por si. Consulte [Recibos de vencimento](/payroll/payslips/).

## Moeda

**Um saldo em moeda estrangeira mostra um ganho ou uma perda enorme.** Falta uma taxa de câmbio ou ela está invertida. Consulte [Ganhos e perdas cambiais](/currencies/gains-and-losses/).

**Como faturo noutra moeda?** Defina a `Currency` do cliente. Consulte [Configurar moedas](/currencies/setup/).

## Dados

**Como faço uma cópia de segurança?** `Backup`, no canto superior direito da empresa. Consulte [Fazer e restaurar cópias de segurança](/admin/backup/).

**Eliminei algo por engano.** Procure em `History`. Consulte [Histórico e atualizações](/admin/history-and-updates/).

**Como envio a minha contabilidade ao meu contabilista?** Com um ficheiro de cópia de segurança, ou adicionando-o como utilizador. Consulte [Mover um negócio](/admin/moving-data/).

**Posso importar dados de uma folha de cálculo?** Sim, com `Batch Create`. Consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).

**Posso exportar para uma folha de cálculo?** Sim: `Copy to clipboard` em qualquer lista ou relatório.

**Posso escrever um cálculo num campo de valor?** Sim. Escreva `1200/12` ou `(40+25)*2` e o Manager utiliza o resultado. Consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).

**A pesquisa não encontra nada, mas sei que o registo existe.** A pesquisa só procura nas colunas mostradas. Adicione a coluna com `Edit columns`. Consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).


**O Manager diz que é necessária uma versão mais recente.** O ficheiro foi guardado por uma versão mais recente. Atualize o programa. Consulte [Histórico e atualizações](/admin/history-and-updates/).

## Ainda tem dúvidas?

Pesquise nestes guias com a caixa no topo da página ou pergunte no [fórum](https://forum.manager.io).
