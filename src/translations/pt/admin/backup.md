---
title: "Fazer e restaurar cópias de segurança"
description: "Faça uma cópia de um negócio que possa restaurar depois de um erro, de uma avaria do computador ou de um roubo. Com que frequência, onde guardá-la e como recuperá-la."
sourceHash: "2274e2bbb696"
---
Uma cópia de segurança é uma cópia de um negócio num único ficheiro. Com ela, pode recuperar a sua contabilidade depois de uma falha de disco, do roubo de um computador portátil ou de um erro que não consegue desfazer. Sem ela, pode perder tudo.

Nas edições desktop e de servidor, **as cópias de segurança são da sua responsabilidade**. Ninguém as faz no seu lugar.

## Fazer uma cópia de segurança

1. Abra o negócio.
2. Clique em `Backup`, no canto superior direito.
3. Escolha as opções:

| Opção | O que faz |
|---|---|
| `Timestamp` | Acrescenta a data de hoje ao nome do ficheiro, por exemplo `Northwind (2026-03-31).manager`. Marque esta opção, para que as cópias de segurança não se substituam umas às outras |
| `Attachments` | Inclui os ficheiros que anexou aos registos. A cópia de segurança passa então a ser um ficheiro `.tar` que contém o negócio e os seus anexos |

4. Guarde o ficheiro.

Uma cópia de segurança contém um só negócio. Se tiver vários negócios, faça uma cópia de cada um.

::: warning Os anexos ficam à parte
O ficheiro `.manager` contém todos os dados da sua contabilidade: transações, configurações, histórico e o registo dos e-mails enviados. **Não** contém os ficheiros anexados, como faturas de fornecedores digitalizadas. Se usa anexos, marque `Attachments`, ou eles não estarão na sua cópia de segurança.
:::

## Onde guardar as cópias de segurança

Uma cópia de segurança no mesmo disco que o original protege-o de erros, mas não da perda do computador. Guarde cópias noutro lugar:

- num disco externo que desliga do computador a seguir,
- num serviço de armazenamento na nuvem,
- noutro computador.

Guarde mais do que uma. Se algo correu mal há três semanas e só hoje reparou, a cópia de ontem tem o mesmo problema.

## Com que frequência

O critério é simples: faça cópias de segurança com frequência suficiente para que esteja disposto a, e seja capaz de, introduzir de novo tudo o que foi lançado desde a última cópia.

| Atividade | Fazer cópia de segurança |
|---|---|
| Uso diário | Todos os dias em que introduz dados, ou pelo menos uma vez por semana |
| Antes de uma operação em lote ou de uma importação bancária | Sempre |
| Antes de atualizar o Manager | Sempre |
| Depois de concluir um mês ou um ano | Guarde essa cópia para sempre |

Uma rotina simples: marque `Timestamp` e, ao fim de cada dia de trabalho, faça uma cópia de segurança para uma pasta que o seu serviço de armazenamento na nuvem sincroniza.

## Restaurar uma cópia de segurança

Restaurar significa importar a cópia de segurança como um negócio.

1. Vá ao ecrã `Businesses`.
2. Clique em `Add Business` → `Import Business`.
3. Escolha o ficheiro da cópia de segurança: um ficheiro `.manager`, ou um ficheiro `.tar` se incluir anexos.
4. Clique em `Import Business`.

A importação **nunca substitui** um negócio existente. Se já existir um negócio com o mesmo nome, o importado é adicionado com um número a seguir ao nome, como “Northwind(1)”. Confirme que é o que pretende, depois remova o antigo e renomeie o novo.

O negócio importado recebe o nome do ficheiro. Uma cópia de segurança feita com `Timestamp` chega, por isso, com a data no nome, como “Northwind (2026-03-31)”, o que lhe diz que cópia tem à sua frente. Para retirar a data, renomeie o ficheiro antes de o importar, ou use `Rename` depois. O nome impresso nos seus documentos não é afetado: esse é `Business Name`, em `Settings` → `Business Details`.

Abra o negócio importado e veja `Summary` antes de confiar nele. Depois, certifique-se de que só uma cópia está em uso. Dois negócios com nomes quase iguais são um convite a lançamentos no negócio errado.

Pratique um restauro uma vez, antes de precisar dele.

Uma cópia de segurança feita por uma versão mais recente do Manager não pode ser aberta por uma versão mais antiga. Atualize primeiro o Manager.

## Desfazer sem cópia de segurança

Para um erro isolado, pode nem precisar de uma cópia de segurança:

- **Edite ou elimine** a transação errada. Os relatórios corrigem-se sozinhos.
- **O histórico**, no canto superior direito do negócio, lista todas as alterações, com quem as fez e quando, e mostra como era um registo antes. Consulte [Histórico, atualizações e manutenção](/admin/history-and-updates/).
- **Um negócio removido** não é eliminado. Vai para uma lixeira, de onde pode restaurá-lo.

## Remover um negócio

No ecrã `Businesses`, clique em `Remove Business`, escolha o negócio e confirme. Ele passa para a lixeira.

Clique no ícone da lixeira para ver os negócios removidos. A partir daí, pode usar `Restore Business`. A eliminação definitiva só é possível depois de um negócio estar na lixeira há mais de 30 dias.

## A edição na nuvem

Na edição na nuvem, o próprio serviço se encarrega das cópias de segurança. Mesmo assim, pode descarregar as suas com `Backup`, e é sensato fazê-lo em cada encerramento do exercício.

## Desktop: uma cópia automática fora do computador

A edição para desktop guarda todos os negócios numa única pasta de dados. Se mover essa pasta para dentro de uma pasta sincronizada por um serviço de armazenamento na nuvem, todas as alterações são copiadas automaticamente para fora do seu computador: consulte [Mover um negócio](/admin/moving-data/). É um complemento útil, não um substituto das cópias de segurança datadas, porque um erro também é sincronizado.
