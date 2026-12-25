---
title: "Das Interimskonto"
description: "Was das Interimskonto ist, wodurch Beträge darauf landen und wie Sie es ausgleichen."
sourceHash: "a7119c5a9774"
---
Auf das Konto `Suspense` bucht Manager einen Betrag, wenn es nicht weiß, wohin er gehört. So können Sie unfertige Arbeit speichern, ohne dass die Bücher aus dem Gleichgewicht geraten.

Es erscheint auf der Registerkarte `Summary` unter `Equity`, und zwar nur, wenn es einen Saldo hat. **Fertige Bücher haben keine Zeile für das Interimskonto.**

Sie können das Konto `Suspense` weder anlegen noch umbenennen, verschieben oder löschen, und es steht nicht im Kontenplan. Überall, wo ein Formular in einem leeren Kontofeld in Grau `Suspense` anzeigt, geht der Betrag dorthin, bis Sie etwas auswählen.

## Wodurch Beträge auf dem Interimskonto landen

| Ursache | So beheben Sie es |
|---|---|
| Eine Position in einem Zahlungseingang, einem Zahlungsausgang oder einer Rechnung hat weder einen Eintrag im Feld `Account` noch im Feld `Item` | Öffnen Sie den Beleg und wählen Sie das Konto |
| Importierte Bankumsätze, die noch nicht kategorisiert sind | Kategorisieren Sie sie: siehe [Bankauszüge importieren](/banking/import-bank-statements/) |
| Eine Position verwendet ein Bestandskonto, aber das Unterkonto fehlt, zum Beispiel `Accounts receivable` ohne Kunden oder `Fixed assets, at cost` ohne Anlage | Wählen Sie den Kunden, den Lieferanten, die Anlage, den Mitarbeiter oder das sonstige Unterkonto |
| Eine Buchung, bei der Soll und Haben voneinander abweichen | Berichtigen Sie die Buchung |
| Ein Zahlungseingang oder Zahlungsausgang, bei dem das Häkchen bei `Fixed total` gesetzt ist und die Positionen zusammen nicht den Gesamtbetrag ergeben | Berichtigen Sie die Positionen oder den Gesamtbetrag |
| Ein Zahlungseingang oder Zahlungsausgang, bei dem kein Bankkonto gewählt ist | Wählen Sie das Konto |
| Eine Ware ohne Lagerbestand, für die kein Konto festgelegt ist | Legen Sie das Konto beim Artikel unter `Settings` → `Non-inventory Items` fest |
| Ein Lohnzahlungsposten, für den kein Konto festgelegt ist | Legen Sie das Konto unter `Settings` → `Payslip Items` fest |
| Eine Spesenabrechnung, bei der im Feld `Paid by` nichts gewählt ist | Öffnen Sie die Spesenabrechnung und wählen Sie, wer bezahlt hat |

## Das Interimskonto ausgleichen

1. Klicken Sie auf der Registerkarte `Summary` auf den Saldo des Kontos `Suspense`.
2. Manager führt jeden Geschäftsfall auf, der dazu beiträgt.
3. Öffnen Sie jeden mit `Edit` und vervollständigen Sie ihn.

Wenn der letzte berichtigt ist, verschwindet die Zeile.

::: warning Gleichen Sie das Interimskonto nicht mit einer Buchung aus
Eine Buchung, die den Saldo woandershin verschiebt, lässt die Zeile verschwinden und jeden fehlerhaften Geschäftsfall so, wie er war. Die Bilanz und die Gewinn- und Verlustrechnung sind dann beide falsch, und die Fehler sind viel schwerer zu finden. Berichtigen Sie die Geschäftsfälle selbst.
:::

::: tip Viele auf einmal
Wenn Dutzende Geschäftsfälle aus demselben Grund auf dem Interimskonto stehen, zum Beispiel Hunderte importierter Bankzeilen, berichtigen Sie sie nicht einzeln. Verwenden Sie [Bankregeln](/banking/bank-rules/) für importierte Zeilen oder `Batch Update` für alles andere. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).
:::

## Sollte ich jemals absichtlich auf das Interimskonto buchen?

Manchmal, für kurze Zeit. Wenn Geld eingeht und Sie noch nicht wissen, wofür es ist, ist es besser, es ohne Konto zu erfassen, als zu raten: Es steht dann auf dem Konto `Suspense`, wo Sie es nicht vergessen können. Holen Sie die Zuordnung nach, sobald Sie Bescheid wissen.

Verwenden Sie es für nichts als dauerhaften Ablageort, und gleichen Sie es aus, bevor Sie Berichte für eine Steuererklärung oder für Ihren Steuerberater erstellen.
