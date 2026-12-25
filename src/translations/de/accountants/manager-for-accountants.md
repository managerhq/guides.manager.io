---
title: "Manager für Buchhalter"
description: "Was an Manager anders ist, wenn Sie die doppelte Buchführung bereits kennen. Das Hauptbuch, Bestandskonten, der Jahresabschluss und die Dinge, die Sie überraschen werden."
sourceHash: "4dc3ee6ed1d7"
---
Wenn Sie schon mit anderen Buchhaltungsprogrammen gearbeitet haben, wird Ihnen das meiste in Manager vertraut vorkommen. Einige Entwurfsentscheidungen weichen aber so deutlich ab, dass Sie sie kennen sollten, bevor Sie anfangen. Diese Seite zählt sie auf und verweist auf die Einzelheiten.

## Das Hauptbuch wird abgeleitet, nicht gespeichert

Manager speichert Belege: Zahlungseingänge, Zahlungsausgänge, Rechnungen, Entgeltabrechnungen, Buchungen. Hauptbuchposten speichert es nicht. Das Hauptbuch wird aus den Belegen erzeugt, sobald eine Zahl gebraucht wird.

Die Folgen:

- **Kein Verbuchungsschritt, keine Stapel, kein unverbuchter Zustand.** Ein gespeicherter Beleg ist im Hauptbuch.
- **Änderungen buchen die Vergangenheit neu.** Wenn Sie eine alte Rechnung, das Konto hinter einem Lagerartikel, das Bestandskonto eines Kunden oder den Prozentsatz eines Steuersatzes ändern, ändert sich das Hauptbuch für jeden betroffenen Geschäftsfall, und zwar zum ursprünglichen Datum.
- **Löschen hinterlässt keine Stornobuchung.** Der Prüfpfad ist der Bildschirm `History`, der jedes Anlegen, Ändern und Löschen mit den Werten davor und danach festhält, nicht eine Kette von Stornierungen.
- **Für die Unveränderlichkeit der Perioden sorgen Sie selbst.** Verwenden Sie das [Abschlussdatum](/accountants/lock-date/), sobald über eine Periode berichtet wurde.

## Es gibt keinen Jahresabschluss durch Abschlussbuchungen

Erfolgskonten werden nie über das Eigenkapital abgeschlossen. Jede Buchung auf einem Erfolgskonto wird im selben Augenblick im Konto `Retained earnings` in der Bilanz mitgezählt. Eine Bilanz zu einem beliebigen Datum zeigt die Gewinnrücklagen deshalb einschließlich des Ergebnisses bis zu diesem Datum, und sie geht immer auf.

Eine Gewinn- und Verlustrechnung summiert einfach die Ertrags- und Aufwandskonten zwischen zwei Daten. Ein neues Jahr beginnt bei null, weil Sie neue Daten wählen. Siehe [Jahresabschluss](/accountants/year-end/).

## Nebenbücher sind automatisch Bestandskonten

