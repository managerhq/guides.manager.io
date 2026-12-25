---
title: "Gebruikers en rechten"
description: "Geef in de server- en de cloudeditie iedereen een eigen login en bepaal wat hij of zij mag zien en doen."
sourceHash: "51271923cc98"
---
De desktopeditie heeft één gebruiker, die alles kan, en geen login. Het tabblad `Users` vertelt je daar alleen dat je voor toegang met meerdere gebruikers de server- of de cloudeditie nodig hebt.

In de **server- en de cloudeditie** heeft iedereen een eigen gebruikersnaam en wachtwoord, en bepaal jij wat ieder mag zien.

## Twee rollen

| Rol | Kan |
|---|---|
| `Administrator` | Elk bedrijf zien. Bedrijven toevoegen en verwijderen. Gebruikers toevoegen, wijzigen en verwijderen |
| `Restricted user` | Alleen de bedrijven zien die je toewijst, en binnen elk bedrijf alleen wat je toestaat |

Houd het aantal beheerders klein.

De gebruiker met de gebruikersnaam “administrator” is ingebouwd. Hij bestaat altijd en is altijd beheerder. Andere beheerders, die je zelf toevoegt, hebben dezelfde bevoegdheden.

::: warning Beheerders zien elk bedrijf
Als je op één server of in één cloudaccount de boekhouding voert van meerdere klanten die niets met elkaar te maken hebben, maak het personeel van een klant dan geen beheerder: het zou je andere klanten zien. Geef degene die de leiding heeft over een bedrijf de rol `Restricted user`, wijs alleen dat bedrijf toe en geef er `Full access` toe.
:::

## Een gebruiker toevoegen

1. Klik op `Users` in de bovenste balk.
2. Klik op `New User`.

| Veld | Wat je invult |
|---|---|
| `Name` | De naam van de persoon |
| `Email address` | Nodig om het wachtwoord per e-mail opnieuw in te stellen |
| `Username` | Wat de gebruiker intypt om in te loggen. De naam wordt in kleine letters opgeslagen |
| `Password` | Het eerste wachtwoord. De gebruiker kan het wijzigen |
| `Role` | `Administrator` of `Restricted user` |
| `Businesses` | Voor een gebruiker met beperkte rechten: welke bedrijven hij of zij kan openen |
| `Enforce multi-factor authentication` | Vereist bij het inloggen een code uit een authenticator-app |

3. Klik op `Create`.

Een gebruiker met beperkte rechten aan wie een bedrijf is toegewezen, kan het openen, maar ziet er niets in totdat je de rechten instelt.

Een gebruiker hoeft niet één persoon te zijn. Een team dat taken deelt, kan een login delen, maar `History` kan je dan niet vertellen wie van hen een wijziging heeft aangebracht.

## Rechten instellen

Klik op het scherm `Users` op een bedrijf onder de naam van de gebruiker. Of ga binnen het bedrijf naar `Settings` → `User Permissions`.

Kies bij `Access type`:

| Type toegang | Geeft |
|---|---|
| `Full access` | Alles in dat bedrijf, ook `Backup`, `History`, `Rename` en `Customize` |
| `Custom access` | Alleen wat je aanvinkt |

Met `Custom access` vink je afzonderlijke **tabbladen**, afzonderlijke **rapporten** en afzonderlijke **instellingen** aan. Voor elk tabblad kies je een niveau:

| Niveau | De gebruiker kan |
|---|---|
| `View` | Kijken |
| `View, Create` | Kijken en toevoegen |
| `View, Create, Update` | Kijken, toevoegen en wijzigen |
| `View, Create, Update, Delete` | Alles op dat tabblad |

Geef je toegang tot `Bank and Cash Accounts`, dan kun je de gebruiker ook tot bepaalde rekeningen beperken.

### Wie rechten kan instellen

Beheerders, en elke gebruiker met beperkte rechten die `Full access` tot het bedrijf heeft. Zo'n gebruiker beheert het bedrijf volledig, ook de rechten van de andere gebruikers ervan, onder `Settings` → `User Permissions`: klik op `New User Permissions` en typ de `Username` van de persoon exact over. Wat zo'n gebruiker niet kan, is gebruikers aanmaken of bedrijven aan hen toewijzen. Dat kan alleen een beheerder.

Rechten worden in het bedrijf zelf opgeslagen, bij de gebruikersnaam. Je kunt ze klaarzetten voordat de gebruiker het bedrijf heeft gekregen. Ze gaan in zodra een beheerder het toewijst.

