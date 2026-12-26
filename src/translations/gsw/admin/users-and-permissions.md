---
title: "Benutzer und Berechtigungen"
description: "Geben Sie in der Server- und der Cloud-Edition jeder Person eine eigene Anmeldung und legen Sie fest, was sie sehen und tun darf."
sourceHash: "51271923cc98"
---
Die Desktop-Edition hat einen einzigen Benutzer, der alles darf, und keine Anmeldung. Der Reiter `Users` sagt Ihnen dort nur, dass der Mehrbenutzerzugriff die Server- oder die Cloud-Edition voraussetzt.

In der **Server- und der Cloud-Edition** hat jede Person einen eigenen Benutzernamen und ein eigenes Passwort, und Sie legen fest, was jede sehen darf.

## Zwei Rollen

| Rolle | Darf |
|---|---|
| `Administrator` | Jedes Unternehmen sehen. Unternehmen hinzufügen und entfernen. Benutzer hinzufügen, ändern und entfernen |
| `Restricted user` | Nur die Unternehmen sehen, die Sie zuweisen, und in jedem nur das, was Sie erlauben |

Halten Sie die Zahl der Administratoren klein.

Der Benutzer mit dem Benutzernamen «administrator» ist fest eingebaut. Es gibt ihn immer, und er ist immer Administrator. Andere Administratoren, die Sie selbst hinzufügen, haben dieselben Befugnisse.

::: warning Administratoren sehen jedes Unternehmen
Wenn Sie die Buchhaltung mehrerer voneinander unabhängiger Kunden auf einem Server oder in einem Cloud-Konto führen, machen Sie die Mitarbeitenden eines Kunden nicht zu Administratoren: Sie würden Ihre anderen Kunden sehen. Geben Sie der Person, die für ein Unternehmen verantwortlich ist, die Rolle `Restricted user`, weisen Sie ihr nur dieses Unternehmen zu und erteilen Sie ihr dafür `Full access`.
:::

## Einen Benutzer hinzufügen

1. Klicken Sie in der oberen Leiste auf `Users`.
2. Klicken Sie auf `New User`.

| Feld | Was Sie eingeben |
|---|---|
| `Name` | Den Namen der Person |
| `Email address` | Nötig, um das Passwort per E-Mail zurückzusetzen |
| `Username` | Was die Person bei der Anmeldung eintippt. Er wird in Kleinbuchstaben gespeichert |
| `Password` | Ihr erstes Passwort. Sie kann es ändern |
| `Role` | `Administrator` oder `Restricted user` |
| `Businesses` | Bei einem eingeschränkten Benutzer: welche Unternehmen er öffnen darf |
| `Enforce multi-factor authentication` | Verlangt bei der Anmeldung einen Code aus einer Authentifizierungs-App |

3. Klicken Sie auf `Create`.

Ein eingeschränkter Benutzer, dem ein Unternehmen zugewiesen wurde, kann es öffnen, sieht darin aber nichts, bis Sie seine Berechtigungen festlegen.

Ein Benutzer muss nicht eine einzelne Person sein. Ein Team, das sich Aufgaben teilt, kann sich auch eine Anmeldung teilen. `History` kann Ihnen dann aber nicht sagen, wer von ihnen eine Änderung vorgenommen hat.

## Berechtigungen festlegen

Klicken Sie auf dem Bildschirm `Users` unter dem Namen des Benutzers auf ein Unternehmen. Oder gehen Sie im Unternehmen selbst zu `Settings` → `User Permissions`.

Wählen Sie die Einstellung für `Access type`:

| Zugriffsart | Gewährt |
|---|---|
| `Full access` | Alles in diesem Unternehmen, einschliesslich `Backup`, `History`, `Rename` und `Customize` |
| `Custom access` | Nur das, was Sie ankreuzen |

Mit `Custom access` kreuzen Sie einzelne **Reiter**, einzelne **Berichte** und einzelne **Einstellungen** an. Für jeden Reiter wählen Sie eine Stufe:

| Stufe | Der Benutzer darf |
|---|---|
| `View` | Ansehen |
| `View, Create` | Ansehen und hinzufügen |
| `View, Create, Update` | Ansehen, hinzufügen und ändern |
| `View, Create, Update, Delete` | Alles in diesem Reiter |

Wenn Sie Zugriff auf `Bank and Cash Accounts` geben, können Sie den Benutzer zudem auf bestimmte Konten beschränken.

### Wer Berechtigungen festlegen darf

Administratoren und jeder eingeschränkte Benutzer, der für das Unternehmen `Full access` hat. Ein solcher Benutzer verwaltet das Unternehmen vollständig, einschliesslich der Berechtigungen seiner anderen Benutzer, unter `Settings` → `User Permissions`: Er klickt auf `New User Permissions` und tippt im Feld `Username` den Benutzernamen der Person genau ein. Was er nicht kann: Benutzer anlegen oder ihnen Unternehmen zuweisen. Das kann nur ein Administrator.

Berechtigungen werden im Unternehmen gespeichert, und zwar zum Benutzernamen. Sie können sie vorbereiten, bevor dem Benutzer das Unternehmen zugewiesen wurde. Wirksam werden sie, sobald ein Administrator es zuweist.

