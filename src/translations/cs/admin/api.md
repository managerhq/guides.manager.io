---
title: "API a přístupové tokeny"
navTitle: "API"
description: "Umožněte jinému softwaru číst a zapisovat vaše data v Manageru. Co API umí, jak se program přihlašuje a kde najdete referenční dokumentaci."
sourceHash: "71ce3c43e84a"
---
Manager má programové rozhraní, API, přes které může s vašimi daty pracovat jiný software: internetový obchod, který vytváří faktury, skript, který importuje transakce, nebo reportovací nástroj, který čte zůstatky.

API potřebujete jen tehdy, když vy nebo vývojář, který pro vás pracuje, propojujete Manager s něčím dalším. Nejvíc se hodí v serverové a cloudové edici, ke kterým se jiný software dostane po síti.

## Co umí

Skoro všechno, co formuláře:

- **Číst** seznamy i jednotlivé záznamy: zákazníky, faktury, příjmy, skladové položky, nastavení.
- **Vytvářet, upravovat a mazat** je.
- **Číst sestavy** a přehledy.
- **Nahrávat přílohy.**

Program přihlášený jako uživatel může dělat to, co má tento uživatel povoleno: uživatel, který nemůže mazat příjmy na obrazovce, je nemůže smazat ani přes API.

S datem uzamčení je to jinak. Kontrolují ho formuláře na obrazovce, ne API, takže program může do uzamčeného období přesto zapisovat. Pokud vám na tom záleží, zabudujte tuto kontrolu do svého programu.

## Jak vypadají požadavky

Požadavky jsou běžné požadavky HTTPS, které posílají a přijímají JSON. Záznamy se identifikují klíčem a pole, která odkazují na jiné záznamy, například zákazník na faktuře, obsahují klíč toho záznamu.

V hrubých rysech:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Přihlášení.** V serverové a cloudové edici posílejte s každým požadavkem uživatelské jméno a heslo uživatele Manageru pomocí ověřování HTTP Basic. Vytvořte pro program uživatele a dejte mu jen ten přístup, který potřebuje. Desktopová edice nemá uživatele a přihlášení nevyžaduje.
- **Výběr firmy.** Název firmy uveďte v parametru dotazu ``business`` nebo v hlavičce ``Manager-Business``. ``GET /api4/businesses`` vypíše firmy a název firmy nepotřebuje.

Když posíláte požadavky rychleji, než je server ochoten přijímat, odpoví stavem 429 a požádá vás, abyste to po sekundě zkusili znovu.

## Referenční dokumentace

Každá operace má vlastní specifikaci s výčtem polí, která jednotlivé záznamy mají, a to ve formátu OpenAPI, který umí číst většina vývojářských nástrojů. Specifikace jsou zveřejněny na [www.manager.io](https://www.manager.io/extend/).

Vaše vlastní instalace poskytuje stejné specifikace pro verzi, kterou používáte, na adrese ``/openapi/<operation>.json``. Přesné cesty a názvy polí hledejte v nich: generují se přímo ze softwaru a jsou vždy aktuální.

## Přístupové tokeny

Přístupový token je starší způsob, jak se program přihlašuje: tajný klíč, který patří jedné firmě a nahrazuje uživatelské jméno a heslo. Současné API na adrese ``/api4`` přístupové tokeny nepřijímá. Pro nové programy používejte uživatelské jméno a heslo.

Pokud máte program, který už token používá:

1. Otevřete firmu a přejděte na `Settings` → `Access Tokens`.
2. Klikněte na `New Access Token` a dejte tokenu název, ze kterého je zřejmé, k čemu slouží, například „Internetový obchod“.
3. Otevřete token. Obrazovka ukáže adresu, na kterou se posílají požadavky, a tajný klíč. Tajný klíč se zobrazí jen jednou: hned si ho zkopírujte a bezpečně uložte.

Každému programu dejte vlastní token, abyste mohli jeden zrušit a ostatních se to nedotklo. Přístup zrušíte tím, že token smažete.

::: warning S tokenem zacházejte jako s heslem
Kdo má tajný klíč, může číst a měnit vaše účetnictví. Neposílejte ho e-mailem, nevkládejte ho do webové stránky a neukládejte ho do repozitáře s kódem. Totéž platí pro heslo uživatele, kterého jste pro program vytvořili.
:::

## Tipy pro vývojáře

- **Vyvíjejte nad kopií.** Importujte zálohu jako druhou firmu a při vývoji nasměrujte program na ni.
- **Nejdřív se podívejte na skutečný záznam.** Vytvořte ho na obrazovce, přečtěte ho přes API a výsledek použijte jako šablonu toho, co budete posílat.
- **Názvy a kódy.** Potřebujete-li vlastní stálý identifikátor, podle kterého budete zákazníky, položky a účty vyhledávat, vyplňte jim pole `Code`.
- **Neúčtujte přímo do hlavní knihy.** Vytvářejte doklady: prodejní fakturu, příjem. Manager z nich odvodí zaúčtování přesně tak, jako u dokladů zadaných ručně. Viz [Co která transakce účtuje](/reference/postings/).
- **Hromadné importy bez programování.** Jde-li o jednorázový import, může vám stačit `Batch Create` z tabulky: viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

## Rozšíření používají stejné API

[Rozšíření](/customize/extensions/) je webová stránka zobrazená uvnitř Manageru, která volá API ``/api4`` jménem přihlášeného uživatele. Pokud chcete nástroj pro lidi, kteří s Managerem pracují, a ne propojení s jiným systémem, napište rozšíření.

## Tyto návody jsou dostupné i agentům AI

Každý návod na tomto webu je zveřejněn také jako prostý Markdown. Rejstřík je na [/llms.txt](/llms.txt) a všechno v jednom souboru na [/llms-full.txt](/llms-full.txt). Asistent AI, který vám pomáhá s Managerem nebo píše integraci, si je může přečíst.