Een gebruiker met `Custom access` kan `User Permissions` niet openen. Als een gebruiker met volledige toegang de eigen toegang wijzigt in `Custom access`, kan hij of zij dat niet meer terugdraaien. Dat moet een beheerder doen.

### Voorbeelden

| Persoon | Rechten |
|---|---|
| Een verkoopmedewerker die facturen opmaakt | `Customers`: Weergeven, Aanmaken, Bijwerken. `Sales Invoices` en `Sales Quotes`: Weergeven, Aanmaken, Bijwerken. Verder niets |
| Een magazijnmedewerker | `Inventory Items`: Weergeven. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Weergeven, Aanmaken |
| Een productieleider | `Inventory Items`: Weergeven. `Production Orders`: Weergeven, Aanmaken |
| Een debiteurenbeheerder die betalingen najaagt | `Customers` en `Sales Invoices`: Weergeven. `Receipts`: Weergeven, Aanmaken. `Credit Notes` en `Late Payment Fees`: Weergeven, Aanmaken, Bijwerken. Het rapport Openstaande Vorderingen. Geen `Summary` |
| Iemand die de personeelsgegevens bijhoudt | Alleen `Employees` |
| Een boekhouder | De meeste tabbladen met Weergeven, Aanmaken, Bijwerken, Verwijderen. Rapporten. Geen `Settings` → `Lock Date` |
| Je accountant | `Full access` |
| Een eigenaar die alleen wil meekijken | `Summary` en rapporten: Weergeven |

`View, Create` zonder `Update` past bij records die na invoer niet meer mogen veranderen, zoals ontvangsten: de persoon kan er een toevoegen, maar moet iemand anders vragen om hem te corrigeren. Gevoelige tabbladen, zoals `Capital Accounts` en `Payslips`, kun je aan de eigenaren overlaten.

Wie geen toegang heeft tot een tabblad, ziet dat tabblad niet. Wie geen toegang heeft tot `Summary` en de rapporten, kan je winst niet zien.

## Controleren wat een gebruiker ziet

Op het scherm `Users` logt `Impersonate` je in als die gebruiker, zodat je precies ziet wat hij of zij ziet. Log uit om naar je eigen account terug te keren.

## Inloggen

Gebruikers gaan naar het adres van je server of cloudaccount, vullen hun gebruikersnaam in, klikken op `Next`, vullen daarna hun wachtwoord in en klikken op `Login`.

### Multifactorauthenticatie

Als `Enforce multi-factor authentication` is aangevinkt, krijgt de gebruiker bij de volgende login een QR-code te zien. Die scant hij of zij met een authenticator-app op de telefoon. Vanaf dat moment is voor het inloggen ook de zescijferige code uit de app nodig.

Zet dit in elk geval aan voor beheerders.

### Wachtwoorden

- Gebruikers wijzigen hun eigen wachtwoord door op hun naam in de bovenste balk te klikken.
- Een beheerder kan op het scherm `Users` voor iedereen een nieuw wachtwoord instellen.
- In de servereditie verschijnt op het inlogscherm een link `Forgot password?` als de server is ingesteld om e-mail te versturen. Zie [Servereditie](/admin/server-edition/).

## Als iemand vertrekt

Verwijder de gebruiker op het scherm `Users`, of wijzig het wachtwoord. Wat hij of zij heeft ingevoerd, blijft staan, en `History` toont de naam er nog steeds bij.

## Wie heeft wat gedaan

`History`, rechtsboven in elk bedrijf, legt elke aanmaak, wijziging en verwijdering vast met de naam van de gebruiker en het tijdstip. Zie [Historie, updates en onderhoud](/admin/history-and-updates/).

## Je logo op het inlogscherm

Op het scherm `Users` kun je met de afbeeldingsknop naast `New User` een logo uploaden dat op de inlogpagina wordt getoond. Het bestand moet een PNG zijn die kleiner is dan 1 MB.

Er is één inloglogo voor de hele installatie. Elke gebruiker van elk bedrijf ziet het, dus een administratiekantoor dat zijn klanten host, kan daar zijn eigen logo tonen. Het heeft niets te maken met het logo dat op de documenten van een bedrijf wordt afgedrukt; dat stel je in onder `Settings` → `Business Details`.

## Klanten die hun eigen facturen bekijken

Dat is een andere functie: een klantportaal. Zie [Klanten](/sales/customers/).
