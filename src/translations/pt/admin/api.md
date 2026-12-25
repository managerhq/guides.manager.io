---
title: "A API e os tokens de acesso"
navTitle: "A API"
description: "Permita que outros programas leiam e gravem os seus dados do Manager. O que a API pode fazer, como obter um token de acesso e onde está a referência."
sourceHash: "c3dd9efe36f1"
---
O Manager tem uma interface de programação, uma API, que permite a outros programas trabalhar com os seus dados: uma loja online que cria faturas, um script que importa transações, uma ferramenta de relatórios que lê saldos.

A API só é necessária se quiser, por si ou através de um programador que trabalhe para si, ligar o Manager a outro sistema. Ela é mais útil nas edições de servidor e na nuvem, que outros programas conseguem alcançar pela rede.

## O que ela pode fazer

Quase tudo o que os formulários podem:

- **Ler** listas e registos individuais: clientes, faturas, recibos, itens de inventário, configurações.
- **Criar, atualizar e eliminar** esses registos.
- **Ler relatórios** e vistas.
- **Enviar anexos.**

A API segue as mesmas regras dos ecrãs. Respeita a data de bloqueio e as permissões dos utilizadores, e um registo que seria recusado no ecrã também é recusado pela API.

## Tokens de acesso

Um programa identifica-se com um token de acesso: um segredo que substitui o nome de utilizador e a palavra-passe.

1. Abra o negócio e vá a `Settings` → `Access Tokens`.
2. Clique em `New Access Token` e dê-lhe um nome que diga para que serve, como “Loja online”.
3. Abra o token. O ecrã mostra o endereço para onde enviar os pedidos e o segredo. O segredo é exibido uma única vez: copie-o agora e guarde-o em local seguro.

Dê a cada programa o seu próprio token, para poder retirar um sem afetar os outros. Para retirar o acesso, elimine o token.

::: warning Trate um token como uma palavra-passe
Quem tiver o segredo pode ler e alterar a sua contabilidade. Não o envie por e-mail, não o coloque numa página web e não o guarde num repositório de código.
:::

## A referência

No ecrã `Access Tokens`, o botão `API` abre a referência da sua própria instalação. Ela lista todas as operações, com os campos de cada registo, no formato OpenAPI, que a maioria das ferramentas de desenvolvimento consegue ler.

As especificações também estão publicadas em [www.manager.io](https://www.manager.io/extend/).

## Como são os pedidos

Os pedidos são pedidos HTTPS comuns, que enviam e recebem JSON. O segredo do token de acesso é enviado em cada pedido no cabeçalho `X-API-KEY`. Os registos são identificados por uma chave, e os campos que remetem para outros registos, como o cliente numa fatura, contêm a chave desse registo.

Em linhas gerais:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Consulte a referência para saber os caminhos e os nomes de campos exatos da sua versão: são gerados a partir do próprio programa e estão sempre atualizados.

Se enviar pedidos mais depressa do que o servidor aceita, ele responde com o estado 429 e pede que tente de novo após um segundo.

## Dicas para programadores

- **Desenvolva sobre uma cópia.** Importe uma cópia de segurança como um segundo negócio e aponte o seu programa para ele durante o desenvolvimento.
- **Veja primeiro um registo real.** Crie um no ecrã, leia-o pela API e use o resultado como modelo do que vai enviar.
- **Nomes e códigos.** Atribua um `Code` a clientes, itens e contas se precisar de um identificador estável e seu para os localizar.
- **Não lance movimentos diretamente na contabilidade.** Crie documentos: uma fatura de venda, um recibo. O Manager deriva deles os lançamentos na contabilidade, exatamente como faz com os documentos introduzidos à mão. Consulte [O que cada transação lança](/reference/postings/).
- **Importações em lote sem código.** Se o trabalho for uma importação única, `Batch Create` a partir de uma folha de cálculo pode ser tudo o que precisa: consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).

## As extensões usam a mesma API

Uma [extensão](/customize/extensions/) é uma página web exibida dentro do Manager que chama esta API em nome do utilizador com sessão iniciada. Se o que pretende é uma ferramenta para as pessoas que usam o Manager, e não uma conexão com outro sistema, escreva uma extensão.

## Estes guias estão disponíveis para agentes de IA

Todos os guias deste site também são publicados em Markdown simples, com um índice em [/llms.txt](/llms.txt) e tudo num único ficheiro em [/llms-full.txt](/llms-full.txt). Um assistente de IA que o ajude com o Manager, ou que escreva uma integração, pode lê-los.
