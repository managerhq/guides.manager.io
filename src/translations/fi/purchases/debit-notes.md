---
title: "Veloitusilmoitukset"
description: "Kirjaa toimittajalle olevan velkasi pienentyminen palautusten, liikaveloitusten ja jälkihyvitysten vuoksi."
sourceHash: "c7f8e7cf32bd"
---
Veloitusilmoitus on hyvityslaskun vastine ostopuolella. Se pienentää velkaasi toimittajalle ja pienentää kirjaamaasi kulua tai varastoa.

Toimittajat kutsuvat sinulle lähettämäänsä asiakirjaa yleensä ”hyvityslaskuksi”, koska heidän näkökulmastaan se on sellainen. Manageriin kirjaat sen veloitusilmoituksena.

Käytä sitä, kun:

- palautat tavaroita toimittajalle,
- toimittaja on veloittanut liikaa ja korjaa virheen tai
- toimittaja antaa sinulle jälkihyvityksen laskutuksen jälkeen.

Ota `Debit Notes` käyttöön kohdasta `Customize`.

## Veloitusilmoituksen luominen

Ostolaskulta: `Copy to` → `New Debit Note`. Poista rivit, joita asia ei koske, ja muokkaa loput.

Tai napsauta `New Debit Note`.

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Issue date` | Toimittajan hyvityslaskun päivämäärä |
| `Reference` | Toimittajan asiakirjan numero |
| `Supplier` | Keneltä se on |
| `Purchase Invoice` | Lasku, johon se liittyy, tai jätä arvoksi `Automatic` |
| Rivit | Samat nimikkeet tai tilit kuin laskulla sekä määrät ja hinnat, jotka peruutetaan |
| `Also acts as goods receipt` | Palautetuille varastonimikkeille: tavarat poistuvat varastostasi tällä veloitusilmoituksella |

Kirjoita luvut positiivisina.

Jos käytät tavaroiden vastaanottoja ja palautetut tavarat oli vastaanotettu sellaisella, voit vaihtoehtoisesti jättää kohdan `Also acts as goods receipt` valitsematta ja kirjata tavaroiden lähdön tavaroiden vastaanotolla, jonka määrä on negatiivinen.

Veloitusilmoitus on omaa kirjanpitoasi varten. Sitä ei tavallisesti lähetetä toimittajalle.

## Mitä se tekee

Veloitusilmoitus, jonka summa on 100 ja vero 10 %:

| Tili | Debet | Kredit |
|---|--:|--:|
| Ostovelat (toimittaja) | 110.00 | |
| Kulutili tai Varastosaldo | | 100.00 |
| Maksettava vero | | 10.00 |

- Jos lasku on maksamatta, sen saldo pienenee.
- Jos olit jo maksanut, toimittaja on sinulle velkaa. Toimittajan tilaksi tulee `Overpaid`. Hyvitys käytetään toimittajan seuraavaan laskuun.

Jos valitsit kenttään `Purchase Invoice` maksetun laskun, hyvitys jää kyseiselle laskulle ja laskun omana tilana näkyy `Overpaid`. Jätä kentän arvoksi `Automatic`, jos haluat hyvityksen kohdistuvan seuraavaan laskuun. Katso [Ostolaskut](/purchases/purchase-invoices/).

::: note Jos osto ei ollut lasku
Veloitusilmoitus pienentää tiliä `Accounts payable`. Jos ostit pelkällä maksulla, mikään ei kulkenut tilin `Accounts payable` kautta, joten älä käytä veloitusilmoitusta. Kun rahat palautuvat, kirjaa kuitti samalle kulutilille tai nimikkeelle kuin osto.
:::

## Rahojen saaminen takaisin

Jos toimittaja palauttaa rahat eikä jätä hyvitystä käytettäväksi:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, ja valitse toimittaja.
3. Rivi: `Accounts payable` → toimittaja. Summa: palautuksen määrä.
