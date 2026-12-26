---
title: "Lietotāji un atļaujas"
description: "Servera un mākoņa izdevumā piešķiriet katram cilvēkam savu pieteikšanās kontu un nosakiet, ko viņš drīkst redzēt un darīt."
sourceHash: "51271923cc98"
---
Darbvirsmas izdevumā ir viens lietotājs, kurš var darīt visu, un pieteikšanās nav vajadzīga. Cilne `Users` tur tikai paziņo, ka daudzlietotāju piekļuvei vajadzīgs servera vai mākoņa izdevums.

**Servera un mākoņa izdevumā** katram cilvēkam ir savs lietotājvārds un parole, un jūs nosakāt, ko katrs drīkst redzēt.

## Divas lomas

| Loma | Var |
|---|---|
| `Administrator` | Redzēt visus uzņēmumus. Pievienot un noņemt uzņēmumus. Pievienot, mainīt un dzēst lietotājus |
| `Restricted user` | Redzēt tikai tos uzņēmumus, ko piešķirat, un katrā no tiem tikai to, ko atļaujat |

Administratoru skaitam jābūt nelielam.

Lietotājs ar lietotājvārdu „administrator” ir iebūvēts. Tas pastāv vienmēr un vienmēr ir administrators. Citiem administratoriem, ko pievienojat pats, ir tādas pašas tiesības.

::: warning Administratori redz visus uzņēmumus
Ja vienā serverī vai mākoņa kontā kārtojat vairāku savstarpēji nesaistītu klientu grāmatvedību, nepadariet klienta darbiniekus par administratoriem: viņi redzētu jūsu pārējos klientus. Personai, kas atbild par uzņēmumu, piešķiriet lomu `Restricted user`, piešķiriet tikai šo uzņēmumu un tajā izvēlieties `Full access`.
:::

## Lietotāja pievienošana

1. Augšējā joslā noklikšķiniet uz `Users`.
2. Noklikšķiniet uz pogas `New User`.

| Lauks | Ko ievadīt |
|---|---|
| `Name` | Personas vārdu |
| `Email address` | Vajadzīga paroles atiestatīšanai pa e-pastu |
| `Username` | To, ko persona ievada, lai pieteiktos. Tas tiek saglabāts ar mazajiem burtiem |
| `Password` | Personas pirmo paroli. Viņa to var nomainīt |
| `Role` | `Administrator` vai `Restricted user` |
| `Businesses` | Ierobežotam lietotājam: kurus uzņēmumus viņš var atvērt |
| `Enforce multi-factor authentication` | Piesakoties jāievada kods no autentifikatora lietotnes |

3. Noklikšķiniet uz pogas `Create`.

Ierobežots lietotājs, kuram piešķirts uzņēmums, var to atvērt, taču tajā neko neredz, kamēr neesat iestatījis viņa atļaujas.

Lietotājam nav jābūt vienam cilvēkam. Komanda, kas dala pienākumus, var lietot kopīgu pieteikšanās kontu, taču tad `History` nevar pateikt, kurš no viņiem veicis izmaiņu.

## Atļauju iestatīšana

Ekrānā `Users` zem lietotāja vārda noklikšķiniet uz uzņēmuma. Vai arī uzņēmumā dodieties uz `Settings` → `User Permissions`.

Izvēlieties lauka `Access type` vērtību:

| Piekļuves veids | Dod |
|---|---|
| `Full access` | Visu šajā uzņēmumā, arī `Backup`, `History`, `Rename` un `Customize` |
| `Custom access` | Tikai to, ko atzīmējat |

Izvēloties `Custom access`, jūs atzīmējat atsevišķas **cilnes**, atsevišķus **pārskatus** un atsevišķus **iestatījumus**. Katrai cilnei izvēlaties līmeni:

| Līmenis | Lietotājs var |
|---|---|
| `View` | Skatīt |
| `View, Create` | Skatīt un pievienot |
| `View, Create, Update` | Skatīt, pievienot un mainīt |
| `View, Create, Update, Delete` | Visu šajā cilnē |

Ja piešķirat piekļuvi cilnei `Bank and Cash Accounts`, varat arī ierobežot lietotāju līdz noteiktiem kontiem.

### Kas var iestatīt atļaujas

Administratori un jebkurš ierobežots lietotājs, kuram uzņēmumā ir `Full access`. Šāds lietotājs pārvalda uzņēmumu pilnībā, arī pārējo tā lietotāju atļaujas, sadaļā `Settings` → `User Permissions`: jānoklikšķina uz `New User Permissions` un precīzi jāieraksta personas `Username`. Vienīgais, ko viņš nevar, ir izveidot lietotājus un piešķirt tiem uzņēmumus. To var tikai administrators.

Atļaujas glabājas uzņēmumā un ir piesaistītas lietotājvārdam. Varat tās sagatavot, pirms lietotājam piešķirts uzņēmums. Tās stājas spēkā, kad administrators to piešķir.

