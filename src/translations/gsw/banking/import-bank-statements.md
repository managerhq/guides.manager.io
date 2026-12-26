---
title: "Bankauszüge importieren"
description: "Laden Sie bei Ihrer Bank eine Auszugsdatei herunter, importieren Sie sie und machen Sie aus den Zeilen kategorisierte Quittungen und Zahlungen."
sourceHash: "620e975c6a2b"
---
Statt jede Quittung und jede Zahlung abzutippen, können Sie bei Ihrer Bank eine Datei herunterladen und Manager die Transaktionen anlegen lassen. Danach sagen Sie Manager, wofür jede einzelne war.

## 1. Eine Datei bei Ihrer Bank herunterladen

Suchen Sie in Ihrem E-Banking nach «Export» oder «Transaktionen herunterladen». Wählen Sie eines dieser Formate, wenn es angeboten wird:

| Format | Dateiendung | Hinweise |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Zuverlässig |
| QIF | `.qif` | Zuverlässig |
| MT940 | `.sta`, `.swi`, `.940` | Zuverlässig |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Zuverlässig |
| IIF | `.iif` | Zuverlässig |
| CSV | `.csv` | Funktioniert, wenn die Datei eine Kopfzeile hat. Siehe unten |

Bankauszüge im PDF-Format können nicht importiert werden.

### Wenn Sie CSV verwenden

Eine CSV-Datei ist eine einfache Tabelle, und jede Bank baut ihre anders auf. Manager braucht:

- Eine erste Zeile mit Spaltenüberschriften.
- Eine Datumsspalte, zum Beispiel mit der Überschrift ``Date`` oder ``Transaction Date``.
- Eine Betragsspalte, zum Beispiel mit der Überschrift ``Amount``. Oder zwei Spalten, ``Debit`` und ``Credit``.
- Auf Wunsch ``Description``, ``Payee`` und ``Reference``.

Wenn die Datei Ihrer Bank andere Überschriften hat, öffnen Sie sie in einer Tabellenkalkulation, benennen Sie die Überschriften um und speichern Sie sie wieder als CSV.

Eine CSV-Datei sagt nicht, ob 03/04 der 3. April oder der 4. März ist. Manager leitet es aus allen Daten in der Datei ab. Eine Datei, die nur die ersten zwölf Tage eines Monats abdeckt, liefert dafür keinen Anhaltspunkt. Prüfen Sie nach dem Import einer solchen Datei also die Daten. Verwenden Sie CSV nur, wenn Ihre Bank keines der anderen Formate anbietet.

## 2. Importieren

1. Öffnen Sie `Bank and Cash Accounts`.
2. Klicken Sie auf `Import bank statement`.
3. Wählen Sie das Bankkonto und die Datei. Klicken Sie auf `Next`.
4. Manager zeigt eine Übersicht: den Saldo vorher und nachher, wie viele Transaktionen importiert werden und wie viele es als bereits importiert erkannt hat.
5. Klicken Sie auf `Import`.

Sie können auch aus einem Konto heraus beginnen: Klicken Sie auf dessen `Cleared balance` und dann auf `Import bank statement`. Das Konto ist dann bereits ausgewählt.

Eingehendes Geld wird zu einer Quittung. Ausgehendes Geld wird zu einer Zahlung. Jede Transaktion wird ohne Konto angelegt, ist also **nicht kategorisiert**.

Jede Transaktion übernimmt Datum, Beschreibung und Referenz aus dem Bankauszug und gilt an ihrem eigenen Datum als von der Bank verbucht. Wer bezahlt hat oder wer bezahlt wurde, bleibt leer, denn ein Bankauszug sagt nicht, ob ein Name ein Kunde, ein Lieferant oder keines von beiden ist. Füllen Sie `Paid by` oder `Payee` mit einer Bankregel aus oder indem Sie die Transaktion bearbeiten.

### Überlappende Auszüge sind unbedenklich

Hat eine Zeile in der Datei dasselbe Datum und denselben Betrag wie eine von der Bank verbuchte Transaktion, die auf diesem Bankkonto schon vorhanden ist, betrachtet Manager sie als bereits importiert und überspringt sie. Sie können also jede Woche «die letzten 30 Tage» herunterladen, ohne Duplikate zu erzeugen.

