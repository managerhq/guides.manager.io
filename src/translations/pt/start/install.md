---
title: "Instalar o Manager e criar um negócio"
navTitle: "Instalar e criar um negócio"
description: "Descarregue a edição para desktop, instale-a, crie o seu primeiro negócio e introduza os respetivos dados."
sourceHash: "33e4dbfb909d"
---
Este guia usa a edição gratuita para desktop. Se usa a edição na nuvem ou a edição de servidor, avance para [Criar um negócio](#create-a-business): a partir daí é tudo igual.

## Descarregar e instalar

1. Vá a [www.manager.io/download](https://www.manager.io/download/).
2. Descarregue o ficheiro indicado para o seu computador e abra-o.

| Sistema | Requisitos | Ficheiro |
|---|---|---|
| Windows | Windows 10 (64 bits) ou mais recente | `Manager-x64.appx` |
| macOS | macOS 12 ou mais recente | `Manager-arm64.dmg` para Apple Silicon, `Manager-x64.dmg` para Intel |
| Linux | Ubuntu 20.04, Fedora 38 ou mais recente (64 bits) | `Manager-x86_64.AppImage` |

Para o usar não é necessária nenhuma conta, chave de licença ou ligação à Internet.

## Criar um negócio

Quando o Manager abre, vê o ecrã `Businesses`. Este apresenta todos os negócios que mantém no Manager. Da primeira vez está vazio.

1. Clique em `Add Business` e depois em `Create New Business`.
2. Escreva o nome em `Business Name`.
3. Clique em `Create New Business`.

O Manager abre o novo negócio. Este tem quatro separadores no lado esquerdo: `Summary`, `Journal Entries`, `Reports` e `Settings`.

::: tip Um negócio ou vários?
Um “negócio” no Manager é um conjunto de registos contabilísticos. Se gere duas entidades jurídicas distintas, crie dois negócios. Se gere uma única entidade com várias filiais ou atividades, crie um só negócio e use [divisões](/accountants/divisions-and-projects/).
:::

## Introduzir os dados do negócio

1. Vá ao separador `Settings`.
2. Clique em `Business Details`.
3. Introduza o nome e o endereço. São impressos no topo das suas faturas e dos outros documentos.
4. Para adicionar um logótipo, use o campo `Image`.
5. Clique em `Update`.

`Address` é uma única caixa, impressa tal como a preencher. Coloque aí tudo o que os clientes precisam de saber sobre si: endereço postal, número de telefone, endereço de e-mail. Um número de identificação fiscal ou de registo da empresa também pode ficar aí, ou num [campo personalizado](/customize/custom-fields/) colocado em `Business Details`.

::: note Dois nomes
Um negócio tem dois nomes. O nome que escreveu quando o criou é o nome do respetivo ficheiro e o que o ecrã `Businesses` mostra. `Business Name`, em `Business Details`, é o que é impresso nas faturas e nos relatórios. Podem ser diferentes: um nome curto na lista, a designação comercial completa nos documentos. Se deixar `Business Name` vazio, os documentos mostram o primeiro nome.
:::

## Definir a moeda e os formatos

Ainda em `Settings`:

- `Currencies` → `Base Currency`: introduza o código (por exemplo, USD), o nome e o símbolo. A moeda base é a moeda em que os seus relatórios são apresentados. Defina-a antes de introduzir transações.
- `Date & Number Format`: escolha a forma como as datas, as horas e os números são apresentados, e em que dia começa a semana no calendário em que seleciona as datas. Estes formatos pertencem a este negócio. Outro negócio pode usar formatos diferentes.

Se trabalha com mais de uma moeda, leia mais tarde [Várias moedas](/currencies/how-it-works/). Ainda não precisa disso.

## Os seus dados são guardados enquanto trabalha

Não existe um botão Guardar para o negócio no seu todo. Sempre que clica em `Create` ou em `Update` num formulário, a alteração é guardada no disco.

Cada negócio é um único ficheiro, com o nome do negócio e a extensão `.manager`. Na edição para desktop, estes ficheiros estão numa pasta chamada `Manager.io`, dentro da sua pasta Documentos. Para os manter em segurança, faça cópias de segurança: consulte [Fazer e restaurar cópias de segurança](/admin/backup/).

## A seguir

- [Orientar-se no programa](/start/tour/)
- [Escolher os separadores](/start/tabs/)
- [As suas primeiras transações](/start/first-transactions/)
- [Praticar num negócio de teste](/start/practice-business/)
