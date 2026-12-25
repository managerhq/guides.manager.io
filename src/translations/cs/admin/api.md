---
title: "API a přístupové tokeny"
navTitle: "API"
description: "Umožněte jinému softwaru číst a zapisovat vaše data v Manageru. Co API umí, jak získat přístupový token a kde najdete referenční dokumentaci."
sourceHash: "c3dd9efe36f1"
---
Manager má programové rozhraní, API, přes které může s vašimi daty pracovat jiný software: internetový obchod, který vytváří faktury, skript, který importuje transakce, nebo reportovací nástroj, který čte zůstatky.

API potřebujete jen tehdy, když vy nebo vývojář, který pro vás pracuje, propojujete Manager s něčím dalším. Nejvíc se hodí v serverové a cloudové edici, ke kterým se jiný software dostane po síti.

## Co umí

Skoro všechno, co formuláře:

- **Číst** seznamy i jednotlivé záznamy: zákazníky, faktury, příjmy, skladové položky, nastavení.
- **Vytvářet, upravovat a mazat** je.
- **Číst sestavy** a přehledy.
- **Nahrávat přílohy.**

Řídí se stejnými pravidly jako obrazovky. Respektuje datum uzamčení i uživatelská oprávnění a záznam, který by Manager odmítl na obrazovce, odmítne i přes API.

## Přístupové tokeny

Program se prokazuje přístupovým tokenem: tajným klíčem, který nahrazuje uživatelské jméno a heslo.

1. Otevřete firmu a přejděte na `Settings` → `Access Tokens`.
2. Klikněte na `New Access Token` a dejte tokenu název, ze kterého je zřejmé, k čemu slouží, například „Internetový obchod“.
3. Otevřete token. Obrazovka ukáže adresu, na kterou se posílají požadavky, a tajný klíč. Tajný klíč se zobrazí jen jednou: hned si ho zkopírujte a bezpečně uložte.

Každému programu dejte vlastní token, abyste mohli jeden zrušit a ostatních se to nedotklo. Přístup zrušíte tím, že token smažete.

::: warning S tokenem zacházejte jako s heslem
Kdo má tajný klíč, může číst a měnit vaše účetnictví. Neposílejte ho e-mailem, nevkládejte ho do webové stránky a neukládejte ho do repozitáře s kódem.
:::

## Referenční dokumentace

Na obrazovce `Access Tokens` otevře tlačítko `API` referenční dokumentaci vaší vlastní instalace. Uvádí každou operaci i pole, která jednotlivé záznamy mají, a to ve formátu OpenAPI, který umí číst většina vývojářských nástrojů.

Specifikace jsou zveřejněny také na [www.manager.io](https://www.manager.io/extend/).

## Jak vypadají požadavky

Požadavky jsou běžné požadavky HTTPS, které posílají a přijímají JSON. Tajný klíč přístupového tokenu se posílá s každým požadavkem v hlavičce `X-API-KEY`. Záznamy se identifikují klíčem a pole, která odkazují na jiné záznamy, například zákazník na faktuře, obsahují klíč toho záznamu.

V hrubých rysech:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Přesné cesty a názvy polí pro svou verzi hledejte v referenční dokumentaci: generuje se přímo ze softwaru a je vždy aktuální.

Když posíláte požadavky rychleji, než je server ochoten přijímat, odpoví stavem 429 a požádá vás, abyste to po sekundě zkusili znovu.

## Tipy pro vývojáře

- **Vyvíjejte nad kopií.** Importujte zálohu jako druhou firmu a při vývoji nasměrujte program na ni.
- **Nejdřív se podívejte na skutečný záznam.** Vytvořte ho na obrazovce, přečtěte ho přes API a výsledek použijte jako šablonu toho, co budete posílat.
- **Názvy a kódy.** Potřebujete-li vlastní stálý identifikátor, podle kterého budete zákazníky, položky a účty vyhledávat, vyplňte jim pole `Code`.
- **Neúčtujte přímo do hlavní knihy.** Vytvářejte doklady: prodejní fakturu, příjem. Manager z nich odvodí zaúčtování přesně tak, jako u dokladů zadaných ručně. Viz [Co která transakce účtuje](/reference/postings/).
- **Hromadné importy bez programování.** Jde-li o jednorázový import, může vám stačit `Batch Create` z tabulky: viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

## Rozšíření používají stejné API

[Rozšíření](/customize/extensions/) je webová stránka zobrazená uvnitř Manageru, která volá toto API jménem přihlášeného uživatele. Pokud chcete nástroj pro lidi, kteří s Managerem pracují, a ne propojení s jiným systémem, napište rozšíření.

## Tyto návody jsou dostupné i agentům AI

Každý návod na tomto webu je zveřejněn také jako prostý Markdown. Rejstřík je na [/llms.txt](/llms.txt) a všechno v jednom souboru na [/llms-full.txt](/llms-full.txt). Asistent AI, který vám pomáhá s Managerem nebo píše integraci, si je může přečíst.