Dieselbe Prüfung kann in seltenen Fällen eine Zeile überspringen, die kein Duplikat ist. Wenn zwei verschiedene Transaktionen mit demselben Betrag am selben Tag von der Bank verbucht wurden und Sie eine davon bereits von Hand erfasst hatten, kann Manager nicht erkennen, welche der beiden die Zeilen der Datei meinen. Prüfen Sie die Anzahl der als bereits importiert erkannten Transaktionen, bevor Sie auf `Import` klicken, und vergleichen Sie danach `Cleared balance` mit dem Bankauszug.

### Sperrdatum

Zeilen, deren Datum am oder vor dem [Sperrdatum](/accountants/lock-date/) liegt, werden übersprungen.

## 3. Kategorisieren

Nach einem Import zeigt der Reiter `Bank and Cash Accounts` unter `Uncategorized Receipts` und `Uncategorized Payments` jeweils eine Anzahl. Bis Sie diese Transaktionen bearbeitet haben, stehen ihre Beträge auf dem Konto `Suspense`.

Klicken Sie auf eine Anzahl. Manager listet die nicht kategorisierten Transaktionen dieses Kontos auf.

Für jede Zeile gibt es drei Möglichkeiten:

| Situation | Was Sie tun |
|---|---|
| Eine Bankregel passt | Manager zeigt das Konto, das die Regel vorschlägt. Markieren Sie die Zeile |
| Keine Regel passt, und diese Art von Transaktion wird wiederkommen | Erstellen Sie aus der Zeile eine Regel. Sie ist bereits mit der Beschreibung der Zeile ausgefüllt. Siehe [Bankregeln](/banking/bank-rules/) |
| Ein Einzelfall | Öffnen Sie die Transaktion mit `Edit` und wählen Sie das Konto |

Wenn Sie die Zeilen markiert haben, deren Vorschläge stimmen, klicken Sie auf `Batch Update`. Manager weist allen auf einmal die vorgeschlagenen Konten zu.

Wiederholen Sie das für die Zahlungen.

## 4. Besondere Zeilen bearbeiten

Manche Zeilen sind nicht einfach Ertrag oder Aufwand.

| Zeile auf dem Bankauszug | Wie Sie sie kategorisieren |
|---|---|
| Ein Kunde bezahlt eine Rechnung | `Accounts receivable` → der Kunde. Lassen Sie die Rechnung auf automatisch oder wählen Sie sie aus |
| Sie bezahlen die Rechnung eines Lieferanten | `Accounts payable` → der Lieferant |
| Eine Überweisung auf ein anderes Ihrer Konten oder von dort | `Inter Account Transfers`. Siehe [Überweisungen zwischen Konten](/banking/transfers/) |
| Ausbezahlte Löhne | `Employee clearing account` → der Angestellte |
| Privatbezüge oder Einlagen des Inhabers | `Capital Accounts` → der Inhaber |
| Eine Gutschrift, die mehrere Rechnungen deckt | Bearbeiten Sie die Quittung und fügen Sie pro Rechnung eine Zeile hinzu |

::: warning Nicht doppelt erfassen
Wenn Sie für eine Kundenzahlung bereits von Hand eine Quittung erfasst haben und dieselbe Zahlung dann in einem Import mit einem anderen Datum ankommt, haben Sie sie doppelt. Erfassen Sie für ein bestimmtes Konto Zahlungen entweder von Hand oder verlassen Sie sich auf den Import. Wenn Sie beides tun, sorgen Sie dafür, dass das Datum der Bankbuchung und der Betrag der von Hand erfassten Transaktion mit dem Bankauszug übereinstimmen, damit Manager die Zeile als bereits importiert erkennt.
:::

::: tip Der Import erspart das Tippen, nicht das Prüfen
Lesen Sie durch, was importiert und wie es kategorisiert wurde. Eine Regel kann auf eine Transaktion passen, an die Sie beim Schreiben der Regel nicht gedacht haben.
:::

## 5. Den Saldo prüfen

Vergleichen Sie nach dem Kategorisieren `Cleared balance` des Kontos mit dem Schlusssaldo auf Ihrem Bankauszug. Die beiden sollten gleich sein. Halten Sie das dann förmlich mit einer [Bankabstimmung](/banking/reconciliation/) fest.

## Einen Import rückgängig machen

Wenn Sie die falsche Datei oder in das falsche Konto importiert haben, öffnen Sie oben rechts im Unternehmen `History` und machen Sie den Import von dort aus rückgängig. Oder entfernen Sie die dabei angelegten Transaktionen mit `Batch Delete` in den Reitern `Receipts` und `Payments`.
