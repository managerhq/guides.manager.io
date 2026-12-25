---
title: "Kontodevahelised ümberkanded"
description: "Liiguta raha oma panga- ja kassakontode vahel nii, et see ei näeks välja nagu tulu või kulu."
sourceHash: "5e8de1d3eefe"
---
Raha kandmine ühelt sinu kontolt teisele ei tee ettevõtet rikkamaks ega vaesemaks. See ei tohi kajastuda ühel kontol tuluna ja teisel kuluna. Manageris on selle jaoks eraldi dokument: kontodevaheline ümberkanne.

Tüüpilised ümberkanded:

- Kassast sularaha panka viimine
- Väikekulude kassa täiendamine
- Raha kandmine hoiukontole
- Krediitkaardi võla tasumine
- Raha liigutamine välisvaluutakonto ja põhikonto vahel

## Ümberkande kirjendamine

Lülita `Inter Account Transfers` sisse nupuga `Customize`. Ava see ja klõpsa `New Inter Account Transfer`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Päev, mil raha liikus |
| `Reference` | Soovi korral |
| `Description` | Soovi korral |
| `Paid from` | Konto, kust raha lahkus |
| `Amount` | Kui palju |
| `Received in` | Konto, kuhu raha läks |

Kui kummalgi kontol võib olla ootel tehinguid, on kummalgi poolel oma väli `Cleared`, sest raha võib ühest pangast lahkuda esmaspäeval ja teise jõuda kolmapäeval.

Klõpsa `Create`. Üks konto väheneb ja teine suureneb sama summa võrra.

Ümberkannet ei näidata vahekaartidel `Receipts` ega `Payments`. Näed seda vahekaardil `Inter Account Transfers` ja kummagi konto tehingute seas.

Ümberkande kirjendamine ei liiguta raha. Ülekande pead ikkagi pangas tegema või sularaha ise kohale viima.

## Ümberkanded eri valuutade vahel

Kui kaks kontot on eri valuutades, ilmub välja `Received in` kõrvale teine `Amount`. Sisesta, kui palju lahkus esimeselt kontolt ja kui palju jõudis teisele. Vahetuskurss, mille pank sulle andis, tuleneb nendest kahest summast.

Kui mõlemad kontod on välisvaluutades, mis on omavahel erinevad, ilmub ka väli `Exchange rate`, et Manager saaks ümberkannet sinu baasvaluutas hinnata. Vaata [Välisvaluutatehingud](/currencies/transactions/).

## Ümberkanded ja imporditud pangakonto väljavõtted

Kui impordid mõlema konto väljavõtted, ilmub ümberkanne kaks korda: ühe konto väljavõttel tasumisena ja teise omal laekumisena. Kui määraksid ühele kulukonto ja teisele tulukonto, oleksid mõlemad valed.

Määra mõlemale konto `Inter Account Transfers` ja vali kummagi juures teine pangakonto:

| Imporditud rida | Konto | Seejärel vali |
|---|---|---|
| Tasumine 2,000 põhikontolt | `Inter Account Transfers` | Hoiukonto |
| Laekumine 2,000 hoiukontole | `Inter Account Transfers` | Põhikonto |

Need kaks tasaarvestavad teineteist. `Inter Account Transfers` on vahekonto: raha läbib seda ja konto saldo peaks lõpuks olema null.

Kui impordid väljavõtteid ainult ühe konto kohta kahest, kirjenda ümberkanne selle asemel käsitsi kontodevahelise ümberkandena ja jäta imporditud rida vahele, muidu ei saa teine konto kunagi oma poolt.

::: warning Saldo kontol „Ümberkanded“
Kui kontol `Inter Account Transfers` on vahekaardil `Summary` saldo, on ümberkande üks pool puudu: tasumine määrati sellele kontole, aga vastav laekumine mitte, või on summad erinevad. Klõpsa saldol, et näha tehinguid ja leida see, millel paarilist ei ole.
:::

Seda võib sinu eest teha [panga reegel](/banking/bank-rules/). Näiteks: kirjeldus sisaldab `TRANSFER TO SAVINGS`, konto `Inter Account Transfers`.
