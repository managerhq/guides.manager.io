---
title: "Manager für Treuhänder"
description: "Was an Manager anders ist, wenn Sie die doppelte Buchhaltung bereits kennen. Das Hauptbuch, Kontrollkonten, der Jahresabschluss und die Dinge, die Sie überraschen werden."
sourceHash: "4dc3ee6ed1d7"
---
Wenn Sie schon mit anderen Buchhaltungsprogrammen gearbeitet haben, wird Ihnen das meiste in Manager vertraut vorkommen. Einige Grundsatzentscheide sind aber so anders, dass es sich lohnt, sie zu kennen, bevor Sie anfangen. Diese Seite zählt sie auf und verweist auf die Einzelheiten.

## Das Hauptbuch wird abgeleitet, nicht gespeichert

Manager speichert Dokumente: Quittungen, Zahlungen, Rechnungen, Lohnabrechnungen, Journaleinträge. Hauptbuchbuchungen speichert es nicht. Das Hauptbuch wird aus den Dokumenten erzeugt, wann immer eine Zahl gebraucht wird.

Die Folgen:

- **Kein Verbuchungsschritt, keine Stapel, kein unverbuchter Zustand.** Ein gespeichertes Dokument ist im Hauptbuch.
- **Änderungen buchen die Vergangenheit neu.** Wenn Sie eine alte Rechnung, das Konto hinter einem Inventarartikel, das Kontrollkonto eines Kunden oder den Satz eines Steuerkennzeichens ändern, ändert sich das Hauptbuch für jede betroffene Transaktion, und zwar an den ursprünglichen Daten.
- **Löschen hinterlässt keine Stornobuchung.** Der Prüfpfad ist der Bildschirm `History`, der jedes Anlegen, Ändern und Löschen mit den Werten vorher und nachher festhält, nicht eine Kette von Stornos.
- **Für die Unveränderlichkeit der Perioden sorgen Sie.** Verwenden Sie das [Sperrdatum](/accountants/lock-date/), sobald über eine Periode berichtet wurde.

## Es gibt keine Abschlussbuchungen zum Jahresende

Erfolgskonten werden nie über das Eigenkapital abgeschlossen. Jede Buchung auf einem Erfolgskonto wird im selben Moment in `Retained earnings` in der Bilanz mitgezählt. Eine Bilanz zeigt deshalb an jedem beliebigen Datum den Gewinnvortrag (so heisst dieses Konto in der Fachsprache) einschliesslich des Ergebnisses bis zu diesem Datum, und sie geht immer auf.

Eine Erfolgsrechnung summiert einfach die Ertrags- und Aufwandkonten zwischen zwei Daten. Ein neues Jahr beginnt bei null, weil Sie neue Daten wählen. Siehe [Jahresabschluss](/accountants/year-end/).

## Nebenbücher sind Kontrollkonten, automatisch

