---
title: "Campos personalizados"
description: "Adicione os seus próprios campos aos formulários: um número de ordem de compra nas faturas, um número de identificação fiscal nos clientes, um número de série nas linhas."
sourceHash: "5227818c96b7"
---
Os formulários do Manager têm os campos de que qualquer empresa precisa. Os campos personalizados permitem adicionar aqueles de que só a sua precisa.

Exemplos:

- Um “Número da ordem de compra” nas faturas de venda
- Um “Número de identificação fiscal” nos clientes e fornecedores
- Uma lista suspensa “Vendedor” nas faturas de venda, para obter relatórios de vendas por pessoa
- Um “Número de série” em cada linha de uma fatura
- Uma data de “Fim da garantia” nos ativos fixos
- Uma foto do produto nos itens de inventário

## Criar um campo personalizado

Vá a `Settings` → `Custom Fields`. Os campos estão organizados por tipo:

| Tipo | Contém | Exemplo |
|---|---|---|
| `Text Custom Fields` | Uma única linha, um parágrafo ou uma escolha de uma lista suspensa | Número da ordem de compra, notas, vendedor |
| `Number Custom Fields` | Um número | Peso, horas |
| `Date Custom Fields` | Uma data | Fim da garantia |
| `Checkbox Custom Fields` | Sim ou não | “Contrato assinado recebido” |
| `Multiple Value Custom Fields` | Várias escolhas de uma lista | Etiquetas |
| `Image Custom Fields` | Uma imagem | Foto do produto, assinatura |

Abra o tipo desejado e clique em `New Custom Field`.

| Opção | O que faz |
|---|---|
| `Name` | O rótulo que aparece no formulário |
| `Placement` | Em que formulários o campo aparece. Um mesmo campo pode ser colocado em vários: um campo “Número de identificação fiscal” tanto nos clientes como nos fornecedores |
| `Position` | Um número. Os campos com números mais baixos aparecem primeiro |
| `Description` | Texto de ajuda mostrado por baixo do campo |
| `Show custom field on printed documents` | Imprime o campo no documento |
| `Show at the top of printed documents` | Imprime o campo perto do topo, em vez de no fim |
| `Exclude from copying or cloning` | O valor não é transportado quando um documento é duplicado ou copiado para outro tipo |
| `Inactive` | Oculta o campo sem perder os valores já introduzidos |

Os campos de texto permitem ainda escolher o tipo (linha única, parágrafo, lista suspensa) e, no caso de uma lista suspensa, as opções, uma por linha.

## Onde os campos podem ser colocados

Nos detalhes da empresa; em contas bancárias, clientes, fornecedores, trabalhadores, itens de inventário, itens sem inventário, ativos fixos e intangíveis, contas de capital e contas especiais, códigos de imposto e pastas; e em quase todos os tipos de documento.

Nos orçamentos, encomendas e faturas de venda, notas de crédito, notas de entrega, notas de débito, recibos de mercadorias e transferências de inventário, um campo pode ser colocado no documento como um todo ou em **cada linha**.

## O que pode fazer com um campo personalizado

| Utilização | Como |
|---|---|
| Mostrá-lo como coluna numa lista | `Edit columns` no separador |
| Pesquisar por ele | A caixa `Search` também procura nele |
| Filtrar e totalizar por ele | Uma [consulta avançada](/reports/custom-reports/) |
| Imprimi-lo nos documentos | `Show custom field on printed documents`, ou inclua-o num [rodapé ou tema](/customize/themes-and-footers/) |
| Dar-lhe um valor predefinido | `Form Defaults` no separador |
| Obter um relatório de vendas por ele | `Reports` → `Sales Invoice Totals by Custom Field` |
| Preenchê-lo em muitos registos de uma só vez | `Batch Update`: consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/) |

## Os campos personalizados dos clientes passam para os documentos deles

Um campo do cliente, como o número de identificação fiscal, pode ser impresso nas faturas desse cliente através de um rodapé ou tema, de modo que só é preciso introduzi-lo uma vez.

## Campos numéricos nas linhas

Um campo personalizado numérico colocado nas linhas mostra um total no fim da coluna no documento impresso. Marque `Hide total amount` no campo se um total não fizer sentido, como num campo “Largura”.

## Campo personalizado, projeto, divisão ou conta?

| O que pretende | Use |
|---|---|
| Registar informação adicional e, eventualmente, filtrar por ela | Um campo personalizado |
| Ver o lucro de um trabalho | Um [projeto](/accountants/divisions-and-projects/) |
| Ver uma demonstração de resultados e um balanço de uma filial | Uma [divisão](/accountants/divisions-and-projects/) |
| Ver um total nas demonstrações financeiras | Uma conta |

## Empresas mais antigas

As empresas criadas há muito tempo podem ter os seus campos em `Settings` → `Obsolete Features` → `Classic Custom Fields`. Os campos novos devem ser criados em `Custom Fields`.
