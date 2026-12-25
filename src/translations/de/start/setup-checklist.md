---
title: "Richtig einrichten"
navTitle: "Checkliste für die Einrichtung"
description: "Eine Checkliste, um ein echtes Unternehmen in Manager einzurichten, in der Reihenfolge, die am wenigsten Nacharbeit verursacht."
sourceHash: "f716d3b98d47"
---
Arbeiten Sie diese Liste einmal durch. Die meisten Schritte dauern eine Minute. Jeder verweist auf die Anleitung, die ihn erklärt.

## Bevor Sie etwas erfassen

| Schritt | Wo | Anleitung |
|---|---|---|
| Namen, Adresse und Logo der Firma eintragen | `Settings` → `Business Details` | [Installieren und Firma anlegen](/start/install/) |
| Die Basiswährung festlegen | `Settings` → `Currencies` → `Base Currency` | [Währungen einrichten](/currencies/setup/) |
| Datums- und Zahlenformate festlegen | `Settings` → `Date & Number Format` | |
| Die benötigten Tabs einschalten | `Customize` | [Tabs auswählen](/start/tabs/) |
| Die Steuereinrichtung für Ihr Land installieren, falls es eine gibt | `Extensions` in der oberen Leiste | [Erweiterungen](/customize/extensions/) |

## Das Grundgerüst aufbauen

| Schritt | Wo | Anleitung |
|---|---|---|
| Ertrags- und Aufwandskonten anlegen | `Settings` → `Chart of Accounts` | [Kontenplan](/accountants/chart-of-accounts/) |
| Steuersätze anlegen, falls Sie Steuern berechnen oder geltend machen | `Settings` → `Tax Codes` | [Steuersätze](/tax/tax-codes/) |
| Bank- und Kassenkonten anlegen | `Bank and Cash Accounts` | [Bank- und Kassenkonten](/banking/bank-accounts/) |
| Die Inhaber anlegen | `Capital Accounts` | [Kapitalkonten](/assets/capital-accounts/) |
| Kunden und Lieferanten anlegen | `Customers`, `Suppliers` | [Kunden](/sales/customers/), [Lieferanten](/purchases/suppliers/) |
| Lagerartikel anlegen, falls Sie ein Lager führen | `Inventory Items` | [Grundlagen der Lagerhaltung](/inventory/basics/) |
| Mitarbeiter und Lohnzahlungsposten anlegen, falls Sie Personal haben | `Employees`, `Settings` → `Payslip Items` | [Mitarbeiter](/payroll/employees/) |
| Sachanlagen anlegen | `Fixed Assets` | [Sachanlagen](/assets/fixed-assets/) |

## Ihre Eröffnungswerte übernehmen

Überspringen Sie diesen Abschnitt, wenn das Unternehmen ganz neu ist.

Wählen Sie ein Startdatum, in der Regel den ersten Tag eines Geschäftsjahres oder eines Monats. Erfassen Sie dann, was das Unternehmen am Tag davor besaß und schuldete.

| Schritt | Wo |
|---|---|
| Banksalden | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Unbezahlte Rechnungen an Kunden | Erfassen Sie jede einzeln unter `Sales Invoices` mit ihrem ursprünglichen Datum |
| Unbezahlte Rechnungen von Lieferanten | Erfassen Sie jede einzeln unter `Purchase Invoices` mit ihrem ursprünglichen Datum |
| Lagermengen und Einstandswerte | `Settings` → `Starting Balances` → `Inventory Items` |
| Sachanlagen: Anschaffungskosten und bisherige Abschreibungen | `Settings` → `Starting Balances` → `Fixed Assets` |
| Darlehen, Salden der Inhaber und andere Bilanzkonten | `Settings` → `Starting Balances` |

Die vollständige Anleitung steht in [Anfangsbestände](/accountants/starting-balances/).

## Belege richtig gestalten

| Schritt | Wo | Anleitung |
|---|---|---|
| Automatische Rechnungsnummern und ein Standard-Zahlungsziel einschalten | `Form Defaults` im Tab `Sales Invoices` | [Listen und Werkzeuge für viele Datensätze](/customize/lists-and-bulk-tools/) |
| Zahlungshinweise auf Rechnungen setzen | `Settings` → `Footers` | [Vorlagen und Fußzeilen](/customize/themes-and-footers/) |
| Den E-Mail-Versand einrichten | `Settings` → `Email Settings` | [E-Mail](/customize/email/) |

## Ihre Arbeit schützen

| Schritt | Anleitung |
|---|---|
| Eine Datensicherung erstellen und festlegen, wie oft Sie eine erstellen | [Sichern und wiederherstellen](/admin/backup/) |
| In der Server- oder Cloud-Edition Benutzer hinzufügen und festlegen, was jeder tun darf | [Benutzer und Berechtigungen](/admin/users-and-permissions/) |

## Prüfen

Öffnen Sie den Tab `Summary`.

- Entspricht der Posten `Cash & cash equivalents` der Summe Ihrer echten Banksalden am Startdatum, zuzüglich oder abzüglich dessen, was Sie seitdem erfasst haben?
- Stimmen die Posten `Accounts receivable` und `Accounts payable` mit dem überein, was Kunden Ihnen schulden und was Sie Lieferanten schulden?
- Gibt es eine Zeile `Suspense`? Wenn ja, klicken Sie darauf und berichtigen Sie, was darin steht. Siehe [Das Interimskonto](/accountants/suspense/).
