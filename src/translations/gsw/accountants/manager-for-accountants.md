---
title: "Manager für Treuhänder"
description: "Was an Manager anders ist, wenn Sie die doppelte Buchhaltung bereits kennen, und warum es so gebaut ist. Das Hauptbuch, Kontrollkonten, der Jahresabschluss und mehr."
sourceHash: "aa8c8382c328"
---
Wenn Sie schon mit anderen Buchhaltungsprogrammen gearbeitet haben, wird Ihnen das meiste in Manager vertraut vorkommen. Einiges funktioniert anders, und jedes Mal aus einem Grund. Diese Seite erklärt, was das ist und was Sie davon haben, sagt offen, wo das Konzept Ihnen Arbeit überlässt, und verweist auf die Einzelheiten.

## Das Hauptbuch wird abgeleitet, nicht gespeichert

Manager speichert Dokumente: Quittungen, Zahlungen, Rechnungen, Lohnabrechnungen, Journaleinträge. Hauptbuchbuchungen speichert es nicht. Das Hauptbuch wird aus den Dokumenten erzeugt, wann immer eine Zahl gebraucht wird, sodass Hauptbuch und Dokumente nie voneinander abweichen können.

Das haben Sie davon:

- **Ein gespeichertes Dokument ist im Hauptbuch.** Es gibt keinen Verbuchungsschritt, keine Stapel und keinen unverbuchten Zustand, dem Sie nachgehen müssten.
- **Sie korrigieren einen Fehler dort, wo er entstanden ist.** Berichtigen Sie eine alte Rechnung, das Konto hinter einem Inventarartikel, das Kontrollkonto eines Kunden oder den Satz eines Steuerkennzeichens, und jede betroffene Transaktion stimmt an ihrem ursprünglichen Datum. Es gibt keine Stornos und Neuerfassungen, die Sie später erklären müssten.
- **Der Prüfpfad ist ohne Stornobuchungen vollständig.** Der Bildschirm `History` hält jedes Anlegen, Ändern und Löschen mit den Werten vorher und nachher fest.
- **Sie entscheiden, wann eine Periode endgültig ist.** Setzen Sie das [Sperrdatum](/accountants/lock-date/), sobald über eine Periode berichtet wurde, und nichts an oder vor diesem Datum lässt sich mehr ändern.

## Das Jahresende braucht keine Abschlussbuchung

Erfolgskonten werden nie über das Eigenkapital abgeschlossen, weil das nicht nötig ist. Jede Buchung auf einem Erfolgskonto wird im selben Moment in `Retained earnings` in der Bilanz mitgezählt. Eine Bilanz zeigt deshalb an jedem beliebigen Datum den Gewinnvortrag (so heisst dieses Konto in der Fachsprache) einschliesslich des Ergebnisses bis zu diesem Datum, und sie geht immer auf.

Eine Erfolgsrechnung summiert die Ertrags- und Aufwandkonten zwischen zwei beliebigen Daten. Ein neues Jahr beginnt also bei null, weil Sie neue Daten wählen. Es gibt keinen Abschlusslauf, den Sie auslösen müssten, und nichts wieder zu öffnen, wenn eine Vorjahreszahl korrigiert werden muss. Über jeden Zeitraum lässt sich auf dieselbe Weise berichten: ein Geschäftsjahr, ein Kalenderjahr oder die letzten zwölf Monate. Siehe [Jahresabschluss](/accountants/year-end/).

## Nebenbücher sind Kontrollkonten, automatisch

