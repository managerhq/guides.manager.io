---
title: "Erityistilit"
description: "Joustava paikka lainoille, vakuuksille, takuupidätyksille ja kaikelle muulle, jolle tarvitset monta erillistä saldoa."
sourceHash: "d98f10bb54f2"
---
Joskus tarvitset monta samanlaista tiliä, joilla kullakin on oma saldonsa ja jotka eivät ole asiakkaita, toimittajia, työntekijöitä eivätkä pankkitilejä. Jos jokaiselle luotaisiin tilikarttaan oma tilinsä, taseesi paisuisi sekavaksi. Erityistilit ratkaisevat tämän.

Erityistili toimii kuten asiakas tai toimittaja: sillä on oma saldonsa, ja kaikki samanlaiset erityistilit lasketaan yhteen yhdelle taseen riville.

## Mihin ne sopivat

| Käyttö | Kukin erityistili on | Kontrollitili kuuluu ryhmään |
|---|---|---|
| Ottamasi lainat | Yksi laina | Velat |
| Antamasi lainat | Yksi lainanottaja | Varat |
| Asiakkailta tai vuokralaisilta saamasi vakuudet | Yksi asiakas tai vuokralainen | Velat |
| Maksamasi vakuudet | Yksi vuokranantaja tai toimittaja | Varat |
| Sopimusten takuupidätykset | Yksi sopimus | Varat tai velat |
| Asiakkaiden lukuun hallussa pidettävät varat | Yksi asiakas | Velat |
| Johtajien tai osakkaiden lainatilit | Yksi henkilö | Velat tai varat |
| Lahjakortit ja ostohyvitykset | Yksi kortti tai asiakas | Velat |

Erityistilit ovat ainoastaan tasetilejä. Niitä ei voi käyttää tuloihin tai kuluihin.

## Käyttöönotto

1. Ota `Special Accounts` käyttöön kohdasta `Customize`.
2. Päätä, mihin kohtaan tasetta ne kuuluvat. Oletuksena jokainen erityistili lasketaan yhdelle varojen riville, jonka nimi on `Special Accounts`. Velkoja varten tai eri lajien erottamiseksi luo omia kontrollitilejä: `Settings` → `Control Accounts`, erityistileille, `New Control Account`, ja anna nimeksi esimerkiksi ”Lainat” ja valitse oikea taseryhmä. Katso [Kontrollitilit](/accountants/control-accounts/).
3. Napsauta `New Special Account`.

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Name` | Esimerkiksi ”Laitelaina, First Bank” |
| `Code` | Valinnainen |
| `Currency` | Jos saldoa pidetään ulkomaan valuutassa |
| `Tax Code` | Tilin tapahtumien oletusarvoinen verokoodi, jos sellainen on |
| `Division` | Jos käytät osastoja |
| `Control account` | Kontrollitili, jolle se lasketaan |

## Käyttö

Valitse minkä tahansa kuitin, maksun, laskun tai kirjanpitoviennin rivillä kontrollitili (esimerkiksi ”Lainat”) ja sitten erityistili.

::: example Laina
1. Kontrollitili ”Lainat” velkojen alle. Sen alle erityistili ”Laitelaina, First Bank”.
2. Laina saapuu: 30,000:n kuitti tilille ”Lainat” → ”Laitelaina, First Bank”.
3. Lyhennät joka kuukausi 900, josta 200 on korkoa: maksu, jossa on kaksi riviä, 700 erityistilille ja 200 tilille ”Korkokulut”.

Välilehti `Special Accounts` näyttää jäljellä olevan velan saldon.
:::

::: example Asiakkaan vakuus
1. Kontrollitili ”Asiakkailta saadut vakuudet” velkojen alle. Yksi erityistili asiakasta kohti.
2. Vakuus saatu: kuitti erityistilille.
3. Vakuus palautettu: maksu erityistilille.
:::

::: example Toisen lukuun hallussa pidettävät varat
Isännöitsijä kerää vuokrat hoitamiensa rakennusten omistajille. Hän luo velkojen alle kontrollitilin ”Asiakasvarat” ja yhden erityistilin jokaiselle kiinteistölle. Saatu vuokra kirjataan kiinteistön erityistilille. Omistajalle edelleen maksettu tai kiinteistöön käytetty raha otetaan sieltä. Tase näyttää yhden rivin riippumatta siitä, kuinka montaa kiinteistöä hän hoitaa, ja välilehti `Special Accounts` näyttää, paljonko kutakin varten on hallussa.
:::

::: example Ostohyvitys
1. Kontrollitili ”Ostohyvitykset” velkojen alle. Yksi erityistili jokaista lahjakorttia tai asiakasta kohti.
2. Lahjakortti myydään 400:lla: kuitti erityistilille.
3. Asiakas ostaa jotakin 500:lla ja käyttää kortin: kuitti, jossa on kaksi riviä, 500 myyntitilillesi ja −400 erityistilille. Asiakas maksaa jäljelle jäävät 100.

Erityistili on taas nollassa, joten samaa hyvitystä ei voi käyttää kahdesti. Voit tarkistaa asiakkaan saldon välilehdeltä `Special Accounts`, vaikka hän unohtaisi kortin.
:::

Kun erityistiliä ei enää tarvita, esimerkiksi kun laina on maksettu takaisin, muokkaa sitä ja valitse `Inactive`. Sitä ei voi poistaa, kun tapahtumat viittaavat siihen.

## Erityistili vai jokin muu?

| Tarvitset | Käytä |
|---|---|
| Yhden tai kaksi lainaa | Tavallinen velkatili tilikartassa riittää |
| Monta samanlaista saldoa | Erityistilejä |
| Saldon omistajaa kohti | [Pääomatilejä](/assets/capital-accounts/) |
| Saldon asiakasta kohti tavaroista ja palveluista | [Asiakkaita](/sales/customers/) |
| Asiakkaan ennakkomaksun laskua varten | Asiakkaan omaa tiliä: katso [Maksujen vastaanottaminen](/sales/getting-paid/) |
