---
title: "Manager pre účtovníkov"
description: "Čím sa Manager líši, ak už podvojné účtovníctvo ovládate, a prečo je tak navrhnutý. Hlavná kniha, kontrolné účty, koniec roka a ďalšie."
sourceHash: "aa8c8382c328"
---
Ak ste už pracovali s inými účtovnými programami, väčšina Managera vám bude povedomá. Niekoľko vecí funguje inak a každá má svoj dôvod. Táto stránka vysvetľuje, ktoré to sú a čo vám prinášajú, otvorene hovorí, kde tento návrh necháva prácu na vás, a odkazuje na podrobnosti.

## Hlavná kniha sa odvodzuje, neukladá sa

Manager ukladá doklady: príjmy, platby, faktúry, výplatné pásky, účtovné zápisy. Zápisy v hlavnej knihe neukladá. Hlavná kniha sa z dokladov vytvára vždy, keď je potrebný nejaký údaj, takže hlavná kniha a doklady sa nikdy nemôžu rozchádzať.

Čo vám to prináša:

- **Uložený doklad je v hlavnej knihe.** Neexistuje žiadny krok zaúčtovania, žiadne dávky ani nezaúčtovaný stav, ktorý by ste museli sledovať.
- **Chybu opravíte tam, kde vznikla.** Opravte starú faktúru, účet priradený skladovej položke, kontrolný účet zákazníka alebo sadzbu daňového kódu a každá dotknutá transakcia je správne k pôvodnému dátumu. Nevznikajú žiadne storná a opakované zápisy, ktoré by ste neskôr museli vysvetľovať.
- **Kontrolná stopa je úplná aj bez stornovacích zápisov.** Obrazovka `History` zaznamenáva každé vytvorenie, úpravu a vymazanie s hodnotami pred zmenou a po nej.
- **O tom, kedy je obdobie konečné, rozhodujete vy.** Keď za obdobie odovzdáte výkazy, nastavte [dátum uzamknutia](/accountants/lock-date/) a nič k tomuto dátumu ani pred ním sa už nemôže zmeniť.

## Koniec roka nevyžaduje uzávierkový zápis

Výsledkové účty sa nikdy neuzatvárajú do vlastného kapitálu, pretože to nie je potrebné. Každý zápis na výsledkovom účte sa v tom istom okamihu započíta do účtu `Retained earnings` v súvahe. Súvaha k ľubovoľnému dátumu preto ukazuje zadržané zisky vrátane výsledku do tohto dátumu a je vždy vyrovnaná.

Výkaz ziskov a strát spočíta výnosové a nákladové účty medzi ľubovoľnými dvoma dátumami, takže nový rok sa začína od nuly, pretože zvolíte nové dátumy. Nespúšťa sa žiadna uzávierka a nie je čo znova otvárať, ak treba opraviť údaj z minulého roka. Rovnako možno vykázať akékoľvek obdobie: účtovný rok, kalendárny rok alebo posledných dvanásť mesiacov. Pozrite si [Koniec roka](/accountants/year-end/).

## Analytická evidencia má kontrolné účty automaticky

