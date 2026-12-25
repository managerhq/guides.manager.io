---
title: "Listas e ferramentas em lote"
description: "Escolha colunas, defina valores predefinidos para novos registos, exporte para uma folha de cálculo e crie, altere ou elimine muitos registos de uma só vez."
sourceHash: "38eaa623057d"
---
Quatro pequenos botões no canto inferior direito de cada lista fazem muito trabalho: `Edit columns`, `Form Defaults`, `Batch Operations` e `Copy to clipboard`.

## Editar colunas

Cada lista pode mostrar muito mais colunas do que mostra de início.

1. Clique em `Edit columns`.
2. Marque as colunas a mostrar. Arraste-as para alterar a ordem.
3. Clique em `Update`.

Os campos personalizados são oferecidos como colunas. O mesmo acontece com uma coluna `Timestamp`, que mostra quando cada registo foi alterado pela última vez.

A escolha fica guardada para esse separador.

## Procurar

A caixa `Search` oculta as linhas que não contêm o que digitar. Ela procura no texto de todas as colunas mostradas: nomes, referências, descrições, valores. Uma linha por baixo da lista indica quantas linhas estão ocultas, com uma ligação para limpar a pesquisa.

Como é feita a correspondência:

- Escreva várias palavras para restringir o resultado. Uma linha tem de conter todas elas, por qualquer ordem: “bob ware” e “ware bob” encontram ambas “Bob's Hardware”.
- Partes de palavras também correspondem, e as maiúsculas e minúsculas não fazem diferença.
- Os números e as datas são comparados como texto. “55” encontra a fatura 55 e também um saldo de 1,550.00.
- As aspas não têm significado especial. Não as use.
- A pesquisa é feita em toda a lista, não apenas na página em que está.
- Só são pesquisadas as colunas mostradas. Para pesquisar por outra coisa, adicione primeiro a respetiva coluna com `Edit columns`.
- Os totais das colunas, no fim, passam a ser o total das linhas encontradas.

::: example
Um cliente pergunta por algo que comprou no início de 2015. Em `Sales Invoices`, pesquise o nome dele juntamente com “2015” para ver apenas essas faturas.
:::

## Ordenar

Clique no cabeçalho de uma coluna para ordenar a lista por essa coluna. Clique de novo para inverter a ordem.

A ordenação e a pesquisa funcionam em conjunto: ordene primeiro e pesquise depois, ou ao contrário, e ambas permanecem em vigor. `Copy to clipboard` e as operações em lote usam a lista tal como a restringiu.

## Percorrer os registos

Quando abre um registo com `View` a partir de uma lista, as setas no canto superior direito do ecrã de visualização levam ao primeiro, ao anterior, ao seguinte e ao último registo dessa lista, sem ser preciso voltar a ela. Entre as setas vê onde está, por exemplo 5 / 51.

As setas seguem a lista tal como estava quando saiu dela, incluindo a pesquisa e a ordenação. Pesquise um cliente em `Sales Invoices`, abra a primeira fatura e percorra apenas as faturas desse cliente.

Para filtros mais precisos, use uma [consulta avançada](/reports/custom-reports/).

## Padrões de Formulário

`Form Defaults` define com o que começa um novo registo nesse separador. Clique nele, preencha o formulário como um novo registo deve ficar e clique em `Update`. `Reset` limpa os valores predefinidos.

Os valores predefinidos mais úteis:

| Separador | Valor predefinido |
|---|---|
| `Sales Invoices` | `Automatic reference` marcada; o seu prazo habitual em `Due date`; um rodapé com os dados para pagamento; `Also acts as delivery note`, se não usa notas de entrega |
| `Purchase Invoices` | `Also acts as goods receipt`, se não usa recibos de mercadorias |
| `Sales Quotes` | `Automatic reference`; dias em `Valid for` |
| `Receipts`, `Payments` | A sua conta bancária principal |
| Qualquer documento | Um `Custom theme`; valores para campos personalizados |

Os valores predefinidos afetam apenas os registos novos. Para alterar os existentes, use `Batch Update`.

O que convém saber:

- `Form Defaults` existe tanto nas listas de registos como nas de documentos: `Customers`, `Suppliers`, `Inventory Items` e assim por diante.
- Uma data não pode ser um valor predefinido. Os registos novos começam com a data de hoje.
- `Clone` e `Copy to` transportam o conteúdo do documento original, que passa então a ocupar o lugar dos valores predefinidos.