Ein Benutzer mit `Custom access` kann `User Permissions` nicht öffnen. Wenn ein Benutzer mit Vollzugriff seinen eigenen Zugriff auf `Custom access` umstellt, kann er das nicht mehr rückgängig machen. Das muss ein Administrator tun.

### Beispiele

| Person | Berechtigungen |
|---|---|
| Eine Verkaufsassistentin, die Rechnungen ausstellt | `Customers`: ansehen, erstellen, aktualisieren. `Sales Invoices` und `Sales Quotes`: ansehen, erstellen, aktualisieren. Sonst nichts |
| Ein Lagermitarbeiter | `Inventory Items`: ansehen. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: ansehen, erstellen |
| Ein Produktionsleiter | `Inventory Items`: ansehen. `Production Orders`: ansehen, erstellen |
| Eine Debitorenbuchhalterin, die Zahlungen eintreibt | `Customers` und `Sales Invoices`: ansehen. `Receipts`: ansehen, erstellen. `Credit Notes` und `Late Payment Fees`: ansehen, erstellen, aktualisieren. Der Bericht «Betagte Forderungen» über die Fälligkeit der Debitoren. Kein Zugriff auf `Summary` |
| Jemand, der die Personaldossiers führt | Nur `Employees` |
| Ein Buchhalter | Die meisten Reiter mit ansehen, erstellen, aktualisieren, löschen. Berichte. Kein Zugriff auf `Settings` → `Lock Date` (das Sperrdatum) |
| Ihr Treuhänder | `Full access` |
| Ein Inhaber, der nur Einsicht nehmen will | `Summary` und Berichte: ansehen |

`View, Create` ohne `Update` eignet sich für Datensätze, die nach der Erfassung nicht mehr verändert werden sollen, etwa Quittungen: Die Person kann eine hinzufügen, muss aber jemand anderen bitten, sie zu korrigieren. Heikle Reiter wie `Capital Accounts` und `Payslips` können den Inhabern vorbehalten bleiben.

Wer keinen Zugriff auf einen Reiter hat, sieht den Reiter nicht. Wer keinen Zugriff auf `Summary` und die Berichte hat, kann Ihren Gewinn nicht sehen.

## Prüfen, was ein Benutzer sieht

Auf dem Bildschirm `Users` meldet Sie die Schaltfläche `Impersonate` (gemeint ist: als dieser Benutzer anmelden) als dieser Benutzer an, sodass Sie genau das sehen, was er sieht. Melden Sie sich ab, um zu Ihrem eigenen Konto zurückzukehren.

## Anmelden

Die Benutzer rufen die Adresse Ihres Servers oder Ihres Cloud-Kontos auf, geben ihren Benutzernamen ein, klicken auf `Next`, geben dann ihr Passwort ein und klicken auf `Login`.

### Multi-Faktor-Authentifizierung

Ist `Enforce multi-factor authentication` aktiviert, wird dem Benutzer bei der nächsten Anmeldung ein QR-Code angezeigt. Er scannt ihn mit einer Authentifizierungs-App auf seinem Telefon. Von da an braucht es für die Anmeldung zusätzlich den sechsstelligen Code aus der App.

Schalten Sie sie mindestens für Administratoren ein.

### Passwörter

- Benutzer ändern ihr eigenes Passwort, indem sie in der oberen Leiste auf ihren Namen klicken.
- Ein Administrator kann auf dem Bildschirm `Users` für jeden ein neues Passwort festlegen.
- In der Server-Edition erscheint auf dem Anmeldebildschirm der Link `Forgot password?`, wenn der Server für den E-Mail-Versand eingerichtet wurde. Siehe [Server-Edition](/admin/server-edition/).

## Wenn jemand das Unternehmen verlässt

Löschen Sie den Benutzer auf dem Bildschirm `Users` oder ändern Sie sein Passwort. Was er erfasst hat, bleibt bestehen, und `History` zeigt weiterhin seinen Namen dazu an.

## Wer was getan hat

`History`, oben rechts in jedem Unternehmen, zeichnet jede Erstellung, Änderung und Löschung mit dem Namen des Benutzers und der Uhrzeit auf. Siehe [Verlauf, Updates und Wartung](/admin/history-and-updates/).

## Ihr Logo auf dem Anmeldebildschirm

Auf dem Bildschirm `Users` können Sie über die Bildschaltfläche neben `New User` ein Logo hochladen, das auf der Anmeldeseite angezeigt wird. Die Datei muss ein PNG sein und kleiner als 1 MB.

Es gibt ein einziges Anmeldelogo für die ganze Installation. Jeder Benutzer jedes Unternehmens sieht es. Ein Treuhandbüro, das seine Kunden hostet, kann dort also sein eigenes Logo zeigen. Mit dem Logo, das auf die Belege eines Unternehmens gedruckt wird, hat es nichts zu tun: Jenes wird unter `Settings` → `Business Details` festgelegt.

## Kunden, die ihre eigenen Rechnungen ansehen

Das ist eine andere Funktion: ein Kundenportal. Siehe [Kunden](/sales/customers/).
