---
title: "Vordefinierte Konten"
description: "Referenz: alle Konten, die Manager von sich aus anlegt, wo sie stehen, wodurch sie erscheinen und wozu sie dienen."
sourceHash: "1efad2ad0ded"
---
Manager fügt Ihrem [Kontenplan](/accountants/chart-of-accounts/) Konten hinzu, sobald Sie Funktionen nutzen. Sie können diese Konten umbenennen, ihnen eine Kontonummer geben und sie in eine andere Gruppe verschieben. Löschen können Sie sie nicht, solange die Funktion, die sie benötigt, in Gebrauch ist. Wird die Funktion nicht mehr genutzt, verschwinden sie.

## Bilanz: Vermögen

| Konto | Erscheint, wenn | Enthält |
|---|---|---|
| `Cash & cash equivalents` | Sie ein Bank- oder Kassenkonto hinzufügen | Das Total aller Bank- und Kassenkonten |
| `Accounts receivable` | Sie einen Kunden hinzufügen | Was Kunden Ihnen schulden |
| `Inventory on hand` | Sie einen Inventarartikel hinzufügen | Die Anschaffungskosten der Ware, die Ihnen gehört |
| `Negative inventory clearing` | Sie einen Inventarartikel hinzufügen | Kosten von Artikeln, deren Menge im Besitz null oder negativ ist. Normalerweise leer |
| `Fixed assets, at cost` | Sie ein Anlagegut hinzufügen | Was Sie für Ihre Anlagegüter bezahlt haben |
| `Fixed assets, accumulated depreciation` | Sie ein Anlagegut hinzufügen | Die bisher gebuchten Abschreibungen (ein negativer Betrag) |
| `Intangible assets, at cost` | Sie eine immaterielle Anlage hinzufügen | Was Sie für immaterielle Anlagen bezahlt haben |
| `Intangible assets, accumulated amortization` | Sie eine immaterielle Anlage hinzufügen | Die bisher gebuchten Abschreibungen auf immaterielle Anlagen |
| `Investments` | Sie eine Investition hinzufügen | Investitionen zum Marktwert |
| `Special Accounts` | Sie ein Spezialkonto hinzufügen | Das Total der Spezialkonten, die dem Standard-Kontrollkonto zugeordnet sind |
| `Billable time` | Sie verrechenbare Zeit erfassen | Geleistete, noch nicht fakturierte Arbeit |
| `Billable expenses` | Sie verrechenbare Auslagen einschalten | Kosten, die an Kunden weiterverrechnet werden |
| `Withholding tax receivable` | Sie das Konto unter `Settings` → `Withholding tax` einschalten | Von Kunden einbehaltene Steuer, für die die Bescheinigungen noch ausstehen |
| `Withholding tax` | Sie eine Quellensteuerquittung erfassen | Bescheinigte Quellensteuer, die Sie anrechnen können |

## Bilanz: Passiven (Fremdkapital)

| Konto | Erscheint, wenn | Enthält |
|---|---|---|
| `Accounts payable` | Sie einen Lieferanten hinzufügen | Was Sie Lieferanten schulden |
| `Tax payable` | Sie ein Steuerkennzeichen mit einem Satz hinzufügen, das das Standardkonto verwendet | Eingenommene Steuer abzüglich bezahlter Steuer: was Sie der Steuerbehörde schulden |
| `Employee clearing account` | Sie einen Angestellten hinzufügen | Was Sie Angestellten schulden oder diese Ihnen |
| `Expense claims` | Sie einen Spesenbezahler hinzufügen | Was Sie Personen schulden, die Geschäftsauslagen bezahlt haben |
| `Withholding tax payable` | Sie das Konto unter `Settings` → `Withholding tax` einschalten | Steuer, die Sie Lieferanten abgezogen haben und der Steuerbehörde schulden |
| `Interdivisional loan` | Sie eine Abteilung hinzufügen | Was Abteilungen einander schulden. Für das Unternehmen als Ganzes ergibt sich null |

