---
title: "Usuários e permissões"
description: "Nas edições de servidor e na nuvem, dê a cada pessoa o seu próprio acesso e decida o que ela pode ver e fazer."
---
A edição desktop tem um único usuário, que pode fazer tudo, e não tem início de sessão. Nela, o separador `Users` apenas informa que o acesso de vários usuários exige a edição de servidor ou na nuvem.

Nas **edições de servidor e na nuvem**, cada pessoa tem o seu próprio nome de usuário e a sua senha, e você decide o que cada uma pode ver.

## Duas funções

| Função | Pode |
|---|---|
| `Administrator` | Ver todos os negócios. Adicionar e remover negócios. Adicionar, alterar e remover usuários |
| `Restricted user` | Ver apenas os negócios que lhe atribuir e, dentro de cada um, apenas o que permitir |

Mantenha reduzido o número de administradores.

O usuário com o nome de usuário “administrator” já vem incluído. Existe sempre e é sempre administrador. Os outros administradores, que você mesmo adiciona, têm os mesmos poderes.

::: warning Os administradores veem todos os negócios
Se mantém a contabilidade de vários clientes sem relação entre si num único servidor ou numa única conta na nuvem, não torne administradores os funcionários de um cliente: eles veriam os seus outros clientes. Defina a pessoa responsável por um negócio como `Restricted user`, atribua-lhe apenas esse negócio e dê-lhe `Full access` a ele.
:::

## Adicionar um usuário

1. Clique em `Users`, na barra superior.
2. Clique em `New User`.

| Campo | O que introduzir |
|---|---|
| `Name` | O nome da pessoa |
| `Email address` | Necessário para a redefinição da senha por e-mail |
| `Username` | O que a pessoa escreve para iniciar sessão. É guardado em minúsculas |
| `Password` | A primeira senha da pessoa. Ela pode alterá-la |
| `Role` | `Administrator` ou `Restricted user` |
| `Businesses` | Para um usuário restrito: que negócios ele pode abrir |
| `Enforce multi-factor authentication` | Exige um código de uma app de autenticação ao iniciar sessão |

3. Clique em `Create`.

Um usuário restrito a quem foi atribuído um negócio pode abri-lo, mas não vê nada lá dentro até que defina as permissões dele.

Um usuário não tem de ser uma única pessoa. Um grupo de pessoas que partilha tarefas pode partilhar um acesso, mas nesse caso `History` não consegue dizer-lhe qual delas fez uma alteração.

## Definir permissões

Na tela `Users`, clique num negócio por baixo do nome do usuário. Ou, dentro do negócio, vá a `Settings` → `User Permissions`.

Escolha a opção de `Access type`:

| Tipo de acesso | Dá |
|---|---|
| `Full access` | Tudo nesse negócio, incluindo `Backup`, `History`, `Rename` e `Customize` |
| `Custom access` | Apenas o que marcar |

Com `Custom access`, marca **separadores**, **relatórios** e **configurações** um a um. Para cada separador, escolhe um nível:

| Nível | O usuário pode |
|---|---|
| `View` | Ver |
| `View, Create` | Ver e adicionar |
| `View, Create, Update` | Ver, adicionar e alterar |
| `View, Create, Update, Delete` | Tudo nesse separador |

Se der acesso a `Bank and Cash Accounts`, também pode limitar o usuário a determinadas contas.

### Quem pode definir permissões

Os administradores e qualquer usuário restrito com `Full access` ao negócio. Um usuário assim administra o negócio por completo, incluindo as permissões dos outros usuários desse negócio, em `Settings` → `User Permissions`: clica em `New User Permissions` e escreve o valor de `Username` da pessoa, exatamente como está registado. O que ele não pode fazer é criar usuários nem atribuir-lhes negócios. Só um administrador pode.

As permissões são guardadas dentro do negócio, associadas ao nome de usuário. Pode prepará-las antes de o negócio ser atribuído ao usuário. Elas passam a valer quando um administrador o atribuir.