Zákazníci, dodávatelia, bankové účty, zamestnanci, skladové položky, dlhodobý majetok, investície, kapitálové účty a špeciálne účty sú analytické evidencie. Každá z nich sa sčítava do kontrolného účtu, ktorý Manager vytvorí pri pridaní prvého záznamu: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` a podobne.

- Na kontrolný účet nemožno účtovať bez uvedenia analytického účtu. Riadok s účtom `Accounts receivable` si vyžiada zákazníka. Ak analytický účet chýba, suma sa zaúčtuje na účet `Suspense`.
- Analytická evidencia vždy súhlasí so svojím kontrolným účtom, pretože ide o tie isté údaje.
- Môžete vytvoriť ďalšie kontrolné účty a priradiť k nim jednotlivých zákazníkov, bankové účty alebo majetok, napríklad aby sa kreditná karta vykazovala ako záväzok. Pozrite si [Kontrolné účty](/accountants/control-accounts/).

## Rozvrh účtov si navrhujete sami

Rozvrh účtov nemá takmer žiadnu pevnú štruktúru. Usporiadanie výkazu ziskov a strát si zostavíte sami pomocou skupín, vnorených skupín a medzisúčtov, takže viacstupňový výkaz s hrubým ziskom, prevádzkovým ziskom a akýmkoľvek ďalším medzisúčtom, ktorý vykazujete, je len otázkou usporiadania. Neexistuje žiadne pole „typ účtu“: povaha účtu vyplýva z toho, kam ho umiestnite, na strane súvahy pod `Assets`, `Liabilities` alebo `Equity`, alebo na strane výkazu ziskov a strát do výnosovej alebo nákladovej skupiny. Typ účtu a jeho miesto vo výkazoch sa preto nemôžu rozchádzať.

Z rovnakého dôvodu neexistuje žiadny vzorový rozvrh účtov. Nová firma začína len s niekoľkými účtami a kontrolné účty pribúdajú s tým, ako sa používajú jednotlivé funkcie, takže rozvrh obsahuje to, čo firma potrebuje, a nie predvolený zoznam, ktorý treba preškrtať. Cenou je, že prvé nastavenie je práca, ktorú robíte ručne. Pozrite si [Rozvrh účtov](/accountants/chart-of-accounts/).

Kódy účtov sú nepovinné.

## Neúplné zápisy sa uložia a označia, neodmietajú sa

Manager neúplný doklad uloží a označí ho, namiesto toho, aby ho odmietol uložiť. Riadok bez účtu, nevyvážený účtovný zápis alebo nezaradený bankový import zaúčtuje nevysvetlenú sumu na účet `Suspense`. O prácu nikdy neprídete len preto, že chýba jeden údaj, účtovníctvo je stále vyrovnané a všetko, čo si vyžaduje pozornosť, je na jednom mieste. Účet `Suspense` sa na karte `Summary` zobrazí len vtedy, keď má zostatok, takže v účtovníctve, ktoré je v poriadku, ho nevidieť. Pozrite si [Dočasný účet](/accountants/suspense/).

## Účtovníctvo akruálnou metódou, hotovostná metóda na požiadanie

Účtovníctvo sa vždy vedie akruálnou metódou. Hotovostná metóda je voľba pri zostavovaní výkazov (`Accounting method`) vo finančných výkazoch a daňových výkazoch. Počíta sa priebežne tak, že sa každá faktúra vykáže v pomere k zaplatenej sume. Jedno účtovníctvo tak poskytuje oba pohľady. Pozrite si [Zisk nie sú peniaze](/concepts/profit-vs-cash/).

## Platby sa priraďujú automaticky, ak neurčíte inak

Príjem zaúčtovaný na účet `Accounts receivable` pre zákazníka, pri ktorom nie je vybraná žiadna faktúra, sa použije na faktúry tohto zákazníka počnúc tou s najskorším dátumom splatnosti. To isté platí pre dodávateľov. Ak to chcete zmeniť, vyberte na riadku faktúru. Pozrite si [Prijímanie platieb](/sales/getting-paid/).

## Cudzia mena sa preceňuje vo výkazoch, nikdy nie zápisom

Zostatky v cudzej mene (bankové účty, zákazníci, dodávatelia, zamestnanci, špeciálne účty) sa pri každom zostavení výkazu prepočítajú posledným výmenným kurzom platným k dátumu výkazu alebo pred ním. Rozdiel ide na účet `Foreign exchange gains (losses)`. Súvaha k ľubovoľnému dátumu je preto už precenená: na konci mesiaca netreba účtovať žiadny zápis o precenení a v ďalšom mesiaci žiadny stornovať.

Výkaz ziskov a strát ukazuje kurzové rozdiely jednou sumou, realizované a nerealizované spolu. Celková suma sa vypočíta rýchlo. Rozdelenie nie, pretože si vyžaduje prejsť každú transakciu v cudzej mene za dané obdobie, a preto sa počíta len vtedy, keď si ho vyžiadate, v samostatnom výkaze. Finančné výkazy vďaka tomu zostávajú rýchle a rozdelenie zostáva rozborom celkovej sumy, nie zápisom vo vašom účtovníctve. Pozrite si [Kurzové zisky a straty](/currencies/gains-and-losses/).

## Zásoby: priebežná evidencia a obstarávacie ceny sa menia, len keď o tom rozhodnete

Zásoby sa evidujú priebežne. Nákupy sa účtujú na stranu Debet účtu `Inventory on hand`. Predaje účtujú náklady na predaj k dátumu faktúry podľa jednotkovej obstarávacej ceny platnej k danému dátumu. Jednotkové obstarávacie ceny sa aktualizujú, keď spustíte funkciu `Inventory Cost Correction`, ktorá z histórie transakcií vypočíta kĺzavý vážený priemer a ešte pred uložením čohokoľvek vám ukáže, čo navrhuje zmeniť.

Je to zámerný krok. Keby sa obstarávacie ceny prepočítavali automaticky, spätne datovaný nákup by nenápadne zmenil náklady na predaj v neskorších mesiacoch, možno aj v obdobiach, za ktoré ste už odovzdali výkazy. Mnohé systémy sa tomu vyhýbajú tak, že po spätne datovanom zápise obstarávacie ceny nikdy neprepočítajú, takže skutočnú chybu nemáte ako napraviť. Manager vám dovolí opravovať spätne, ale len vtedy, keď sa tak rozhodnete, a po tom, čo ste zmeny videli. Keďže jednotkové obstarávacie ceny sú uložené hodnoty, vaše účtovníctvo sa tiež nezmení len preto, že nová verzia Managera počíta obstarávaciu cenu inak.

Čo sa od vás žiada: spúšťajte ju pravidelne a pred zostavením výkazov. Kým to neurobíte, predaje položky bez jednotkovej obstarávacej ceny účtujú nulové náklady. Pozrite si [Oceňovanie zásob](/inventory/costing/).

Množstvá sa sledujú v dvoch rozmeroch, vo vlastníctve a vo fyzickom umiestnení, takže je vidieť tovar, ktorý bol vyfakturovaný, ale nebol dodaný, a rovnako aj tovar, ktorý bol dodaný, ale nebol vyfakturovaný.

Vlastníctvo sa riadi faktúrou, nie pohybom tovaru. Predajná faktúra účtuje predaj a náklady na predaj. Dodací list neúčtuje nič. Tovar, ktorý ste dodali, ale nevyfakturovali, preto zostáva na účte `Inventory on hand` a zatiaľ sa zaň nezaznamená žiadny výnos. Na strane nákupov tovar, ktorý ste prijali, ale ešte vám nebol vyfakturovaný, nie je na účte `Inventory on hand` a nezaznamená sa žiadny záväzok.

Je to zámerné zjednodušenie. O každom zaúčtovaní rozhoduje jeden doklad, takže dodací list alebo príjemku možno zadať, zmeniť alebo vynechať bez toho, aby sa pohol zostatok niektorého účtu, a firma, ktorá ich nikdy nepoužíva, má aj tak správne účtovníctvo.

Čo sa od vás žiada: ak sa má predaj vykázať vtedy, keď tovar odchádza, datujte faktúru týmto dňom. `Qty to invoice` a `Qty awaiting invoice` ukazujú, čo sa pohlo bez faktúry, takže si to môžete skontrolovať pred zostavením výkazov. Pozrite si [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

## Odpisy sa zadávajú, neplánujú sa

Manager nevedie pre jednotlivý majetok odpisový plán a odpisy sám neúčtuje. Odpisy za každé obdobie zadávate vy, takže sa do účtovníctva nedostane nič, čo ste nevideli. Pomocný výkaz vypočíta sumy metódou zmenšujúceho sa zostatku a môže zápis vytvoriť za vás; pri akejkoľvek inej metóde sumu vypočítate a zadáte sami. Pri veľkom počte majetku je to viac práce než plánované odpisovanie. Pozrite si [Dlhodobý majetok a odpisy](/assets/fixed-assets/).

## Počiatočné zostatky nemajú dátum

Počiatočné zostatky sa zadávajú v časti `Settings` → `Starting Balances`. Nachádzajú sa pred každou datovanou transakciou a každý z nich má protizápis na účte `Retained earnings`, takže netreba vyrovnávať žiadny otvárací účtovný zápis a môžete ich zadávať po jednotlivých častiach, v ľubovoľnom poradí. Pohľadávky a záväzky sa prenášajú ako jednotlivé nezaplatené faktúry. Pozrite si [Počiatočné zostatky](/accountants/starting-balances/).

## Spolupráca s klientmi

- Klient s desktopovou verziou vám môže poslať súbor so zálohou. Importujete ho, urobíte svoju prácu a zálohu pošlete späť. Údaje by mal v danom čase zadávať len jeden z vás.
- V serverovej alebo cloudovej verzii vás klient pridá ako používateľa. Pozrite si [Používatelia a povolenia](/admin/users-and-permissions/).
- Hromadné zmeny sa robia tak, že zoznam skopírujete do tabuľkového procesora, upravíte ho a vložíte späť. Pozrite si [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

## Rýchly prehľad

| Chcete | Prejdite na |
|---|---|
| Zobraziť skúšobnú bilanciu | `Reports` → `Trial Balance` |
| Zobraziť hlavnú knihu jedného účtu | Kliknite na jeho zostatok na karte `Summary` alebo prejdite na `Reports` → `General Ledger Transactions` |
| Zaúčtovať opravu | `Journal Entries` |
| Zistiť, čo doklad účtuje | [Čo ktorá transakcia účtuje](/reference/postings/) |
| Uzamknúť obdobie | `Settings` → `Lock Date` |
| Zistiť, kto čo zmenil | `History`, vpravo hore vo vnútri firmy |
