---
title: "Extensões"
description: "Complementos que configuram os impostos do seu país, constroem um plano de contas, fornecem temas para documentos e muito mais."
sourceHash: "388f8d754fd8"
---
As extensões acrescentam ao Manager coisas que não vêm incluídas para todos: configurações de impostos e declarações específicas de cada país, planos de contas prontos a usar, designs de documentos e ferramentas para tarefas específicas.

## Encontrar e abrir uma extensão

Clique em `Extensions` na barra superior. O diretório mostra o que está disponível, agrupado por região e de acordo com o seu idioma.

Entre outras coisas, encontrará:

| Tipo | Exemplos |
|---|---|
| Ferramentas de configuração | Um construtor de planos de contas; uma ferramenta que copia a configuração de um negócio para outro |
| Aparência | Temas para documentos |
| Pacotes de países | Códigos de imposto, declarações fiscais e auxiliares de processamento de salários para determinados países, entre eles a Austrália, o Reino Unido, a Irlanda, a Nova Zelândia, os Países Baixos, a África do Sul, os Emirados Árabes Unidos, a Arábia Saudita, o Bahrein, Omã e o Gana |
| Comunidade | Extensões escritas por outros utilizadores |

Clique numa extensão para abri-la. Ela abre num painel ao lado do seu trabalho.

::: tip Comece por aqui ao configurar
Se existir um pacote para o seu país, execute-o antes de criar códigos de imposto à mão. Poupa tempo e define corretamente as categorias de relatório.
:::

## O que uma extensão pode fazer

Uma extensão é uma pequena página web que trabalha com os dados da sua empresa através da interface de programação do Manager. Ela atua **em seu nome**: só pode ver e alterar aquilo que o seu próprio utilizador tem permissão para ver e alterar. Não pode atribuir a si mesma mais acesso.

Isso também significa que uma extensão pode alterar os seus dados. Antes de executar uma que faça alterações, faça uma [cópia de segurança](/admin/backup/).

## Botões personalizados

Um botão personalizado coloca uma extensão numa determinada página, para que fique à distância de um clique onde precisa dela.

Vá a `Settings` → `Custom Buttons` e clique em `New Custom Button`.

| Campo | O que introduzir |
|---|---|
| `Name` | O rótulo do botão |
| Origem | Um endereço web externo começado por https ou o HTML da própria página |
| `Placement` | A página em que o botão aparece, por exemplo a visualização da fatura de venda |

## Escrever a sua própria extensão

Quem sabe escrever uma página web sabe escrever uma extensão. Ela comunica com o Manager através da mesma interface descrita em [A API](/admin/api/). A documentação para programadores está em [www.manager.io](https://www.manager.io/extend/).

## Extensões de script mais antigas

As empresas que usavam o tipo anterior de extensão encontram-nas em `Settings` → `Obsolete Features`. São mantidas para que os ficheiros antigos continuem a funcionar e não devem ser usadas para nada de novo.