Kunden, Lieferanten, Bankkonten, Angestellte, Inventarartikel, Anlagegüter, Investitionen, Kapitalkonten und Spezialkonten sind Nebenbücher. Jedes fliesst in ein Kontrollkonto, das Manager anlegt, wenn der erste Datensatz hinzugefügt wird: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` und so weiter.

- Sie können nicht auf ein Kontrollkonto buchen, ohne das Unterkonto zu nennen. Eine Zeile auf `Accounts receivable` fragt nach dem Kunden. Fehlt das Unterkonto, geht der Betrag auf `Suspense`.
- Das Nebenbuch stimmt immer mit seinem Kontrollkonto überein, weil beide dieselben Daten sind.
- Sie können zusätzliche Kontrollkonten anlegen und ihnen einzelne Kunden, Bankkonten oder Anlagegüter zuordnen, zum Beispiel um eine Kreditkarte als Verbindlichkeit auszuweisen. Siehe [Kontrollkonten](/accountants/control-accounts/).

## Der Kontenplan ist am Anfang fast leer

Es gibt keinen Musterkontenplan und kein Feld «Kontoart». Die Natur eines Kontos ergibt sich daraus, wo Sie es einordnen: auf der Bilanzseite unter `Assets`, `Liabilities` oder `Equity`, oder auf der Seite der Erfolgsrechnung in einer Ertrags- oder Aufwandgruppe. Die Gliederung der Erfolgsrechnung bauen Sie selbst mit Gruppen und Zwischentotalen auf. Siehe [Kontenplan](/accountants/chart-of-accounts/).

Kennzeichen für Konten sind freiwillig.

## Interimskonto statt Fehlermeldungen

Manager speichert ein unvollständiges Dokument lieber und markiert es, als das Speichern zu verweigern. Eine Zeile ohne Konto, ein unausgeglichener Journaleintrag oder ein nicht kategorisierter Bankimport bucht den ungeklärten Betrag auf `Suspense`. Dieses Konto erscheint auf dem Reiter `Summary` nur, wenn es einen Saldo hat. Siehe [Das Interimskonto](/accountants/suspense/).

## Periodengerechte Bücher, Kassenbuchführung auf Abruf

Die Bücher werden immer periodengerecht geführt, also nach Rechnungsabgrenzung. Die Kassenbuchführung ist eine Berichtsoption (`Accounting method`) in den Finanzberichten und Steuerberichten. Sie wird laufend berechnet, indem jede Rechnung im Verhältnis zum bezahlten Betrag berücksichtigt wird. Eine einzige Buchhaltung liefert beide Sichten. Siehe [Gewinn ist nicht Geld](/concepts/profit-vs-cash/).

## Zahlungen werden automatisch zugeordnet, wenn Sie nichts anderes angeben

Eine Quittung, die für einen Kunden auf `Accounts receivable` gebucht wird, ohne dass eine Rechnung gewählt ist, wird auf die Rechnungen dieses Kunden angerechnet, beginnend mit dem frühesten Fälligkeitsdatum. Dasselbe gilt für Lieferanten. Wählen Sie in der Zeile eine Rechnung, um das zu übersteuern. Siehe [Zahlungen von Kunden erfassen](/sales/getting-paid/).

## Fremdwährungen werden in den Berichten neu bewertet, nie durch eine Buchung

Fremdwährungssaldi (Bankkonten, Kunden, Lieferanten, Angestellte, Spezialkonten) werden bei jedem Erstellen eines Berichts zum letzten Wechselkurs am oder vor dem Berichtsdatum neu bewertet. Die Differenz geht auf `Foreign exchange gains (losses)`. Eine Neubewertung buchen Sie nie selbst. Realisierte und nicht realisierte Beträge werden in der Erfolgsrechnung nicht getrennt; ein eigener Bericht zeigt den realisierten Teil. Siehe [Währungsgewinne und -verluste](/currencies/gains-and-losses/).

## Inventar: laufende Bestandesführung, mit einem Bewertungsschritt, den Sie auslösen

Das Inventar wird laufend geführt. Einkäufe werden `Inventory on hand` belastet. Verkäufe buchen den Warenaufwand am Rechnungsdatum anhand von datierten Stückkosten. Diese Stückkosten werden nicht automatisch nachgeführt: Sie lösen `Inventory Cost Correction` aus. Diese Funktion berechnet aus dem Transaktionsverlauf einen gleitenden gewichteten Durchschnitt und aktualisiert die Stückkosten. Bis dahin buchen Verkäufe eines Artikels ohne Stückkosten einen Warenaufwand von null. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

Mengen werden in zwei Dimensionen geführt, Eigentum und physischer Lagerort, damit fakturierte, aber noch nicht gelieferte Ware sichtbar ist. Siehe [Die Mengen, die Manager nachführt](/inventory/quantities/).

## Abschreibungen werden erfasst, nicht geplant

Es gibt keinen automatischen Abschreibungslauf. Ein Arbeitsblatt-Bericht berechnet die Beträge degressiv und kann den Eintrag für Sie anlegen; alles andere erfassen Sie als Betrag. Siehe [Anlagevermögen und Abschreibung](/assets/fixed-assets/).

## Eröffnungssaldi haben kein Datum

Eröffnungssaldi werden unter `Settings` → `Starting Balances` erfasst. Sie liegen vor jeder datierten Transaktion, und jeder einzelne wird gegen `Retained earnings` ausgeglichen. Einen Eröffnungseintrag, den Sie zum Ausgleich bringen müssten, gibt es deshalb nicht. Forderungen und Verbindlichkeiten werden als einzelne unbezahlte Rechnungen übernommen. Siehe [Eröffnungssaldi](/accountants/starting-balances/).

## Zusammenarbeit mit Mandanten

- Ein Mandant mit der Desktop-Edition kann Ihnen eine Backup-Datei schicken. Sie importieren sie, arbeiten damit und schicken ein Backup zurück. Es sollte immer nur eine der beiden Seiten Daten erfassen.
- In der Server- oder der Cloud-Edition fügt der Mandant Sie als Benutzer hinzu. Siehe [Benutzer und Berechtigungen](/admin/users-and-permissions/).
- Massenänderungen erledigen Sie, indem Sie eine Liste in eine Tabellenkalkulation kopieren, sie dort bearbeiten und wieder einfügen. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

## Kurzübersicht

| Sie möchten | Gehen Sie zu |
|---|---|
| Die Probebilanz sehen | `Reports` → `Trial Balance` |
| Das Hauptbuch für ein einzelnes Konto sehen | Klicken Sie auf `Summary` auf seinen Saldo, oder `Reports` → `General Ledger Transactions` |
| Eine Korrekturbuchung erfassen | `Journal Entries` |
| Sehen, was ein Dokument bucht | [Was jede Transaktion bucht](/reference/postings/) |
| Eine Periode sperren | `Settings` → `Lock Date` (das Sperrdatum) |
| Sehen, wer was geändert hat | `History`, oben rechts innerhalb des Unternehmens |
