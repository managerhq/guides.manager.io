---
title: "Data de bloqueio"
description: "Impeça que transações de um período concluído sejam adicionadas, alteradas ou eliminadas."
sourceHash: "39a4e0c0ca23"
---
Como o Manager calcula os relatórios a partir dos seus documentos, alterar um documento antigo altera relatórios antigos. Isso é útil enquanto um período está aberto e perigoso depois de ele ter sido reportado. A data de bloqueio protege os períodos concluídos.

## Defini-la

1. Vá a `Settings` → `Lock Date`.
2. Marque a opção `Lock accounting periods`.
3. Introduza no campo `Until` o último dia do período que pretende proteger.
4. Clique em `Update`.

Enquanto houver uma data de bloqueio definida, aparece um cadeado no topo da empresa. Passe o cursor sobre ele para ver a data. Clique nele para ir diretamente para o formulário `Lock Date`.

## O que bloqueia

As transações com data **igual ou anterior** à data de bloqueio não podem ser:

- criadas,
- eliminadas, nem
- editadas de uma forma que altere as contas.

Numa transação bloqueada, continua a poder corrigir o que não afeta os valores, como uma descrição.

Bloqueia também:

- as taxas de câmbio e os custos unitários de inventário com data no período bloqueado,
- a função `Batch Delete` aplicada a transações bloqueadas,
- as linhas de extratos bancários importados com data igual ou anterior à data de bloqueio, que são ignoradas.

A função `Inventory Cost Correction` só recalcula as datas posteriores à data de bloqueio.

## Quando movê-la

| Quando | Defina a data de bloqueio como |
|---|---|
| Entregou uma declaração de impostos relativa a um período | O último dia desse período |
| O seu contabilista concluiu as contas do ano | A data de fim de exercício |
| Concluiu e verificou um mês | O último dia desse mês, se pretender um controlo mês a mês |

## Alterar um período bloqueado

Se tiver mesmo de corrigir alguma coisa num período bloqueado:

1. Vá a `Settings` → `Lock Date` e recue a data, ou desmarque a caixa.
2. Faça a alteração.
3. Defina de novo a data de bloqueio.

Enquanto o bloqueio está desativado, o cadeado é mostrado aberto, como lembrete para o voltar a ativar.

A data de bloqueio é uma proteção contra acidentes, não uma barreira de segurança: quem conseguir abrir a configuração `Lock Date` pode alterá-la. Nas edições para servidor e na nuvem, dê essa permissão apenas às pessoas que a devem ter. Consulte [Utilizadores e permissões](/admin/users-and-permissions/).

::: warning Pense antes de desbloquear
Se os valores do período já foram enviados a uma autoridade tributária, a um banco ou a acionistas, uma alteração significa que os livros deixam de corresponder ao que foi reportado. Muitas vezes é preferível fazer a correção no período atual e anotar o motivo.
:::
