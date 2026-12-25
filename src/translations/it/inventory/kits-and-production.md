---
title: "Kit e ordini di produzione"
description: "Vendere più articoli come un unico pacchetto e trasformare i materiali in prodotti finiti."
sourceHash: "874ed90b192b"
---
Due funzioni gestiscono gli articoli composti da altri articoli. Differiscono in un punto: un **kit** non è mai in magazzino come tale, mentre un **ordine di produzione** crea un nuovo articolo che lo è.

| | Kit inventario | Ordine di produzione |
|---|---|---|
| Che cos'è | Un pacchetto venduto come un'unica riga | La registrazione di una lavorazione |
| Ha una propria quantità in magazzino | No | Sì: l'articolo finito |
| Quando i componenti escono dal magazzino | Al momento della vendita | Al momento della produzione |
| Adatto a | Confezioni regalo, pacchetti di avvio, pacchetti assemblati al momento della vendita | Produzione, assemblaggio per il magazzino, riconfezionamento |

## Kit inventario

### Creare un kit

Andare in `Settings` → `Inventory Kits` e fare clic su `New Inventory Kit`.

| Campo | Che cosa inserire |
|---|---|
| `Item code`, `Item name` | Come il kit compare sui documenti |
| `Unit Name` | Facoltativo |
| `Bill of materials` | Gli articoli di inventario contenuti in un kit e la quantità di ciascuno |
| Campi di `Autofill` | Descrizione, prezzo di vendita e codice di tassazione predefiniti |
| `Custom income account` | Se le vendite dei kit devono essere registrate in un conto diverso da `Inventory - sales` |

### Vendere un kit

Scegliere il kit nel campo `Item` di una fattura di vendita, di un ordine o di un preventivo. Il cliente vede una sola riga con un solo prezzo.

Dietro le quinte, la quantità di ogni componente diminuisce della quantità per kit moltiplicata per il numero di kit venduti, e il costo di ogni componente passa al costo delle vendite.

::: example
Un «Kit di avvio caffè» contiene 1 macinacaffè e 2 sacchetti di caffè in grani, e si vende a 90. Si vendono 3 kit.

- Ricavi: 270.
- Magazzino: 3 macinacaffè in meno, 6 sacchetti di caffè in grani in meno.
- Costo delle vendite: 3 × il costo unitario del macinacaffè + 6 × il costo unitario del caffè in grani.
:::

Non c'è alcuna fase di assemblaggio e non c'è nulla da contare per il kit in sé.

## Ordini di produzione

Un ordine di produzione dice: «in questa data abbiamo impiegato questi materiali e prodotto questo numero di unità di quell'articolo».

### Configurazione

1. Creare gli articoli di inventario per i materiali e per il prodotto finito.
2. Attivare la scheda `Production Orders` con `Customize`.

### Registrare la produzione

Fare clic su `New Production Order`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | Quando la produzione è stata completata |
| `Reference` | Facoltativo |
| `Inventory Location` | Dove è avvenuta. I materiali vengono prelevati da questa posizione e i prodotti finiti vi vengono collocati |
| `Description` | Facoltativo |
| `Finished item`, `Qty` | Che cosa è stato prodotto e in quale quantità |
| `Bill of materials` | Ogni materiale e la quantità **totale** impiegata per l'intero lotto, non per unità |
| `Add non-inventory cost into production` | Selezionare per aggiungere costi diversi dai materiali. Ogni riga ha i campi `Account` e `Amount` |

### Che cosa fa

- La quantità di ogni materiale diminuisce.
- La quantità dell'articolo finito aumenta.
- Il costo dei materiali, ai loro costi unitari a quella data, più gli eventuali costi aggiunti, diventa il costo dei prodotti finiti.

::: example
Si producono 100 vasetti di marmellata con 40 kg di frutta (costo unitario 2.00), 30 kg di zucchero (costo unitario 1.00) e 100 vasetti (costo unitario 0.50). Si aggiungono 60 di manodopera.

| | Q.tà | Costo unitario | Costo |
|---|--:|--:|--:|
| Frutta | 40 | 2.00 | 80.00 |
| Zucchero | 30 | 1.00 | 30.00 |
| Vasetti | 100 | 0.50 | 50.00 |
| Manodopera (costo aggiunto) | | | 60.00 |
| **100 vasetti di marmellata** | | | **220.00** |

Ogni vasetto di marmellata costa 2.20.
:::

### Aggiungere manodopera e spese generali

La casella `Add non-inventory cost into production` sposta un importo da un altro conto al costo dei prodotti finiti. Nell'esempio, 60 viene registrato in avere nel conto scelto, di norma il conto di spesa per salari e stipendi, e diventa parte del conto `Inventory on hand`. Quel costo del lavoro arriva poi al conto economico come costo delle vendite quando la marmellata viene venduta, non come salari quando è stato pagato.

### Eseguire poi la correzione del costo dell'inventario

Il costo di un articolo finito dipende dai costi unitari dei suoi materiali, e il costo unitario dell'articolo finito stesso viene impostato dalla funzione `Inventory Cost Correction`. Eseguirla dopo aver inserito gli ordini di produzione. Gestisce anche le catene, in cui il prodotto di un ordine di produzione è il materiale di un altro. Vedere [Valorizzazione dell'inventario](/inventory/costing/).

### Riparazioni e migliorie a un articolo in magazzino

Un ordine di produzione può anche aggiungere costo a un articolo già posseduto, senza produrne altre unità. Inserire l'articolo nel campo `Finished item` con il campo `Qty` pari a 0. Elencare i ricambi impiegati nella sezione `Bill of materials` e aggiungere la manodopera con la casella `Add non-inventory cost into production`.

I ricambi escono dal magazzino. Il loro costo e la manodopera si aggiungono al valore dell'articolo finito. La sua quantità resta invariata, quindi il suo costo medio aumenta.

::: example
Un concessionario tiene ogni auto in vendita come articolo di inventario, e anche i ricambi come articoli di inventario. Prima di vendere un'auto usata, l'officina monta due pneumatici nuovi presi dal magazzino e impiega 80 di manodopera. L'ordine di produzione ha l'auto come articolo finito con quantità 0, due pneumatici nell'elenco dei materiali e 80 di costo aggiunto. Gli pneumatici escono dal magazzino e il costo dell'auto aumenta del costo degli pneumatici più 80. Quando l'auto viene venduta, l'intero costo diventa costo delle vendite.
:::

### Cose da sapere

- La produzione si registra in un solo passaggio. Non esiste una fase separata di «prodotti in corso di lavorazione»: inserire l'ordine di produzione quando la merce è finita.
- Se i materiali effettivamente impiegati differiscono dalla ricetta, inserire ciò che è stato effettivamente impiegato.
- Per riconfezionare, ad esempio per suddividere un sacco da 25 kg in sacchetti da 1 kg, usare un ordine di produzione: il materiale è 1 sacco e l'articolo finito è 25 sacchetti.

## Quale usare?

- Si tengono i prodotti finiti sullo scaffale e si vuole sapere quanti sono: ordine di produzione.
- Il pacchetto viene composto solo quando viene ordinato: kit.
