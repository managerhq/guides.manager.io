---
title: "Orientar-se no programa"
description: "As partes do ecrã e os botões que funcionam da mesma forma em todos os separadores."
sourceHash: "026399421cb0"
---
O Manager tem o mesmo aspeto em todos os ecrãs. Depois de saber como funciona um separador, sabe como funcionam todos.

## O ecrã Negócios

É o primeiro ecrã. Apresenta a lista dos seus negócios. Clique num nome para abrir um deles.

Ao longo do topo:

| Item | Para que serve |
|---|---|
| `Businesses` | Voltar à lista de negócios |
| `Users` | Pessoas que podem iniciar sessão (edições de servidor e na nuvem) |
| `Extensions` | Suplementos, incluindo configurações fiscais específicas de cada país |
| `Support` | Onde obter ajuda |

A barra superior tem também um seletor de idioma e um interruptor de modo escuro. Nas edições de servidor e na nuvem, mostra o seu nome e `Logout`.

## Dentro de um negócio

| Parte do ecrã | O que contém |
|---|---|
| Canto superior esquerdo | O nome do negócio, com `Rename` |
| Canto superior direito | `Backup`, `History`, `Emails` e, quando já tiver alguns, `Attachments` |
| Lado esquerdo | Os separadores. Um número ao lado de um separador indica quantos registos contém |
| Por baixo dos separadores | `Customize`, que ativa e desativa separadores |
| Lado direito | O separador em que está a trabalhar |
| Fundo de cada ecrã | A versão do Manager que está a usar, a cinzento |

Há dois pequenos ícones na linha por cima do separador em que está a trabalhar:

| Ícone | O que faz |
|---|---|
| Três barras | Reduz os separadores da esquerda a ícones, para deixar mais espaço num ecrã pequeno. Aponte para um ícone para ver o nome do separador. Clique de novo nas barras para os nomes voltarem |
| Máscara | Desfoca os valores em `Summary` e nas listas, para quando alguém consegue ver o seu ecrã: um cliente ao balcão, uma visita à sua secretária. Uma faixa indica `Obscure mode is on. Financial figures are concealed.` Aponte para um valor para ler apenas esse. Os formulários, as vistas e os relatórios não são desfocados |

As duas escolhas são memorizadas pelo seu navegador, não são guardadas no negócio.

## Um separador é uma lista

Clique num separador como `Customers` e obtém uma lista. Todas as listas funcionam da mesma forma.

| Controlo | Onde | O que faz |
|---|---|---|
| `New Customer`, `New Receipt`, … | Canto superior direito, a azul | Abre um formulário vazio para adicionar um registo |
| `Search` | Canto superior direito | Oculta as linhas que não contêm o que escrever |
| `Edit` | No início de cada linha | Abre o formulário para alterar o registo |
| `View` | No início de cada linha | Mostra o documento final, pronto para imprimir ou enviar por e-mail |
| Cabeçalhos das colunas | Topo da lista | Clique para ordenar |
| Valores a azul | Dentro da lista | Clique para ver de que são compostos |
| `Edit columns` | Canto inferior direito | Escolher que colunas a lista mostra e por que ordem |
| `Form Defaults` | Canto inferior direito | Definir os valores com que os novos registos devem começar |
| `Batch Operations` | Canto inferior direito | Criar, alterar ou eliminar muitos registos de uma só vez |
| `Copy to clipboard` | Canto inferior direito | Copiar a lista para a poder colar numa folha de cálculo |

Os quatro últimos são tratados em [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).

## Um formulário cria ou altera um registo

Os formulários têm campos de cima para baixo e botões no fundo.

| Botão | O que faz |
|---|---|
| `Create` | Guarda um novo registo |
| `Create & add another` | Guarda-o e abre um formulário vazio para o seguinte |
| `Update` | Guarda as alterações a um registo existente |
| `Delete` | Remove o registo. O Manager pergunta primeiro `Are you sure?` |

O que convém saber sobre os formulários:

- **As caixas de seleção revelam mais campos.** Muitas funcionalidades opcionais são uma caixa de seleção. Marque-a e os campos dessa funcionalidade aparecem. Se não encontrar um campo descrito num guia, procure uma caixa de seleção com esse nome.
- **Os campos só aparecem quando podem ser usados.** `Tax Code` só é mostrado depois de ter criado um código de imposto. `Currency` só é mostrado depois de ter adicionado uma moeda estrangeira. `Division` só é mostrado depois de ter criado uma divisão.
- **Linhas.** Documentos como as faturas têm linhas. Clique em `Add line` para obter mais uma.
- **Não pode eliminar algo que está em uso.** Se tentar eliminar um cliente que tem faturas, o Manager recusa e apresenta a lista das faturas.

## Uma vista mostra o documento final

Clique em `View` numa linha para ver o documento tal como o seu cliente o veria. Os botões ao longo do topo:

| Botão | O que faz |
|---|---|
| `Edit` | Voltar ao formulário |
| `Clone` | Inicia um novo documento do mesmo tipo com o mesmo conteúdo |
| `Copy to` | Inicia um documento de outro tipo a partir deste. Por exemplo, um orçamento de vendas passa a encomenda de vendas e depois a fatura de venda |
| `Print` | Imprime-o |
| `PDF` | Descarrega-o como ficheiro PDF |
| `Email` | Envia-o por e-mail em PDF. É mostrado depois de configurar o [e-mail](/customize/email/) |

O Manager mantém o documento tão simples quanto aquilo que introduziu. Uma coluna que nenhuma linha usa é omitida: uma fatura cujas linhas não têm `Qty` é impressa sem as colunas de quantidade e de preço unitário.

Pode anexar ficheiros, como a digitalização da fatura de um fornecedor, a qualquer registo a partir do ecrã da respetiva vista. O pequeno botão `History`, no fundo de uma vista, apresenta todas as alterações feitas a esse registo. Consulte [Histórico](/admin/history-and-updates/).

## Os números a azul são ligações

É possível clicar em quase todos os totais do Manager. No separador `Summary`, clique num saldo para ver as transações que o compõem. No separador `Customers`, clique no valor de `Accounts receivable` de um cliente para ver as respetivas faturas e pagamentos. A isto chama-se detalhar, e é a forma mais rápida de responder à pergunta “de onde vem este número?”.

## Configurações

O separador `Settings` é um conjunto de mosaicos por ordem alfabética. Os que já usa estão no topo. Os que ainda não usou estão esbatidos, por baixo de uma linha. Alguns mosaicos só aparecem depois de ativar o separador a que pertencem: `Inventory Kits`, por exemplo, precisa do separador `Inventory Items`. A lista completa está em [Todas as configurações](/reference/settings/).

## Obter ajuda

- Pesquise nestes guias com a caixa no topo desta página.
- Pergunte no [fórum](https://forum.manager.io).
