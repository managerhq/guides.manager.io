---
title: "Historial, actualitzacions i manteniment"
navTitle: "Historial i actualitzacions"
description: "Vegeu qui ha canviat què i quan, mantingueu Manager al dia i enteneu els números de versió."
sourceHash: "0a3f02673854"
---
## Historial

Manager registra tots els canvis que es fan en una empresa: cada registre creat, modificat o esborrat.

Obriu l'empresa i feu clic a `History` a dalt a la dreta. Cal tenir accés total a l'empresa.

| Columna | Mostra |
|---|---|
| `Timestamp` | Quan |
| `User` | Qui. A l'edició d'escriptori hi ha un sol usuari |
| `Description` | Quin registre |
| `Action` | Creat, actualitzat o esborrat |

Filtreu per usuari, per tipus de registre o per acció. Feu clic a `View` en una fila per veure els valors del registre abans i després, amb els valors antics ratllats.

Per veure l'historial d'un sol registre, obriu el registre amb `View` i feu clic al petit botó `History` que hi ha a la part inferior de la pantalla. Respon a la pregunta «quan es va crear aquesta factura i qui l'ha modificada des d'aleshores?» sense haver de cercar.

Enviar un correu electrònic no és cap canvi a la comptabilitat, de manera que no surt a `History`. Els correus enviats tenen la seva pròpia llista: vegeu més avall.

Usos:

- **Alguna cosa ha canviat i no sabeu per què.** Busqueu el registre a `History` i vegeu qui l'ha canviat i com era abans.
- **S'ha esborrat alguna cosa.** `History` mostra què contenia, de manera que ho podeu tornar a introduir.
- **Cal revertir un canvi.** El botó `Undo`, a la part inferior d'una pàgina de l'historial, torna els canvis que s'hi mostren als valors anteriors. Si una sola acció va modificar diversos registres, es reverteixen tots alhora. Una reversió no es pot desfer, de manera que primer llegiu què hi ha a la pàgina.
- **Revisió.** Un propietari o un comptable pot repassar el que s'ha introduït des de l'última vegada que ho va mirar.

::: warning Abans de desfer
- `Undo` no es limita a l'últim canvi. Podeu desfer qualsevol entrada de la llista, en qualsevol ordre.
- Només funciona si el registre continua tal com el va deixar aquell canvi. Si el registre s'ha tornat a modificar després, no passa res: desfeu primer el canvi posterior, o editeu el registre a mà.
- Una entrada que desfeu desapareix de `History`.
- Els registres fan referència els uns als altres. Desfer la creació d'un actiu fix, per exemple, afecta la factura de compra amb què es va adquirir. Quan altres registres depenen del que revertiu, feu primer una [còpia de seguretat](/admin/backup/).
:::

L'historial forma part del fitxer de l'empresa, de manera que viatja amb les còpies de seguretat.

## Correus i annexos

Al costat de `History`:

- `Emails` mostra tots els correus enviats des de l'empresa, amb el seu estat.
- `Attachments` mostra tots els fitxers adjuntats a qualsevol registre, un cop n'hi ha com a mínim un.

## Actualitzar Manager

Manager es millora contínuament i en surten versions noves sovint. No les necessiteu totes. Actualitzeu quan una versió contingui alguna cosa que voleu, o cada mes o dos per estar al dia.

### Números de versió

Un número de versió és una data i un número de compilació: `26.5.15.3605` és la versió publicada el 15 de maig de 2026. La llista de versions, amb el que ha canviat en cadascuna, és a [www.manager.io/releases](https://www.manager.io/releases/).

La versió que feu servir es mostra en gris a la part inferior de totes les pantalles. A l'edició d'escriptori també és a `Help` → `About`. Indiqueu-la quan demaneu ajuda.

### Edició d'escriptori

1. Feu una [còpia de seguretat](/admin/backup/) de cada empresa.
2. Baixeu la versió actual de [www.manager.io/download](https://www.manager.io/download/).
3. Instal·leu-la damunt de l'antiga. No desinstal·leu res abans. A macOS, arrossegueu el nou Manager a Aplicacions i deixeu que substitueixi la còpia antiga.

La instal·lació no toca les vostres dades. Cada empresa es posa al dia automàticament la primera vegada que l'obriu.

### Edició de servidor

Vegeu [Edició de servidor](/admin/server-edition/).

### Edició al núvol

Sempre funciona amb l'última versió. No cal fer res.

::: warning No es pot tornar enrere
Un cop una versió més nova ha obert una empresa, una versió més antiga ja no l'obrirà. Això és important quan hi intervenen dos ordinadors: si el vostre comptable actualitza i us retorna l'empresa, vosaltres també heu d'actualitzar abans de poder-la importar. L'edició al núvol sempre té l'última versió, de manera que heu d'actualitzar l'edició d'escriptori abans d'importar una còpia de seguretat feta al núvol.

Si mai heu de tornar a una versió més antiga, l'única manera és restaurar una còpia de seguretat feta abans de l'actualització.
:::

## Idioma i aparença

- El selector d'idioma de la barra superior canvia l'idioma de les pantalles de Manager per a vosaltres. No canvia les vostres dades ni el que s'imprimeix amb les vostres pròpies paraules. Manager està disponible en uns setanta idiomes.
- El commutador del mode fosc és al costat.

### Què tradueix un canvi d'idioma i què no

Manager tradueix les seves pròpies paraules: els noms de les pestanyes, les etiquetes dels camps, els botons, els títols dels informes i els noms dels comptes incorporats. No tradueix res del que heu escrit vosaltres: els comptes i els grups que heu creat, els noms dels articles, les descripcions, els noms dels camps personalitzats, els peus de pàgina.

Les etiquetes incorporades dels documents impresos segueixen l'idioma en què treballeu en aquell moment. Per fer una factura en francès per a un client, canvieu al francès, obriu la factura i imprimiu-la o envieu-la per correu electrònic, i després torneu a canviar.

Si treballeu en dos idiomes:

- Poseu nom als vostres comptes en tots dos, per exemple «Donaciones | Donations». Els comptes incorporats es tradueixen sols.
- Escriviu les descripcions, les condicions de pagament i els peus de pàgina en l'idioma de la persona que llegirà el document.
- Canvieu d'un idioma a l'altre i mireu els vostres documents en cadascun abans d'enviar-ne cap.

Amb l'àrab, el dhivehi, l'hebreu, el kurd, el paixtu, el persa o l'urdú, tota la pantalla, i també els vostres documents, van de dreta a esquerra.

## Recuperar espai de disc

A la pantalla `Businesses`, cada empresa mostra la mida del seu fitxer. Feu clic a la mida per arribar a `Vacuum`, que reconstrueix el fitxer i allibera l'espai que han deixat els registres esborrats. Rarament cal.

## Data de bloqueig

Per impedir que es modifiquin els períodes tancats, vegeu [Data de bloqueig](/accountants/lock-date/) («Dia de tancament» a Manager).
