---
title: "Benutzer und Berechtigungen"
description: "Geben Sie in der Server- und der Cloud-Edition jeder Person eine eigene Anmeldung und legen Sie fest, was sie sehen und tun darf."
sourceHash: "51271923cc98"
---
Die Desktop-Edition hat einen einzigen Benutzer, der alles darf, und keine Anmeldung. Der Tab `Users` weist dort nur darauf hin, dass der Mehrbenutzerzugriff die Server- oder die Cloud-Edition erfordert.

In der **Server- und der Cloud-Edition** hat jede Person einen eigenen Benutzernamen und ein eigenes Kennwort, und Sie legen fest, was jede sehen darf.

## Zwei Rollen

| Rolle | Darf |
|---|---|
| `Administrator` | Jede Firma sehen. Firmen hinzufügen und löschen. Benutzer anlegen, ändern und löschen |
| `Restricted user` | Nur die Firmen sehen, die Sie zuweisen, und in jeder nur das, was Sie erlauben |

Halten Sie die Zahl der Administratoren klein.

Der Benutzer mit dem Benutzernamen „administrator“ ist eingebaut. Es gibt ihn immer, und er ist immer Administrator. Weitere Administratoren, die Sie selbst anlegen, haben dieselben Rechte.

::: warning Administratoren sehen jede Firma
Wenn Sie auf einem Server oder in einem Cloud-Konto die Bücher mehrerer Mandanten führen, die nichts miteinander zu tun haben, machen Sie die Mitarbeiter eines Mandanten nicht zu Administratoren: Sie würden Ihre anderen Mandanten sehen. Geben Sie der Person, die für eine Firma verantwortlich ist, die Rolle `Restricted user`, weisen Sie ihr nur diese Firma zu und geben Sie ihr darauf die Zugriffsart `Full access`.
:::

## Einen Benutzer anlegen

1. Klicken Sie in der oberen Leiste auf `Users`.
2. Klicken Sie auf `New User`.

| Feld | Was Sie eingeben |
|---|---|
| `Name` | Den Namen der Person |
| `Email address` | Wird für das Zurücksetzen des Kennworts per E-Mail gebraucht |
| `Username` | Was die Person bei der Anmeldung eintippt. Er wird in Kleinbuchstaben gespeichert |
| `Password` | Das erste Kennwort der Person. Sie kann es ändern |
| `Role` | `Administrator` oder `Restricted user` |
| `Businesses` | Bei einem Benutzer mit eingeschränkten Rechten: welche Firmen er öffnen darf |
| `Enforce multi-factor authentication` | Verlangt bei der Anmeldung einen Code aus einer Authenticator-App |

3. Klicken Sie auf `Create`.

Ein Benutzer mit eingeschränkten Rechten, dem eine Firma zugewiesen wurde, kann sie öffnen, sieht darin aber nichts, bis Sie seine Berechtigungen festlegen.

Ein Benutzer muss nicht eine einzelne Person sein. Ein Team, das sich Aufgaben teilt, kann sich eine Anmeldung teilen. Dann kann Ihnen `History` aber nicht sagen, wer aus dem Team eine Änderung vorgenommen hat.

## Berechtigungen festlegen

Klicken Sie auf dem Bildschirm `Users` unter dem Namen des Benutzers auf eine Firma. Oder gehen Sie innerhalb der Firma zu `Settings` → `User Permissions`.

Wählen Sie im Feld `Access type`:

| Zugriffsart | Gewährt |
|---|---|
| `Full access` | Alles in dieser Firma, einschließlich `Backup`, `History`, `Rename` und `Customize` |
| `Custom access` | Nur das, was Sie ankreuzen |

Bei `Custom access` kreuzen Sie einzelne **Tabs**, einzelne **Berichte** und einzelne **Einstellungen** an. Für jeden Tab wählen Sie eine Stufe:

| Stufe | Der Benutzer darf |
|---|---|
| `View` | Ansehen |
| `View, Create` | Ansehen und hinzufügen |
| `View, Create, Update` | Ansehen, hinzufügen und ändern |
| `View, Create, Update, Delete` | Alles in diesem Tab |

Wenn Sie Zugriff auf `Bank and Cash Accounts` geben, können Sie den Benutzer außerdem auf bestimmte Konten beschränken.

### Wer Berechtigungen festlegen darf

Administratoren und jeder Benutzer mit eingeschränkten Rechten, der für die Firma die Zugriffsart `Full access` hat. Ein solcher Benutzer verwaltet die Firma vollständig, auch die Berechtigungen ihrer anderen Benutzer, unter `Settings` → `User Permissions`: Klicken Sie auf `New User Permissions` und geben Sie im Feld `Username` den Benutzernamen der Person genau ein. Was er nicht kann: Benutzer anlegen oder ihnen Firmen zuweisen. Das kann nur ein Administrator.

Berechtigungen werden in der Firma gespeichert, zum jeweiligen Benutzernamen. Sie können sie vorbereiten, bevor dem Benutzer die Firma zugewiesen wurde. Wirksam werden sie, sobald ein Administrator sie zuweist.

