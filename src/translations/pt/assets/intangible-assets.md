---
title: "Ativos intangíveis e amortização"
description: "Software, licenças, patentes e goodwill. A mesma ideia dos ativos fixos, para coisas em que não se pode tocar."
navTitle: "Ativos intangíveis"
sourceHash: "d767ff305c8a"
---
Um ativo intangível é algo de valor que não tem forma física e dura mais de um ano: software comprado, uma licença, uma patente, uma marca registada, uma taxa de franquia, o goodwill da compra de uma empresa.

Tal como num ativo fixo, o custo é repartido pela vida útil. Nos ativos intangíveis, essa repartição chama-se **amortização** em vez de depreciação. Tudo o resto funciona da mesma maneira.

| Ativos fixos | Ativos intangíveis |
|---|---|
| Separador `Fixed Assets` | Separador `Intangible Assets` |
| Separador `Depreciation Entries` | Separador `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Os passos

1. Ative `Intangible Assets` e `Amortization Entries` em `Customize`.
2. Crie o ativo: `New Intangible Asset`, com um `Item name` e uma `Amortization rate`.
3. Registe a compra com um pagamento ou uma fatura de compra. Na linha escolha `Intangible assets, at cost` e, em seguida, o ativo.
4. No fim de cada período, registe a amortização com `New Amortization Entry`, ou deixe que `Reports` → `Amortization Calculation Worksheet` a calcule e clique em `New Amortization Entry` no relatório.
5. Quando o ativo for vendido ou deixar de ter qualquer valor, edite-o, marque `Disposed intangible asset` e introduza a data. Se o vendeu, registe primeiro o recibo em `Intangible assets, at cost` → o ativo, exatamente como num ativo fixo.

Para o detalhe de cada passo, leia [Ativos fixos e depreciação](/assets/fixed-assets/) e troque os nomes de acordo com a tabela acima.

Se já detinha o ativo antes de começar a usar o Manager, introduza o custo e a amortização até à data em `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Um ativo que não resultou de uma compra
Nem todos os ativos intangíveis são comprados numa única transação. Parte do preço de uma empresa que compra pode ser goodwill ou uma carteira de clientes. Custos de desenvolvimento que começou por contabilizar como despesas podem ter de passar mais tarde a figurar como ativo, por exemplo uma patente. Nesses casos, um [movimento do diário](/accountants/journal-entries/) transfere o valor: débito em `Intangible assets, at cost` → o ativo, crédito na conta onde o custo está agora. As normas contabilísticas aplicáveis determinam quando isso é permitido.
:::

## O que conta

| Normalmente um ativo intangível | Normalmente uma despesa |
|---|---|
| Software comprado em definitivo, com licença de vários anos | Assinaturas mensais de software |
| Uma patente ou uma marca registada que pagou para adquirir | Taxas de renovação |
| Uma taxa de franquia ou de licença que cobre vários anos | Taxas de licença anuais |
| Goodwill pago na compra de uma empresa | Publicidade, formação |

As regras contabilísticas e fiscais dos ativos intangíveis variam. Pergunte ao seu contabilista quais dos seus custos se qualificam.
