---
title: Server edition
description: Run Manager on your own computer so that your whole team can use it from their browsers. Installation, options and upkeep.
order: 4
---
The server edition is Manager as a private website on a computer you control. Everyone on your team opens it in a web browser and works in the same businesses at the same time.

If you would rather not run a server yourself, the [cloud edition](https://www.manager.cloud) is the same thing, hosted for you.

## What you need

- A computer that stays on while people need access: Windows, macOS or Linux.
- A web browser on each person's device.

No database or other software is required.

## Install and start

1. Download the server edition for your system from [www.manager.io](https://www.manager.io/server-edition/) and extract it.
2. Start it:
   - Windows: double-click `ManagerServer.exe`.
   - macOS or Linux: run `./ManagerServer` in a terminal.
3. A window shows that the server is running. Leave it open. Closing it stops the server.
4. On the same computer, open a browser and go to `http://localhost:5000`.

The first time, the username `administrator` is filled in and you choose its password.

## Let others connect

Other people on your network open `http://` followed by the server computer's name or address and `:5000`, for example `http://office-pc:5000`.

- Allow incoming connections to that port in the server computer's firewall.
- Create a user for each person: see [Users and permissions](/admin/users-and-permissions/).

## Options

Start the server with options to change how it runs.

| Option | Does | Example |
|---|---|---|
| `--urls` | Sets the address and port to listen on | `--urls http://*:8080` |
| `--path` | Sets the data folder | `--path /srv/manager-data` |
| `--smtp` | Lets users reset forgotten passwords by email | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

There is a container image.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

The data is in `/data` inside the container: keep it on a volume, as above, so it survives updates. Inside the container the server listens on port 8080.

## Access from outside your office

Manager does not encrypt the connection itself. Before making it reachable from the internet, put it behind a reverse proxy that provides HTTPS, or reach it through a VPN. If that sentence means nothing to you, use the cloud edition instead: getting this wrong exposes your accounts.

Also turn on multi-factor authentication for every user.

## Where the data is

In the data folder, which the server prints when it starts. By default it is `Manager.io` inside the Documents folder of the account running the server. See [Move a business](/admin/moving-data/) for what is inside.

## Back up

Back up the **whole data folder** regularly: businesses, attachments and users. Copy it to another machine or to cloud storage. Individual businesses can also be backed up from the browser with `Backup`. See [Back up and restore](/admin/backup/).

## Update

1. Back up the data folder.
2. Stop the server.
3. Replace the program files with the new version. With Docker, pull the new image and recreate the container.
4. Start the server.

Your data folder is separate from the program and is not touched. Businesses are upgraded when first opened. You cannot go back to an older version afterwards, which is why you back up first.

## Forgotten administrator password

1. Stop the server.
2. In the data folder, open the ``Users`` folder and delete the file named `administrator`.
3. Start the server. You are asked to create a new administrator password.

The server prints this procedure each time it starts.

## Moving from desktop to server

For each business: `Backup` on the desktop, then `Add Business` → `Import Business` on the server. See [Move a business](/admin/moving-data/).