Ein Benutzer mit der Zugriffsart `Custom access` kann `User Permissions` nicht öffnen. Ändert ein Benutzer mit Vollzugriff seinen eigenen Zugriff auf `Custom access`, kann er das nicht selbst zurückändern. Das muss ein Administrator tun.

### Beispiele

| Person | Berechtigungen |
|---|---|
| Eine Vertriebsassistenz, die Rechnungen schreibt | `Customers`: Anzeigen, Erstellen, Aktualisieren. `Sales Invoices` und `Sales Quotes`: Anzeigen, Erstellen, Aktualisieren. Sonst nichts |
| Ein Lagermitarbeiter | `Inventory Items`: Anzeigen. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Anzeigen, Erstellen |
| Ein Produktionsleiter | `Inventory Items`: Anzeigen. `Production Orders`: Anzeigen, Erstellen |
| Ein Mitarbeiter im Forderungsmanagement, der Zahlungen anmahnt | `Customers` und `Sales Invoices`: Anzeigen. `Receipts`: Anzeigen, Erstellen. `Credit Notes` und `Late Payment Fees`: Anzeigen, Erstellen, Aktualisieren. Der Bericht über Forderungen nach Fälligkeit. Kein Zugriff auf `Summary` |
| Jemand, der die Personalunterlagen führt | Nur `Employees` |
| Ein Sachbearbeiter in der Buchhaltung | Die meisten Tabs mit Anzeigen, Erstellen, Aktualisieren, Löschen. Berichte. Kein Zugriff auf `Settings` → `Lock Date` |
| Ihr Buchhalter | `Full access` |
| Ein Inhaber, der nur hineinsehen möchte | `Summary` und Berichte: Anzeigen |

`View, Create` ohne `Update` eignet sich für Datensätze, die nach der Erfassung nicht mehr verändert werden sollen, etwa Zahlungseingänge: Die Person kann einen hinzufügen, muss aber jemand anderen bitten, ihn zu korrigieren. Sensible Tabs wie `Capital Accounts` und `Payslips` können den Inhabern vorbehalten bleiben.

Wer keinen Zugriff auf einen Tab hat, sieht den Tab nicht. Wer keinen Zugriff auf `Summary` und die Berichte hat, kann Ihren Gewinn nicht sehen.

## Prüfen, was ein Benutzer sieht

Auf dem Bildschirm `Users` meldet `Impersonate` Sie als dieser Benutzer an, sodass Sie genau sehen, was er sieht. Melden Sie sich ab, um zu Ihrem eigenen Konto zurückzukehren.

## Anmelden

Benutzer rufen die Adresse Ihres Servers oder Cloud-Kontos auf, geben ihren Benutzernamen ein, klicken auf `Next`, geben dann ihr Kennwort ein und klicken auf `Login`.

### Multi-Faktor-Authentifizierung

Ist `Enforce multi-factor authentication` aktiviert, wird dem Benutzer bei der nächsten Anmeldung ein QR-Code angezeigt. Er scannt ihn mit einer Authenticator-App auf seinem Telefon. Von da an ist für die Anmeldung zusätzlich der sechsstellige Code aus der App nötig.

Schalten Sie sie mindestens für Administratoren ein.

### Kennwörter

- Benutzer ändern ihr eigenes Kennwort, indem sie in der oberen Leiste auf ihren Namen klicken.
- Ein Administrator kann auf dem Bildschirm `Users` für jeden ein neues Kennwort festlegen.
- In der Server-Edition erscheint auf dem Anmeldebildschirm der Link `Forgot password?`, wenn der Server für den E-Mail-Versand eingerichtet ist. Siehe [Server-Edition](/admin/server-edition/).

## Wenn jemand ausscheidet

Löschen Sie den Benutzer auf dem Bildschirm `Users` oder ändern Sie sein Kennwort. Was er erfasst hat, bleibt erhalten, und `History` zeigt weiterhin seinen Namen dazu.

## Wer hat was getan

`History`, oben rechts in jeder Firma, zeichnet jedes Anlegen, Ändern und Löschen mit dem Namen des Benutzers und der Uhrzeit auf. Siehe [Verlauf, Aktualisierungen und Wartung](/admin/history-and-updates/).

## Ihr Logo auf dem Anmeldebildschirm

Auf dem Bildschirm `Users` können Sie über die Bildschaltfläche neben `New User` ein Logo hochladen, das auf der Anmeldeseite angezeigt wird. Die Datei muss eine PNG-Datei mit weniger als 1 MB sein.

Es gibt ein Anmeldelogo für die gesamte Installation. Jeder Benutzer jeder Firma sieht es. Eine Buchhaltungskanzlei, die ihre Mandanten hostet, kann dort also ihr eigenes Logo zeigen. Mit dem Logo, das auf den Belegen einer Firma gedruckt wird, hat es nichts zu tun. Dieses wird unter `Settings` → `Business Details` festgelegt.

## Kunden, die ihre eigenen Rechnungen ansehen

Das ist eine andere Funktion: ein Kundenportal. Siehe [Kunden](/sales/customers/).
