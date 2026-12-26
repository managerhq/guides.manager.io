---
title: "Das Interimskonto"
description: "Was das Interimskonto ist, wodurch Beträge darauf gelangen und wie Sie es ausgleichen."
sourceHash: "a7119c5a9774"
---
`Suspense` ist das Konto, auf das Manager einen Betrag stellt, wenn es nicht weiss, wohin er gehört. So können Sie unfertige Arbeit speichern, ohne dass die Bücher aus dem Gleichgewicht geraten.

Es erscheint auf dem Reiter `Summary` unter `Equity`, und nur, wenn es einen Saldo hat. **Eine fertige Buchhaltung hat keine Zeile «Interimskonto».**

Sie können `Suspense` weder anlegen noch umbenennen, verschieben oder löschen, und es ist im Kontenplan nicht aufgeführt. Wo immer ein Formular in einem leeren Kontofeld in Grau `Suspense` zeigt, geht der Betrag dorthin, bis Sie etwas wählen.

## Wodurch Beträge auf das Interimskonto gelangen

| Ursache | So beheben Sie es |
|---|---|
| Eine Zeile in einer Quittung, Zahlung oder Rechnung hat weder `Account` noch `Item` | Öffnen Sie das Dokument und wählen Sie das Konto |
| Importierte Banktransaktionen, die noch nicht kategorisiert sind | Kategorisieren Sie sie: siehe [Bankauszüge importieren](/banking/import-bank-statements/) |
| Eine Zeile verwendet ein Kontrollkonto, aber das Unterkonto fehlt, zum Beispiel `Accounts receivable` ohne Kunde oder `Fixed assets, at cost` ohne Anlagegut | Wählen Sie den Kunden, den Lieferanten, das Anlagegut, den Angestellten oder das sonstige Unterkonto |
| Ein Journaleintrag, bei dem Soll und Haben nicht gleich gross sind | Korrigieren Sie den Eintrag |
| Eine Quittung oder Zahlung, bei der `Fixed total` angekreuzt ist und die Zeilen nicht das Total ergeben | Korrigieren Sie die Zeilen oder das Total |
| Eine Quittung oder Zahlung, bei der kein Bankkonto gewählt ist | Wählen Sie das Konto |
| Ein nicht inventarisierter Artikel, für den kein Konto festgelegt ist | Legen Sie das Konto im Artikel unter `Settings` → `Non-inventory Items` fest |
| Ein Lohnzahlungsposten, für den kein Konto festgelegt ist | Legen Sie das Konto unter `Settings` → `Payslip Items` fest |
| Eine Spesenabrechnung, bei der in `Paid by` nichts gewählt ist | Öffnen Sie die Abrechnung und wählen Sie, wer bezahlt hat |

## Das Interimskonto ausgleichen

1. Klicken Sie auf dem Reiter `Summary` auf den Saldo von `Suspense`.
2. Manager listet jede Transaktion auf, die dazu beiträgt.
3. Öffnen Sie jede mit `Edit` und vervollständigen Sie sie.

Wenn die letzte korrigiert ist, verschwindet die Zeile.

::: warning Gleichen Sie das Interimskonto nicht mit einem Journaleintrag aus
Ein Journaleintrag, der den Saldo woandershin verschiebt, lässt die Zeile verschwinden und jede fehlerhafte Transaktion so, wie sie war. Bilanz und Erfolgsrechnung sind dann beide falsch, und die Fehler sind viel schwerer zu finden. Korrigieren Sie die Transaktionen selbst.
:::

::: tip Viele auf einmal
Wenn Dutzende von Transaktionen aus demselben Grund auf dem Interimskonto stehen, zum Beispiel Hunderte importierter Bankzeilen, korrigieren Sie sie nicht einzeln. Verwenden Sie [Bankregeln](/banking/bank-rules/) für importierte Zeilen oder `Batch Update` für alles andere. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).
:::

## Soll ich je absichtlich auf das Interimskonto buchen?

Manchmal, für kurze Zeit. Wenn Geld eingeht und Sie noch nicht wissen, wofür, ist es besser, es ohne Konto zu erfassen, als zu raten: Es steht dann auf `Suspense`, wo Sie es nicht vergessen können. Holen Sie die Zuordnung nach, sobald Sie Bescheid wissen.

Verwenden Sie es für nichts als dauerhaften Platz, und gleichen Sie es aus, bevor Sie Berichte für eine Steuererklärung oder für Ihren Treuhänder erstellen.