### Números de referência

O campo `Reference` de um documento aceita qualquer texto: o seu próprio número, um número de cheque, o número da fatura do fornecedor. Em alternativa, marque `Automatic reference` e o Manager preenche o número quando clicar em `Create`.

O número automático é o número mais alto já usado nesse tipo de documento, mais um. Para encontrar o mais alto, o Manager olha apenas para os algarismos de cada referência existente e ignora letras e pontuação.

::: warning Prefixos e números automáticos não combinam
Se a sua última fatura foi digitada como “INV2018-45”, o Manager lê 201845, e o número automático seguinte é 201846. Use números simples em qualquer tipo de documento que numere automaticamente.
:::

Cada tipo de documento tem a sua própria sequência. É possível numerar as faturas de venda automaticamente e continuar a digitar os números dos próprios fornecedores nas faturas de compra.

Para iniciar uma sequência num número específico, escreva esse número no primeiro documento e marque `Automatic reference` a partir do segundo.

## Copiar para a área de transferência

`Copy to clipboard` copia a lista tal como é mostrada, com as suas colunas, pesquisa e ordenação, para que possa colá-la numa folha de cálculo. É assim que se exporta do Manager. Funciona em todas as listas e em todos os relatórios.

## Operações em lote

A lista suspensa `Batch Operations` oferece:

| Operação | O que faz |
|---|---|
| `Batch Create` | Cria muitos registos a partir de linhas de uma folha de cálculo |
| `Batch Update` | Altera muitos registos existentes a partir de linhas de uma folha de cálculo |
| `Batch Recode` | Altera um campo para o mesmo valor em muitos registos. Para mover linhas de recibos e pagamentos para outra conta, veja `Find & recode` em [Recibos e pagamentos](/banking/receipts-and-payments/) |
| `Batch Delete` | Elimina os registos que marcar |
| `Batch View` | Mostra muitos documentos numa só página, para impressão |

::: warning Faça primeiro uma cópia de segurança
As operações em lote alteram muita coisa de uma vez e não há como desfazer tudo num só passo. Faça uma [cópia de segurança](/admin/backup/) antes de um lote grande.
:::

### Criação em Série

Use-a para importar clientes, fornecedores, itens de inventário, faturas de abertura ou qualquer outra coisa que tenha numa folha de cálculo.

1. No separador, escolha `Batch Operations` → `Batch Create`.
2. Clique em `Copy to clipboard`. Isto copia os **cabeçalhos das colunas** que o Manager espera.
3. Cole numa folha de cálculo. Obtém um cabeçalho por campo.
4. Preencha uma linha por registo. Deixe vazias as colunas de que não precisa.
5. Selecione os cabeçalhos e as suas linhas, copie-os e cole-os na caixa do Manager.
6. Clique em `Next`. O Manager mostra o que entendeu.
7. Verifique e depois clique em `Batch Create`.

Dicas:

- Quando uma coluna se refere a outro registo, como o cliente numa fatura, pode digitar o **nome ou o código** desse registo.
- Não sabe ao certo o que uma coluna espera? Crie um registo à mão com tudo preenchido, depois abra `Batch Update` e copie-o. Essa linha é o seu modelo.
- Mantenha a linha de cabeçalhos exatamente como o Manager a forneceu.
- Experimente primeiro com três linhas.
- As datas e os números devem estar no formato definido em `Settings` → `Date & Number Format`.

### Atualização em Série

O mesmo percurso de ida e volta, partindo de dados existentes.

1. Escolha `Batch Update`. Se só quer alguns registos, restrinja primeiro a lista com `Search` ou com uma consulta avançada.
2. `Copy to clipboard` copia os registos com todos os seus campos, incluindo uma coluna de chave que identifica cada registo.
3. Cole numa folha de cálculo e altere o que for preciso. **Não altere nem apague a coluna de chave** e mantenha todas as outras colunas, mesmo as que não vai alterar. Pode apagar as linhas que não quer alterar.
4. Copie tudo de volta, `Next`, reveja, `Batch Update`.

Usos típicos: novos preços de venda para todos os itens; uma conta de controlo para muitos clientes; marcar `Also acts as delivery note` em todas as faturas anteriores.

`Batch Update` não pode adicionar registos, porque uma linha nova não tem chave. Para isso, use `Batch Create`.

