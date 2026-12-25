---
title: "Histórico, atualizações e manutenção"
navTitle: "Histórico e atualizações"
description: "Veja quem alterou o quê e quando, mantenha o Manager atualizado e entenda os números de versão."
sourceHash: "0a3f02673854"
---
## Histórico

O Manager guarda o registo de todas as alterações feitas num negócio: cada registo criado, alterado ou eliminado.

Abra o negócio e clique em `History`, no canto superior direito. Precisa de ter acesso total ao negócio.

| Coluna | Mostra |
|---|---|
| `Timestamp` | Quando |
| `User` | Quem. Na edição para desktop há um único utilizador |
| `Description` | Que registo |
| `Action` | Criado, atualizado ou eliminado |

Filtre por utilizador, por tipo de registo ou por ação. Clique em `View` numa linha para ver os valores do registo antes e depois, com os valores antigos riscados.

Para ver o histórico de um só registo, abra o registo com `View` e clique no pequeno botão `History`, na parte inferior do ecrã. Ele responde a “quando foi criada esta fatura e quem a alterou desde então?” sem ser preciso procurar.

Enviar um e-mail não é uma alteração à sua contabilidade, por isso não aparece em `History`. Os e-mails enviados têm a sua própria lista: veja abaixo.

Usos:

- **Algo mudou e não sabe a razão.** Encontre o registo em `History` e veja quem o alterou e como era antes.
- **Algo foi eliminado.** `History` mostra o que continha, para que possa introduzi-lo de novo.
- **É preciso reverter uma alteração.** O botão `Undo`, na parte inferior de um ecrã do histórico, repõe os valores anteriores das alterações ali exibidas. Se uma única ação alterou vários registos, eles são revertidos em conjunto. Uma anulação não pode, ela própria, ser anulada, por isso leia primeiro o que o ecrã lista.
- **Revisão.** Um proprietário ou um contabilista pode percorrer o que foi introduzido desde a última vez que consultou.

::: warning Antes de anular
- `Undo` não se limita à alteração mais recente. Pode anular qualquer entrada da lista, por qualquer ordem.
- Só funciona se o registo ainda estiver como essa alteração o deixou. Se o registo tiver sido alterado de novo depois disso, nada acontece: anule primeiro a alteração posterior, ou edite o registo à mão.
- Uma entrada que anula desaparece de `History`.
- Os registos remetem uns para os outros. Anular a criação de um ativo fixo, por exemplo, afeta a fatura de compra com que ele foi adquirido. Quando outros registos dependem daquele que vai reverter, faça primeiro uma [cópia de segurança](/admin/backup/).
:::

O histórico faz parte do ficheiro do negócio, por isso acompanha as cópias de segurança.

## E-mails e anexos

Ao lado de `History`:

- `Emails` lista todos os e-mails enviados a partir do negócio, com o seu estado.
- `Attachments` lista todos os ficheiros anexados a qualquer registo, desde que exista pelo menos um.

## Atualizar o Manager

O Manager é melhorado continuamente, e saem novas versões com frequência. Não precisa de todas. Atualize quando uma versão trouxer algo que lhe interessa, ou a cada mês ou dois, para se manter em dia.

### Números de versão

Um número de versão é uma data e um número de compilação: `26.5.15.3605` é a versão lançada em 15 de maio de 2026. A lista de versões, com o que mudou em cada uma, está em [www.manager.io/releases](https://www.manager.io/releases/).

A versão em uso aparece em cor cinzenta na parte inferior de todos os ecrãs. Na edição para desktop, também está em `Help` → `About`. Indique-a quando pedir ajuda.

### Edição para desktop

1. Faça uma [cópia de segurança](/admin/backup/) de cada negócio.
2. Descarregue a versão atual em [www.manager.io/download](https://www.manager.io/download/).
3. Instale-a por cima da antiga. Não desinstale nada antes. No macOS, arraste o novo Manager para a pasta de aplicações e deixe-o substituir a cópia antiga.

Os seus dados não são tocados pela instalação. Cada negócio é atualizado automaticamente na primeira vez que o abre.

### Edição de servidor

Consulte [Edição de servidor](/admin/server-edition/).

### Edição na nuvem

Usa sempre a versão mais recente. Não há nada a fazer.

::: warning Não é possível voltar atrás
Depois de uma versão mais recente ter aberto um negócio, uma versão mais antiga já não o abre. Isto importa quando há dois computadores envolvidos: se o seu contabilista atualizar e lhe devolver o negócio, também tem de atualizar antes de o poder importar. A edição na nuvem está sempre na versão mais recente, por isso atualize a sua edição para desktop antes de importar uma cópia de segurança feita na nuvem.

Se alguma vez tiver de regressar a uma versão mais antiga, a única forma é restaurar uma cópia de segurança feita antes da atualização.
:::

## Idioma e aparência

- O seletor de idioma, na barra superior, muda o idioma dos ecrãs do Manager apenas para si. Não altera os seus dados nem o que é impresso com as suas próprias palavras. O Manager existe em cerca de setenta idiomas.
- O botão do modo escuro fica ao lado.

### O que uma mudança de idioma traduz e o que não traduz

O Manager traduz as suas próprias palavras: nomes de separadores, rótulos de campos, botões, títulos de relatórios e os nomes das contas incorporadas. Não traduz nada do que escreveu: as contas e os grupos que criou, nomes de itens, descrições, nomes de campos personalizados, rodapés.

Os rótulos predefinidos dos documentos impressos seguem o idioma em que trabalha nesse momento. Para emitir uma fatura em francês para um cliente, mude para francês, abra a fatura e imprima-a ou envie-a por e-mail, e depois volte ao idioma anterior.

Se trabalha em dois idiomas:

- Dê nome às suas próprias contas em ambos, por exemplo “Donaciones | Donations”. As contas incorporadas são traduzidas automaticamente.
- Escreva as descrições, as condições de pagamento e os rodapés no idioma da pessoa que vai ler o documento.
- Alterne entre os dois idiomas e veja os seus documentos em cada um antes de enviar qualquer um deles.

Com árabe, divehi, hebraico, curdo, pastó, persa ou urdu, todo o ecrã, e os seus documentos, são dispostos da direita para a esquerda.

## Recuperar espaço em disco

No ecrã `Businesses`, cada negócio mostra o tamanho do seu ficheiro. Clique no tamanho para chegar a `Vacuum`, que reconstrói o ficheiro e liberta o espaço deixado por registos eliminados. Raramente é necessário.

## Data de bloqueio

Para impedir que períodos já concluídos sejam alterados, consulte [Data de bloqueio](/accountants/lock-date/).
