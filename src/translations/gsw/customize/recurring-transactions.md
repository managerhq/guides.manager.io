---
title: "Wiederkehrende Transaktionen"
description: "Richten Sie Debitorenrechnungen, Kreditorenrechnungen, Lohnabrechnungen und Journaleinträge ein, die sich wiederholen, und erstellen Sie sie in jeder Periode mit wenigen Klicks."
sourceHash: "1a0ba54e5fab"
---
Manche Transaktionen sind jeden Monat gleich: die Miete, die Rechnung für ein Pauschalhonorar, ein Lohn, eine Darlehensrate. Eine wiederkehrende Transaktion ist eine Vorlage mit einem Zeitplan. Wird eine fällig, erinnert Manager Sie daran und erstellt das Dokument für Sie.

## Was wiederkehren kann

Offerten, Verkaufsaufträge, Debitorenrechnungen, Kaufaufträge, Kreditorenrechnungen, Quittungen, Zahlungen, Interkonto-Überweisungen, Lohnabrechnungen und Journaleinträge. Jede Art ist verfügbar, sobald ihr Reiter eingeschaltet ist.

## Eine wiederkehrende Transaktion erstellen

**Aus einem bestehenden Dokument** (am einfachsten): Öffnen Sie das Dokument mit `View`, klicken Sie auf `Copy to` und wählen Sie `New Recurring Sales Invoice` oder die entsprechende Option. Manager kopiert den Inhalt; Sie ergänzen den Zeitplan.

**Von Grund auf:** Gehen Sie zu `Settings` → `Recurring Transactions`, wählen Sie die Art und klicken Sie auf die Schaltfläche `New Recurring …`.

### Der Zeitplan

| Feld | Bedeutung |
|---|---|
| Nächstes Ausstellungsdatum | Welches Datum das nächste Dokument tragen soll |
| `Every` | Wie oft: eine Anzahl Monate, Wochen oder Tage. Für jährlich verwenden Sie 12 Monate |
| Tag des Monats | Bei monatlichen Zeitplänen: jeden Monat derselbe Tag oder der letzte Tag |
| Ende | `Until further notice` oder an einem Datum |

Der Rest des Formulars entspricht dem gewöhnlichen Dokument: Kunde oder Lieferant, Zeilen, Beträge, Steuerkennzeichen. Wiederkehrende Debitorenrechnungen haben zudem die Zahlungsfrist in Tagen.

## Wie sie erstellt werden

Wiederkehrende Transaktionen werden **nicht stillschweigend erstellt**. Manager wartet auf Ihre Bestätigung, damit nichts ohne Ihr Wissen in Ihre Bücher gebucht oder an einen Kunden gesendet wird.

1. Wenn das nächste Datum einer Vorlage erreicht ist, erscheint neben dem betreffenden Reiter eine Zahl, und im Reiter steht ein Hinweis, dass wiederkehrende Transaktionen ausstehen.
2. Klicken Sie auf den Hinweis, um die Liste der ausstehenden Transaktionen zu sehen.
3. Aktivieren Sie jene, die erstellt werden sollen, und klicken Sie auf `Batch Create`.

Jedes Dokument

- trägt das Datum, das der Zeitplan vorsieht,
- erhält die nächste automatische Referenznummer und
- ist von da an ein gewöhnliches Dokument. Wenn Sie es bearbeiten, ändert sich die Vorlage nicht.

Das nächste Datum der Vorlage rückt danach um ein Intervall vor.

::: tip Aufholen
Wenn Sie Manager drei Monate lang nicht geöffnet haben, liegt eine monatliche Vorlage drei Perioden zurück. Jedes `Batch Create` erstellt eine Periode. Wiederholen Sie es also, bis nichts mehr aussteht.
:::

## Ändern oder beenden

Gehen Sie zu `Settings` → `Recurring Transactions`, öffnen Sie die Vorlage und bearbeiten Sie sie. Änderungen gelten für Dokumente, die von da an erstellt werden. Um sie zu beenden, setzen Sie ein Enddatum oder löschen Sie die Vorlage. Bereits erstellte Dokumente sind davon nicht betroffen.

Um eine Periode auszulassen, zum Beispiel wenn ein Kunde ein Abonnement für einen Monat unterbricht, bearbeiten Sie die Vorlage und verschieben Sie das nächste Ausstellungsdatum auf das nächste Datum, an dem Sie wieder ein Dokument wünschen.

Um nur ein einzelnes Dokument zu ändern, erstellen Sie es zuerst und bearbeiten Sie dann das Dokument.

## Dinge, die leicht schwanken

Wenn der Betrag jedes Mal anders ist, etwa bei einer Stromrechnung, spart eine wiederkehrende Transaktion trotzdem Arbeit: Erstellen Sie sie aus der Liste der ausstehenden Transaktionen und ändern Sie dann den Betrag auf dem Dokument.

## Ideen

| Wiederkehrend | Wofür |
|---|---|
| Debitorenrechnung | Miete, die Sie Mietern verrechnen, Pauschalhonorare, Abonnemente, Wartungsverträge |
| Kreditorenrechnung | Miete, Leasing, Versicherungsraten, Software-Abonnemente |
| Zahlung | Darlehensraten, Daueraufträge |
| Lohnabrechnung | Angestellte mit festem Lohn |
| Journaleintrag | Eine Vorauszahlung Monat für Monat auflösen, eine monatliche Abgrenzung |
| Interkonto-Überweisung | Eine regelmässige Überweisung auf ein Sparkonto oder ein Konto für Steuerrücklagen |
