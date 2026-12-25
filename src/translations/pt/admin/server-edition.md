---
title: "Edição de servidor"
description: "Execute o Manager no seu próprio computador para que todas as pessoas da sua empresa o possam usar a partir do navegador. Instalação, opções e manutenção."
sourceHash: "6dc7d03bb100"
---
A edição de servidor é o Manager como um site privado num computador que administra. Todas as pessoas da sua empresa o abrem num navegador web e trabalham nos mesmos negócios ao mesmo tempo.

Se preferir não manter um servidor por conta própria, a [edição na nuvem](https://www.manager.cloud) é a mesma coisa, sem ter de alojar nada.

## O que é necessário

- Um computador que fique ligado enquanto as pessoas precisarem de acesso: Windows, macOS ou Linux.
- Um navegador web no dispositivo de cada pessoa.

Não é necessária nenhuma base de dados nem outro software.

## Instalar e iniciar

1. Descarregue a edição de servidor para o seu sistema em [www.manager.io](https://www.manager.io/server-edition/) e extraia-a.
2. Inicie-a:
   - Windows: clique duas vezes em `ManagerServer.exe`.
   - macOS ou Linux: execute `./ManagerServer` num terminal.
3. Uma janela mostra que o servidor está em execução. Deixe-a aberta. Se a fechar, o servidor para de funcionar.
4. No mesmo computador, abra um navegador e vá a `http://localhost:5000`.

Na primeira vez, o nome de utilizador `administrator` já vem preenchido e escolhe a respetiva palavra-passe.

## Permitir que outras pessoas se liguem

As outras pessoas da sua rede abrem `http://` seguido do nome ou do endereço do computador servidor e de `:5000`, por exemplo `http://office-pc:5000`.

- Permita as conexões de entrada a essa porta na firewall do computador servidor.
- Crie um utilizador para cada pessoa: consulte [Utilizadores e permissões](/admin/users-and-permissions/).

## Opções

Inicie o servidor com opções para alterar a forma como funciona.

| Opção | O que faz | Exemplo |
|---|---|---|
| `--urls` | Define o endereço e a porta em que o servidor escuta | `--urls http://*:8080` |
| `--path` | Define a pasta de dados | `--path /srv/manager-data` |
| `--smtp` | Permite que os utilizadores redefinam por e-mail as palavras-passe esquecidas | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Existe uma imagem de container.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Os dados ficam em `/data`, dentro do container: mantenha-os num volume, como acima, para que sobrevivam às atualizações. Dentro do container, o servidor escuta na porta 8080.

## Acesso de fora do escritório

O Manager não encripta a conexão sozinho. Antes de o tornar acessível pela internet, coloque-o atrás de um proxy reverso que forneça HTTPS, ou use uma VPN para chegar a ele. Se esta frase não lhe diz nada, use antes a edição na nuvem: um erro aqui expõe as suas contas.

Ative também a autenticação de vários fatores para todos os utilizadores.

## Onde estão os dados

Na pasta de dados, que o servidor indica ao iniciar. Por predefinição, é `Manager.io`, dentro da pasta Documentos da conta que executa o servidor. Veja em [Mover um negócio](/admin/moving-data/) o que ela contém.

## Fazer cópias de segurança

Faça regularmente uma cópia de segurança de **toda a pasta de dados**: negócios, anexos e utilizadores. Copie-a para outra máquina ou para um armazenamento na nuvem. Também é possível fazer a cópia de segurança de cada negócio a partir do navegador, com `Backup`. Consulte [Fazer e restaurar cópias de segurança](/admin/backup/).

## Atualizar

1. Faça uma cópia de segurança da pasta de dados.
2. Pare o servidor.
3. Substitua os ficheiros do programa pelos da nova versão. Com o Docker, obtenha a nova imagem e recrie o container.
4. Inicie o servidor.

A sua pasta de dados é separada do programa e não é tocada. Os negócios são atualizados quando são abertos pela primeira vez. Depois disso, não é possível voltar a uma versão mais antiga, e é por isso que se faz primeiro a cópia de segurança.

## Palavra-passe de administrador esquecida

1. Pare o servidor.
2. Na pasta de dados, abra a pasta ``Users`` e elimine o ficheiro chamado `administrator`.
3. Inicie o servidor. O servidor pede que crie uma nova palavra-passe de administrador.

O servidor mostra este procedimento sempre que é iniciado.

## Passar do desktop para o servidor

Para cada negócio: `Backup` no desktop, depois `Add Business` → `Import Business` no servidor. Consulte [Mover um negócio](/admin/moving-data/).