### Recodificação em lote

Define um campo com um mesmo valor em todos os registos que selecionar. Uso típico: mover transações de uma conta para outra ao fundir duas contas.

### Eliminar em Série

Marque os registos e confirme. Os registos protegidos pela [data de bloqueio](/accountants/lock-date/) e os registos de que outros dependem não podem ser eliminados.

Usos típicos: remover um extrato bancário que foi importado duas vezes ou para a conta errada e limpar registos de exemplo. Use primeiro `Search`, para que só fiquem na lista as linhas que pretende eliminar.

### Visualização em lote

Mostra os documentos selecionados uns a seguir aos outros numa única página. Imprima a página para imprimir todos: as faturas de um mês, os recibos de vencimento de um processamento de salários, as notas de entrega do dia. Para obter um único PDF com tudo, imprima e escolha a impressora “Guardar como PDF” do seu computador.

::: example
Um cliente deixou de pagar. Em `Sales Invoices`, pesquise o nome dele, escolha `Batch View`, marque as faturas vencidas e imprima um conjunto de cópias para enviar com o seu aviso de cobrança.
:::

## Duplicar e Copiar para

No ecrã de visualização de um documento:

- `Clone` inicia um novo documento do mesmo tipo com o mesmo conteúdo.
- `Copy to` inicia, a partir dele, um documento de outro tipo: orçamento para encomenda, encomenda para fatura, fatura para nota de crédito, fatura para recibo, qualquer documento para uma transação recorrente.

Nenhum dos dois guarda nada até clicar em `Create`, por isso pode alterar primeiro o novo documento.

Uma duplicação copia tudo, exceto a referência. A referência começa vazia, ou como `Automatic reference` se for esse o seu valor predefinido de formulário, pelo que um documento duplicado nunca repete o número do original. Verifique a data antes de guardar.

`Copy to` mostra apenas os tipos de documento cujo separador está ativado. Quando os itens são copiados de um documento de venda para um documento de compra, ou ao contrário, verifique os preços e as contas no novo documento.

Os relatórios também têm `Clone`. Ele copia as configurações do relatório, não os seus valores: duplique o relatório do período anterior e altere as datas.

## Cálculos em campos numéricos

Os campos numéricos dos formulários, como `Qty`, `Unit price` e `Amount`, aceitam um cálculo no lugar de um número. Escreva `3*12.5`, `1200/12` ou `(40+25)*2` e o Manager usa o resultado. Use `+`, `-`, `*`, `/` e parênteses, sem sinal de igual.

Os totais do formulário são atualizados à medida que digita. Se o cálculo não estiver completo ou não for válido, o campo fica marcado como erro até ser corrigido. Só o resultado é guardado: quando editar o registo mais tarde, verá o número, não o cálculo.

## Anexos

No ecrã de visualização de um documento, e de registos como clientes, fornecedores e itens de inventário, pode anexar ficheiros: uma fatura de compra digitalizada, um contrato assinado, a foto de um recibo.

- Para adicionar um, clique em `New Attachment` no fim do ecrã de visualização e escolha o ficheiro, ou arraste o ficheiro para essa área.
- Clique no nome de um anexo para abri-lo. Removê-lo do registo não afeta o ficheiro original no seu computador.
- `Attachments`, no canto superior direito da empresa, mostra todos os ficheiros anexados e o registo a que cada um pertence. Use aí `Edit` para mudar o nome de um deles.
- Ao [enviar por e-mail](/customize/email/) um documento, pode enviar os seus anexos juntamente.

Os ficheiros anexados são armazenados separadamente do resto dos dados da sua empresa. Marque `Attachments` quando fizer uma [cópia de segurança](/admin/backup/), caso contrário ficam de fora.

## Pastas

Alguns ficheiros não pertencem a nenhuma transação em particular: a declaração de impostos do ano, um contrato de locação, uma apólice de seguro. Uma pasta é um lugar para anexá-los.

Ative o separador `Folders` com `Customize`, clique em `New Folder` e dê-lhe uma `Description`, como “Documentos fiscais de 2025”. Depois abra a pasta com `View` e anexe ficheiros como em qualquer outro registo.

Uma pasta não tem qualquer efeito nas suas contas. Para registar mais informação sobre cada pasta, adicione um [campo personalizado](/customize/custom-fields/) colocado nas pastas e mostre-o como coluna.
