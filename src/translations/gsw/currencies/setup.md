---
title: "Währungen einrichten"
description: "Legen Sie die Basiswährung fest, erfassen Sie Fremdwährungen und geben Sie Wechselkurse ein."
sourceHash: "679d68fe80f9"
---
Die Währungseinstellungen finden Sie unter `Settings` → `Currencies`. Es gibt drei Teile: `Base Currency`, `Foreign Currencies` und `Exchange Rates`.

## Basiswährung

Die Währung, auf die Ihre Buchhaltung und Ihre Berichte lauten. In der Regel die Währung des Landes, in dem Sie tätig sind und Steuern bezahlen.

Öffnen Sie `Base Currency` und füllen Sie aus:

| Feld | Beispiel |
|---|---|
| `Code` | USD |
| `Name` | US-Dollar |
| Symbol vor dem Betrag | $ |
| Symbol nach dem Betrag | (leer) |
| Dezimalstellen | 2 |

::: warning Legen Sie sie einmal fest
Wählen Sie die Basiswährung, bevor Sie Transaktionen erfassen, und ändern Sie sie danach nicht mehr. Wenn Sie den Code oder die Dezimalstellen später ändern, werden keine Beträge umgerechnet.
:::

## Fremdwährungen

Öffnen Sie `Foreign Currencies` und klicken Sie für jede Währung, mit der Sie zu tun haben, auf `New Foreign Currency`. Die Felder sind dieselben wie bei der Basiswährung.

Kennzeichnen Sie eine Währung als `Inactive`, wenn Sie sie nicht mehr verwenden.

Mit der ersten Fremdwährung entsteht das Konto `Foreign exchange gains (losses)`, und bei Bankkonten, Kunden, Lieferanten, Angestellten und Spezialkonten erscheinen Währungsfelder.

## Wechselkurse

Öffnen Sie `Exchange Rates` und klicken Sie auf `New Exchange Rate`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Das Datum, ab dem der Kurs gilt |
| `Currency` | Die Fremdwährung |
| `Exchange rate` | Wie viele Einheiten der Basiswährung eine Einheit der Fremdwährung wert ist |

Im Formular steht zum Beispiel `1 EUR = [ ] USD`. Wenn Sie den Kurs andersherum vorliegen haben, kehren Sie ihn mit der Schaltfläche neben dem Feld um, sodass dort `1 USD = [ ] EUR` steht.

### Wie Kurse verwendet werden

- Ein Kurs gilt **ab seinem Datum bis zum nächsten Kurs**, den Sie für diese Währung eingeben. Sie brauchen nicht für jeden Tag einen Kurs.
- Wenn ein Dokument einen Kurs braucht, nimmt Manager den jüngsten am oder vor dem Datum des Dokuments.
- Wenn ein Bericht einen Fremdwährungssaldo bewertet, nimmt er den jüngsten am oder vor dem Berichtsdatum.

### Wie oft Sie Kurse eingeben sollten

| Ihre Situation | Kurse eingeben |
|---|---|
| Eine Handvoll Fremdwährungstransaktionen pro Jahr | Am Datum jeder Transaktion und am Jahresende |
| Regelmässiger Handel mit dem Ausland | Mindestens monatlich, am Monatsende |
| Fremdwährungsguthaben bei Banken, die für Ihr Ergebnis ins Gewicht fallen | Jedes Mal, wenn Sie Berichte erstellen |

Geben Sie immer einen Kurs für Ihren **Bilanzstichtag am Jahresende** ein, damit die Bilanz Fremdwährungssaldi zum Stichtagskurs bewertet.

::: warning Ein fehlender Kurs bedeutet 1
Wenn Manager für eine Währung überhaupt keinen Kurs findet, verwendet es 1: Ein Euro wird als ein Dollar gezählt. Es gibt keine Warnung. Wenn ein Fremdwährungssaldo völlig falsch aussieht, prüfen Sie, ob für die Währung Wechselkurse vorhanden sind.
:::

### Kurse abrufen

Gehen Sie zu `Settings` → `Web Services` und aktivieren Sie den Wechselkursdienst. Neben den Wechselkursfeldern erscheint dann eine Schaltfläche zum Aktualisieren, die den Kurs für das betreffende Datum abruft.

### Die Kurse auf Dokumenten prüfen

Jedes Dokument behält den Kurs, mit dem es gespeichert wurde. Die Liste `Exchange Rates` hat eine Spalte `Transactions`, die zeigt, wie viele Transaktionen in den Zeitraum jedes Kurses fallen. Klicken Sie darauf, um den eigenen Kurs jeder Transaktion mit dem Kurs in der Tabelle zu vergleichen und sie gesammelt zu aktualisieren, falls Sie Kurse verspätet eingegeben haben.

## Angeben, wer und was auf eine Fremdwährung lautet

Wählen Sie bei jedem der folgenden Einträge die Währung im Feld `Currency`:

- [Bank- und Kassenkonten](/banking/bank-accounts/)
- [Kunden](/sales/customers/)
- [Lieferanten](/purchases/suppliers/)
- [Angestellte](/payroll/employees/)
- [Spezialkonten](/assets/special-accounts/)

Für die Basiswährung lassen Sie das Feld leer.

::: warning Wählen Sie die Währung vor der ersten Transaktion
Legen Sie die Währung eines Kunden, Lieferanten oder Bankkontos fest, wenn Sie den Eintrag anlegen. Wenn Sie sie später ändern, wird jeder bestehende Betrag dieses Eintrags so gedeutet, als laute er auf die neue Währung.
:::

Ein Kunde, dem in zwei Währungen Rechnung gestellt wird, braucht zwei Kundeneinträge, einen pro Währung.

## Eröffnungssaldi

Wenn Sie mit Fremdwährungssaldi beginnen, geben Sie den Kurs für jede Währung unter `Settings` → `Starting Balances` → `Exchange Rates` ein. Er rechnet die Eröffnungssaldi in Fremdwährung um und ist der Kurs, der gilt, bis Sie einen mit Datum eingeben. Siehe [Eröffnungssaldi](/accountants/starting-balances/).
