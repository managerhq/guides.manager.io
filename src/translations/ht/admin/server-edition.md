---
title: "Edisyon sèvè"
description: "Fè Manager mache sou pwòp òdinatè pa ou pou tout ekip ou a ka sèvi avè l nan navigatè yo. Enstalasyon, opsyon ak antretyen."
sourceHash: "6dc7d03bb100"
---
Edisyon sèvè a se Manager kòm yon sit wèb prive sou yon òdinatè ou kontwole. Tout moun nan ekip ou a louvri l nan yon navigatè wèb epi yo travay nan menm biznis yo an menm tan.

Si ou ta pito pa jere yon sèvè ou menm, [edisyon cloud](https://www.manager.cloud) la se menm bagay la, men yo ebèje l pou ou.

## Sa ou bezwen

- Yon òdinatè ki rete limen pandan moun bezwen aksè: Windows, macOS oswa Linux.
- Yon navigatè wèb sou aparèy chak moun.

Ou pa bezwen okenn baz done ni lòt lojisyèl.

## Enstale epi demare

1. Telechaje edisyon sèvè a pou sistèm ou a sou [www.manager.io](https://www.manager.io/server-edition/) epi dekonprese l.
2. Demare l:
   - Windows: fè doub klik sou `ManagerServer.exe`.
   - macOS oswa Linux: lanse `./ManagerServer` nan yon tèminal.
3. Yon fenèt montre sèvè a ap mache. Kite l louvri. Si ou fèmen l, sèvè a kanpe.
4. Sou menm òdinatè a, louvri yon navigatè epi ale sou `http://localhost:5000`.

Premye fwa a, non itilizatè `administrator` deja ranpli epi ou chwazi modpas li.

## Kite lòt moun konekte

Lòt moun ki sou rezo ou a louvri `http://`, apre sa non oswa adrès òdinatè sèvè a, epi `:5000`, pa egzanp `http://office-pc:5000`.

- Otorize koneksyon k ap antre sou pò sa a nan parefe òdinatè sèvè a.
- Kreye yon itilizatè pou chak moun: gade [Itilizatè ak pèmisyon](/admin/users-and-permissions/).

## Opsyon

Demare sèvè a ak opsyon pou chanje fason li mache.

| Opsyon | Sa li fè | Egzanp |
|---|---|---|
| `--urls` | Li fikse adrès ak pò pou sèvè a koute | `--urls http://*:8080` |
| `--path` | Li fikse dosye done a | `--path /srv/manager-data` |
| `--smtp` | Li pèmèt itilizatè yo reyinisyalize modpas yo bliye pa imèl | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Gen yon imaj kontenè.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Done yo nan `/data` anndan kontenè a: kenbe yo sou yon volim, jan sa fèt pi wo a, pou yo pa pèdi lè gen mizajou. Anndan kontenè a sèvè a koute sou pò 8080.

## Aksè apati deyò biwo ou

Manager pa chifre koneksyon an li menm. Anvan ou fè moun ka rive sou li apati entènèt, mete l dèyè yon reverse proxy ki bay HTTPS, oswa rive sou li atravè yon VPN. Si fraz sa a pa di ou anyen, sèvi ak edisyon cloud la pito: si ou mal fè sa, kont ou yo ekspoze.

Aktive tou otantifikasyon ak plizyè faktè pou chak itilizatè.

## Ki kote done yo ye

Nan dosye done a, sèvè a afiche l lè li demare. Pa defo se `Manager.io` anndan dosye Documents kont k ap fè sèvè a mache a. Gade [Deplase yon biznis](/admin/moving-data/) pou konnen sa ki ladan l.

## Fè bakòp

Fè bakòp **tout dosye done a** regilyèman: biznis, pyès jwenn ak itilizatè. Kopye l sou yon lòt machin oswa nan yon estokaj cloud. Ou ka fè bakòp chak biznis apa tou apati navigatè a ak `Backup`. Gade [Fè bakòp epi restore](/admin/backup/).

## Mete ajou

1. Fè bakòp dosye done a.
2. Kanpe sèvè a.
3. Ranplase fichye pwogram nan ak nouvo vèsyon an. Avèk Docker, rale nouvo imaj la epi kreye kontenè a ankò.
4. Demare sèvè a.

Dosye done ou a separe ak pwogram nan epi anyen pa touche l. Biznis yo mete ajou premye fwa yo louvri. Ou pa ka tounen sou yon vèsyon ki pi ansyen apre sa, se poutèt sa ou fè bakòp anvan.

## Modpas administratè ou bliye

1. Kanpe sèvè a.
2. Nan dosye done a, louvri dosye ``Users`` la epi efase fichye ki rele `administrator` la.
3. Demare sèvè a. Li mande ou kreye yon nouvo modpas administratè.

Sèvè a afiche pwosedi sa a chak fwa li demare.

## Pase soti nan desktop ale sou sèvè

Pou chak biznis: `Backup` sou desktop la, apre sa `Add Business` → `Import Business` sou sèvè a. Gade [Deplase yon biznis](/admin/moving-data/).
