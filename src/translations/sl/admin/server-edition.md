---
title: "Strežniška izdaja"
description: "Poganjajte Manager na svojem računalniku, da ga lahko vsa vaša ekipa uporablja v brskalniku. Namestitev, možnosti in vzdrževanje."
sourceHash: "6dc7d03bb100"
---
Strežniška izdaja je Manager kot zasebno spletišče na računalniku, ki ga nadzirate vi. Vsi v vaši ekipi ga odprejo v spletnem brskalniku in hkrati delajo v istih podjetjih.

Če strežnika raje ne bi upravljali sami, je [oblačna izdaja](https://www.manager.cloud) ista stvar, ki jo nekdo gosti za vas.

## Kaj potrebujete

- Računalnik, ki ostane prižgan, dokler ljudje potrebujejo dostop: Windows, macOS ali Linux.
- Spletni brskalnik na napravi vsake osebe.

Podatkovna baza ali druga programska oprema ni potrebna.

## Namestitev in zagon

1. Prenesite strežniško izdajo za svoj sistem z [www.manager.io](https://www.manager.io/server-edition/) in jo razširite.
2. Zaženite jo:
   - Windows: dvokliknite `ManagerServer.exe`.
   - macOS ali Linux: v terminalu zaženite `./ManagerServer`.
3. Okno pokaže, da strežnik deluje. Pustite ga odprtega. Če ga zaprete, se strežnik ustavi.
4. Na istem računalniku odprite brskalnik in pojdite na `http://localhost:5000`.

Prvič je uporabniško ime `administrator` že vpisano, vi pa mu izberete geslo.

## Omogočite povezavo drugim

Drugi ljudje v vašem omrežju odprejo naslov, sestavljen iz `http://`, imena ali naslova strežniškega računalnika in `:5000`, na primer `http://office-pc:5000`.

- V požarnem zidu strežniškega računalnika dovolite dohodne povezave na ta vrata.
- Za vsako osebo ustvarite uporabnika: glejte [Uporabniki in pravice](/admin/users-and-permissions/).

## Možnosti

Strežnik zaženite z možnostmi, da spremenite njegovo delovanje.

| Možnost | Kaj naredi | Primer |
|---|---|---|
| `--urls` | Nastavi naslov in vrata, na katerih strežnik posluša | `--urls http://*:8080` |
| `--path` | Nastavi podatkovno mapo | `--path /srv/manager-data` |
| `--smtp` | Uporabnikom omogoči ponastavitev pozabljenih gesel po elektronski pošti | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Na voljo je slika vsebnika.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Podatki so v vsebniku v mapi `/data`: hranite jih na nosilcu, kot zgoraj, da preživijo posodobitve. V vsebniku strežnik posluša na vratih 8080.

## Dostop zunaj pisarne

Manager povezave sam ne šifrira. Preden omogočite dostop do njega z interneta, ga postavite za povratni posredniški strežnik, ki zagotavlja HTTPS, ali pa do njega dostopajte prek VPN-ja. Če vam ta stavek ne pove ničesar, raje uporabite oblačno izdajo: če to naredite narobe, izpostavite svoje računovodske podatke.

Vklopite tudi večfaktorsko avtentikacijo za vsakega uporabnika.

## Kje so podatki

V podatkovni mapi, ki jo strežnik izpiše ob zagonu. Privzeto je to mapa `Manager.io` v mapi Dokumenti računa, pod katerim teče strežnik. Kaj je v njej, preberite v vodniku [Selitev podjetja](/admin/moving-data/).

## Varnostno kopiranje

Redno delajte varnostno kopijo **celotne podatkovne mape**: podjetij, prilog in uporabnikov. Kopirajte jo na drug računalnik ali v shrambo v oblaku. Varnostno kopijo posameznih podjetij lahko naredite tudi v brskalniku z gumbom `Backup`. Glejte [Varnostno kopiranje in obnovitev](/admin/backup/).

## Posodobitev

1. Naredite varnostno kopijo podatkovne mape.
2. Ustavite strežnik.
3. Programske datoteke zamenjajte z novo različico. Pri Dockerju prenesite novo sliko in znova ustvarite vsebnik.
4. Zaženite strežnik.

Vaša podatkovna mapa je ločena od programa in se je posodobitev ne dotakne. Podjetja se nadgradijo, ko jih prvič odprete. Pozneje se ne morete več vrniti na starejšo različico, zato najprej naredite varnostno kopijo.

## Pozabljeno administratorsko geslo

1. Ustavite strežnik.
2. V podatkovni mapi odprite mapo ``Users`` in izbrišite datoteko z imenom `administrator`.
3. Zaženite strežnik. Pozvani boste, da ustvarite novo administratorsko geslo.

Strežnik ta postopek izpiše ob vsakem zagonu.

## Prehod z namizne izdaje na strežniško

Za vsako podjetje: `Backup` v namizni izdaji, nato `Add Business` → `Import Business` na strežniku. Glejte [Selitev podjetja](/admin/moving-data/).