Kunden, Lieferanten, Bankkonten, Angestellte, Inventarartikel, Anlagegüter, Investitionen, Kapitalkonten und Spezialkonten sind Nebenbücher. Jedes fliesst in ein Kontrollkonto, das Manager anlegt, wenn der erste Datensatz hinzugefügt wird: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` und so weiter.

- Sie können nicht auf ein Kontrollkonto buchen, ohne das Unterkonto zu nennen. Eine Zeile auf `Accounts receivable` fragt nach dem Kunden. Fehlt das Unterkonto, geht der Betrag auf `Suspense`.
- Das Nebenbuch stimmt immer mit seinem Kontrollkonto überein, weil beide dieselben Daten sind.
- Sie können zusätzliche Kontrollkonten anlegen und ihnen einzelne Kunden, Bankkonten oder Anlagegüter zuordnen, zum Beispiel um eine Kreditkarte als Verbindlichkeit auszuweisen. Siehe [Kontrollkonten](/accountants/control-accounts/).

## Den Kontenplan gestalten Sie selbst

Der Kontenplan hat fast keine feste Struktur. Die Gliederung der Erfolgsrechnung bauen Sie selbst mit Gruppen, verschachtelten Gruppen und Zwischentotalen auf. Eine mehrstufige Erfolgsrechnung mit Bruttogewinn, Betriebsergebnis und jedem anderen Zwischentotal, das Sie ausweisen, ist damit eine Frage der Anordnung. Es gibt kein Feld «Kontoart»: Die Natur eines Kontos ergibt sich daraus, wo Sie es einordnen, auf der Bilanzseite unter `Assets`, `Liabilities` oder `Equity`, oder auf der Seite der Erfolgsrechnung in einer Ertrags- oder Aufwandgruppe. Die Art eines Kontos und sein Platz in den Finanzberichten können sich deshalb nicht widersprechen.

Aus demselben Grund gibt es keinen Musterkontenplan. Ein neues Unternehmen beginnt mit nur wenigen Konten, und Kontrollkonten erscheinen, sobald Funktionen genutzt werden. Der Kontenplan enthält also, was das Unternehmen braucht, und keine Standardliste, die Sie erst ausdünnen müssten. Der Preis dafür: Die erste Einrichtung erledigen Sie von Hand. Siehe [Kontenplan](/accountants/chart-of-accounts/).

Kennzeichen für Konten sind freiwillig.

## Unvollständige Eingaben werden gespeichert und markiert, nicht abgelehnt

Manager speichert ein unvollständiges Dokument und markiert es, statt das Speichern zu verweigern. Eine Zeile ohne Konto, ein unausgeglichener Journaleintrag oder ein nicht kategorisierter Bankimport bucht den ungeklärten Betrag auf `Suspense`. Es geht nie Arbeit verloren, weil eine Angabe fehlt, die Bücher gehen trotzdem auf, und alles, was Ihre Aufmerksamkeit braucht, steht an einem Ort. `Suspense` erscheint auf dem Reiter `Summary` nur, wenn es einen Saldo hat, in sauber geführten Büchern ist es also nicht zu sehen. Siehe [Das Interimskonto](/accountants/suspense/).

## Periodengerechte Bücher, Kassenbuchführung auf Abruf

Die Bücher werden immer periodengerecht geführt, also nach Rechnungsabgrenzung. Die Kassenbuchführung ist eine Berichtsoption (`Accounting method`) in den Finanzberichten und Steuerberichten. Sie wird laufend berechnet, indem jede Rechnung im Verhältnis zum bezahlten Betrag berücksichtigt wird. Eine einzige Buchhaltung liefert beide Sichten. Siehe [Gewinn ist nicht Geld](/concepts/profit-vs-cash/).

## Zahlungen werden automatisch zugeordnet, wenn Sie nichts anderes angeben

Eine Quittung, die für einen Kunden auf `Accounts receivable` gebucht wird, ohne dass eine Rechnung gewählt ist, wird auf die Rechnungen dieses Kunden angerechnet, beginnend mit dem frühesten Fälligkeitsdatum. Dasselbe gilt für Lieferanten. Wählen Sie in der Zeile eine Rechnung, um das zu übersteuern. Siehe [Zahlungen von Kunden erfassen](/sales/getting-paid/).

## Fremdwährungen werden in den Berichten neu bewertet, nie durch eine Buchung

Fremdwährungssaldi (Bankkonten, Kunden, Lieferanten, Angestellte, Spezialkonten) werden bei jedem Erstellen eines Berichts zum letzten Wechselkurs am oder vor dem Berichtsdatum neu bewertet. Die Differenz geht auf `Foreign exchange gains (losses)`. Eine Bilanz an jedem beliebigen Datum ist deshalb bereits neu bewertet: Es gibt keine Neubewertungsbuchung zum Monatsende zu erfassen und keine, die im Folgemonat zu stornieren wäre.

Die Erfolgsrechnung zeigt eine einzige Zahl für Kursdifferenzen, realisierte und nicht realisierte zusammen. Das Total ist schnell berechnet. Die Aufteilung ist es nicht, denn dafür muss jede Fremdwährungstransaktion der Periode einzeln durchgegangen werden. Sie wird deshalb nur berechnet, wenn Sie sie anfordern, in einem eigenen Bericht. So bleiben die Finanzberichte schnell, und die Aufteilung bleibt eine Analyse des Totals, keine Buchung in Ihren Büchern. Siehe [Währungsgewinne und -verluste](/currencies/gains-and-losses/).

## Inventar: laufende Bestandesführung, und Kosten ändern sich nur, wenn Sie es veranlassen

Das Inventar wird laufend geführt. Einkäufe werden `Inventory on hand` belastet. Verkäufe buchen den Warenaufwand am Rechnungsdatum anhand von datierten Stückkosten. Die Stückkosten werden aktualisiert, wenn Sie `Inventory Cost Correction` auslösen. Diese Funktion berechnet aus dem Transaktionsverlauf einen gleitenden gewichteten Durchschnitt und zeigt Ihnen, was sie ändern will, bevor etwas gespeichert wird.

Das ist ein bewusster Schritt. Würden die Kosten automatisch neu berechnet, würde ein rückdatierter Einkauf den Warenaufwand späterer Monate stillschweigend ändern, möglicherweise in Perioden, über die Sie schon berichtet haben. Viele Systeme vermeiden das, indem sie nach einem rückdatierten Eintrag nie neu bewerten, und dann haben Sie keine Möglichkeit, einen echten Fehler zu berichtigen. Manager lässt Sie rückwirkend korrigieren, aber nur, wenn Sie es wollen und nachdem Sie die Änderungen gesehen haben. Weil Stückkosten gespeicherte Zahlen sind, bewegen sich Ihre Bücher auch nicht allein deshalb, weil eine neue Version von Manager die Kosten anders berechnet.

Was das von Ihnen verlangt: Lösen Sie die Funktion regelmässig aus, und bevor Sie berichten. Bis dahin buchen Verkäufe eines Artikels ohne Stückkosten einen Warenaufwand von null. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

Mengen werden in zwei Dimensionen geführt, Eigentum und physischer Lagerort, damit fakturierte, aber noch nicht gelieferte Ware sichtbar ist, und ebenso gelieferte, aber noch nicht fakturierte Ware.

Das Eigentum folgt der Rechnung, nicht der Warenbewegung. Eine Debitorenrechnung bucht den Verkauf und den Warenaufwand. Ein Lieferschein bucht nichts. Ware, die Sie geliefert, aber noch nicht fakturiert haben, bleibt deshalb auf `Inventory on hand`, und es wird dafür noch kein Ertrag erfasst. Auf der Einkaufsseite ist Ware, die Sie erhalten haben, für die Sie aber noch keine Rechnung bekommen haben, nicht auf `Inventory on hand`, und es wird keine Verbindlichkeit erfasst.

Das ist eine bewusste Vereinfachung. Ein einziges Dokument entscheidet über jede Buchung. So lässt sich ein Lieferschein oder ein Wareneingang erfassen, ändern oder weglassen, ohne dass sich ein Kontosaldo bewegt, und ein Unternehmen, das sie nie verwendet, hat trotzdem eine korrekte Buchhaltung.

Was das von Ihnen verlangt: Wenn ein Verkauf zu erfassen ist, sobald die Ware das Haus verlässt, datieren Sie die Rechnung auf diesen Tag. `Qty to invoice` und `Qty awaiting invoice` zeigen, was sich ohne Rechnung bewegt hat, sodass Sie das prüfen können, bevor Sie berichten. Siehe [Die Mengen, die Manager nachführt](/inventory/quantities/).

## Abschreibungen werden erfasst, nicht geplant

Manager führt keinen Abschreibungsplan pro Anlagegut und bucht Abschreibungen nicht von sich aus. Sie erfassen die Abschreibung jeder Periode selbst, sodass nichts in die Bücher gelangt, was Sie nicht gesehen haben. Ein Arbeitsblatt-Bericht berechnet die Beträge degressiv und kann den Eintrag für Sie anlegen; bei jeder anderen Methode ermitteln Sie den Betrag und erfassen ihn. Bei vielen Anlagegütern ist das mehr Arbeit als ein geplanter Lauf. Siehe [Anlagevermögen und Abschreibung](/assets/fixed-assets/).

## Eröffnungssaldi haben kein Datum

Eröffnungssaldi werden unter `Settings` → `Starting Balances` erfasst. Sie liegen vor jeder datierten Transaktion, und jeder einzelne wird gegen `Retained earnings` ausgeglichen. Einen Eröffnungseintrag, den Sie zum Ausgleich bringen müssten, gibt es deshalb nicht, und Sie können sie Abschnitt für Abschnitt in beliebiger Reihenfolge erfassen. Forderungen und Verbindlichkeiten werden als einzelne unbezahlte Rechnungen übernommen. Siehe [Eröffnungssaldi](/accountants/starting-balances/).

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