Um usuário com `Custom access` não pode abrir `User Permissions`. Se um usuário com acesso total mudar o seu próprio acesso para `Custom access`, não consegue voltar atrás. Tem de ser um administrador a fazê-lo.

### Exemplos

| Pessoa | Permissões |
|---|---|
| Um assistente de vendas que emite facturas | `Customers`: Ver, Criar, Atualizar. `Sales Invoices` e `Sales Quotes`: Ver, Criar, Atualizar. Mais nada |
| Um funcionário do armazém | `Inventory Items`: Ver. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Ver, Criar |
| Um responsável de produção | `Inventory Items`: Ver. `Production Orders`: Ver, Criar |
| Um responsável de cobranças que acompanha os pagamentos em atraso | `Customers` e `Sales Invoices`: Ver. `Receipts`: Ver, Criar. `Credit Notes` e `Late Payment Fees`: Ver, Criar, Atualizar. O relatório de recebimentos por vencimento. Sem `Summary` |
| Alguém que trata dos registos do pessoal | Apenas `Employees` |
| Um auxiliar de contabilidade | A maioria dos separadores com Ver, Criar, Atualizar, Eliminar. Relatórios. Sem `Settings` → `Lock Date` |
| O seu contabilista | `Full access` |
| Um proprietário que só quer consultar | `Summary` e relatórios: Ver |

`View, Create` sem `Update` é adequado a registos que não devem ser alterados depois de introduzidos, como os recibos: a pessoa pode adicionar um, mas tem de pedir a outra pessoa que o corrija. Os separadores sensíveis, como `Capital Accounts` e `Payslips`, podem ficar reservados aos proprietários.

Quem não tem acesso a um separador não vê esse separador. Quem não tem acesso a `Summary` nem aos relatórios não consegue ver o seu lucro.

## Verificar o que um usuário vê

Na tela `Users`, `Impersonate` inicia a sua sessão como esse usuário, para que veja exatamente o que ele vê. Termine a sessão para voltar à sua própria conta.

## Iniciar sessão

Os usuários vão ao endereço do seu servidor ou da sua conta na nuvem, introduzem o nome de usuário, clicam em `Next`, depois introduzem a senha e clicam em `Login`.

### Autenticação de vários fatores

Com `Enforce multi-factor authentication` marcado, o usuário vê um código QR no início de sessão seguinte. Ele lê esse código com uma app de autenticação no telefone. A partir daí, iniciar sessão exige também o código de seis dígitos da app.

Ative-a, pelo menos, para os administradores.

### Senhas

- Os usuários alteram a sua própria senha clicando no seu nome, na barra superior.
- Um administrador pode definir uma nova senha para qualquer pessoa na tela `Users`.
- Na edição de servidor, aparece um link `Forgot password?` na tela de início de sessão se o servidor tiver sido configurado para enviar e-mail. Veja [Edição de servidor](/admin/server-edition/).

## Quando alguém sai

Elimine o usuário dessa pessoa na tela `Users`, ou altere a senha dele. O que a pessoa introduziu permanece, e `History` continua a mostrar o nome dela junto a esses registos.

## Quem fez o quê

`History`, no canto superior direito de cada negócio, regista todas as criações, alterações e eliminações, com o nome do usuário e a hora. Veja [Histórico, atualizações e manutenção](/admin/history-and-updates/).

## O seu logótipo na tela de início de sessão

Na tela `Users`, o botão com uma imagem ao lado de `New User` permite carregar um logótipo que é exibido na página de início de sessão. O arquivo tem de ser um PNG com menos de 1 MB.

Há um único logótipo de início de sessão para toda a instalação. Todos os usuários de todos os negócios o veem, pelo que um escritório de contabilidade que aloja os seus clientes pode mostrar ali o seu próprio logótipo. Não tem nada a ver com o logótipo impresso nos documentos de um negócio, que é definido em `Settings` → `Business Details`.

## Clientes que consultam as suas próprias facturas

Essa é uma funcionalidade diferente: um portal do cliente. Veja [Clientes](/sales/customers/).
