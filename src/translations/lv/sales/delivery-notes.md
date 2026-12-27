---
title: "Piegādes pavadzīmes"
description: "Reģistrējiet preču izsniegšanu no jūsu telpām atsevišķi no rēķina izrakstīšanas."
sourceHash: "e7ca13e9f2eb"
---
Piegādes pavadzīmē ir uzskaitītas klientam nodotās preces. Tajā ir daudzumi, bet nav cenu. Tā ceļo kopā ar precēm, un klients to paraksta. Manager cilnē šos dokumentus sauc par „Piegādes Piezīmes”.

Programmā Manager piegādes pavadzīme maina tikai krājumu daudzumus. Jūsu kontus tā nekad neskar.

## Vai man vajag piegādes pavadzīmes?

| Jūsu situācija | Vai izmantot piegādes pavadzīmes? |
|---|---|
| Jūs pārdodat pakalpojumus | Nē |
| Preces tiek izsniegtas tad, kad izrakstāt rēķinu, vai gandrīz tad | Nē. Tā vietā rēķinos atzīmējiet `Also acts as delivery note` |
| Jūs nosūtāt preces pirms vai pēc rēķina izrakstīšanas un jums jāzina, kas vēl jāpiegādā | Jā |
| Jums ir vairākas noliktavas un jāreģistrē, no kuras preces izsniegtas | Jā |

::: warning Ja pārdodat inventāra vienības, izvēlieties vienu no abiem
Rēķins par inventāra vienībām programmā Manager pats par sevi preces no plaukta nenoņem. Tas reģistrē, ka esat klientam parādā preces (`Qty to deliver`). Preces tiek noņemtas no `Qty on hand` tad, kad ievadāt piegādes pavadzīmi vai kad rēķinā ir atzīmēts `Also acts as delivery note`.

Ja nedarāt ne vienu, ne otru, `Qty on hand` nekad nesamazinās. Ja piegādes pavadzīmes nevēlaties, pārdošanas rēķinu sadaļā `Form Defaults` atzīmējiet `Also acts as delivery note`, lai tas būtu ieslēgts katrā jaunā rēķinā.
:::

## Piegādes pavadzīmes izveide

Ieslēdziet cilni `Delivery Notes`. Parasti pavadzīmi veido no rēķina vai pārdošanas pasūtījuma: atveriet to un izvēlieties `Copy to` → `New Delivery Note`.

| Lauks | Kas jāievada |
|---|---|
| `Delivery date` | Kad preces izsniegtas |
| `Reference` | Piegādes pavadzīmes numurs |
| `From` | Inventāra atrašanās vieta, no kuras preces izsniegtas |
| `To` | Klients |
| `Order number`, `Invoice number` | Saites uz pārdošanas pasūtījumu un pārdošanas rēķinu |
| `Delivery address` | No klienta kartītes |
| Rindas | `Item`, `Description`, `Qty` |

Kas jāzina par veidlapu:

- Lauks `Delivery address` tiek aizpildīts tikai tad, ja klienta kartītē ir ierakstīta `Delivery address`. Manager tās vietā neizmanto norēķinu adresi, tāpēc ierakstiet adresi pats, ja lauks ir tukšs.
- Ar vienu piegādes pavadzīmi preces izsniedz no vienas inventāra atrašanās vietas. Ja preces izsniedz no divām vietām, vajadzīgas divas piegādes pavadzīmes.
- Tieši saite uz pārdošanas pasūtījumu ļauj Manager atbrīvot pasūtījuma `Qty reserved` un noteikt tā `Status`. `Copy to` saites aizpilda jūsu vietā. Ja piegādes pavadzīmi ievadāt no jauna, pasūtījumu un rēķinu izvēlieties pats.
- `Custom title` pārdēvē dokumentu, piemēram, par „Iepakojuma saraksts”.
- Preces, ko klients atgriež: kopā ar [kredītrēķinu](/sales/credit-notes/) (ekrānā „Kredīta piezīme”) ievadiet piegādes pavadzīmi ar negatīvu `Qty`, ja vien kredītrēķinā nav atzīmēts `Also acts as delivery note`.

## Ko tas izdara

Katrai inventāra vienībai pavadzīmē:

- `Qty on hand` samazinās.
- `Qty to deliver` samazinās, ja klientam par precēm rēķins jau ir izrakstīts.
- `Qty to invoice` palielinās, ja nav. Tas atkal samazinās, kad izrakstāt klientam rēķinu.

`Qty owned` nemainās: īpašumtiesības klientam pāriet ar rēķinu, nevis ar piegādi. Tas ir izskaidrots ar piemēru, ar kuru varat paeksperimentēt, ceļvedī [Daudzumi, kurus uzskaita Manager](/inventory/quantities/).

## Kā redzēt, kas vēl jāpiegādā

- Cilne `Customers`, kolonna `Qty to deliver`: noklikšķiniet uz skaitļa, lai redzētu preces.
- Cilne `Inventory Items`, kolonna `Qty to deliver`: noklikšķiniet uz skaitļa, lai redzētu klientus.
- Cilne `Sales Orders`, kolonna `Qty reserved`: preces pasūtījumos, par kurām nav ne izrakstīts rēķins, ne tās ir piegādātas.

## Kā redzēt, par ko vēl jāizraksta rēķins

Preces, ko piegādājāt pirms rēķina izrakstīšanas, ir viegli aizmirst. Manager tās patur redzeslokā:

- Cilne `Customers`, kolonna `Qty to invoice`: noklikšķiniet uz skaitļa, lai redzētu preces.
- Cilne `Inventory Items`, kolonna `Qty to invoice`: noklikšķiniet uz skaitļa, lai redzētu klientus.
