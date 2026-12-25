---
title: "Wiederkehrende Geschäftsfälle"
description: "Richten Sie Rechnungen, Eingangsrechnungen, Entgeltabrechnungen und Buchungen ein, die sich wiederholen, und erstellen Sie sie in jeder Periode mit wenigen Klicks."
sourceHash: "1a0ba54e5fab"
---
Manche Geschäftsfälle sind jeden Monat gleich: Miete, eine Pauschalrechnung, ein Gehalt, eine Kreditrate. Ein wiederkehrender Geschäftsfall ist eine Vorlage mit einem Zeitplan. Wird einer fällig, erinnert Manager Sie daran und erstellt das Dokument für Sie.

## Was wiederkehren kann

Angebote, Auftragsbestätigungen, Ausgangsrechnungen, Bestellungen, Eingangsrechnungen, Zahlungseingänge, Zahlungsausgänge, Umbuchungen, Entgeltabrechnungen und Buchungen. Jede Art ist verfügbar, sobald ihr Tab eingeschaltet ist.

## Einen anlegen

**Aus einem vorhandenen Dokument** (am einfachsten): Öffnen Sie das Dokument mit `View`, klicken Sie auf `Copy to` und wählen Sie `New Recurring Sales Invoice` oder die entsprechende Option. Manager kopiert den Inhalt, Sie ergänzen den Zeitplan.

**Von Grund auf:** Gehen Sie zu `Settings` → `Recurring Transactions`, wählen Sie die Art und klicken Sie auf die Schaltfläche `New Recurring …`.

### Der Zeitplan

| Feld | Bedeutung |
|---|---|
| Nächstes Ausstellungsdatum | Welches Datum das nächste Dokument tragen soll |
| `Every` | Wie oft: eine Anzahl von Monaten, Wochen oder Tagen. Für jährlich verwenden Sie 12 Monate |
| Tag des Monats | Bei monatlichen Zeitplänen: jeden Monat derselbe Tag oder der letzte Tag |
| Endet | `Until further notice` oder an einem Datum |

Der Rest des Formulars entspricht dem gewöhnlichen Dokument: Kunde oder Lieferant, Positionen, Beträge, Steuersätze. Wiederkehrende Ausgangsrechnungen haben außerdem das Zahlungsziel in Tagen.

## Wie sie erstellt werden

Wiederkehrende Geschäftsfälle werden **nicht stillschweigend erstellt**. Manager wartet auf Ihre Bestätigung, damit nichts ohne Ihr Wissen in Ihre Bücher gebucht oder an einen Kunden gesendet wird.

1. Wenn das nächste Datum einer Vorlage erreicht ist, erscheint neben dem betreffenden Tab eine Zahl, und der Tab zeigt einen Hinweis, dass wiederkehrende Geschäftsfälle ausstehen.
2. Klicken Sie auf den Hinweis, um die Liste der ausstehenden Geschäftsfälle zu sehen.
3. Markieren Sie die, die erstellt werden sollen, und klicken Sie auf `Batch Create`.

Jedes Dokument:

- trägt das Datum, das der Zeitplan vorsieht,
- erhält die nächste automatische Beleg-Nummer und
- ist von da an ein gewöhnliches Dokument. Wenn Sie es bearbeiten, ändert sich die Vorlage nicht.

Das nächste Datum der Vorlage rückt dann um ein Intervall weiter.

::: tip Rückstand aufholen
Wenn Sie Manager drei Monate lang nicht geöffnet haben, liegt eine monatliche Vorlage drei Perioden zurück. Jedes `Batch Create` erstellt eine Periode. Wiederholen Sie es also, bis nichts mehr aussteht.
:::

## Ändern oder beenden

Gehen Sie zu `Settings` → `Recurring Transactions`, öffnen Sie die Vorlage und bearbeiten Sie sie. Änderungen gelten für Dokumente, die von da an erstellt werden. Um die Vorlage zu beenden, setzen Sie ein Enddatum oder löschen Sie sie. Bereits erstellte Dokumente bleiben unberührt.

Um eine Periode zu überspringen, zum Beispiel wenn ein Kunde ein Abonnement für einen Monat pausiert, bearbeiten Sie die Vorlage und verschieben das nächste Ausstellungsdatum auf den nächsten Termin, zu dem Sie wieder ein Dokument wünschen.

Um nur ein einzelnes Dokument zu ändern, erstellen Sie es zuerst und bearbeiten dann das Dokument.

## Wenn sich etwas leicht ändert

Wenn sich der Betrag jedes Mal ändert, etwa bei einer Stromrechnung, spart ein wiederkehrender Geschäftsfall trotzdem Arbeit: Erstellen Sie ihn aus der Liste der ausstehenden Geschäftsfälle und ändern Sie dann den Betrag auf dem Dokument.

## Anregungen

| Wiederkehrend | Wofür |
|---|---|
| Ausgangsrechnung | Miete, die Sie Mietern berechnen, Pauschalhonorare, Abonnements, Wartungsverträge |
| Eingangsrechnung | Miete, Leasing, Versicherungsraten, Software-Abonnements |
| Zahlungsausgang | Kreditraten, Daueraufträge |
| Entgeltabrechnung | Mitarbeiter mit festem Gehalt |
| Buchung | Eine Vorauszahlung Monat für Monat auflösen, eine monatliche Abgrenzung |
| Umbuchung | Eine regelmäßige Überweisung auf ein Sparkonto oder ein Konto für Steuerrücklagen |
