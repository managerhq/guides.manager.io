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
| Name, Adresse und Logo des Unternehmens erfassen | `Settings` → `Business Details` | [Installieren und Unternehmen anlegen](/start/install/) |
| Die Basiswährung festlegen | `Settings` → `Currencies` → `Base Currency` | [Währungen einrichten](/currencies/setup/) |
| Datums- und Zahlenformate festlegen | `Settings` → `Date & Number Format` | |
| Die Reiter einschalten, die Sie brauchen | `Customize` | [Ihre Reiter auswählen](/start/tabs/) |
| Die Steuereinrichtung für Ihr Land installieren, falls es eine gibt | `Extensions` in der oberen Leiste | [Erweiterungen](/customize/extensions/) |

## Das Gerüst aufbauen

| Schritt | Wo | Anleitung |
|---|---|---|
| Ertrags- und Aufwandkonten anlegen | `Settings` → `Chart of Accounts` | [Kontenplan](/accountants/chart-of-accounts/) |
| Steuerkennzeichen anlegen, falls Sie Steuern verrechnen oder zurückfordern | `Settings` → `Tax Codes` | [Steuerkennzeichen](/tax/tax-codes/) |
| Bank- und Kassenkonten hinzufügen | `Bank and Cash Accounts` | [Bank- und Kassenkonten](/banking/bank-accounts/) |
| Die Inhaber hinzufügen | `Capital Accounts` | [Kapitalkonten](/assets/capital-accounts/) |
| Kunden und Lieferanten hinzufügen | `Customers`, `Suppliers` | [Kunden](/sales/customers/), [Lieferanten](/purchases/suppliers/) |
| Inventarartikel hinzufügen, falls Sie ein Lager führen | `Inventory Items` | [Grundlagen der Lagerführung](/inventory/basics/) |
| Angestellte und Lohnzahlungsposten hinzufügen, falls Sie Personal haben | `Employees`, `Settings` → `Payslip Items` | [Angestellte](/payroll/employees/) |
| Anlagegüter hinzufügen | `Fixed Assets` | [Anlagevermögen](/assets/fixed-assets/) |

## Ihre Eröffnungssaldi übernehmen

Überspringen Sie diesen Abschnitt, wenn das Unternehmen ganz neu ist.

Wählen Sie ein Startdatum, in der Regel den ersten Tag eines Geschäftsjahres oder eines Monats. Erfassen Sie dann, was das Unternehmen am Vortag besass und schuldete.

| Schritt | Wo |
|---|---|
| Banksalden | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Unbezahlte Rechnungen an Kunden | Erfassen Sie jede unter `Sales Invoices` mit ihrem ursprünglichen Datum |
| Unbezahlte Rechnungen von Lieferanten | Erfassen Sie jede unter `Purchase Invoices` mit ihrem ursprünglichen Datum |
| Lagermengen und Einstandswerte | `Settings` → `Starting Balances` → `Inventory Items` |
| Anlagegüter: Anschaffungskosten und bisherige Abschreibungen | `Settings` → `Starting Balances` → `Fixed Assets` |
| Darlehen, Saldi der Inhaber und andere Bilanzkonten | `Settings` → `Starting Balances` |

Die vollständige Anleitung finden Sie unter [Eröffnungssaldi](/accountants/starting-balances/).

## Dokumente richtig aussehen lassen

| Schritt | Wo | Anleitung |
|---|---|---|
| Automatische Rechnungsnummern und Standard-Zahlungsbedingungen einschalten | `Form Defaults` im Reiter `Sales Invoices` | [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/) |
| Zahlungshinweise auf Rechnungen setzen | `Settings` → `Footers` | [Gestaltungen und Fusszeilen](/customize/themes-and-footers/) |
| E-Mail einrichten | `Settings` → `Email Settings` | [E-Mail](/customize/email/) |

## Ihre Arbeit schützen

| Schritt | Anleitung |
|---|---|
| Ein Backup erstellen und festlegen, wie oft Sie eines erstellen | [Sichern und wiederherstellen](/admin/backup/) |
| In der Server- oder Cloud-Edition Benutzer hinzufügen und festlegen, was jeder tun darf | [Benutzer und Berechtigungen](/admin/users-and-permissions/) |

## Kontrolle

Öffnen Sie den Reiter `Summary`.

- Entspricht `Cash & cash equivalents` der Summe Ihrer echten Banksalden am Startdatum, plus oder minus das, was Sie seither erfasst haben?
- Stimmen `Accounts receivable` und `Accounts payable` mit dem überein, was Kunden Ihnen schulden und was Sie Lieferanten schulden?
- Gibt es eine Zeile `Suspense`? Wenn ja, klicken Sie darauf und bereinigen Sie, was darin steht. Siehe [Das Interimskonto](/accountants/suspense/).
