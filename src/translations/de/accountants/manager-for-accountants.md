---
title: "Manager für Buchhalter"
description: "Was an Manager anders ist, wenn Sie die doppelte Buchführung bereits kennen, und warum es so gebaut ist. Das Hauptbuch, Bestandskonten, der Jahresabschluss und mehr."
sourceHash: "aa8c8382c328"
---
Wenn Sie schon mit anderen Buchhaltungsprogrammen gearbeitet haben, wird Ihnen das meiste in Manager vertraut vorkommen. Einiges funktioniert anders, und jedes Mal aus einem Grund. Diese Seite erklärt, was das ist und was Sie davon haben, sagt offen, wo der Entwurf Ihnen Arbeit überlässt, und verweist auf die Einzelheiten.

## Das Hauptbuch wird abgeleitet, nicht gespeichert

Manager speichert Belege: Zahlungseingänge, Zahlungsausgänge, Rechnungen, Entgeltabrechnungen, Buchungen. Hauptbuchposten speichert es nicht. Das Hauptbuch wird aus den Belegen erzeugt, sobald eine Zahl gebraucht wird, sodass Hauptbuch und Belege nie voneinander abweichen können.

Das haben Sie davon:

- **Ein gespeicherter Beleg ist im Hauptbuch.** Es gibt keinen Verbuchungsschritt, keine Stapel und keinen unverbuchten Zustand, dem Sie nachgehen müssten.
- **Sie korrigieren einen Fehler dort, wo er entstanden ist.** Berichtigen Sie eine alte Rechnung, das Konto hinter einem Lagerartikel, das Bestandskonto eines Kunden oder den Prozentsatz eines Steuersatzes, und jeder betroffene Geschäftsfall stimmt zu seinem ursprünglichen Datum. Es gibt keine Stornierungen und Neuerfassungen, die Sie später erklären müssten.
- **Der Prüfpfad ist ohne Stornobuchungen vollständig.** Der Bildschirm `History` hält jedes Anlegen, Ändern und Löschen mit den Werten davor und danach fest.
- **Sie entscheiden, wann eine Periode endgültig ist.** Setzen Sie das [Abschlussdatum](/accountants/lock-date/), sobald über eine Periode berichtet wurde, und nichts an oder vor diesem Datum lässt sich mehr ändern.

## Der Jahresabschluss braucht keine Abschlussbuchung

Erfolgskonten werden nie über das Eigenkapital abgeschlossen, weil das nicht nötig ist. Jede Buchung auf einem Erfolgskonto wird im selben Augenblick im Konto `Retained earnings` in der Bilanz mitgezählt. Eine Bilanz zu einem beliebigen Datum zeigt die Gewinnrücklagen deshalb einschließlich des Ergebnisses bis zu diesem Datum, und sie geht immer auf.

Eine Gewinn- und Verlustrechnung summiert die Ertrags- und Aufwandskonten zwischen zwei beliebigen Daten. Ein neues Jahr beginnt also bei null, weil Sie neue Daten wählen. Es gibt keinen Abschlusslauf, den Sie starten müssten, und nichts wieder zu öffnen, wenn eine Vorjahreszahl korrigiert werden muss. Über jeden Zeitraum lässt sich auf dieselbe Weise berichten: ein Geschäftsjahr, ein Kalenderjahr oder die letzten zwölf Monate. Siehe [Jahresabschluss](/accountants/year-end/).

## Nebenbücher sind automatisch Bestandskonten

