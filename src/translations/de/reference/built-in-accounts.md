---
title: "Vordefinierte Konten"
description: "Referenz: alle Konten, die Manager selbst anlegt, wo sie stehen, wodurch sie erscheinen und wozu sie dienen."
sourceHash: "1efad2ad0ded"
---
Manager fügt Ihrem [Kontenplan](/accountants/chart-of-accounts/) Konten hinzu, sobald Sie Funktionen nutzen. Sie können diese Konten umbenennen, ihnen eine Nummer geben und sie in eine andere Gruppe verschieben. Löschen können Sie sie nicht, solange die Funktion, die sie benötigt, in Gebrauch ist. Wird die Funktion nicht mehr genutzt, verschwinden sie.

## Bilanz: Vermögen

| Konto | Erscheint, wenn | Enthält |
|---|---|---|
| `Cash & cash equivalents` | Sie ein Bank- oder Kassenkonto anlegen | Die Summe aller Bank- und Kassenkonten |
| `Accounts receivable` | Sie einen Kunden anlegen | Was Kunden Ihnen schulden |
| `Inventory on hand` | Sie einen Lagerartikel anlegen | Die Anschaffungskosten der Ware, die Ihnen gehört |
| `Negative inventory clearing` | Sie einen Lagerartikel anlegen | Kosten von Artikeln, deren Menge im Besitz null oder negativ ist. Normalerweise leer |
| `Fixed assets, at cost` | Sie eine Sachanlage anlegen | Was Sie für Sachanlagen bezahlt haben |
| `Fixed assets, accumulated depreciation` | Sie eine Sachanlage anlegen | Die bisher gebuchten Abschreibungen (ein negativer Betrag) |
| `Intangible assets, at cost` | Sie einen immateriellen Vermögensgegenstand anlegen | Was Sie für immaterielle Vermögensgegenstände bezahlt haben |
| `Intangible assets, accumulated amortization` | Sie einen immateriellen Vermögensgegenstand anlegen | Die bisher gebuchten Abschreibungen auf immaterielle Vermögensgegenstände |
| `Investments` | Sie ein Investment anlegen | Investments zum Marktwert |
| `Special Accounts` | Sie ein Sonderkonto anlegen | Die Summe der Sonderkonten, die dem Standard-Bestandskonto zugeordnet sind |
| `Billable time` | Sie verrechenbare Zeit erfassen | Geleistete, noch nicht abgerechnete Arbeit |
| `Billable expenses` | Sie verrechenbare Auslagen einschalten | Kosten, die an Kunden weiterberechnet werden sollen |
| `Withholding tax receivable` | Sie es unter `Settings` → `Withholding tax` einschalten | Von Kunden einbehaltene Steuer, für die die Bescheinigungen noch ausstehen |
| `Withholding tax` | Sie eine erhaltene Quellensteuer erfassen | Bescheinigte Quellensteuer, die Sie anrechnen können |

## Bilanz: Verbindlichkeiten

| Konto | Erscheint, wenn | Enthält |
|---|---|---|
| `Accounts payable` | Sie einen Lieferanten anlegen | Was Sie Lieferanten schulden |
| `Tax payable` | Sie einen Steuersatz mit einem Prozentsatz anlegen, der das Standardkonto verwendet | Eingenommene Steuer abzüglich gezahlter Steuer: was Sie der Finanzbehörde schulden |
| `Employee clearing account` | Sie einen Mitarbeiter anlegen | Was Sie Mitarbeitern schulden oder diese Ihnen |
| `Expense claims` | Sie einen Spesenberechtigten anlegen | Was Sie Personen schulden, die betriebliche Kosten bezahlt haben |
| `Withholding tax payable` | Sie es unter `Settings` → `Withholding tax` einschalten | Steuer, die Sie von Lieferanten einbehalten haben und der Finanzbehörde schulden |
| `Interdivisional loan` | Sie eine Abteilung anlegen | Was Abteilungen einander schulden. Für die Firma insgesamt ergibt sich null |

## Bilanz: Eigenkapital

