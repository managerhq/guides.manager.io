---
title: "Kontoauszüge importieren"
description: "Laden Sie eine Kontoauszugsdatei von Ihrer Bank herunter, importieren Sie sie und machen Sie aus den Zeilen kategorisierte Zahlungseingänge und Zahlungsausgänge."
sourceHash: "620e975c6a2b"
---
Statt jeden Zahlungseingang und Zahlungsausgang einzutippen, können Sie eine Datei von Ihrer Bank herunterladen und Manager die Transaktionen anlegen lassen. Anschließend sagen Sie Manager, wofür jede einzelne war.

## 1. Eine Datei von Ihrer Bank herunterladen

Suchen Sie in Ihrem Onlinebanking nach „Export“ oder „Umsätze herunterladen“. Wählen Sie eines dieser Formate, wenn es angeboten wird:

| Format | Dateiendung | Hinweise |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Zuverlässig |
| QIF | `.qif` | Zuverlässig |
| MT940 | `.sta`, `.swi`, `.940` | Zuverlässig |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Zuverlässig |
| IIF | `.iif` | Zuverlässig |
| CSV | `.csv` | Funktioniert, wenn die Datei eine Kopfzeile hat. Siehe unten |

Kontoauszüge im PDF-Format können nicht importiert werden.

### Wenn Sie CSV verwenden

Eine CSV-Datei ist eine einfache Tabelle, und jede Bank baut ihre anders auf. Manager braucht:

- Eine erste Zeile mit Spaltenüberschriften.
- Eine Datumsspalte, zum Beispiel mit der Überschrift ``Date`` oder ``Transaction Date``.
- Eine Betragsspalte, zum Beispiel mit der Überschrift ``Amount``. Oder zwei Spalten, ``Debit`` und ``Credit``.
- Wahlweise ``Description``, ``Payee`` und ``Reference``.

Hat die Datei Ihrer Bank andere Überschriften, öffnen Sie sie in einer Tabellenkalkulation, benennen Sie die Überschriften um und speichern Sie sie wieder als CSV.

Eine CSV-Datei sagt nicht, ob 03/04 der 3. April oder der 4. März ist. Manager leitet es aus allen Datumsangaben in der Datei ab. Eine Datei, die nur die ersten zwölf Tage eines Monats umfasst, bietet dafür keinen Anhaltspunkt. Prüfen Sie deshalb nach dem Import einer solchen Datei die Datumsangaben. Verwenden Sie CSV nur, wenn Ihre Bank keines der anderen Formate anbietet.

## 2. Importieren

1. Öffnen Sie `Bank and Cash Accounts`.
2. Klicken Sie auf `Import bank statement`.
3. Wählen Sie das Bankkonto und die Datei. Klicken Sie auf `Next`.
4. Manager zeigt eine Zusammenfassung: den Saldo vorher und nachher, wie viele Transaktionen importiert werden und wie viele es als bereits importiert erkannt hat.
5. Klicken Sie auf `Import`.

Sie können auch von einem Konto aus beginnen: Klicken Sie auf dessen Wert unter `Cleared balance` und dann auf `Import bank statement`. Das Konto ist dann bereits ausgewählt.

Eingehendes Geld wird zu einem Zahlungseingang. Ausgehendes Geld wird zu einem Zahlungsausgang. Beide werden ohne Konto angelegt, sind also **nicht kategorisiert**.

Jede Transaktion übernimmt Datum, Beschreibung und Referenz aus dem Kontoauszug und ist an ihrem eigenen Datum bestätigt. Wer gezahlt hat oder wer bezahlt wurde, bleibt leer, denn ein Kontoauszug sagt nicht, ob ein Name ein Kunde, ein Lieferant oder keines von beiden ist. Legen Sie `Paid by` oder `Payee` mit einer Bankregel fest oder indem Sie die Transaktion bearbeiten.

### Überlappende Kontoauszüge sind unbedenklich

Hat eine Zeile in der Datei dasselbe Datum und denselben Betrag wie eine bestätigte Transaktion, die es in diesem Bankkonto bereits gibt, behandelt Manager sie als bereits importiert und überspringt sie. Sie können also jede Woche „die letzten 30 Tage“ herunterladen, ohne Duplikate zu erzeugen.

