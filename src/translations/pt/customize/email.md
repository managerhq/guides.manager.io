---
title: "E-mail"
description: "Envie faturas, extratos e recibos de vencimento diretamente do Manager. Como configurar o servidor de e-mail e escrever modelos."
sourceHash: "ade6c2793dca"
---
Depois de configurar o e-mail, aparece um botão `Email` nos documentos e relatórios. Ao clicar nele, abre-se uma mensagem com o documento anexado em PDF, pronta a ser enviada.

## Configuração

Vá a `Settings` → `Email Settings` → `SMTP server`.

Escolha um `Protocol`:

### SMTP

Use o servidor de envio do seu próprio provedor de e-mail. As mensagens saem do seu próprio endereço.

| Campo | O que introduzir |
|---|---|
| Servidor | O servidor de envio do seu provedor, por exemplo `smtp.gmail.com` |
| `Port` | 465, 587 ou 25, conforme indicado pelo seu provedor |
| `Username` | Normalmente, o seu endereço de e-mail completo |
| `Password` | A palavra-passe do seu e-mail ou uma palavra-passe de aplicação |
| `Email address` | Apenas se o seu nome de utilizador não for um endereço de e-mail |

As páginas de ajuda do seu provedor de e-mail indicam estes dados em “Configurações de SMTP”.

Opções:

- `Send a copy of every email to this address`: fica com um registo na sua própria caixa de correio.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: apenas para um servidor de e-mail próprio com certificado autoassinado. Deixe desmarcado para o Gmail, o Outlook e outros provedores.

O seu provedor pode limitar o número de mensagens que é possível enviar por dia. Se envia muitas mensagens, ou se quer manter as faturas separadas do seu e-mail pessoal, use para o Manager uma caixa de correio separada ou um serviço de retransmissão de e-mail.

::: warning Gmail, Yahoo, Outlook e início de sessão em dois passos
Os provedores que usam a verificação em dois passos não aceitam aqui a sua palavra-passe normal. Crie uma **palavra-passe de aplicação** nas configurações de segurança da sua conta de e-mail e use-a.
:::

### HTTP

Envia através de um serviço de retransmissão pela web, em vez do seu próprio servidor de e-mail. Introduza o endereço do serviço e um endereço de `Reply-to`, para que as respostas cheguem até si. O Manager mantém um serviço público gratuito em `email.manager.io`. É útil quando a sua rede bloqueia o SMTP ou quando não quer configurar uma caixa de correio.

### Testar

Use `Test email settings` antes de clicar em `Update`. Se o teste falhar, a mensagem normalmente diz porquê: palavra-passe errada, porta errada ou recusa do início de sessão pelo provedor.

## Enviar um documento

1. Abra o documento ou relatório com `View`.
2. Clique em `Email`.
3. O campo `To` é preenchido a partir do campo `Email` do cliente, fornecedor ou trabalhador. Para enviar a várias pessoas, separe os endereços com vírgulas ou pontos e vírgulas.
4. Verifique o `Subject` e a mensagem. Pode alterar ambos apenas para este e-mail.
5. Clique em `Send`.

O documento é anexado em PDF. Ao lado da mensagem é mostrada uma pré-visualização do PDF, para que veja exatamente o que o destinatário recebe.

A mensagem é enviada como texto formatado. As quebras de linha são mantidas e o Markdown simples funciona: `**bold**` é enviado em negrito.

### Enviar ficheiros de suporte juntamente

Os ficheiros anexados ao registo podem seguir no mesmo e-mail. Anexe-os primeiro, no ecrã de visualização do documento: consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/). O ecrã do e-mail mostra então cada ficheiro com uma caixa de seleção, ao lado do PDF. Marque os que quer incluir.

::: example
Envia por e-mail um orçamento de vendas para uma instalação de iluminação. O desenho e as condições do contrato estão anexados ao orçamento, por isso marca ambos, e o cliente recebe três ficheiros: o orçamento, o desenho e as condições.
:::

## Modelos

Para não ter de escrever a mesma mensagem todas as vezes, defina um assunto e uma mensagem predefinidos para cada tipo de documento.

Vá a `Settings` → `Email Settings` → `Email Templates`. Há um modelo para orçamentos, encomendas e faturas de venda, notas de crédito, notas de entrega, extratos de cliente, requisições, ordens e faturas de compra, notas de débito, recibos, pagamentos e recibos de vencimento. Cada um aparece na lista quando o respetivo separador está ativado.

Cada modelo tem um `Subject` e um `Message body`. Pode ainda alterar ambos em cada e-mail antes de o enviar.

Há um marcador que é substituído quando o e-mail é criado: `{{reference}}`, o número de referência do documento. Escreva-o exatamente assim, sem espaços dentro das chaves. Funciona no assunto e na mensagem.

::: example Um modelo para faturas de venda
**Assunto:** Fatura {{reference}} da Northwind Traders

**Mensagem:**
Prezado cliente,

Segue em anexo a sua fatura. Os dados para pagamento encontram-se no fim da fatura.

Agradecemos a sua preferência.
:::

Não há marcadores para o nome do cliente nem para o valor. Mantenha o texto genérico ou acrescente o nome à mão antes de enviar.

Tudo o que não tem modelo, como um relatório financeiro, começa com o seu título como assunto e uma mensagem vazia.

## O registo de e-mails enviados

Todas as mensagens enviadas ficam registadas. Abra `Emails` no canto superior direito da empresa para ver o que foi enviado, a quem e quando. Se vários utilizadores enviam e-mails, uma lista suspensa filtra a lista por utilizador. `View` mostra a mensagem tal como foi enviada. Os e-mails enviados não podem ser editados.

O registo mostra que o Manager entregou a mensagem ao servidor de e-mail. Não indica se o destinatário a abriu.

## Enviar muitos de uma vez

Não existe um botão para “enviar tudo por e-mail” no caso das faturas. Para enviar extratos a todos os clientes, abra cada extrato e envie-o. Para imprimir em lote, `Batch View` mostra muitos documentos numa só página: consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).

## Se os e-mails não chegam

| Sintoma | O que verificar |
|---|---|
| O teste falha com um erro de início de sessão | Nome de utilizador, palavra-passe, palavra-passe de aplicação |
| O teste falha com um erro de conexão | Nome do servidor e porta. A sua rede ou o seu provedor de internet pode bloquear a porta: experimente a 587 |
| Enviado, mas os clientes não recebem | A pasta de spam deles. Enviar a partir de um endereço do seu próprio domínio, através do seu próprio provedor, garante a melhor entrega |
| Não há botão `Email` | As configurações de e-mail ainda não foram guardadas |