Kunden, Lieferanten, Bankkonten, Mitarbeiter, Lagerartikel, Sachanlagen, Investments, Kapitalkonten und Sonderkonten sind Nebenbücher. Jedes mündet in ein Bestandskonto, das Manager anlegt, sobald der erste Datensatz hinzugefügt wird: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` und so weiter.

- Sie können nicht auf ein Bestandskonto buchen, ohne das Unterkonto zu nennen. Eine Position auf `Accounts receivable` fragt nach dem Kunden. Fehlt das Unterkonto, geht der Betrag auf das Konto `Suspense`.
- Das Nebenbuch stimmt immer mit seinem Bestandskonto überein, weil beide dieselben Daten sind.
- Sie können weitere Bestandskonten anlegen und ihnen einzelne Kunden, Bankkonten oder Anlagen zuordnen, zum Beispiel um eine Kreditkarte als Verbindlichkeit auszuweisen. Siehe [Bestandskonten](/accountants/control-accounts/).

## Den Kontenplan gestalten Sie selbst

Der Kontenplan hat fast keine feste Struktur. Die Gliederung der Gewinn- und Verlustrechnung bauen Sie selbst aus Gruppen, verschachtelten Gruppen und Zwischensummen auf. Eine mehrstufige Gewinn- und Verlustrechnung mit Rohertrag, Betriebsergebnis und jeder anderen Zwischensumme, die Sie ausweisen, ist damit eine Frage der Anordnung. Es gibt kein Feld für eine „Kontoart“: Die Art eines Kontos ergibt sich daraus, wo Sie es einordnen, auf der Bilanzseite unter `Assets`, `Liabilities` oder `Equity` oder auf der Seite der Gewinn- und Verlustrechnung in einer Ertrags- oder Aufwandsgruppe. Die Art eines Kontos und sein Platz in den Geschäftsberichten können sich deshalb nicht widersprechen.

Aus demselben Grund gibt es keinen Musterkontenplan. Eine neue Firma beginnt mit nur wenigen Konten, und Bestandskonten erscheinen, sobald Funktionen genutzt werden. Der Kontenplan enthält also, was die Firma braucht, und keine Standardliste, die Sie erst ausdünnen müssten. Der Preis dafür: Die erste Einrichtung erledigen Sie von Hand. Siehe [Kontenplan](/accountants/chart-of-accounts/).

Kontonummern sind optional.

## Unvollständige Eingaben werden gespeichert und gekennzeichnet, nicht abgelehnt

Manager speichert einen unvollständigen Beleg und kennzeichnet ihn, statt das Speichern zu verweigern. Eine Position ohne Konto, eine nicht ausgeglichene Buchung oder ein nicht kategorisierter Bankimport bucht den ungeklärten Betrag auf das Konto `Suspense`. Es geht nie Arbeit verloren, weil eine Angabe fehlt, die Bücher gehen trotzdem auf, und alles, was Ihre Aufmerksamkeit braucht, steht an einer Stelle. Das Konto `Suspense` erscheint auf der Registerkarte `Summary` nur, wenn es einen Saldo hat, in sauber geführten Büchern ist es also nicht zu sehen. Siehe [Das Interimskonto](/accountants/suspense/).

## Periodengerechte Bücher, Einnahmen-Überschuss-Rechnung auf Abruf

Die Bücher werden immer periodengerecht geführt (Betriebsvermögensvergleich). Die Einnahmen-Überschuss-Rechnung ist eine Berichtsoption (`Accounting method`) in den Geschäftsberichten und Steuerberichten. Sie wird bei jedem Aufruf neu berechnet, indem jede Rechnung im Verhältnis zum bezahlten Betrag berücksichtigt wird. Ein einziger Satz Bücher liefert beide Sichten. Siehe [Gewinn ist nicht gleich Geld](/concepts/profit-vs-cash/).

## Zahlungen werden automatisch zugeordnet, wenn Sie nichts anderes angeben

Ein Zahlungseingang, der für einen Kunden auf `Accounts receivable` gebucht wird, ohne dass eine Rechnung ausgewählt ist, wird mit den Rechnungen dieses Kunden verrechnet, beginnend mit dem frühesten Fälligkeitsdatum. Dasselbe gilt für Lieferanten. Wählen Sie in der Position eine Rechnung aus, wenn Sie davon abweichen wollen. Siehe [Zahlungen erhalten](/sales/getting-paid/).

## Fremdwährungen werden in Berichten neu bewertet, nie durch eine Buchung

Fremdwährungssalden (Bankkonten, Kunden, Lieferanten, Mitarbeiter, Sonderkonten) werden bei jedem Aufruf eines Berichts mit dem letzten Wechselkurs am oder vor dem Berichtsdatum umgerechnet. Die Differenz geht auf das Konto `Foreign exchange gains (losses)`. Eine Bilanz zu einem beliebigen Datum ist deshalb bereits neu bewertet: Es gibt keine Bewertungsbuchung zum Monatsende zu erfassen und keine, die im Folgemonat zu stornieren wäre.

Die Gewinn- und Verlustrechnung zeigt eine einzige Zahl für Kursdifferenzen, realisierte und nicht realisierte zusammen. Die Summe ist schnell berechnet. Die Aufteilung ist es nicht, denn dafür muss jeder Geschäftsfall in Fremdwährung in der Periode einzeln durchgegangen werden. Sie wird deshalb nur berechnet, wenn Sie sie anfordern, in einem eigenen Bericht. So bleiben die Geschäftsberichte schnell, und die Aufteilung bleibt eine Analyse der Summe, keine Buchung in Ihren Büchern. Siehe [Währungsgewinne und -verluste](/currencies/gains-and-losses/).

## Warenlager: laufende Bestandsführung, und Kosten ändern sich nur, wenn Sie es veranlassen

Der Lagerbestand wird laufend fortgeschrieben. Einkäufe werden im Soll des Kontos `Inventory on hand` gebucht. Verkäufe buchen den Wareneinsatz zum Rechnungsdatum mit den Stückkosten, die zu diesem Datum gelten. Die Stückkosten werden aktualisiert, wenn Sie die Funktion `Inventory Cost Correction` starten. Sie berechnet aus den bisherigen Geschäftsfällen einen gleitenden gewichteten Durchschnitt und zeigt Ihnen, was sie ändern will, bevor etwas gespeichert wird.

Das ist ein bewusster Schritt. Würden die Kosten automatisch neu berechnet, würde ein rückdatierter Einkauf den Wareneinsatz späterer Monate stillschweigend ändern, möglicherweise in Perioden, über die Sie schon berichtet haben. Viele Systeme vermeiden das, indem sie nach einer rückdatierten Erfassung nie neu bewerten, und dann haben Sie keine Möglichkeit, einen echten Fehler zu berichtigen. Manager lässt Sie rückwirkend korrigieren, aber nur, wenn Sie es wollen und nachdem Sie die Änderungen gesehen haben. Weil Stückkosten gespeicherte Zahlen sind, bewegen sich Ihre Bücher auch nicht allein deshalb, weil eine neue Version von Manager die Kosten anders berechnet.

Was das von Ihnen verlangt: Starten Sie die Funktion regelmäßig, und bevor Sie berichten. Solange Sie das nicht tun, buchen Verkäufe eines Artikels ohne Stückkosten einen Wareneinsatz von null. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

Mengen werden in zwei Dimensionen geführt, nach Eigentum und nach physischem Lagerort, sodass berechnete, aber noch nicht gelieferte Ware sichtbar ist, und ebenso gelieferte, aber noch nicht berechnete Ware.

Das Eigentum folgt der Rechnung, nicht der Warenbewegung. Eine Ausgangsrechnung bucht den Verkauf und den Wareneinsatz. Ein Lieferschein bucht nichts. Ware, die Sie geliefert, aber noch nicht berechnet haben, bleibt deshalb im Konto `Inventory on hand`, und es wird dafür noch kein Ertrag erfasst. Auf der Einkaufsseite ist Ware, die Sie erhalten haben, die Ihnen aber noch nicht berechnet wurde, nicht im Konto `Inventory on hand` enthalten, und es wird keine Verbindlichkeit erfasst.

Das ist eine bewusste Vereinfachung. Ein einziger Beleg entscheidet über jede Buchung. Ein Lieferschein oder Wareneingang kann also erfasst, geändert oder weggelassen werden, ohne dass sich ein Kontosaldo bewegt, und ein Unternehmen, das diese Belege nie verwendet, hat trotzdem richtige Bücher.

Was das von Ihnen verlangt: Wenn ein Verkauf zu erfassen ist, sobald die Ware das Haus verlässt, datieren Sie die Rechnung auf diesen Tag. `Qty to invoice` und `Qty awaiting invoice` zeigen, was sich ohne Rechnung bewegt hat, sodass Sie das prüfen können, bevor Sie berichten. Siehe [Die Mengen, die Manager führt](/inventory/quantities/).

## Abschreibungen werden erfasst, nicht eingeplant

Manager führt keinen Abschreibungsplan je Anlage und bucht Abschreibungen nicht von sich aus. Sie erfassen die Abschreibung jeder Periode selbst, sodass nichts in die Bücher gelangt, was Sie nicht gesehen haben. Ein Arbeitsblatt-Bericht berechnet die Beträge degressiv und kann die Buchung für Sie anlegen; bei jeder anderen Methode ermitteln Sie den Betrag und erfassen ihn. Bei vielen Anlagen ist das mehr Arbeit als ein geplanter Lauf. Siehe [Sachanlagen und Abschreibung](/assets/fixed-assets/).

## Anfangsbestände haben kein Datum

Eröffnungssalden werden unter `Settings` → `Starting Balances` erfasst. Sie liegen vor jedem datierten Geschäftsfall, und jeder einzelne wird gegen das Konto `Retained earnings` gebucht. Deshalb gibt es keine Eröffnungsbuchung, die Sie zum Ausgleich bringen müssten, und Sie können sie Abschnitt für Abschnitt in beliebiger Reihenfolge erfassen. Forderungen und Verbindlichkeiten werden als einzelne unbezahlte Rechnungen übernommen. Siehe [Anfangsbestände](/accountants/starting-balances/).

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