Dieselbe Prüfung kann in seltenen Fällen eine Zeile überspringen, die kein Duplikat ist. Wurden am selben Tag zwei verschiedene Transaktionen mit demselben Betrag bestätigt und hatten Sie eine davon bereits von Hand eingegeben, kann Manager nicht erkennen, zu welcher der beiden die Zeilen der Datei gehören. Prüfen Sie die Anzahl der als bereits importiert erkannten Transaktionen, bevor Sie auf `Import` klicken, und vergleichen Sie danach den Wert unter `Cleared balance` mit dem Kontoauszug.

### Abschlussdatum

Zeilen, deren Datum am oder vor dem [Abschlussdatum](/accountants/lock-date/) liegt, werden übersprungen.

## 3. Kategorisieren

Nach einem Import zeigt der Reiter `Bank and Cash Accounts` Zahlen unter `Uncategorized Receipts` und `Uncategorized Payments`. Bis Sie sich darum kümmern, stehen die Beträge auf dem Konto `Suspense`.

Klicken Sie auf eine Zahl. Manager listet die nicht kategorisierten Transaktionen dieses Kontos auf.

Für jede Zeile gibt es drei Möglichkeiten:

| Situation | Was zu tun ist |
|---|---|
| Eine Bankregel passt | Manager zeigt das Konto, das die Regel vorschlägt. Haken Sie die Zeile an |
| Keine Regel passt, und diese Art von Transaktion wird wiederkommen | Legen Sie aus der Zeile heraus eine Regel an. Die Beschreibung der Zeile wird für Sie eingetragen. Siehe [Bankregeln](/banking/bank-rules/) |
| Ein Einzelfall | Öffnen Sie die Transaktion mit `Edit` und wählen Sie das Konto |

Wenn Sie die Zeilen angehakt haben, deren Vorschläge stimmen, klicken Sie auf `Batch Update`. Manager weist allen auf einmal die vorgeschlagenen Konten zu.

Wiederholen Sie das für die Zahlungsausgänge.

## 4. Besondere Zeilen bearbeiten

Manche Zeilen sind keine einfachen Erträge oder Aufwendungen.

| Zeile auf dem Kontoauszug | So kategorisieren Sie sie |
|---|---|
| Ein Kunde bezahlt eine Rechnung | `Accounts receivable` → der Kunde. Lassen Sie die Rechnung auf automatisch stehen oder wählen Sie sie aus |
| Sie bezahlen die Rechnung eines Lieferanten | `Accounts payable` → der Lieferant |
| Eine Umbuchung auf ein anderes oder von einem anderen Ihrer Konten | `Inter Account Transfers`. Siehe [Umbuchungen zwischen Konten](/banking/transfers/) |
| Gezahlte Löhne | `Employee clearing account` → der Mitarbeiter |
| Entnahmen oder Einlagen des Inhabers | `Capital Accounts` → der Inhaber |
| Eine Einzahlung, die mehrere Rechnungen abdeckt | Bearbeiten Sie den Zahlungseingang und fügen Sie je Rechnung eine Position hinzu |

::: warning Erfassen Sie nichts doppelt
Wenn Sie für die Zahlung eines Kunden bereits von Hand einen Zahlungseingang eingegeben haben und dieselbe Zahlung dann mit einem anderen Datum in einem Import ankommt, haben Sie sie doppelt. Geben Sie die Zahlungen eines Kontos entweder von Hand ein oder verlassen Sie sich auf den Import. Wenn Sie beides tun, achten Sie darauf, dass Bestätigungsdatum und Betrag der von Hand eingegebenen Transaktion mit dem Kontoauszug übereinstimmen, damit Manager die Zeile als bereits importiert erkennt.
:::

::: tip Der Import erspart das Tippen, nicht das Prüfen
Lesen Sie durch, was importiert und wie es kategorisiert wurde. Eine Regel kann auf eine Transaktion passen, an die Sie beim Anlegen der Regel nicht gedacht haben.
:::

## 5. Den Saldo prüfen

Vergleichen Sie nach dem Kategorisieren den Wert unter `Cleared balance` für das Konto mit dem Schlusssaldo auf Ihrem Kontoauszug. Beide sollten gleich sein. Halten Sie das anschließend förmlich mit einer [Bankabstimmung](/banking/reconciliation/) fest.

## Einen Import rückgängig machen

Wenn Sie die falsche Datei oder in das falsche Konto importiert haben, öffnen Sie oben rechts im Unternehmen `History` und machen Sie den Import von dort aus rückgängig. Oder entfernen Sie die dabei angelegten Transaktionen mit `Batch Delete` in den Reitern `Receipts` und `Payments`.