Lietotājs ar piekļuves veidu `Custom access` nevar atvērt `User Permissions`. Ja lietotājs ar pilnu piekļuvi nomaina pats savu piekļuvi uz `Custom access`, viņš to vairs nevar nomainīt atpakaļ. Tas jādara administratoram.

### Piemēri

| Persona | Atļaujas |
|---|---|
| Pārdevēja palīgs, kas izraksta rēķinus | `Customers`: Skatīt, Izveidot, Atjaunināt. `Sales Invoices` un `Sales Quotes`: Skatīt, Izveidot, Atjaunināt. Nekas cits |
| Noliktavas darbinieks | `Inventory Items`: Skatīt. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Skatīt, Izveidot |
| Ražošanas vadītājs | `Inventory Items`: Skatīt. `Production Orders`: Skatīt, Izveidot |
| Debitoru parādu kontrolieris, kas seko maksājumu saņemšanai | `Customers` un `Sales Invoices`: Skatīt. `Receipts`: Skatīt, Izveidot. `Credit Notes` un `Late Payment Fees`: Skatīt, Izveidot, Atjaunināt. Debitoru parādu vecuma pārskats (programmā „Vecākie parādi”). Bez `Summary` |
| Cilvēks, kas kārto personāla lietas | Tikai `Employees` |
| Grāmatvedis, kas veic ikdienas uzskaiti | Lielākā daļa ciļņu ar Skatīt, Izveidot, Atjaunināt, Dzēst. Pārskati. Bez `Settings` → `Lock Date` |
| Jūsu grāmatvedis | `Full access` |
| Īpašnieks, kas vēlas tikai skatīt | `Summary` un pārskati: Skatīt |

Līmenis `View, Create` bez `Update` ir piemērots ierakstiem, kurus pēc ievadīšanas nevajadzētu mainīt, piemēram, kvītīm (cilne „Ieņēmumi”): cilvēks var pievienot kvīti, bet labot to jālūdz kādam citam. Sensitīvas cilnes, piemēram, `Capital Accounts` un `Payslips`, var atstāt īpašniekiem.

Cilvēks, kuram nav piekļuves cilnei, šo cilni neredz. Cilvēks bez piekļuves cilnei `Summary` un pārskatiem nevar redzēt jūsu peļņu.

## Pārbaudiet, ko lietotājs redz

Ekrānā `Users` poga `Impersonate` piesaka jūs kā šo lietotāju, un jūs redzat tieši to, ko redz viņš. Lai atgrieztos savā kontā, izejiet.

## Pieteikšanās

Lietotāji atver jūsu servera vai mākoņa konta adresi, ievada lietotājvārdu, noklikšķina uz `Next`, tad ievada paroli un noklikšķina uz `Login`.

### Daudzfaktoru autentifikācija

Ja ir atzīmēta izvēles rūtiņa `Enforce multi-factor authentication`, lietotājam nākamajā pieteikšanās reizē tiek parādīts QR kods. Viņš to noskenē ar autentifikatora lietotni savā tālrunī. Turpmāk, lai pieteiktos, vajadzīgs arī sešciparu kods no lietotnes.

Ieslēdziet to vismaz administratoriem.

### Paroles

- Lietotāji paši maina savu paroli, augšējā joslā noklikšķinot uz sava vārda.
- Administrators ekrānā `Users` var iestatīt jaunu paroli jebkuram lietotājam.
- Servera izdevumā pieteikšanās ekrānā parādās saite `Forgot password?`, ja serveris ir iestatīts e-pasta sūtīšanai. Skatiet [Servera izdevums](/admin/server-edition/).

## Kad kāds aiziet

Ekrānā `Users` izdzēsiet viņa lietotāju vai nomainiet paroli. Viņa ievadītais paliek, un `History` joprojām rāda pie tā viņa vārdu.

## Kas ko darījis

`History` katra uzņēmuma augšējā labajā stūrī reģistrē katru izveidi, izmaiņu un dzēšanu ar lietotāja vārdu un laiku. Skatiet [Vēsture, atjauninājumi un uzturēšana](/admin/history-and-updates/).

## Jūsu logotips pieteikšanās ekrānā

Ekrānā `Users` attēla poga blakus pogai `New User` ļauj augšupielādēt logotipu, kas tiek rādīts pieteikšanās lapā. Failam jābūt PNG formātā un mazākam par 1 MB.

Visai instalācijai ir viens pieteikšanās logotips. To redz ikviens jebkura uzņēmuma lietotājs, tāpēc grāmatvedības birojs, kas mitina savus klientus, tur var rādīt pats savu logotipu. Tam nav nekāda sakara ar logotipu, kas tiek drukāts uz uzņēmuma dokumentiem un ko iestata sadaļā `Settings` → `Business Details`.

## Klienti, kas skatās paši savus rēķinus

Tā ir cita funkcija: klientu portāls. Skatiet [Klienti](/sales/customers/).
