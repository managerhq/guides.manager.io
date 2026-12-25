---
title: "Mover um negócio e onde ficam os seus dados"
navTitle: "Mover um negócio"
description: "Onde o Manager guarda os seus dados, como mover um negócio para outro computador ou para outra edição e como partilhá-lo com o seu contabilista."
sourceHash: "5a6219c20207"
---
## Onde estão os seus dados

Cada negócio é um ficheiro com a extensão `.manager`, com o nome do negócio. Todas as edições usam o mesmo formato.

Nas edições desktop e de servidor, os ficheiros ficam numa **pasta de dados**. Por predefinição, é uma pasta chamada `Manager.io` dentro da sua pasta Documentos.

| Dentro da pasta de dados | Contém |
|---|---|
| ``Businesses`` | Um ficheiro `.manager` por negócio |
| ``Blobs``, ``Packs`` | O conteúdo dos anexos |
| ``Trash`` | Os negócios que removeu |
| ``Users`` | As contas de utilizador (edição de servidor) |

O ecrã `Businesses` lista os ficheiros `.manager` que encontra na pasta ``Businesses`` cada vez que é aberta. Nada da sua contabilidade fica guardado no próprio programa.

As instalações de versões anteriores podem manter os dados na pasta de dados de aplicações do seu sistema. O Manager continua a usar essa pasta se encontrar lá os seus negócios.

### Mudar a pasta de dados (desktop)

Use o menu: `File` → `Change Data Folder...`. Escolha a pasta e reinicie o Manager. `File` → `Reset Data Folder` volta à pasta predefinida.

Mudar a pasta não move os seus ficheiros. Copie manualmente o conteúdo da pasta antiga para a nova, com o Manager fechado.

Razões para a mudar: colocar os dados noutro disco, ou dentro de uma pasta sincronizada por um serviço de armazenamento na nuvem.

::: warning Um computador de cada vez
Sincronizar a pasta de dados dá-lhe uma cópia noutro lugar. Não torna o Manager multiutilizador. Nunca abra o mesmo negócio em dois computadores ao mesmo tempo: ficará com cópias em conflito. Para várias pessoas trabalharem ao mesmo tempo, use a edição de servidor ou na nuvem.
:::

## Mover um negócio para outro computador

1. No computador antigo: abra o negócio, clique em `Backup`, marque `Attachments` se usa anexos e guarde o ficheiro.
2. Leve o ficheiro para o novo computador.
3. No novo computador: instale o Manager, depois use `Add Business` → `Import Business` e escolha o ficheiro.

Funciona entre Windows, macOS e Linux.

O Manager do novo computador tem de ser da mesma versão ou de uma mais recente. Em caso de dúvida, instale lá primeiro a versão mais recente.

## Mover entre edições

Os mesmos dois passos movem um negócio entre as edições desktop, de servidor e na nuvem, em qualquer sentido:

1. `Backup` onde o negócio está agora.
2. `Add Business` → `Import Business` onde ele deve ficar.

| De → para | Notas |
|---|---|
| Desktop → Nuvem ou Servidor | Depois, adicione utilizadores para as pessoas que trabalham consigo. Deixe de usar a cópia do desktop, ou remova-a, para que ninguém introduza dados no lugar errado |
| Nuvem ou Servidor → Desktop | As contas de utilizador não fazem parte do ficheiro de um negócio, e a edição para desktop não tem início de sessão |
| Servidor → Nuvem, ou de um servidor → para outro | As contas de utilizador não são transferidas: crie-as de novo. As permissões definidas para cada nome de utilizador ficam guardadas no negócio, por isso voltam a aplicar-se assim que o negócio for atribuído a um utilizador com o mesmo nome de utilizador |

## Trabalhar com o seu contabilista

| Situação | Como |
|---|---|
| Ambos usam a edição para desktop | Envie uma cópia de segurança. O seu contabilista importa-a, trabalha e devolve uma cópia de segurança, que importa. **Só um dos dois pode introduzir dados durante esse tempo**, porque as duas cópias não podem ser fundidas |
| Usa a nuvem ou o servidor | Adicione o seu contabilista como utilizador. Ambos trabalham no mesmo negócio, ao mesmo tempo se quiserem |
| O seu contabilista só precisa de consultar | Envie uma cópia de segurança. Ele importa-a para a rever e envia-lhe uma lista de alterações a fazer |

Para encontrar um contabilista que conheça o Manager, veja o diretório em [www.manager.io](https://www.manager.io/accountants/).

## Copiar um negócio

Para experimentar algo arriscado, ou para começar um novo negócio com a mesma configuração de um já existente:

1. Faça uma cópia de segurança.
2. Importe-a. Ela chega como um segundo negócio, com um número a seguir ao nome.
3. Renomeie-o: abra-o e clique em `Rename`, ao lado do nome, na parte superior.

Em `Extensions` há também uma ferramenta para copiar a configuração, sem as transações, de um negócio para outro.

## Renomear um negócio

Abra-o e clique em `Rename`, ao lado do nome. O ficheiro no disco também é renomeado.

Isto muda o nome apenas na lista `Businesses`. O nome impresso nas faturas e nos relatórios é `Business Name`, em `Settings` → `Business Details`, e é lá que o altera. Nenhuma das duas alterações toca nos dados da sua contabilidade nem nas cópias de segurança que fez antes.

## Um ficheiro que não abre

| Mensagem | Significado | O que fazer |
|---|---|---|
| É necessária uma versão mais recente | O ficheiro foi guardado pela última vez por um Manager mais recente do que o que tem instalado | Atualize o Manager |
| A base de dados está corrompida | O ficheiro está danificado, normalmente por um problema de disco ou por uma sincronização interrompida | Restaure a sua cópia de segurança mais recente. A mensagem também explica um procedimento de recuperação para utilizadores técnicos |
