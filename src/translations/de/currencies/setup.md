---
title: "Währungen einrichten"
description: "Legen Sie die Basis-Währung fest, fügen Sie Fremdwährungen hinzu und tragen Sie Wechselkurse ein."
sourceHash: "679d68fe80f9"
---
Die Währungseinstellungen finden Sie unter `Settings` → `Currencies`. Sie bestehen aus drei Teilen: `Base Currency`, `Foreign Currencies` und `Exchange Rates`.

## Basis-Währung

Die Währung, in der Ihre Bücher und Berichte geführt werden. In der Regel ist es die Währung des Landes, in dem Sie tätig sind und Steuern zahlen.

Öffnen Sie `Base Currency` und füllen Sie aus:

| Feld | Beispiel |
|---|---|
| `Code` | USD |
| `Name` | US-Dollar |
| Symbol vor dem Betrag | $ |
| Symbol nach dem Betrag | (leer) |
| Dezimalstellen | 2 |

::: warning Legen Sie sie einmal fest
Wählen Sie die Basis-Währung, bevor Sie Transaktionen eingeben, und ändern Sie sie danach nicht mehr. Wenn Sie den Code oder die Dezimalstellen später ändern, werden keine Beträge umgerechnet.
:::

## Fremdwährungen

Öffnen Sie `Foreign Currencies` und klicken Sie für jede Währung, mit der Sie zu tun haben, auf `New Foreign Currency`. Die Felder sind dieselben wie bei der Basis-Währung.

Markieren Sie eine Währung als `Inactive`, wenn Sie sie nicht mehr verwenden.

Wenn Sie die erste Fremdwährung hinzufügen, entsteht das Konto `Foreign exchange gains (losses)`, und bei Bankkonten, Kunden, Lieferanten, Mitarbeitern und Sonderkonten erscheinen Währungsfelder.

## Wechselkurse

Öffnen Sie `Exchange Rates` und klicken Sie auf `New Exchange Rate`.

| Feld | Was Sie eintragen |
|---|---|
| `Date` | Das Datum, ab dem der Kurs gilt |
| `Currency` | Die Fremdwährung |
| `Exchange rate` | Wie viele Einheiten der Basis-Währung eine Einheit der Fremdwährung wert ist |

Im Formular steht zum Beispiel `1 EUR = [ ] USD`. Wenn Ihnen der Kurs andersherum vorliegt, drehen Sie ihn mit der Schaltfläche neben dem Feld um, sodass dort `1 USD = [ ] EUR` steht.

### Wie Kurse verwendet werden

- Ein Kurs gilt **ab seinem Datum bis zum nächsten Kurs**, den Sie für diese Währung eintragen. Sie brauchen nicht für jeden Tag einen Kurs.
- Wenn ein Beleg einen Kurs braucht, nimmt Manager den jüngsten Kurs am oder vor dem Belegdatum.
- Wenn ein Bericht einen Fremdwährungssaldo bewertet, nimmt er den jüngsten Kurs am oder vor dem Berichtsdatum.

### Wie oft Sie Kurse eintragen

| Ihre Situation | Kurse eintragen |
|---|---|
| Eine Handvoll Fremdwährungstransaktionen im Jahr | Zum Datum jeder Transaktion und zum Jahresende |
| Regelmäßiger Handel in Fremdwährung | Mindestens monatlich, zum Monatsende |
| Fremdwährungssalden bei Banken, die für Ihr Ergebnis von Bedeutung sind | Immer, wenn Sie Berichte erstellen |

Tragen Sie immer einen Kurs für Ihren **Jahresabschlussstichtag** ein, damit die Bilanz Fremdwährungssalden zum Stichtagskurs bewertet.

::: warning Ein fehlender Kurs bedeutet 1
Findet Manager für eine Währung überhaupt keinen Kurs, verwendet es 1: Ein Euro wird als ein Dollar gezählt. Es gibt keine Warnung. Wenn ein Fremdwährungssaldo völlig falsch aussieht, prüfen Sie, ob für die Währung Wechselkurse vorhanden sind.
:::

### Kurse abrufen

Gehen Sie zu `Settings` → `Web Services` und aktivieren Sie den Wechselkursdienst. Neben den Wechselkursfeldern erscheint dann eine Schaltfläche zum Aktualisieren, die den Kurs für das jeweilige Datum abruft.

### Die Kurse in Belegen prüfen

Jeder Beleg behält den Kurs, mit dem er gespeichert wurde. Die Liste `Exchange Rates` hat eine Spalte `Transactions`, die zeigt, wie viele Transaktionen in den Zeitraum jedes Kurses fallen. Klicken Sie darauf, um den eigenen Kurs jeder Transaktion mit dem Kurs in der Tabelle zu vergleichen und die Kurse gesammelt zu aktualisieren, falls Sie Kurse verspätet eingetragen haben.

## Kennzeichnen, wer und was auf eine Fremdwährung lautet

Wählen Sie bei jedem der folgenden Datensätze die Währung im Feld `Currency`:

- [Bank- und Kassenkonten](/banking/bank-accounts/)
- [Kunden](/sales/customers/)
- [Lieferanten](/purchases/suppliers/)
- [Mitarbeiter](/payroll/employees/)
- [Sonderkonten](/assets/special-accounts/)

Für die Basis-Währung lassen Sie das Feld leer.

::: warning Wählen Sie die Währung vor der ersten Transaktion
Legen Sie die Währung eines Kunden, Lieferanten oder Bankkontos fest, wenn Sie den Datensatz anlegen. Wenn Sie sie später ändern, wird jeder vorhandene Betrag dieses Datensatzes als Betrag in der neuen Währung gedeutet.
:::

Ein Kunde, dem Sie in zwei Währungen Rechnungen stellen, braucht zwei Kundendatensätze, einen je Währung.

## Anfangsbestände

Wenn Sie mit Fremdwährungssalden beginnen, tragen Sie den Kurs für jede Währung unter `Settings` → `Starting Balances` → `Exchange Rates` ein. Er rechnet die Anfangsbestände in Fremdwährung um und wird so lange verwendet, bis Sie einen Kurs mit Datum eintragen. Siehe [Anfangsbestände](/accountants/starting-balances/).