| Konto | Erscheint, wenn | Enthält |
|---|---|---|
| `Retained earnings` | Immer | Alle bisherigen Gewinne und Verluste sowie die Gegenbuchungen der Anfangsbestände und direkte Buchungen |
| `Capital Accounts` | Sie ein Kapitalkonto anlegen | Die Anteile der Eigentümer |
| `Inter Account Transfers` | Sie ein Bank- oder Kassenkonto anlegen | Ein Verrechnungskonto für Umbuchungen, die als getrennter Zahlungsausgang und Zahlungseingang erfasst wurden. Sollte null sein |
| `Suspense` | Immer, wird aber nur angezeigt, wenn es einen Saldo hat | Beträge, die Manager nicht zuordnen konnte. Sollte null sein |

## Gewinn- und Verlustrechnung: Erträge

| Konto | Erscheint, wenn | Enthält |
|---|---|---|
| `Inventory - sales` | Sie einen Lagerartikel anlegen | Verkäufe von Lagerartikeln |
| `Billable time - invoiced` | Sie verrechenbare Zeit erfassen | Abgerechnete Zeit |
| `Billable time - movement` | Sie verrechenbare Zeit erfassen | Erfasste Zeit abzüglich abgerechneter oder abgeschriebener Zeit |
| `Billable expenses - invoiced` | Sie verrechenbare Auslagen einschalten | Weiterberechnete Auslagen |
| `Late payment fees` | Sie einen Zuschlag bei Zahlungsverzug erfassen | Zuschläge, die Kunden berechnet wurden |
| `Investment gains (losses)` | Sie ein Investment anlegen | Die Veränderung des Marktwerts der Investments |

## Gewinn- und Verlustrechnung: Aufwendungen

| Konto | Erscheint, wenn | Enthält |
|---|---|---|
| `Inventory - cost` | Sie einen Lagerartikel anlegen | Die Kosten der verkauften Lagerartikel |
| Warenlager - Abschreibungen | Sie eine Warenlager-Abschreibung erfassen | Die Kosten der abgeschriebenen Ware |
| `Billable expenses - cost` | Sie verrechenbare Auslagen einschalten | Die Kosten der weiterberechneten Auslagen |
| `Fixed assets - depreciation` | Sie eine Sachanlage anlegen | Die Abschreibung des Zeitraums |
| `Fixed assets - loss on disposal` | Sie eine Sachanlage als Abgang erfassen | Der Buchwert der abgegangenen Sachanlagen abzüglich der Erlöse |
| `Intangible assets - amortization` | Sie einen immateriellen Vermögensgegenstand anlegen | Die Abschreibung des Zeitraums auf immaterielle Vermögensgegenstände |
| `Intangible assets - loss on disposal` | Sie einen immateriellen Vermögensgegenstand als Abgang erfassen | Der Buchwert der abgegangenen immateriellen Vermögensgegenstände abzüglich der Erlöse |
| `Foreign exchange gains (losses)` | Sie eine Fremdwährung anlegen | Wechselkursgewinne und -verluste, realisiert und nicht realisiert |
| `Rounding expense` | Sie `Rounding` in einer Ausgangsrechnung verwenden | Rundungsdifferenzen |

## Bestandskonten und ihre benutzerdefinierten Varianten

Viele der oben genannten Bilanzkonten sind Bestandskonten: eine Zeile, die ein Nebenbuch zusammenfasst. Unter `Settings` → `Control Accounts` können Sie von jeder Art weitere anlegen und ihnen Datensätze zuordnen. Sobald nichts mehr das Standardkonto verwendet, verschwindet es. Siehe [Bestandskonten](/accountants/control-accounts/).

## Konten, die Sie selbst anlegen

Alles andere: Ihre Erlöskonten für Dienstleistungen, alle gewöhnlichen Aufwendungen, Darlehen, das gezeichnete Kapital, Rückstellungen und Abgrenzungsposten sowie Vorauszahlungen. Siehe [Kontenplan](/accountants/chart-of-accounts/).