Kunden, Lieferanten, Bankkonten, Mitarbeiter, Lagerartikel, Sachanlagen, Investments, Kapitalkonten und Sonderkonten sind Nebenbücher. Jedes mündet in ein Bestandskonto, das Manager anlegt, sobald der erste Datensatz hinzugefügt wird: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` und so weiter.

- Sie können nicht auf ein Bestandskonto buchen, ohne das Unterkonto zu nennen. Eine Position auf `Accounts receivable` fragt nach dem Kunden. Fehlt das Unterkonto, geht der Betrag auf das Konto `Suspense`.
- Das Nebenbuch stimmt immer mit seinem Bestandskonto überein, weil beide dieselben Daten sind.
- Sie können weitere Bestandskonten anlegen und ihnen einzelne Kunden, Bankkonten oder Anlagen zuordnen, zum Beispiel um eine Kreditkarte als Verbindlichkeit auszuweisen. Siehe [Bestandskonten](/accountants/control-accounts/).

## Der Kontenplan ist anfangs fast leer

Es gibt keinen Musterkontenplan und kein Feld für eine „Kontoart“. Die Art eines Kontos ergibt sich daraus, wo Sie es einordnen: auf der Bilanzseite unter `Assets`, `Liabilities` oder `Equity` oder auf der Seite der Gewinn- und Verlustrechnung in einer Ertrags- oder Aufwandsgruppe. Die Gliederung der Gewinn- und Verlustrechnung bauen Sie selbst aus Gruppen und Zwischensummen auf. Siehe [Kontenplan](/accountants/chart-of-accounts/).

Kontonummern sind optional.

## Interimskonto statt Fehlermeldungen

Manager speichert lieber einen unvollständigen Beleg und kennzeichnet ihn, als das Speichern zu verweigern. Eine Position ohne Konto, eine nicht ausgeglichene Buchung oder ein nicht kategorisierter Bankimport bucht den ungeklärten Betrag auf das Konto `Suspense`, das auf der Registerkarte `Summary` nur erscheint, wenn es einen Saldo hat. Siehe [Das Interimskonto](/accountants/suspense/).

## Periodengerechte Bücher, Einnahmen-Überschuss-Rechnung auf Abruf

Die Bücher werden immer periodengerecht geführt (Betriebsvermögensvergleich). Die Einnahmen-Überschuss-Rechnung ist eine Berichtsoption (`Accounting method`) in den Geschäftsberichten und Steuerberichten. Sie wird bei jedem Aufruf neu berechnet, indem jede Rechnung im Verhältnis zum bezahlten Betrag berücksichtigt wird. Ein einziger Satz Bücher liefert beide Sichten. Siehe [Gewinn ist nicht gleich Geld](/concepts/profit-vs-cash/).

## Zahlungen werden automatisch zugeordnet, wenn Sie nichts anderes angeben

Ein Zahlungseingang, der für einen Kunden auf `Accounts receivable` gebucht wird, ohne dass eine Rechnung ausgewählt ist, wird mit den Rechnungen dieses Kunden verrechnet, beginnend mit dem frühesten Fälligkeitsdatum. Dasselbe gilt für Lieferanten. Wählen Sie in der Position eine Rechnung aus, wenn Sie davon abweichen wollen. Siehe [Zahlungen erhalten](/sales/getting-paid/).

## Fremdwährungen werden in Berichten neu bewertet, nie durch eine Buchung

Fremdwährungssalden (Bankkonten, Kunden, Lieferanten, Mitarbeiter, Sonderkonten) werden bei jedem Aufruf eines Berichts mit dem letzten Wechselkurs am oder vor dem Berichtsdatum umgerechnet. Die Differenz geht auf das Konto `Foreign exchange gains (losses)`. Eine Bewertungsbuchung erfassen Sie nie. Realisierte und nicht realisierte Beträge werden in der Gewinn- und Verlustrechnung nicht getrennt; ein eigener Bericht weist den realisierten Teil aus. Siehe [Währungsgewinne und -verluste](/currencies/gains-and-losses/).

## Warenlager: laufende Bestandsführung mit einem Bewertungsschritt, den Sie selbst auslösen

Der Lagerbestand wird laufend fortgeschrieben. Einkäufe werden im Soll des Kontos `Inventory on hand` gebucht. Verkäufe buchen den Wareneinsatz zum Rechnungsdatum mit den Stückkosten, die zu diesem Datum gelten. Diese Stückkosten werden nicht automatisch gepflegt: Sie starten die Funktion `Inventory Cost Correction`, die aus den bisherigen Geschäftsfällen einen gleitenden gewichteten Durchschnitt berechnet und die Stückkosten aktualisiert. Solange Sie das nicht tun, buchen Verkäufe eines Artikels ohne Stückkosten einen Wareneinsatz von null. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

Mengen werden in zwei Dimensionen geführt, nach Eigentum und nach physischem Lagerort, sodass berechnete, aber noch nicht gelieferte Ware sichtbar ist. Siehe [Die Mengen, die Manager führt](/inventory/quantities/).

## Abschreibungen werden erfasst, nicht eingeplant

Es gibt keinen automatischen Abschreibungslauf. Ein Arbeitsblatt-Bericht berechnet die Beträge degressiv und kann die Buchung für Sie anlegen; alles andere erfassen Sie als Betrag. Siehe [Sachanlagen und Abschreibung](/assets/fixed-assets/).

## Anfangsbestände haben kein Datum

Eröffnungssalden werden unter `Settings` → `Starting Balances` erfasst. Sie liegen vor jedem datierten Geschäftsfall, und jeder einzelne wird gegen das Konto `Retained earnings` gebucht. Deshalb gibt es keine Eröffnungsbuchung, die Sie zum Ausgleich bringen müssten. Forderungen und Verbindlichkeiten werden als einzelne unbezahlte Rechnungen übernommen. Siehe [Anfangsbestände](/accountants/starting-balances/).

## Mit Mandanten arbeiten

- Ein Mandant mit der Desktop-Edition kann Ihnen eine Datensicherung schicken. Sie importieren sie, arbeiten darin und schicken eine Datensicherung zurück. Es sollte immer nur einer von Ihnen Daten erfassen.
- In der Server- oder Cloud-Edition fügt der Mandant Sie als Benutzer hinzu. Siehe [Benutzer und Berechtigungen](/admin/users-and-permissions/).
- Massenänderungen nehmen Sie vor, indem Sie eine Liste in eine Tabellenkalkulation kopieren, sie dort bearbeiten und wieder einfügen. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

## Kurzübersicht

| Sie möchten | Gehen Sie zu |
|---|---|
| Die Saldenbilanz ansehen | `Reports` → `Trial Balance` |
| Das Hauptbuch für ein Konto ansehen | Klicken Sie auf seinen Saldo auf `Summary` oder wählen Sie `Reports` → `General Ledger Transactions` |
| Eine Korrektur buchen | `Journal Entries` |
| Sehen, was ein Beleg bucht | [Was jeder Geschäftsfall bucht](/reference/postings/) |
| Eine Periode sperren | `Settings` → `Lock Date` |
| Sehen, wer was geändert hat | `History`, oben rechts innerhalb der Firma |
