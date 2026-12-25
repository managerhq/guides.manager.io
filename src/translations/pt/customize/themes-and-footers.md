---
title: "Temas e rodapés"
description: "Altere o aspeto das faturas e de outros documentos e acrescente ao fim texto como dados bancários e condições."
sourceHash: "6bffc3093548"
---
Três coisas controlam o aspeto de um documento impresso:

| O quê | Controla | Esforço |
|---|---|---|
| Detalhes da empresa | O seu nome, endereço e logótipo no topo | Um minuto |
| Rodapés | Texto no fim: dados para pagamento, condições, notas | Alguns minutos |
| Temas | Todo o layout | Mais. Exige HTML, ou ajuda |

A maioria das empresas só precisa dos dois primeiros.

## Detalhes da empresa

`Settings` → `Business Details`. Introduza o seu nome e endereço e adicione o seu logótipo em `Image`. Aparecem em todos os documentos.

## Rodapés

Um rodapé é um bloco de texto impresso no fim de um documento. Rodapés típicos:

- Dados da conta bancária para pagamento
- Condições de pagamento e política de juros de mora
- Uma nota de agradecimento
- Texto legal que o seu país exige nas faturas

### Criar um rodapé

1. Vá a `Settings` → `Footers`.
2. Escolha o tipo de documento: faturas de venda, orçamentos de vendas, ordens de compra, recibos de vencimento e assim por diante. Cada tipo tem a sua própria lista.
3. Clique em `New Footer`.
4. Introduza um `Name` para sua própria referência e o `Content`.

O campo `Content` pode ser texto simples ou HTML. O formulário mostra os campos de mesclagem que pode inserir: marcadores que são substituídos por valores do documento quando este é impresso.

O texto simples mantém as quebras de linha. O HTML permite controlar o aspeto:

| O que pretende | Conteúdo |
|---|---|
| Condições em letra pequena e cinzenta | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Uma caixa vazia para uma assinatura | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Use um rodapé para texto que é igual em todos os documentos, como dados bancários e condições. Use um [campo personalizado](/customize/custom-fields/) para algo que muda de um documento para o outro. Coloque texto formatado num rodapé, não numa descrição nem num campo personalizado de texto: estes são impressos tal como foram escritos, pelo que o HTML aparece aí como código.

### Usar um rodapé

Num documento, escolha-o no campo `Footers`. Pode escolher mais do que um: são impressos uns a seguir aos outros.


Para ter um rodapé em todos os documentos novos desse tipo, defina-o em `Form Defaults` no separador: abra `Sales Invoices`, clique em `Form Defaults`, escolha o rodapé e clique em `Update`.

### Imagens nos rodapés

Para incluir uma imagem, como uma assinatura ou um código QR de pagamento, ela tem de ser incorporada no HTML do rodapé como uma tag `<img>` em Base64.

## Títulos

Cada tipo de documento tem uma caixa de seleção `Custom title`. Marque-a para substituir o título predefinido: “Fatura fiscal” em vez de “Factura”, “Pro forma” para um orçamento.

## Temas

Um tema substitui o layout predefinido dos documentos pelo seu próprio design.

### Obter um tema pronto

Abra `Extensions` na barra superior e procure a extensão de temas. Ela oferece designs que pode instalar sem escrever nada. Consulte [Extensões](/customize/extensions/).

### Criar o seu próprio tema

1. Vá a `Settings` → `Themes` e clique em `New Theme`.
2. Dê-lhe um `Name`.
3. O campo `Template` contém o design. Um tema novo começa com um esqueleto funcional.

Um tema é uma página HTML completa, com os seus próprios estilos e script. Quando um documento é mostrado, a página carrega os dados do documento e dispõe-nos. Os comentários do esqueleto descrevem os dados e sugerem entregar o esqueleto a um assistente de IA juntamente com uma descrição do design pretendido, o que é uma forma prática de obter um tema sem aprender HTML.

Os temas de versões mais antigas, escritos na linguagem de modelos Liquid (reconhecíveis por tags como `{{ business.name }}`), continuam a funcionar, mas os temas novos devem usar o formato atual.

### Aplicar um tema

- Num único documento: marque `Custom theme` e escolha-o.
- Em todos os documentos novos de um tipo: defina-o em `Form Defaults` nesse separador.

Um tema não tem pré-visualização própria. Mantenha aberto num segundo separador do navegador um documento que use o tema e atualize-o depois de cada alteração.

## O que aparece no documento

Muitas coisas num documento impresso são controladas por caixas de seleção no próprio documento, não pelo tema:

| Caixa de seleção | Efeito |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Mostra essas colunas |
| `Show tax amount column` | Mostra o imposto por linha |
| `Show item images` | Mostra a imagem do item em cada linha |
| `Hide` → `Due date`, `Balance due` | Omite esses dados |
| `Total amount in base currency` | Acrescenta um total na sua própria moeda nas faturas em moeda estrangeira |
| `Hide item name on printed documents` (no item) | Imprime apenas o código do item |

Defina em `Form Defaults` as que quer sempre.

Os formatos de data e de número vêm de `Settings` → `Date & Number Format`.