## Bilanz: Eigenkapital

| Konto | Erscheint, wenn | Enthält |
|---|---|---|
| `Retained earnings` (der Gewinnvortrag) | Immer | Alle bisherigen Gewinne und Verluste sowie die Gegenbuchungen der Eröffnungssaldi und direkte Buchungen |
| `Capital Accounts` | Sie ein Kapitalkonto hinzufügen | Die Anteile der Inhaber |
| `Inter Account Transfers` | Sie ein Bank- oder Kassenkonto hinzufügen | Ein Durchlaufkonto für Überträge, die als getrennte Zahlung und getrennte Quittung erfasst wurden. Sollte null sein |
| `Suspense` | Immer, wird aber nur angezeigt, wenn es einen Saldo hat | Beträge, die Manager nicht zuordnen konnte. Sollte null sein |

## Erfolgsrechnung: Ertrag

| Konto | Erscheint, wenn | Enthält |
|---|---|---|
| `Inventory - sales` | Sie einen Inventarartikel hinzufügen | Verkäufe von Inventarartikeln |
| `Billable time - invoiced` | Sie verrechenbare Zeit erfassen | Fakturierte Zeit |
| `Billable time - movement` | Sie verrechenbare Zeit erfassen | Erfasste Zeit abzüglich fakturierter oder abgeschriebener Zeit |
| `Billable expenses - invoiced` | Sie verrechenbare Auslagen einschalten | Weiterverrechnete Auslagen |
| `Late payment fees` | Sie eine Mahngebühr erfassen | Gebühren, die Kunden belastet wurden |
| `Investment gains (losses)` | Sie eine Investition hinzufügen | Die Veränderung des Marktwerts der Investitionen |

## Erfolgsrechnung: Aufwand

| Konto | Erscheint, wenn | Enthält |
|---|---|---|
| `Inventory - cost` | Sie einen Inventarartikel hinzufügen | Die Kosten der verkauften Inventarartikel |
| Inventarabschreibungen | Sie eine Inventarabschreibung erfassen | Die Kosten der abgeschriebenen Ware |
| `Billable expenses - cost` | Sie verrechenbare Auslagen einschalten | Die Kosten der weiterverrechneten Auslagen |
| `Fixed assets - depreciation` | Sie ein Anlagegut hinzufügen | Die Abschreibung der Periode |
| `Fixed assets - loss on disposal` | Sie ein Anlagegut als Abgang erfassen | Der Buchwert der abgegangenen Anlagegüter abzüglich des Erlöses |
| `Intangible assets - amortization` | Sie eine immaterielle Anlage hinzufügen | Die Abschreibung der Periode auf immaterielle Anlagen |
| `Intangible assets - loss on disposal` | Sie eine immaterielle Anlage als Abgang erfassen | Der Buchwert der abgegangenen immateriellen Anlagen abzüglich des Erlöses |
| `Foreign exchange gains (losses)` | Sie eine Fremdwährung hinzufügen | Währungsgewinne und -verluste, realisiert und nicht realisiert |
| `Rounding expense` | Sie `Rounding` in einer Debitorenrechnung verwenden | Rundungsdifferenzen |

## Kontrollkonten und ihre benutzerdefinierten Varianten

Viele der oben genannten Bilanzkonten sind Kontrollkonten: eine Zeile, die das Total eines Nebenbuchs zeigt. Unter `Settings` → `Control Accounts` können Sie von jeder Art weitere erstellen und ihnen Datensätze zuordnen. Sobald nichts mehr das Standardkonto verwendet, verschwindet es. Siehe [Kontrollkonten](/accountants/control-accounts/).

## Konten, die Sie selbst erstellen

Alles andere: Ihre Ertragskonten für Dienstleistungen, jeder gewöhnliche Aufwand, Darlehen, Aktienkapital, Rechnungsabgrenzungen und Vorauszahlungen. Siehe [Kontenplan](/accountants/chart-of-accounts/).
