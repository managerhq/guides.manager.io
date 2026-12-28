---
title: "A API e os tokens de acesso"
navTitle: "A API"
description: "Permita que outros programas leiam e gravem os seus dados do Manager. O que a API pode fazer, como um programa inicia sessão e onde está a referência."
sourceHash: "71ce3c43e84a"
---
O Manager tem uma interface de programação, uma API, que permite a outros programas trabalhar com os seus dados: uma loja online que cria faturas, um script que importa transações, uma ferramenta de relatórios que lê saldos.

A API só é necessária se quiser, por si ou através de um programador que trabalhe para si, ligar o Manager a outro sistema. Ela é mais útil nas edições de servidor e na nuvem, que outros programas conseguem alcançar pela rede.

## O que ela pode fazer

Quase tudo o que os formulários podem:

- **Ler** listas e registos individuais: clientes, faturas, recibos, itens de inventário, configurações.
- **Criar, atualizar e eliminar** esses registos.
- **Ler relatórios** e vistas.
- **Enviar anexos.**

Um programa com sessão iniciada como utilizador pode fazer o que esse utilizador tem permissão para fazer: um utilizador que não pode eliminar recibos no ecrã também não os pode eliminar pela API.

A data de bloqueio é diferente. É verificada pelos formulários no ecrã, não pela API, pelo que um programa ainda pode gravar num período bloqueado. Se isso for importante para si, inclua essa verificação no seu programa.

## Como são os pedidos

Os pedidos são pedidos HTTPS comuns, que enviam e recebem JSON. Os registos são identificados por uma chave, e os campos que remetem para outros registos, como o cliente numa fatura, contêm a chave desse registo.

Em linhas gerais:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Início de sessão.** Nas edições de servidor e na nuvem, envie em cada pedido o nome de utilizador e a palavra-passe de um utilizador do Manager, através da autenticação HTTP Basic. Crie um utilizador para o programa e dê-lhe apenas o acesso de que precisa. A edição para desktop não tem utilizadores e não exige início de sessão.
- **Escolha do negócio.** Indique o nome do negócio no parâmetro de consulta ``business`` ou no cabeçalho ``Manager-Business``. ``GET /api4/businesses`` lista os negócios e não precisa que seja indicado nenhum.

Se enviar pedidos mais depressa do que o servidor aceita, ele responde com o estado 429 e pede que tente de novo após um segundo.

## A referência

Cada operação tem a sua própria especificação, que lista os campos de cada registo, no formato OpenAPI, que a maioria das ferramentas de desenvolvimento consegue ler. As especificações estão publicadas em [www.manager.io](https://www.manager.io/extend/).

A sua própria instalação disponibiliza as mesmas especificações para a versão que está a usar, em ``/openapi/<operation>.json``. Consulte-as para saber os caminhos e os nomes de campos exatos: são geradas a partir do próprio programa e estão sempre atualizadas.

## Tokens de acesso

Um token de acesso é uma forma mais antiga de um programa iniciar sessão: um segredo que pertence a um só negócio e substitui o nome de utilizador e a palavra-passe. A API atual, em ``/api4``, não aceita tokens de acesso. Para novos trabalhos, use um nome de utilizador e uma palavra-passe.

Se tiver um programa que já usa um token:

1. Abra o negócio e vá a `Settings` → `Access Tokens`.
2. Clique em `New Access Token` e dê-lhe um nome que diga para que serve, como “Loja online”.
3. Abra o token. O ecrã mostra o endereço para onde enviar os pedidos e o segredo. O segredo é exibido uma única vez: copie-o agora e guarde-o em local seguro.

Dê a cada programa o seu próprio token, para poder retirar um sem afetar os outros. Para retirar o acesso, elimine o token.

::: warning Trate um token como uma palavra-passe
Quem tiver o segredo pode ler e alterar a sua contabilidade. Não o envie por e-mail, não o coloque numa página web e não o guarde num repositório de código. O mesmo se aplica à palavra-passe de um utilizador que tenha criado para um programa.
:::

## Dicas para programadores

- **Desenvolva sobre uma cópia.** Importe uma cópia de segurança como um segundo negócio e aponte o seu programa para ele durante o desenvolvimento.
- **Veja primeiro um registo real.** Crie um no ecrã, leia-o pela API e use o resultado como modelo do que vai enviar.
- **Nomes e códigos.** Atribua um `Code` a clientes, itens e contas se precisar de um identificador estável e seu para os localizar.
- **Não lance movimentos diretamente na contabilidade.** Crie documentos: uma fatura de venda, um recibo. O Manager deriva deles os lançamentos na contabilidade, exatamente como faz com os documentos introduzidos à mão. Consulte [O que cada transação lança](/reference/postings/).
- **Importações em lote sem código.** Se o trabalho for uma importação única, `Batch Create` a partir de uma folha de cálculo pode ser tudo o que precisa: consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).

## As extensões usam a mesma API

Uma [extensão](/customize/extensions/) é uma página web exibida dentro do Manager que chama a API ``/api4`` em nome do utilizador com sessão iniciada. Se o que pretende é uma ferramenta para as pessoas que usam o Manager, e não uma conexão com outro sistema, escreva uma extensão.

## Estes guias estão disponíveis para agentes de IA

Todos os guias deste site também são publicados em Markdown simples, com um índice em [/llms.txt](/llms.txt) e tudo num único ficheiro em [/llms-full.txt](/llms-full.txt). Um assistente de IA que o ajude com o Manager, ou que escreva uma integração, pode lê-los.
